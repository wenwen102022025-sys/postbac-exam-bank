begin;

create table if not exists public.question_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  progress jsonb not null default '{}'::jsonb,
  primary key (user_id, question_id)
);

create table if not exists public.question_progress_operations (
  user_id uuid not null references auth.users(id) on delete cascade,
  operation_id uuid not null,
  primary key (user_id, operation_id)
);

alter table public.question_progress enable row level security;
alter table public.question_progress_operations enable row level security;
revoke all on public.question_progress, public.question_progress_operations from public, anon, authenticated;
grant select, insert, update on public.question_progress to authenticated;
grant insert on public.question_progress_operations to authenticated;

drop policy if exists "Read own progress" on public.question_progress;
drop policy if exists "Create own progress" on public.question_progress;
drop policy if exists "Update own progress" on public.question_progress;
drop policy if exists "Record own progress operation" on public.question_progress_operations;

create policy "Read own progress" on public.question_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Create own progress" on public.question_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Update own progress" on public.question_progress
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "Record own progress operation" on public.question_progress_operations
  for insert to authenticated with check ((select auth.uid()) = user_id);

create or replace function public.apply_question_progress(expected_user uuid, operations jsonb)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
  op jsonb;
  qid text;
  kind text;
  payload jsonb;
  old jsonb;
  new jsonb;
  correct_count integer;
  wrong_count integer;
begin
  if uid is null or uid is distinct from expected_user then
    raise exception 'Authenticated account changed' using errcode = '42501';
  end if;
  if jsonb_typeof(operations) is distinct from 'array' or jsonb_array_length(operations) > 100 then
    raise exception 'Invalid operation batch' using errcode = '22023';
  end if;

  -- Serialize batches for the same account so counter increments and resets have a single order.
  perform pg_advisory_xact_lock(hashtextextended('exam-progress:' || uid::text, 0));
  for op in select value from jsonb_array_elements(operations) loop
    kind := op->>'kind';
    qid := op->>'questionId';
    payload := coalesce(op->'data', '{}'::jsonb);
    if kind is null or kind not in ('score','patch','retry','retry-all','import')
        or (kind <> 'retry-all' and (qid is null or char_length(qid) not between 1 and 120))
        or jsonb_typeof(payload) is distinct from 'object' then
      raise exception 'Invalid progress operation' using errcode = '22023';
    end if;

    insert into public.question_progress_operations (user_id, operation_id)
      values (uid, (op->>'id')::uuid) on conflict do nothing;
    if not found then continue; end if;

    if kind = 'retry-all' then
      update public.question_progress set progress = progress - 'gradedAnswer'
        where user_id = uid and progress ? 'gradedAnswer';
      continue;
    end if;

    select p.progress into old from public.question_progress p
      where p.user_id = uid and p.question_id = qid for update;
    old := coalesce(old, '{}'::jsonb);
    if kind = 'score' then
      new := old || jsonb_build_object(
        'attempts', coalesce((old->>'attempts')::integer,0) + 1,
        'correctCount', coalesce((old->>'correctCount')::integer,0) + (payload->>'correct')::boolean::integer,
        'wrong', coalesce((old->>'wrong')::boolean,false) or not (payload->>'correct')::boolean,
        'lastAnswer', payload->'answer', 'gradedAnswer', payload->'answer');
    elsif kind = 'retry' then
      new := old - 'gradedAnswer';
    elsif kind = 'patch' then
      new := old || (payload - array['attempts','correctCount','lastAnswer','gradedAnswer']);
    else
      -- Legacy summaries have no individual attempt IDs. Use the largest known correct and wrong counts.
      correct_count := greatest(coalesce((old->>'correctCount')::integer,0),coalesce((payload->>'correctCount')::integer,0));
      wrong_count := greatest(0,
        coalesce((old->>'attempts')::integer,0) - coalesce((old->>'correctCount')::integer,0),
        coalesce((payload->>'attempts')::integer,0) - coalesce((payload->>'correctCount')::integer,0));
      new := payload || old || jsonb_build_object('attempts',correct_count + wrong_count,'correctCount',correct_count,
        'wrong',coalesce((old->>'wrong')::boolean,false) or coalesce((payload->>'wrong')::boolean,false),
        'favorite',coalesce((old->>'favorite')::boolean,false) or coalesce((payload->>'favorite')::boolean,false),
        'uncertain',coalesce((old->>'uncertain')::boolean,false) or coalesce((payload->>'uncertain')::boolean,false));
      if old <> '{}'::jsonb and not (old ? 'gradedAnswer') then new := new - 'gradedAnswer'; end if;
    end if;

    if new <> old then
      insert into public.question_progress (user_id,question_id,progress) values (uid,qid,new)
        on conflict (user_id,question_id) do update set progress = excluded.progress;
    end if;
  end loop;
end;
$$;

revoke all on function public.apply_question_progress(uuid,jsonb) from public, anon;
grant execute on function public.apply_question_progress(uuid,jsonb) to authenticated;

notify pgrst, 'reload schema';

commit;

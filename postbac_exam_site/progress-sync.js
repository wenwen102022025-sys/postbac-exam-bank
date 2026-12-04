(() => {
  'use strict';
  const projectUrl = 'https://ysfqcvnpwasxjkuaskhq.supabase.co';
  const publishableKey = 'sb_publishable_XRW7CzA0FwX617bjkkK4GQ_09Ch0pqF';
  const sdkUrl = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.2/dist/umd/supabase.js';
  const sdkIntegrity = 'sha384-A97u3Qnt9GZHURO9YJZRe7VQgGUeFzcv6I1oIGnUTxQrCxnpQMwR0/G8F2zt9abZ';
  const storageKey = 'postbac_exam_supabase_auth';
  const siteUrl = 'https://wenwen102022025-sys.github.io/postbac-exam-bank/postbac_exam_site/';
  const refreshInterval = 15000;

  function apply(progress, {kind, questionId, data = {}}) {
    if (kind === 'retry-all') {
      for (const row of Object.values(progress)) delete row.gradedAnswer;
      return;
    }
    const old = progress[questionId] || {};
    if (kind === 'retry') {
      delete old.gradedAnswer;
    } else if (kind === 'score') {
      progress[questionId] = {...old, lastAnswer: data.answer, gradedAnswer: data.answer,
        attempts: (old.attempts || 0) + 1, correctCount: (old.correctCount || 0) + Number(data.correct),
        wrong: !!old.wrong || !data.correct};
    } else if (kind === 'patch') {
      progress[questionId] = {...old, ...data};
    } else if (kind === 'import') {
      const correct = Math.max(old.correctCount || 0, data.correctCount || 0);
      const wrong = Math.max(0,(old.attempts || 0)-(old.correctCount || 0),(data.attempts || 0)-(data.correctCount || 0));
      const merged = {...data, ...old, attempts: correct + wrong, correctCount: correct,
        wrong: !!(old.wrong || data.wrong), favorite: !!(old.favorite || data.favorite), uncertain: !!(old.uncertain || data.uncertain)};
      if (Object.keys(old).length && !Object.hasOwn(old,'gradedAnswer')) delete merged.gradedAnswer;
      progress[questionId] = merged;
    }
  }

  function create({guestKey, read, onProgress, knownQuestion}) {
    const el = id => document.getElementById(id);
    const modal = el('account-dialog');
    const status = el('sync-status');
    const authForm = el('account-login');
    const authPassword = el('account-pass');
    const authMessage = el('account-message');
    const setStatus = value => {
      status.textContent = value;
      el('account-sync-status').textContent = user ? value : '';
    };
    const keyFor = id => `${guestKey}_account_${id}`;
    const accountState = id => read(keyFor(id), {base: {}, pending: []});
    let user = null, client, loading, timer, running = false, setupPassword = false, registering = false;
    let writeReady = false, setupRequired = false;

    function snapshot() {
      if (!user) return read(guestKey, {});
      const {base, pending} = accountState(user.id);
      pending.forEach(op => apply(base,op));
      return base;
    }

    function writeProgress(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); }
      catch { setStatus('瀏覽器儲存空間不足，這次變更未儲存。'); return false; }
      return true;
    }

    function schedule(delay = 700) {
      clearTimeout(timer);
      if (user) timer = setTimeout(sync, delay);
    }

    function commit(ops, imported = false) {
      if (!user) {
        const next = snapshot();
        ops.forEach(op => apply(next,op));
        return writeProgress(guestKey,next) ? next : null;
      }
      const id = user.id;
      const state = accountState(id);
      for (const op of ops) {
        const last = state.pending.at(-1);
        if (op.kind === 'patch' && last?.kind === 'patch' && last.questionId === op.questionId
            && Object.hasOwn(op.data,'writtenDraft') && Object.hasOwn(last.data,'writtenDraft')) {
          state.pending.pop();
        }
        state.pending.push({...op,id:crypto.randomUUID()});
      }
      if (imported) state.imported = true;
      if (writeProgress(keyFor(id),state)) {
        setStatus('已存於此裝置，等待同步');
        renderAccount();
        schedule();
        return snapshot();
      }
      return null;
    }

    async function pull(id) {
      const base = Object.create(null);
      let lastId = '';
      while (true) {
        const {data, error} = await client.from('question_progress').select('question_id,progress')
          .eq('user_id', id).gt('question_id', lastId).order('question_id').limit(500);
        if (error) throw error;
        if (!data.length) return base;
        for (const row of data) if (knownQuestion(row.question_id)) base[row.question_id] = row.progress;
        lastId = data.at(-1).question_id;
      }
    }

    async function sync() {
      if (!user || running) return;
      const id = user.id;
      running = true;
      setStatus('同步中…');
      let retry = 0;
      try {
        const synchronize = async () => {
          if (user?.id !== id) return;
          const pending = accountState(id).pending;
          // Check the write endpoint on login, even if this device has no changes to send.
          const queueLength = pending.length || Number(!writeReady);
          for (let index=0; index<queueLength; index+=100) {
            if (user?.id !== id) return;
            const {error} = await client.rpc('apply_question_progress',{
              expected_user: id, operations: pending.slice(index,index+100)
            });
            if (error) throw error;
          }
          if (user?.id !== id) return;
          writeReady = true;
          setupRequired = false;
          const base = await pull(id);
          if (user?.id !== id) return;
          const sent = new Set(pending.map(op => op.id));
          const current = accountState(id);
          const unsent = current.pending.filter(op => !sent.has(op.id));
          const before = snapshot();
          if (!writeProgress(keyFor(id),{...current,base,pending:unsent})) return;
          const after = snapshot();
          if (JSON.stringify(before) !== JSON.stringify(after)) onProgress(after,false);
          setStatus(unsent.length ? '已存於此裝置，等待同步' : '雲端已同步');
          if (unsent.length) retry = 150;
        };
        if (navigator.locks) await navigator.locks.request(keyFor(id),synchronize);
        else await synchronize();
      } catch (error) {
        if (user?.id === id) {
          setupRequired = ['PGRST202','PGRST205','42501','42P01'].includes(error.code);
          if (setupRequired) writeReady = false;
          const message = error.code === 'PGRST202' ? 'Supabase 尚未啟用同步寫入，紀錄仍保留在此裝置。'
            : setupRequired ? '雲端權限或資料表尚未設定，已保留此裝置的紀錄。'
            : '同步暫未完成，已保留此裝置的紀錄。';
          setStatus(message);
          if (!setupRequired) retry = refreshInterval;
        }
      } finally {
        running = false;
        if (user && user.id !== id) schedule(0);
        else if (retry) schedule(retry);
      }
    }

    function renderAccount() {
      el('account-open').textContent = user ? '雲端帳戶' : '登入同步';
      el('account-signup-open').hidden = !!user;
      el('account-email-view').textContent = user?.email || '';
      authForm.hidden = !!user;
      el('account-login-submit').textContent = registering ? '建立帳戶' : '登入';
      el('account-switch').textContent = registering ? '已有帳戶，返回登入' : '還沒有帳戶？註冊';
      authPassword.autocomplete = registering ? 'new-password' : 'current-password';
      if (registering) authPassword.minLength = 8;
      else authPassword.removeAttribute('minlength');
      el('account-signed-in').hidden = !user || setupPassword;
      el('account-password').hidden = !user || !setupPassword;
      el('account-import').hidden = !user || accountState(user.id).imported || !Object.keys(read(guestKey,{})).length;
    }

    function useSession(event, session, invitation) {
      const next = session?.user || null;
      const changed = next?.id !== user?.id;
      user = next;
      if (changed) writeReady = setupRequired = false;
      if (!user) setupPassword = false;
      renderAccount();
      if (changed) onProgress(snapshot(),true);
      if (session && (event === 'PASSWORD_RECOVERY' || invitation)) {
        setupPassword = true;
        renderAccount();
        if (!modal.open) modal.showModal();
      }
      if (changed && user) schedule(0);
      if (!user) setStatus('本機練習');
    }

    function start() {
      if (client) return Promise.resolve();
      loading ??= (window.supabase ? Promise.resolve() : new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.src = sdkUrl;
        script.integrity = sdkIntegrity;
        script.crossOrigin = 'anonymous';
        script.onload = resolve;
        script.onerror = () => { script.remove(); reject(new Error('SDK unavailable')); };
        document.head.append(script);
      })).then(() => {
        const params = new URLSearchParams(location.hash.slice(1));
        let invitation = params.get('type') === 'invite' && params.has('access_token');
        client = window.supabase.createClient(projectUrl,publishableKey,{auth:{storageKey,flowType:'implicit'}});
        client.auth.onAuthStateChange((event,session) => {
          const acceptedInvite = invitation && !!session;
          if (acceptedInvite) invitation = false;
          useSession(event,session,acceptedInvite);
        });
      }).catch(error => { loading = null; throw error; });
      return loading;
    }

    function showAuthForm(signup) {
      registering = signup;
      authPassword.value = '';
      authMessage.textContent = '';
      renderAccount();
      if (!modal.open) modal.showModal();
    }
    el('account-open').onclick = () => showAuthForm(false);
    el('account-signup-open').onclick = () => showAuthForm(true);
    el('account-switch').onclick = () => showAuthForm(!registering);
    el('account-close').onclick = () => modal.close();
    el('account-set-password').onclick = () => {
      setupPassword = true;
      el('account-message').textContent = '';
      renderAccount();
    };
    el('account-cancel-password').onclick = () => {
      setupPassword = false;
      el('account-password').reset();
      renderAccount();
    };
    authForm.onsubmit = async event => {
      event.preventDefault();
      const button = el('account-login-submit');
      const modeSwitch = el('account-switch');
      const signup = registering;
      const credentials = {email:el('account-email').value.trim(),password:authPassword.value};
      button.disabled = true;
      modeSwitch.disabled = true;
      authMessage.textContent = signup ? '正在建立帳戶…' : '登入中…';
      try {
        await start();
        const {data,error} = signup
          ? await client.auth.signUp({...credentials,options:{emailRedirectTo:siteUrl}})
          : await client.auth.signInWithPassword(credentials);
        if (error) throw error;
        if (signup && !data.session) {
          showAuthForm(false);
          authMessage.textContent = '請到信箱開啟確認連結，再回來登入。也可以檢查垃圾郵件。';
        } else {
          authForm.reset();
          authMessage.textContent = signup ? '已註冊並登入。' : '已登入。';
        }
      } catch (error) {
        const messages = {
          email_address_not_authorized: '目前寄信服務尚未開放這個信箱，請聯絡題庫管理者。',
          over_email_send_rate_limit: '確認信暫時達到寄送上限，請稍後再試。',
          signup_disabled: '目前暫停開放註冊，請聯絡題庫管理者。',
          weak_password: '這個密碼不符合要求，請改用更長且不容易猜到的密碼。',
          email_not_confirmed: '請先到信箱點擊確認連結，再回來登入。',
          user_already_exists: '這個信箱已註冊，請切換到登入。',
        };
        authMessage.textContent = messages[error.code] || (signup
          ? '暫時無法完成註冊。請檢查電子郵件與連線，稍後再試。'
          : '登入失敗。請確認電子郵件和密碼正確，並檢查連線。');
      } finally { button.disabled = modeSwitch.disabled = false; }
    };
    el('account-password').onsubmit = async event => {
      event.preventDefault();
      const form = el('account-password');
      const message = el('account-message');
      try {
        const {error} = await client.auth.updateUser({password:el('account-new-pass').value});
        if (error) throw error;
        form.reset();
        setupPassword = false;
        renderAccount();
        message.textContent = '密碼已設定。';
      } catch { message.textContent = '設定失敗。請檢查連線或換一個密碼。'; }
    };
    el('account-logout').onclick = async () => {
      try {
        const {error} = await client.auth.signOut({scope:'local'});
        if (error) throw error;
        modal.close();
      } catch { el('account-message').textContent = '暫時無法登出，請再試一次。'; }
    };
    el('account-sync').onclick = () => schedule(0);
    el('account-import').onclick = () => {
      if (!user || accountState(user.id).imported || !confirm(`將此瀏覽器的本機練習紀錄合併到 ${user.email}？`)) return;
      const ops = Object.entries(read(guestKey,{})).filter(([id])=>knownQuestion(id))
        .map(([questionId,data])=>({kind:'import',questionId,data}));
      if (ops.length) {
        const next = commit(ops,true);
        if (next) onProgress(next,false);
      }
    };
    window.addEventListener('online',()=>schedule(0));
    window.addEventListener('focus',()=>schedule(200));
    document.addEventListener('visibilitychange',()=>{
      if (!document.hidden) schedule(0);
    });
    setInterval(()=>{
      if (user && !document.hidden && navigator.onLine && !setupRequired) schedule(0);
    },refreshInterval);
    window.addEventListener('storage',event=>{
      if (user && event.key === keyFor(user.id)) onProgress(snapshot(),false);
    });
    renderAccount();
    if (read(storageKey,null) || /(?:access_token|refresh_token)=/.test(location.hash)) {
      start().catch(()=>setStatus('暫時連不上登入服務。'));
    }
    return {snapshot,commit};
  }

  window.ExamProgress = {apply,create};
})();

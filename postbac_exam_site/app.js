(() => {
  'use strict';
  const notes = window.QUESTION_NOTES || {};
  const questions = (window.QUESTION_DATA || []).map(q => {
    const note = notes[q.id];
    if (!note) return q;
    return {...q, stem: note.stem ?? q.stem, options: {...q.options,...note.options},
      incomplete: q.incomplete && !note.transcriptionChecked};
  });
  const byId = new Map(questions.map(q => [q.id, q]));
  const report = window.IMPORT_REPORT || {};
  const $ = id => document.getElementById(id);
  const app = $('app'), controls = $('controls'), dialog = $('relatedDialog');
  const key = 'postbac_exam_progress_v1';
  const read = (name, fallback) => { try { return JSON.parse(localStorage.getItem(name)) ?? fallback; } catch { return fallback; } };
  const write = (name, value) => {
    try { localStorage.setItem(name, JSON.stringify(value)); return true; } catch { return false; }
  };
  let progress = read(key, {});
  let cloud;
  const drafts = new Map();
  let view = 'bank', exam = null, result = null, reviewFilter = 'all', page = 0, modalState, modalOrigin, modalProgressChanged = false;
  const html = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const listOptions = field => [...new Set(questions.map(q => q[field]))].sort().map(v => `<option>${html(v)}</option>`).join('');
  const labelled = q => `${q.year} ${q.school} ${q.subject} ${q.type === 'written' ? q.section : '第 '+q.number+' 題'}`;
  const letters = q => Object.keys(q.options || {});
  const validAnswer = q => !!q.answer && (q.multiple ? [...q.answer].every(k=>letters(q).includes(k)) : letters(q).includes(q.answer));
  const usable = q => !q.incomplete && validAnswer(q)
    && Object.values(q.options).every(v=>String(v ?? '').trim())
    && (!q.possibleImageMissing || notes[q.id]?.imageChecked);
  const topic = q => notes[q.id]?.topic || '待標註觀念';
  const examRecordKey = /^exam:[0-9a-f-]{36}$/;
  const formatDate = new Intl.DateTimeFormat('zh-TW', {dateStyle:'medium',timeStyle:'medium'});
  for (const field of ['year','school','subject']) $(field).insertAdjacentHTML('beforeend', listOptions(field));
  const theme = read('postbac_exam_theme', 'tea');
  $('theme').value = ['tea','dark','light'].includes(theme) ? theme : 'tea';
  document.documentElement.dataset.theme = $('theme').value;
  $('theme').onchange = () => {
    document.documentElement.dataset.theme = $('theme').value;
    write('postbac_exam_theme', $('theme').value);
  };

  function practiceSnapshot() { return cloud ? cloud.snapshot() : read(key,progress); }
  function commit(operations) {
    if (cloud) {
      const next = cloud.commit(operations);
      if (!next) return false;
      progress = next;
    }
    else {
      const next = practiceSnapshot();
      operations.forEach(op => window.ExamProgress.apply(next,op));
      if (!write(key,next)) return false;
      progress = next;
    }
    if (dialog.open) modalProgressChanged = true;
    return true;
  }
  function update(id, values) {
    const old = practiceSnapshot()[id] || {};
    commit([{kind:'patch',questionId:id,data:typeof values === 'function' ? values(old) : values}]);
  }
  const scoreOperation = (q,answer) => ({kind:'score',questionId:q.id,data:{answer,correct:answer===q.answer}});
  const answeredInPractice = p => !!(p?.gradedAnswer || p?.writtenDraft?.trim());
  function updateBankProgress() {
    let current = 0, attempted = 0;
    for (const q of questions) {
      const p = progress[q.id];
      if (p?.gradedAnswer) current++;
      if (p?.attempts || p?.writtenDraft?.trim()) attempted++;
    }
    $('bank-progress').textContent = `本輪已提交 ${current} 題選擇題 · 累計已作答 ${attempted} 題`;
  }
  function renderEmphasis(text, underlines = [], bold = []) {
    let cursor = 0;
    let marked = '';
    const ranges = [...underlines.map(([start,end,label])=>[start,end,'u',label]),
      ...bold.map(([start,end])=>[start,end,'strong'])].sort((a,b)=>a[0]-b[0]);
    for (const [start,end,tag,label] of ranges) {
      marked += html(text.slice(cursor,start)) + `<${tag}>${html(text.slice(start,end))}</${tag}>${label?`<sub>(${html(label)})</sub>`:''}`;
      cursor = end;
    }
    return marked + html(text.slice(cursor));
  }
  function card(q, mode, state = {}) {
    const n = notes[q.id] || {}, p = progress[q.id] || {};
    const taking = mode === 'exam', reviewing = mode === 'result';
    const practicing = mode === 'bank' || mode === 'popup';
    const written = q.type === 'written';
    const showFlags = !(reviewing && result.preview);
    const showCounts = practicing && !written;
    const {choice, revealed = false, explain = false} = state;
    const attempts = p.attempts || 0, correct = p.correctCount || 0;
    const flagged = q.possibleImageMissing && !n.imageChecked;
    const source = q.sourceFile.replace(/\.md$/, '').split('/').map(encodeURIComponent).join('/');
    return `<article class="q" data-id="${html(q.id)}">
      <div class="meta"><span class="tag">${html(labelled(q))}</span>
      ${n.topic && !taking ? `<span class="tag">${html(n.topic)}</span>` : ''}
      ${q.incomplete ? '<span class="tag danger">題文待核</span>' : ''}
      ${flagged ? '<span class="tag danger">可能缺圖</span>' : ''}
      ${showCounts ? `<span class="tag">累計作答 ${attempts} 次 · 答對 ${correct} 次 · 答錯 ${attempts-correct} 次</span>` : ''}
      ${showFlags ? `<span class="qno"></span><button class="flag ${p.uncertain?'on':''}" data-do="uncertain" aria-pressed="${!!p.uncertain}" aria-label="不確定">？</button><button class="flag ${p.favorite?'on':''}" data-do="favorite" aria-pressed="${!!p.favorite}" aria-label="收藏">★</button>` : ''}</div>
      ${n.passage || q.passage || n.passageImages?.length ? `<details class="passage" ${state.passageOpen?'open':''}><summary>閱讀文章</summary>
        ${n.passageImages?.length ? n.passageImages.map((src,i)=>`<a href="${html(src)}" target="_blank" rel="noopener" aria-label="放大原卷文章第 ${i+1} 部分"><img class="question-image" src="${html(src)}" alt="原卷閱讀文章第 ${i+1} 部分" loading="lazy"></a>`).join('') : `<p>${renderEmphasis(n.passage || q.passage, n.passage ? undefined : q.passageUnderlines, n.passage ? undefined : q.passageBold).replace(new RegExp('__'+q.number+'__','g'),'<mark>__'+q.number+'__</mark>')}</p>`}</details>` : ''}
      <div class="stem">${q.imageQuestion ? '請依原卷題面作答。' : renderEmphasis(q.stem || '題幹待核', q.stemUnderlines, q.stemBold)}</div>
      ${n.image ? `<img class="question-image" src="${html(n.image)}" alt="原卷題圖">` : ''}
      ${q.originalImages?.map((src,i)=>`<a href="${html(src)}" target="_blank" rel="noopener" aria-label="放大原卷題面第 ${i+1} 部分"><img class="question-image" src="${html(src)}" alt="原卷題面第 ${i+1} 部分" loading="lazy"></a>`).join('') ?? ''}
      ${flagged || q.incomplete ? `<p class="notice">請對照<a href="../${source}" target="_blank" rel="noopener">原題 PDF</a>確認題文與圖示。</p>` : ''}
      ${q.multiple ? '<p class="tag">複選題 · 選出所有正確選項</p>' : ''}
      ${written ? `<p class="tag">${q.points ? `原卷 ${html(q.points)} 分 · ` : ''}作答後可開啟自評指引</p>
        ${practicing ? `<label class="written">我的作答<textarea rows="9" data-written>\n${html(p.writtenDraft)}</textarea></label>` : ''}` :
        `<div class="options">${letters(q).map(k => {
        const selected = (choice || '').includes(k);
        const correct = revealed && !!q.answer?.includes(k);
        const wrong = revealed && selected && !q.answer?.includes(k) && !!q.answer;
        const option = q.layoutReview && (q.options[k]||'').length > 450 ? '選項排版待核，請對照原卷' : (n.options?.[k] ?? q.options[k] ?? '題文待核');
        return `<button class="option ${selected?'selected':''} ${correct?'correct':''} ${wrong?'wrong':''}" data-do="pick" data-option="${k}" aria-pressed="${selected}" ${reviewing?'disabled':''}><span class="letter">${k}</span><span>${html(option)}${correct?' <strong class="verdict">✓ 正解</strong>':wrong?' <strong class="verdict">✕ 你的答案</strong>':''}</span></button>`;
      }).join('')}</div>`}
      ${taking ? '' : `<div class="actions">
        ${practicing && usable(q) ? '<button class="primary" data-do="submit">送出答案</button>' : ''}
        ${practicing && !written && (choice || revealed || explain || (mode === 'bank' && p.gradedAnswer)) ? '<button class="small" data-do="retry">重新作答</button>' : ''}
        ${written?'':`<button class="small" data-do="answer">${revealed?'收合答案':'顯示答案'}</button>`}
        <button class="small" data-do="explain">${written ? (explain?'收合自評指引':'顯示自評指引') : (explain?'收合詳解':'顯示詳解')}</button>
        ${showFlags && p.wrong ? '<button class="small danger" data-do="clearWrong">已理解，移出錯題</button>' : ''}
        ${showFlags && p.favorite ? '<button class="small" data-do="clearFavorite">移出收藏</button>' : ''}</div>
        ${revealed ? `<div class="answer open" role="status">${reviewing && result.historical ? '交卷時正解' : '原卷答案'} <b>${html(q.answer || '待核')}</b>${state.graded ? (choice===q.answer?' · 答對':' · 答錯') : ''}${reviewing ? ` · 你的答案 <b>${html(choice)}</b>` : ''}${n.answerNote ? `<br>${html(n.answerNote)}` : ''}</div>` : ''}
        ${explain ? `<div class="explanation open"><div class="note">${html(n.explanation || q.explanation || '這題的詳解仍在編寫中。')}</div>
        ${n.reference ? `<p><a class="source-reference" href="${html(n.reference[1])}" target="_blank" rel="noopener">${html(n.reference[0])}</a></p>` : ''}
        ${q.sourcePage || n.sourcePage ? `<p><a class="source-reference" href="../${source}#page=${Number(q.sourcePage || n.sourcePage)}" target="_blank" rel="noopener">對照原題 PDF 第 ${Number(q.sourcePage || n.sourcePage)} 頁</a></p>` : ''}
        ${(n.related ?? q.related)?.length ? `<div class="related"><b>${n.related?'同觀念練習':'相似題候選（自動比對）'}</b><div>${(n.related ?? q.related).map(r => byId.get(r.id)).filter(Boolean).map(x => `<button class="small" data-do="related" data-target="${html(x.id)}">${html(labelled(x))}</button>`).join('')}</div></div>` : ''}</div>` : ''}`}
      </article>`;
  }
  function stateFor(q, mode) {
    if (mode === 'exam') return {choice: exam.answers[q.id]};
    if (mode === 'result') return result.states[q.id] ??= {choice: result.answers[q.id], revealed: true, graded: true};
    if (mode === 'popup') return modalState;
    if (!drafts.has(q.id)) {
      const choice = progress[q.id]?.gradedAnswer;
      drafts.set(q.id, {choice, revealed: !!choice, graded: !!choice});
    }
    return drafts.get(q.id);
  }
  function renderCard(q, mode) { return card(q, mode, stateFor(q, mode)); }
  function bank(preservePassages = false) {
    const openPassages = new Set(preservePassages
      ? Array.from(app.querySelectorAll?.('.passage[open]') || [], element => element.closest('[data-id]').dataset.id)
      : []);
    const year = $('year').value, school = $('school').value, subject = $('subject').value;
    const term = $('search').value.trim().toLowerCase(), filter = $('mode').value;
    let visible = questions.filter(q => {
      const p = progress[q.id] || {};
      return (!year || q.year === year) && (!school || q.school === school) && (!subject || q.subject === subject)
        && (!term || [q.stem, JSON.stringify(q.options), topic(q), labelled(q)].join(' ').toLowerCase().includes(term))
        && (filter === 'all' || (filter === 'unanswered' ? !answeredInPractice(p) : p[filter]));
    });
    if (filter === 'wrong') visible.sort((a,b) => (progress[b.id].attempts - progress[b.id].correctCount) - (progress[a.id].attempts - progress[a.id].correctCount));
    const pages = Math.max(1, Math.ceil(visible.length / 30));
    page = Math.min(page, pages - 1);
    app.innerHTML = `<div class="summary"><span>符合 ${visible.length} 題 · 第 ${page+1} / ${pages} 頁</span><span id="bank-progress" aria-live="polite"></span></div>
      ${visible.slice(page*30,page*30+30).map(q => card(q,'bank',{...stateFor(q,'bank'),passageOpen:openPassages.has(q.id)})).join('') || '<p>沒有符合條件的題目。</p>'}
      <div class="actions"><button class="small" id="prev" ${page===0?'disabled':''}>上一頁</button><button class="small" id="next" ${page+1>=pages?'disabled':''}>下一頁</button></div>`;
    updateBankProgress();
    $('prev').onclick = () => { page--; bank(); window.scrollTo(0,0); };
    $('next').onclick = () => { page++; bank(); window.scrollTo(0,0); };
  }
  function setup() {
    app.innerHTML = `<section class="setup"><h2>考試模式</h2><div class="setup-grid">
      ${[['year','年度'],['school','學校'],['subject','科目']].map(([field,label]) => `<label>${label}<select id="exam-${field}"><option value="">全部</option>${listOptions(field)}</select></label>`).join('')}
      <label>題數<select id="exam-count"><option>20</option><option>50</option><option>100</option><option value="all">全部</option></select></label></div>
      <p id="available" aria-live="polite"></p><div class="actions"><button id="start" class="primary">開始考試</button><button id="preview" class="small">預覽交卷結果</button><button data-exam-action="list" class="small">考試紀錄</button></div></section>`;
    const matches = q => ['year','school','subject'].every(f => !$('exam-'+f).value || q[f] === $('exam-'+f).value);
    const pool = () => questions.filter(q => usable(q) && matches(q));
    function availability() {
      const count = pool().length;
      const written = questions.filter(q => q.type === 'written' && matches(q)).length;
      $('available').textContent = `可選 ${count} 題。待核題文與可能缺圖題暫不計分。${written ? `另有 ${written} 題書寫題，可在題庫練習。` : ''}`;
      $('start').disabled = $('preview').disabled = count === 0;
    }
    for (const f of ['year','school','subject']) $('exam-'+f).onchange = availability;
    availability();
    $('start').onclick = () => {
      const selected = pool(), count = $('exam-count').value;
      const scope = Object.fromEntries(['year','school','subject'].map(field=>[field,$('exam-'+field).value]));
      if (count !== 'all') {
        for (let i=selected.length-1;i>0;i--) {
          const j = Math.floor(Math.random()*(i+1));
          [selected[i],selected[j]] = [selected[j],selected[i]];
        }
      }
      const startedAt = Date.now();
      exam = {id:'exam:'+crypto.randomUUID(), startedAt, scope,
        questions: count === 'all' ? selected : selected.slice(0, Number(count)), answers: {}, elapsed: 0, since: startedAt};
      renderExam();
    };
    $('preview').onclick = () => {
      const annotated = pool().filter(q => notes[q.id]?.topic);
      const sample = (annotated.length ? annotated : pool()).slice(0,6);
      result = {questions: sample, answers: Object.fromEntries(sample.map((q,i) => [q.id, i%2 ? q.answer : letters(q).find(k=>!q.answer.includes(k)) || q.answer[0]])), elapsed: 135000, preview: true, states: {}};
      reviewFilter = 'all';
      renderResult();
    };
  }
  const elapsed = () => exam.elapsed + (exam.since === null ? 0 : Date.now() - exam.since);
  function clock(ms) {
    const seconds = Math.floor(ms/1000);
    return [Math.floor(seconds/60),seconds%60].map(n => String(n).padStart(2,'0')).join(':');
  }
  function renderExam() {
    app.innerHTML = `<section class="exam-head"><h2>模擬考</h2><div class="actions"><output id="clock">${clock(elapsed())}</output><button id="pause" class="small">暫停計時</button><button id="reset" class="small">計時歸零</button></div></section>
      ${exam.questions.map(q => renderCard(q,'exam')).join('')}
      <div class="submitbar"><span id="answered"></span><span id="exam-save-status" role="status"></span><button id="finish" class="primary">交卷並計分</button></div>`;
    examStatus();
    $('pause').onclick = () => {
      if (exam.since === null) exam.since = Date.now();
      else { exam.elapsed = elapsed(); exam.since = null; }
      $('pause').textContent = exam.since === null ? '繼續計時' : '暫停計時';
    };
    $('reset').onclick = () => { exam.elapsed = 0; if (exam.since !== null) exam.since = Date.now(); $('clock').textContent = '00:00'; };
    $('finish').onclick = () => {
      if (Object.keys(exam.answers).length !== exam.questions.length || !confirm('確定交卷？')) return;
      const entries = exam.questions.map(q=>({id:q.id, label:labelled(q), topic:topic(q),
        choice:exam.answers[q.id], answer:q.answer, uncertain:!!progress[q.id]?.uncertain}));
      const correctCount = entries.filter(entry=>entry.choice===entry.answer).length;
      const record = {
        startedAt: exam.startedAt, submittedAt: Date.now(), elapsed: elapsed(), scope: exam.scope,
        correctCount, score:Number((100*correctCount/entries.length).toFixed(1)), questions:entries,
      };
      const operations = exam.questions.map(q=>scoreOperation(q,exam.answers[q.id]));
      operations.push({kind:'patch',questionId:exam.id,data:{examRecord:record}});
      if (!commit(operations)) {
        $('exam-save-status').textContent = '瀏覽器無法儲存考試紀錄。答案仍在這一頁，請騰出儲存空間後再交卷。';
        return;
      }
      for (const q of exam.questions) drafts.delete(q.id);
      result = {id:exam.id, record, questions:exam.questions, answers:exam.answers, elapsed:record.elapsed, states:{}};
      exam = null;
      reviewFilter = 'all';
      renderResult();
      window.scrollTo(0,0);
    };
  }
  function examStatus() {
    const count = Object.keys(exam.answers).length;
    $('answered').textContent = `已作答 ${count} / ${exam.questions.length}`;
    $('finish').disabled = count !== exam.questions.length;
  }
  setInterval(() => { if (exam && $('clock')) $('clock').textContent = clock(elapsed()); },250);

  function renderResult() {
    const entries = result.record?.questions;
    const saved = entries ? new Map(entries.map(entry=>[entry.id,entry])) : null;
    const wrong = result.questions.filter(q => result.answers[q.id] !== q.answer);
    const uncertain = result.questions.filter(q => saved ? saved.get(q.id)?.uncertain : progress[q.id]?.uncertain);
    const groups = new Map();
    for (const q of result.questions) {
      const label = saved?.get(q.id)?.topic || notes[q.id]?.topic || `${q.subject}（觀念待標註）`;
      if (!groups.has(label)) groups.set(label, []);
      groups.get(label).push(q);
    }
    const rows = [...groups].map(([label, group]) => ({label, total:group.length, misses: group.filter(q => wrong.includes(q))})).filter(row => row.misses.length).sort((a,b) => b.misses.length/b.total-a.misses.length/a.total);
    const visible = reviewFilter === 'wrong' ? wrong : reviewFilter === 'uncertain' ? uncertain : result.questions;
    app.innerHTML = `<section class="result"><h2>${result.preview?'交卷結果預覽':result.historical?'歷次考試結果':'考試結果'}</h2>
      ${result.record ? `<p>開始 ${html(formatDate.format(result.record.startedAt))} · 交卷 ${html(formatDate.format(result.record.submittedAt))}</p>` : ''}
      <p class="score">${((1-wrong.length/result.questions.length)*100).toFixed(1)} 分</p>
      <p>答對 ${result.questions.length-wrong.length} / ${result.questions.length} · 作答時間 ${clock(result.elapsed)} · 不確定 ${uncertain.length} 題</p>
      ${result.preview?'<p>以下為示範成績，未計入練習紀錄。</p>':''}
      <h3>錯題觀念</h3>
      ${rows.length ? `<ul>${rows.map(r => `<li>${html(r.label)} · 答錯 ${r.misses.length} / ${r.total} · ${html(r.misses.map(labelled).join('、'))}</li>`).join('')}</ul>` : '<p>本次全數答對。</p>'}
      <div class="actions"><button id="reviewAll" class="small">全部</button><button id="reviewWrong" class="small">錯題（${wrong.length}）</button><button id="reviewUncertain" class="small">不確定（${uncertain.length}）</button><button id="again" class="primary">${result.historical?'返回考試紀錄':'返回考試設定'}</button>
      ${result.record ? `<button data-exam-action="${result.historical?'download':'list'}" data-record-id="${html(result.id)}" class="small">${result.historical?'下載紀錄':'考試紀錄'}</button>` : ''}</div></section>
      ${visible.map(q=>renderCard(q,'result')).join('') || '<p>沒有符合條件的題目。</p>'}`;
    $('again').onclick = () => {
      const historical = result.historical;
      result = null;
      if (historical) showExamHistory();
      else setup();
      window.scrollTo(0,0);
    };
    for (const [id, filter] of [['reviewAll','all'],['reviewWrong','wrong'],['reviewUncertain','uncertain']]) {
      $(id).setAttribute('aria-pressed', reviewFilter === filter);
      $(id).onclick = () => { reviewFilter = filter; renderResult(); };
    }
  }
  function showExamHistory() {
    result = null;
    const records = Object.entries(progress).filter(([id,row])=>examRecordKey.test(id) && row.examRecord)
      .sort(([,a],[,b])=>b.examRecord.submittedAt-a.examRecord.submittedAt);
    app.innerHTML = `<section class="setup" id="exam-history"><h2>考試紀錄</h2><div class="actions"><button class="small" data-exam-action="setup">返回考試設定</button></div>
      ${records.length ? `<ul class="exam-history">${records.map(([id,{examRecord:r}])=>{
        const scope=[r.scope.year && `${r.scope.year} 年`,r.scope.school,r.scope.subject].filter(Boolean).join(' · ') || '全題庫';
        return `<li><strong>${html(formatDate.format(r.submittedAt))}</strong><div>${html(scope)} · ${r.score.toFixed(1)} 分 · ${r.correctCount} / ${r.questions.length} 題答對 · ${clock(r.elapsed)}</div>
          <div class="actions"><button data-exam-action="view" data-record-id="${html(id)}" class="small">查看作答</button>
          <button data-exam-action="download" data-record-id="${html(id)}" class="small">下載紀錄</button>
          <button data-exam-action="delete" data-record-id="${html(id)}" class="small danger">刪除</button></div></li>`;
      }).join('')}</ul>` : '<p>交卷後，考試紀錄會出現在這裡。</p>'}</section>`;
  }
  function examHistoryAction({examAction,recordId}) {
    if (examAction === 'list' || examAction === 'setup') {
      if (examAction === 'list') showExamHistory(); else setup();
      window.scrollTo(0,0);
      return;
    }
    const record = progress[recordId]?.examRecord;
    if (!record) return;
    if (examAction === 'view') {
      result = {id:recordId,record,historical:true,elapsed:record.elapsed,states:{},
        questions:record.questions.map(entry=>{
          const [year,school,subject,number] = entry.id.split('-');
          const q = byId.get(entry.id) || {id:entry.id,year,school,subject,number:Number(number),
            sourceFile:'',stem:'此題已移出題庫，仍可查看當時的作答結果。',options:{}};
          return {...q,answer:entry.answer};
        }),
        answers:Object.fromEntries(record.questions.map(entry=>[entry.id,entry.choice]))};
      reviewFilter = 'all';
      renderResult();
      window.scrollTo(0,0);
    }
    if (examAction === 'download') {
      const contents = JSON.stringify({...record,id:recordId,
        startedAt:new Date(record.startedAt).toISOString(),submittedAt:new Date(record.submittedAt).toISOString()},null,2);
      const url = URL.createObjectURL(new Blob([contents],{type:'application/json'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = `考試紀錄-${new Intl.DateTimeFormat('sv-SE').format(record.submittedAt)}-${recordId.slice(5,13)}.json`;
      link.click();
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
    if (examAction === 'delete' && confirm('確定刪除這次考試紀錄？逐題的累計作答次數會保留。')) {
      if (commit([{kind:'patch',questionId:recordId,data:{examRecord:null}}])) showExamHistory();
      else alert('目前無法儲存刪除動作，原紀錄仍保留。');
    }
  }
  function popup(id, origin) {
    const q = byId.get(id);
    if (!q) return;
    if (!dialog.open) {
      modalOrigin = origin;
      modalProgressChanged = false;
    }
    modalState = {};
    $('relatedContent').innerHTML = renderCard(q,'popup');
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function actions(event, mode) {
    const button = event.target.closest('[data-do]');
    const article = button?.closest('[data-id]');
    if (!article) return;
    const id = article.dataset.id;
    const q = mode === 'result' ? result?.questions.find(question=>question.id===id) : byId.get(id);
    if (!q) return;
    const action = button.dataset.do, state = stateFor(q,mode);
    const passageOpen = !!article.querySelector?.('.passage')?.open;
    if (action === 'related') { popup(button.dataset.target,{id:q.id,target:button.dataset.target}); return; }
    if (action === 'pick') {
      const key = button.dataset.option;
      const previous = state.choice || '';
      const choice = q.multiple ? (previous.includes(key) ? previous.replace(key,'') : [...previous,key].sort().join('')) : key;
      if (mode === 'exam') {
        if (choice) exam.answers[q.id] = choice;
        else delete exam.answers[q.id];
        examStatus();
      }
      else Object.assign(state,{choice,revealed:false,graded:false});
    }
    if (action === 'submit') {
      if (!state.choice) { alert('請先選擇答案。'); return; }
      if (!state.graded) commit([scoreOperation(q,state.choice)]);
      Object.assign(state,{revealed:true,graded:true});
      if (mode === 'bank') updateBankProgress();
    }
    if (action === 'retry' && mode === 'bank') {
      if (practiceSnapshot()[q.id]?.gradedAnswer) commit([{kind:'retry',questionId:q.id}]);
      drafts.delete(q.id);
      updateBankProgress();
    }
    if (action === 'retry' && mode === 'popup') modalState = {};
    if (action === 'answer') state.revealed = !state.revealed;
    if (action === 'explain') state.explain = !state.explain;
    if (action === 'uncertain') update(q.id,old=>({uncertain:!old.uncertain}));
    if (action === 'favorite') update(q.id,{favorite:true});
    if (action === 'clearWrong' || action === 'clearFavorite') {
      update(q.id,{[action === 'clearWrong' ? 'wrong' : 'favorite']:false});
      if (mode === 'bank' && ['wrong','favorite'].includes($('mode').value)) { bank(); return; }
    }
    const replacement = document.createElement('template');
    replacement.innerHTML = card(q,mode,{...stateFor(q,mode),passageOpen});
    const next = replacement.content.firstElementChild;
    article.replaceWith(next);
    const buttons = [...next.querySelectorAll('[data-do]')];
    (buttons.find(b => b.dataset.do === action && b.dataset.option === button.dataset.option) || buttons[0])?.focus({preventScroll:true});
  }
  app.onclick = event => {
    const historyButton = event.target.closest('[data-exam-action]');
    if (historyButton?.dataset.examAction) examHistoryAction(historyButton.dataset);
    else actions(event,view==='bank'?'bank':exam?'exam':'result');
  };
  function saveWritten(event) {
    if (!event.target.matches('[data-written]')) return;
    update(event.target.closest('[data-id]').dataset.id,{writtenDraft:event.target.value});
    if (view === 'bank' && !dialog.open) updateBankProgress();
  }
  app.oninput = event => { if (view === 'bank') saveWritten(event); };
  $('relatedContent').onclick = event => actions(event,'popup');
  $('relatedContent').oninput = saveWritten;
  $('closeRelated').onclick = () => dialog.close();
  dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
  dialog.onclose = () => {
    if (dialog.open) return;
    if (modalProgressChanged && view === 'bank') {
      bank(true);
      Array.from(app.querySelectorAll?.('[data-do="related"]') || [])
        .find(button=>button.dataset.target===modalOrigin?.target && button.closest('[data-id]').dataset.id===modalOrigin?.id)
        ?.focus({preventScroll:true});
    }
    modalOrigin = undefined;
    modalProgressChanged = false;
  };
  function showReport() {
    const images = new Set(questions.flatMap(q=>[...(q.originalImages||[]),...(notes[q.id]?.passageImages||[]),notes[q.id]?.image].filter(Boolean)));
    app.innerHTML = `<section class="report"><h2>匯入狀態</h2><p>已撰寫詳解 ${questions.filter(q=>notes[q.id]?.explanation).length} / ${questions.length} 題 · 原卷裁圖 ${images.size} 張 · 可能缺圖待查 ${questions.filter(q=>q.possibleImageMissing&&!notes[q.id]?.imageChecked).length} 題</p>
      <p><a class="source-reference" href="pdf-audit.json">PDF 掃查與人工核對紀錄</a></p>
      <table><thead><tr><th>試卷</th><th>題數</th><th>答案配對</th><th>詳解</th><th>題文待核</th><th>可能缺圖待查</th></tr></thead><tbody>
      ${(report.sources||[]).map(s=>{
        const paper = questions.filter(q=>q.sourceFile===s.path);
        return `<tr><td>${html(s.year+' '+s.school+' '+s.subject)}</td><td>${s.parsed}</td><td>${s.answers}</td>
          <td>${paper.filter(q=>notes[q.id]?.explanation).length} / ${s.parsed}</td>
          <td>${paper.filter(q=>q.incomplete).length}</td><td>${paper.filter(q=>q.possibleImageMissing&&!notes[q.id]?.imageChecked).length}</td></tr>`;
      }).join('')}</tbody></table>
      <ul>${(report.excluded||[]).map(x=>`<li>${html(x.path)}：${html(x.reason)}</li>`).join('')}</ul></section>`;
  }
  for (const tab of document.querySelectorAll('.nav')) tab.onclick = () => {
    if (tab.dataset.view === view) return;
    if (exam && !confirm('離開會結束本次未交卷的考試。確定離開？')) return;
    exam = result = null;
    view = tab.dataset.view;
    document.querySelectorAll('.nav').forEach(x => x.classList.toggle('active',x===tab));
    controls.hidden = view !== 'bank';
    ({bank,exam:setup,report:showReport})[view]();
    window.scrollTo(0,0);
  };
  controls.oninput = () => { page = 0; bank(); };
  $('retry-all').onclick = () => {
    commit([{kind:'retry-all'}]);
    drafts.clear();
    bank();
  };
  $('top').onclick = () => window.scrollTo({top:0,behavior:'smooth'});
  bank();
  if (window.addEventListener) cloud = window.ExamProgress.create({guestKey:key,read,knownQuestion:id=>byId.has(id) || examRecordKey.test(id),
    onProgress(next, switched) {
      const old = progress;
      progress = next;
      if (switched) {
        drafts.clear();
        if (dialog.open) dialog.close();
        result = exam = null;
        view = 'bank';
        controls.hidden = false;
        document.querySelectorAll('.nav').forEach(tab=>tab.classList.toggle('active',tab.dataset.view==='bank'));
        bank();
      } else {
        for (const [id,draft] of drafts) {
          if (old[id]?.gradedAnswer !== next[id]?.gradedAnswer && (draft.graded || !draft.choice)) drafts.delete(id);
        }
        if (dialog.open) modalProgressChanged = true;
        else if (view === 'bank' && !document.activeElement?.matches('[data-written]')) bank(true);
        else if (view === 'exam' && $('exam-history')) showExamHistory();
      }
    }
  });
})();

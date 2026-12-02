import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const nodes = new Map();
const node = id => {
  if (!nodes.has(id)) nodes.set(id, {
    value:'', innerHTML:'', classList:{toggle(){}},
    insertAdjacentHTML(){}, setAttribute(){},
    showModal(){ this.open=true; }, close(){ this.open=false; }
  });
  return nodes.get(id);
};
const nav = value => ({...node(value),dataset:{view:value}});
const tabs = ['bank','exam','report'].map(nav);
const db = new Map();
let tick, now = 100000;
const context = vm.createContext({
  window:{scrollTo(){}},
  document:{
    getElementById:node, querySelectorAll:()=>tabs, documentElement:{dataset:{}},
    createElement: () => ({content:{firstElementChild:{querySelectorAll:()=>[]}}})
  },
  localStorage:{getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v)},
  confirm:()=>true, alert:msg=>assert.fail(msg), setInterval:callback=>{tick=callback;},
  Date:{now:()=>now}
});
const entry = fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
for (const [,file] of entry.matchAll(/<script src="([^"]+)"><\/script>/g)) {
  vm.runInContext(fs.readFileSync(new URL('../'+file,import.meta.url),'utf8'),context,{filename:file});
}
const questions = context.window.QUESTION_DATA;
const notes = context.window.QUESTION_NOTES;
const ids = new Set(questions.map(q=>q.id));
assert.equal(questions.filter(q=>q.year==='114'||q.year==='115').length,2400);
assert.equal(questions.length,context.window.IMPORT_REPORT.totals.questions);
const referencedImages = new Set();
for (const q of questions) {
  const note = notes[q.id];
  const options = {...q.options,...note?.options};
  assert(note?.explanation?.trim(),q.id);
  assert(q.sourcePage || note.sourcePage,q.id);
  assert(!q.incomplete || note.transcriptionChecked,q.id);
  assert(!q.possibleImageMissing || note.imageChecked,q.id);
  assert(Object.keys(options).every(letter=>/^[A-E]$/.test(letter)),q.id);
  assert(Object.values(options).every(value=>value.trim()),q.id);
  if (q.type==='written') {
    assert(q.section && q.stem.trim() && !q.answer && Object.keys(options).length===0,q.id);
  } else {
    assert(q.answer && [...q.answer].every(letter=>Object.hasOwn(options,letter)),q.id);
  }
  for (const value of Object.values(options)) {
    assert.doesNotMatch(value,/考試科目|國文科試題|如有缺頁|背面有試題|本科目不可以使用|\bPassage\s+[A-Z0-9]\b|Reading Comprehension:|為題組.{0,6}閱[讀讀]/i,q.id);
  }
  for (const imagePath of [...(q.originalImages ?? []),...(note.passageImages ?? []),...(note.image ? [note.image] : [])]) {
    referencedImages.add(imagePath);
    assert(fs.existsSync(new URL('../'+imagePath,import.meta.url)),q.id);
  }
  for (const link of note.related ?? q.related ?? []) assert(ids.has(link.id),q.id);
}
assert(referencedImages.size>=329);
const private111English = questions.filter(q=>q.id.startsWith('111-私醫-英文-'));
assert.equal(private111English.length,50);
assert.equal(private111English.map(q=>q.answer).join(''), 'AADACCBDDADBDBBDACACADCBDCADABCABCDABCDDBCADDBDCDA');
assert.equal(new Set(private111English.map(q=>q.passage).filter(Boolean)).size,6);
assert.equal(private111English[39].options.D,'Ancient Mesopotamia buildings could only be recovered from the historical records and remains.');
assert.equal(private111English[44].options.D,'It fails to address the complex relations between polar bears and global warming.');
assert.equal(private111English[44].sourcePage,8);
assert(private111English.slice(20,35).every(q=>q.passage.includes(`__${q.number}__`)));
assert(notes['111-私醫-英文-011'].related.some(r=>r.id==='114-高醫-英文-024'));
assert(notes['114-高醫-英文-024'].related.some(r=>r.id==='111-私醫-英文-011'));
const private111Biology = questions.filter(q=>q.id.startsWith('111-私醫-生物-'));
assert.equal(private111Biology.length,50);
assert.equal(private111Biology.map(q=>q.answer).join(''),
  ['ACDBDDCACD','CADBADDACC','DADABCDDCA','BACBACBABC','ABAADCDBBC'].join(''));
assert.match(private111Biology[33].options.D,/3′-poly\(A\) tail/);
assert.equal(Object.keys(private111Biology[33].options).join(''),'ABCD');
assert.match(notes['111-私醫-生物-037'].answerNote,/S 期內查核點/);
assert(notes['115-中國醫-生物-017'].related.some(r=>r.id==='111-私醫-生物-049'));
const private111Chemistry = questions.filter(q=>q.id.startsWith('111-私醫-化學-'));
assert.equal(private111Chemistry.length,50);
assert.equal(private111Chemistry.map(q=>q.answer).join(''),
  ['DDACBCCABA','BAADDACBDB','DBDADBBBCC','BDACCCABAB','BDCDDCCCAA'].join(''));
assert.deepEqual(Array.from(private111Chemistry.filter(q=>q.originalImages?.length),q=>q.number),[8,20,22,28,34,46]);
assert.match(private111Chemistry[43].stem,/⁵³₂₃V/);
assert.match(notes['111-私醫-化學-042'].answerNote,/176\.12/);
const private111Chinese = questions.filter(q=>q.id.startsWith('111-私醫-國文-'));
assert.equal(private111Chinese.length,50);
assert.equal(private111Chinese.map(q=>q.answer).join(''),
  ['DCDADBDCDB','CABCADBAAC','ADADBCCCAD','BABDABCADD','ABCBCDBCCB'].join(''));
assert.equal(new Set(private111Chinese.map(q=>q.passage).filter(Boolean)).size,13);
assert.equal(private111Chinese[35].passage,private111Chinese[36].passage);
assert.equal(private111Chinese[40].passage,private111Chinese[42].passage);
assert.match(private111Chinese[30].passage,/低迴在今晨\n昨夜的雨/);
assert.match(notes['111-私醫-國文-001'].answerNote,/模棱兩可/);
const isu111English = questions.filter(q=>q.id.startsWith('111-義守-英文-'));
assert.equal(isu111English.length,41);
assert.equal(isu111English.slice(0,40).map(q=>q.answer).join(''),
  ['BBBACADDDD','CDBCDDDDBC','DCABDABCDD','CCBDDCABBD'].join(''));
assert.equal(new Set(isu111English.map(q=>q.passage).filter(Boolean)).size,4);
assert.match(isu111English[25].passage,/__29__.*caught off guard since.*__30__/);
assert.match(notes['111-義守-英文-031'].answerNote,/首次描述/);
assert.equal(isu111English[40].type,'written');
assert.equal(isu111English[40].sourcePage,5);
assert.match(isu111English[40].stem,/at least 250 words in English/);
assert(notes[isu111English[40].id].explanation.split('練習範文')[1].trim().split(/\s+/).length>=250);
const isu111Biology = questions.filter(q=>q.id.startsWith('111-義守-生物-'));
assert.equal(isu111Biology.length,50);
assert.equal(isu111Biology.map(q=>q.answer).join(''),['CBABDABBDB','AABCDCAABD','CABDDDAABB','DCDACBADAC','ACCAABBDBD'].join(''));
assert.equal(isu111Biology[11].options.D,'以上皆是');
assert.equal(isu111Biology[34].options.D,'海綿(sponge)');
assert.equal(isu111Biology[43].options.C,'1 μm');
assert.match(notes['111-義守-生物-046'].answerNote,/雙合體/);
const isu111Chemistry = questions.filter(q=>q.id.startsWith('111-義守-化學-'));
assert.equal(isu111Chemistry.length,50);
assert.equal(isu111Chemistry.map(q=>q.answer).join(''),'CACBDDCDDDABBCDBCDCDCDCACBDACCACABDCBDCCBDCDBDDBCC');
assert.equal(isu111Chemistry.filter(q=>q.originalImages?.length).length,22);
assert.match(isu111Chemistry[21].stem,/24\.3 g\/mole/);
assert.match(isu111Chemistry[22].stem,/23\.68/);
assert.match(isu111Chemistry[23].stem,/⁵⁶Fe³⁺/);
assert.match(isu111Chemistry[36].options.B,/NBS.*NaOMe.*NH₃/);
const isu111Chinese = questions.filter(q=>q.id.startsWith('111-義守-國文-'));
assert.equal(isu111Chinese.length,50);
assert.equal(isu111Chinese.map(q=>q.answer).join(''), 'DBABCBACCADDCBDBCDBBACDACCBBDCBABCCBDBCBACBADABBCD');
assert.equal(new Set(isu111Chinese.map(q=>q.passage).filter(Boolean)).size,8);
assert.match(isu111Chinese[35].passage,/陳校長振遠□□：\n\n本校/);
assert.match(isu111Chinese[42].passage,/世之所謂賢士.*\n[\s\S]*丘之所以/);
assert.equal(isu111Chinese[42].passage,isu111Chinese[44].passage);
const cmu111English = questions.filter(q=>q.id.startsWith('111-中國醫-英文-'));
assert.equal(cmu111English.length,50);
assert.equal(cmu111English.map(q=>q.answer).join(''),'ABDACABCCDAACCDBDBCBAABDBACDDACBBADABDDCCACDDCBDAD');
assert(cmu111English.every(q=>q.answerPage===3 && q.pdfLayoutChecked && Object.keys(q.options).join('')==='ABCD'));
assert.equal(new Set(cmu111English.map(q=>q.passage).filter(Boolean)).size,4);
assert(cmu111English.slice(20,40).every(q=>q.passage.includes(`__${q.number}__`)));
assert.equal(cmu111English[40].options.C,'A Review of Two Reading Pedagogical Practices');
assert.equal(cmu111English[49].options.D,'It’s time to give our sense of smell the recognition it deserves.');
assert.match(cmu111English[49].passage,/your favorite uncle who wears the same scent/);
const cmu111Biology = questions.filter(q=>q.id.startsWith('111-中國醫-生物-'));
assert.equal(cmu111Biology.length,50);
assert.equal(cmu111Biology.map(q=>q.answer).join(''),'ABCCBDCBAACDBDCDCCADBABBDAACDCCDAABBBCDDAADBDACDBB');
assert(cmu111Biology.every(q=>q.answerPage===4 && q.pdfLayoutChecked && Object.keys(q.options).join('')==='ABCD'));
assert.equal(cmu111Biology[32].originalImages[0],cmu111Biology[33].originalImages[0]);
assert.match(cmu111Biology[47].passage,/1,000,000 名新生兒中有 81 名/);
assert.match(notes[cmu111Biology[47].id].explanation,/0\.00892/);
const cmu111Chemistry = questions.filter(q=>q.id.startsWith('111-中國醫-化學-'));
assert.equal(cmu111Chemistry.length,50);
assert.equal(cmu111Chemistry.map(q=>q.answer).join(''),'CBDCACCBCADCBCDACBDBBAADACDBDDAADBCDBAADACBDBABACD');
assert.equal(cmu111Chemistry.filter(q=>q.originalImages?.length).length,26);
assert.match(cmu111Chemistry[2].stem,/\[Co\(en\)₂Cl₂\]⁺/);
assert.match(cmu111Chemistry[11].stem,/C₅H₁₂.*C₆H₁₄/);
assert(cmu111Chemistry.slice(48).every(q=>q.sourcePage===10 && q.originalImages?.length===1 && q.answerPage===2));
assert.match(notes[cmu111Chemistry[8].id].answerNote,/−108\.7 kJ\/mol/);
const cmu111Chinese = questions.filter(q=>q.id.startsWith('111-中國醫-國文-'));
assert.equal(cmu111Chinese.length,50);
assert.equal(cmu111Chinese.map(q=>q.answer).join(''),'AACCAABCBBCDDCCBDDABDCDDBBACCAAABCDCBBCABDDDAADDAB');
assert.equal(new Set(cmu111Chinese.map(q=>q.passage).filter(Boolean)).size,19);
assert.equal(cmu111Chinese[45].passage,cmu111Chinese[47].passage);
assert.match(cmu111Chinese[45].passage,/鄭國名醫.*特以診脈為名耳/);
assert.doesNotMatch(cmu111Chinese[44].options.D,/鄭國名醫/);
assert.match(cmu111Chinese[34].passage,/\n甲、.*\n乙、.*\n丙、.*\n丁、/);
assert.match(cmu111Chinese[36].passage,/蘼弱繁蕪/);
assert.equal(cmu111Chinese[37].options.B,'佩索亞想像自己在上帝眼中，可能如蒼蠅般緲小與無常');
assert.match(cmu111Chinese[38].passage,/冰冷的速度/);
assert(cmu111Chinese.every(q=>q.answerPage===1 && q.pdfLayoutChecked && !q.originalImages));
const tcu111English = questions.filter(q=>q.id.startsWith('111-慈濟-英文-'));
assert.equal(tcu111English.length,50);
assert.equal(tcu111English.map(q=>q.answer).join(''),'AABADDCCBCBDCDACBDADABBADBCDACBDCCAADCBBBCCADABADC');
assert.equal(new Set(tcu111English.map(q=>q.passage).filter(Boolean)).size,7);
assert(tcu111English.slice(0,15).every(q=>q.stem.includes('_____')));
assert(tcu111English.slice(15,30).every(q=>q.passage.includes('__'+q.number+'__')));
assert.match(tcu111English[33].passage,/military operations\.\n\nNot limited to military purposes/);
assert.equal(tcu111English[33].passage.split('\n\n').length,6);
assert.equal(tcu111English[46].options.C,'healthcare problems');
assert.equal(tcu111English[46].options.D,'economic recession');
assert.match(tcu111English[48].options.D,/comparable to that of global recession/);
assert(tcu111English.every(q=>q.answerPage===3 && q.pdfLayoutChecked && !q.originalImages));
const tcu111Biology = questions.filter(q=>q.id.startsWith('111-慈濟-生物-'));
assert.equal(tcu111Biology.length,50);
assert.equal(tcu111Biology.map(q=>q.answer).join(''),'DBACDBACBACDAACCCDBABDBBCDABDBAACCDDBBDBBDACADDCAC');
assert(tcu111Biology.every(q=>q.answerPage===4 && q.pdfLayoutChecked && !q.originalImages));
assert.match(tcu111Biology[41].options.B,/C₄/);
assert.match(tcu111Biology[37].stem,/amniotic egg\)；v\.頭部/);
assert.match(tcu111Biology[49].options.C,/5′→3′/);
assert.match(notes[tcu111Biology[35].id].answerNote,/X 連鎖/);
const tcu111Chemistry = questions.filter(q=>q.id.startsWith('111-慈濟-化學-'));
assert.equal(tcu111Chemistry.length,50);
assert.equal(tcu111Chemistry.map(q=>q.answer).join(''),'ACBDDCCABBADCDDBADCBCDABBDDCDDACBACBADCADCBACACABB');
assert.equal(tcu111Chemistry.filter(q=>q.originalImages?.length).length,11);
assert.equal(tcu111Chemistry.flatMap(q=>q.originalImages??[]).length,13);
assert.match(tcu111Chemistry[22].stem,/NO₂\(g\) \+ O\(g\) → NO\(g\) \+ O₂\(g\)/);
assert.equal(tcu111Chemistry[36].options.A,'[HI]²/[H₂]');
assert.equal(tcu111Chemistry[40].options.D,'3h²/(8mL²)');
assert.match(notes[tcu111Chemistry[47].id].answerNote,/−693\.6/);
for (const q of [cmu111English[41],cmu111English[43]]) {
  const [[start,end]] = q.stemUnderlines;
  assert.equal(q.stem.slice(start,end),'not');
}
assert.equal(questions.find(q=>q.id==='114-高醫-生物-065').originalImages[0],'assets/kmu114-bio-65.png');
assert.equal(questions.find(q=>q.id==='114-高醫-化學-018').originalImages[0],'assets/kmu114-chem-18.png');
for (const [prefix,count] of [['115-中興-生物-',75],['114-高醫-生物-',90],['115-中興-英文-',50]]) {
  const paper = questions.filter(q=>q.id.startsWith(prefix));
  assert.equal(paper.length,count);
  for (const q of paper) {
    assert(notes[q.id]?.explanation, q.id);
    assert.match(notes[q.id].explanation, new RegExp(`^(?:官方答案 |原卷答案 )?${q.answer}`), q.id);
  }
}
for (const [prefix,count] of [['114-高醫-化學-',90],['114-中興-英文-',50],['114-中興-生物-',70]]) {
  const paper = questions.filter(q=>q.id.startsWith(prefix));
  assert.equal(paper.length,count);
  for (const q of paper) {
    assert(notes[q.id]?.explanation,q.id);
    assert.match(notes[q.id].explanation,new RegExp(`^(?:官方答案 )?${q.answer}`),q.id);
  }
}
assert.equal(questions.filter(q=>q.id.startsWith('114-中興-化學-')).length,45);
assert.equal(questions.filter(q=>q.id.startsWith('114-中興-化學-')&&q.multiple).length,5);
assert.equal(questions.find(q=>q.id==='114-中國醫-英文-040').options.D,
  'Computerized health records and treatment summaries are widely used.');
assert.match(questions.find(q=>q.id==='114-中國醫-英文-041').passage,/zero-sum thinking/);
const cmuEnglish = questions.filter(q=>q.id.startsWith('114-中國醫-英文-'));
const cmu115English = questions.filter(q=>q.id.startsWith('115-中國醫-英文-'));
assert.equal(cmu115English.map(q=>q.answer).join(''),['DBCACBADBA','ADBCACDADB','CBDADADBCB','BDCACDABCB','DACCBABCDC'].join(''));
assert.equal(new Set(cmu115English.map(q=>q.passage).filter(Boolean)).size,8);
assert.equal(cmu115English[9].options.D,'verbose');
assert.equal(cmu115English[29].options.D,'on');
for (const q of cmu115English) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing && !q.originalImages?.length,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=11,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  if (q.number>=11 && q.number<=30) assert.match(q.passage,new RegExp(`__${q.number}__`),q.id);
}
assert.match(cmu115English[23].passage,/__24__-intensive/);
assert.match(cmu115English[41].stem,/_____\.$/);
assert.match(cmu115English[46].stem,/_____\.$/);
assert.match(notes['115-中國醫-英文-044'].answerNote,/A.*也未明說/);
const cmu115Chinese = questions.filter(q=>q.id.startsWith('115-中國醫-國文-'));
assert.equal(cmu115Chinese.map(q=>q.answer).join(''),['BCADBACDDA','CBACCBDABC','ADDBCBADBC','CDBCDBCADB','AACDAACDBA'].join(''));
assert.equal(new Set(cmu115Chinese.map(q=>q.passage).filter(Boolean)).size,9);
for (const q of cmu115Chinese) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing && !q.originalImages?.length,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=9,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
}
assert.equal(cmu115Chinese[10].options.C,'晚上11至凌晨1點');
assert.match(cmu115Chinese[36].stem,/\n\(甲\).*\n\(乙\).*\n\(丙\).*\n\(丁\)/);
assert.equal(cmu115Chinese[37].passage.match(/□□/g).length,3);
assert.match(cmu115Chinese[42].passage,/\n\n\(乙\)/);
assert.match(notes['115-中國醫-國文-035'].answerNote,/蓋倫著作.*闡釋/);
const kmu115Biology = questions.filter(q=>q.id.startsWith('115-高醫-生物-'));
assert.equal(kmu115Biology.map(q=>q.answer).join(''),['ADBCAEBDCA','ECBCDADBAE','BCDADCBECE','DAEBAEDACA','CEDEADBDEB','ABECBDCBEC','CBCADBAECB','DAEDECEBDA','CEABCABDBC'].join(''));
for (const q of kmu115Biology) {
  assert.equal(Object.keys(q.options).join(''),'ABCDE',q.id);
  assert(Object.values(q.options).every(value=>value.trim()&&!value.includes('Choose one best answer')),q.id);
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing && !q.originalImages?.length,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=18,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
}
assert.match(kmu115Biology[14].options.E,/poly\(A\) tail/);
assert.equal(kmu115Biology[23].options.A,'TPP, lipoic acid, and NAD⁺');
assert.doesNotMatch(kmu115Biology[23].stem,/TPP/);
assert.equal(kmu115Biology[29].options.E,'Dopamine');
assert.match(kmu115Biology[53].stem,/black fur \(B\)/);
assert.equal(kmu115Biology[53].options.B,'1/8');
assert.match(kmu115Biology[69].stem,/① Gᵢ protein.*⑤ G_gust protein/);
assert.match(notes['115-高醫-生物-030'].answerNote,/5-HT₂A/);
const kmu115Editing = questions.filter(q=>q.id.startsWith('115-高醫-英文-')&&q.number>=25&&q.number<=30);
assert.equal(kmu115Editing.map(q=>q.answer).join(''),'BEDCBD');
assert.equal(kmu115Editing[0].options.E,'to submit');
for (const q of kmu115Editing.slice(1)) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.deepEqual(Array.from(q.stemUnderlines,([start,end])=>q.stem.slice(start,end)),Object.values(q.options),q.id);
}
const kmu115English = questions.filter(q=>q.id.startsWith('115-高醫-英文-'));
assert.equal(kmu115English.map(q=>q.answer).join(''),'CACBECCDDCCDCDBADBCABBADBEDCBDAEDCEBCEAAAEEACBBEAD');
assert.equal(new Set(kmu115English.map(q=>q.passage).filter(Boolean)).size,4);
assert.equal(kmu115English[9].options.E,'volatile');
assert.equal(kmu115English[19].options.E,'scorched');
for (const q of kmu115English) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=11,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
}
assert.match(kmu115English[30].passage,/objects\.\n\nAccess to bodies/);
assert.match(kmu115English[40].passage,/entirely\.\n\nExperts have identified/);
const kmu114English = questions.filter(q=>q.id.startsWith('114-高醫-英文-'));
assert.equal(kmu114English.map(q=>q.answer).join(''),['EEEDEBCDDA','ABBBEDCCCD','DECABEAEAC','ECDAAADCBC','BEDEDBBACB'].join(''));
assert.equal(new Set(kmu114English.map(q=>q.passage).filter(Boolean)).size,4);
assert.equal(kmu114English[9].options.E,'supplants');
assert.equal(kmu114English[19].options.E,'untrammeled');
assert.equal(kmu114English[24].options.E,'Never having before');
for (const q of kmu114English) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=11,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  if (q.number<=10) assert.equal(q.stemUnderlines.length,1,q.id);
  if (q.number>=26 && q.number<=30) {
    assert.equal(Array.from(q.stemUnderlines,([,,label])=>label).join(''),'ABCDE',q.id);
    assert.deepEqual(Array.from(q.stemUnderlines,([start,end])=>q.stem.slice(start,end)),Object.values(q.options),q.id);
  }
}
assert.match(kmu114English[31].passage,/\[3\] -\n\nTo ensure/);
assert.match(kmu114English[45].passage,/COVID-19/);
const tcu114English = questions.filter(q=>q.id.startsWith('114-慈濟-英文-'));
assert.equal(tcu114English.map(q=>q.answer).join(''),['ACDDBBABDC','ADCBBACBAD','ADDBCDACBA','BABCDBACDC','CDCABDBACC'].join(''));
assert.equal(new Set(tcu114English.map(q=>q.passage).filter(Boolean)).size,7);
for (const q of tcu114English) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  if (q.number>=16 && q.number<=30) assert.match(q.passage,new RegExp(`__${q.number}__`),q.id);
}
assert.match(tcu114English[30].passage,/indoors\.\n\nMuch like depression today/);
assert.match(tcu114English[34].passage,/little choice but to turn to an asylum\.$/);
assert.doesNotMatch(tcu114English[30].passage,/\(B\) uncultured|英文科試題/);
const tcu115English = questions.filter(q=>q.id.startsWith('115-慈濟-英文-'));
assert.equal(tcu115English.map(q=>q.answer).join(''),['CACDABACDB','CDDBADBACD','ABDBBDBCCA','CABDABADDA','ABCDCBCDBA'].join(''));
assert.equal(new Set(tcu115English.map(q=>q.passage).filter(Boolean)).size,7);
for (const q of tcu115English) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=9,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  if (q.number>=16 && q.number<=30) assert.match(q.passage,new RegExp(`__${q.number}__`),q.id);
}
assert.match(tcu115English[34].passage,/__35__, the debate surrounding modern mindfulness/);
assert.doesNotMatch(tcu115English[34].passage,/英文科試題|本試題/);
assert.match(notes['115-慈濟-英文-037'].answerNote,/依文章應選 C/);
const private114English = questions.filter(q=>q.id.startsWith('114-私醫-英文-'));
assert.equal(private114English.map(q=>q.answer).join(''),'DDDACADCCAABBDCDACBBBDCBAABDBDDBDACCABBCBDACDCCCBB');
assert.equal(new Set(private114English.map(q=>q.passage).filter(Boolean)).size,6);
assert.equal(private114English[9].options.D,'resignation');
for (const q of private114English) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  if (q.number>=21 && q.number<=35) assert.match(q.passage,new RegExp(`__${q.number}__`),q.id);
}
assert.equal(private114English[40].passage.match(/^• /gm).length,6);
assert.match(private114English[35].passage,/last known location/);
const private115English = questions.filter(q=>q.id.startsWith('115-私醫-英文-'));
assert.equal(private115English.map(q=>q.answer).join(''),'DABDADDBDACABCBCDBBBBAACAACBDCABCDBCCBCDCDBBCBCDCB');
assert.equal(new Set(private115English.map(q=>q.passage).filter(Boolean)).size,6);
assert.equal(private115English[9].options.D,'manipulation');
for (const q of private115English) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  if (q.number>=21 && q.number<=35) assert.match(q.passage,new RegExp(`__${q.number}__`),q.id);
}
assert.match(private115English[45].passage,/neural housekeeping/);
assert.equal(private115English[47].options.D,'Decreased activity in the brain region');
const isu114English = questions.filter(q=>q.id.startsWith('114-義守-英文-'));
assert.equal(isu114English.map(q=>q.answer).join(''),['ADCDABAABC','AAABCDDADC','CBAACCDDAC','CDAABDCBCA','BCBCCBBBCB'].join(''));
assert.equal(new Set(isu114English.map(q=>q.passage).filter(Boolean)).size,5);
assert.equal(isu114English[14].options.D,'inflectional');
for (const q of isu114English) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=1 && q.sourcePage<=8,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  if (q.number<=25) assert.match(q.stem,/____/,q.id);
  if (q.number>=26 && q.number<=35) assert.match(q.passage,new RegExp(`__${q.number}__`),q.id);
  assert.doesNotMatch(q.passage??'',/考試科目|本試題必須|背面有試題/,q.id);
}
assert.match(isu114English[35].passage,/affect meaning\. Interestingly/);
assert.match(isu114English[45].passage,/within six months, he said\.\n\nThe ministry is not stalling/);
const isu115English = questions.filter(q=>q.id.startsWith('115-義守-英文-'));
assert.equal(isu115English.map(q=>q.answer).join(''),['AACBBACDAD','CBDABCBACB','DCABAADCAB','BDACDCADBB','CDCDCCCBBC'].join(''));
assert.equal(new Set(isu115English.map(q=>q.passage).filter(Boolean)).size,5);
for (const q of isu115English) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=1 && q.sourcePage<=7,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}。`),q.id);
  if (q.number<=25 && q.number!==18 && q.number!==19) assert.match(q.stem,/____/,q.id);
  if (q.number>=26 && q.number<=40) assert.match(q.passage,new RegExp(`__${q.number}__`),q.id);
  assert.doesNotMatch([q.passage??'',...Object.values(q.options)].join(' '),/考試科目|本試題必須|背面有試題|\b\d\/7\b/,q.id);
}
assert.match(isu115English[40].passage,/grow old gracefully\.\n\nHowever/);
assert.match(isu115English[45].passage,/attitudes toward women\.$/);
for (const [id,answer] of [
  ['114-慈濟-國文-010','B'],['114-私醫-國文-009','B'],['114-私醫-國文-010','A'],['114-私醫-國文-015','D'],
  ['114-義守-國文-001','B'],['114-義守-國文-050','C'],['115-私醫-國文-002','B'],['115-私醫-國文-020','A'],
  ['115-私醫-國文-021','D'],['115-私醫-國文-022','D'],['115-義守-國文-005','C']
]) {
  const q = questions.find(item=>item.id===id);
  assert.equal(q.answer,answer,id);
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,id);
  assert(Object.values(q.options).length===4 && Object.values(q.options).every(Boolean),id);
  assert.match(notes[id].explanation,new RegExp(`^${answer}`),id);
}
assert.equal(questions.find(q=>q.id==='114-義守-國文-050').originalImages[0],'assets/isu114-zh-50.png');
assert.equal(cmuEnglish.length,50);
assert.equal(cmuEnglish.map(q=>q.answer).join(''),'BDBDCBCAACCADDBADBCABDAACDCBCADCADBCDBCABABDBCBADC');
assert.equal(cmuEnglish[24].options.D,'Centrally');
for (const q of cmuEnglish) {
  assert.match(notes[q.id]?.explanation ?? '',new RegExp(`^(?:官方答案 |原卷答案 )?${q.answer}`),q.id);
  assert.doesNotMatch(q.passage ?? '',/學年度學士後中醫學系入學招生考試/,q.id);
}
const cmuChinese = questions.filter(q=>q.id.startsWith('114-中國醫-國文-'));
assert.equal(cmuChinese.length,50);
assert.equal(cmuChinese.map(q=>q.answer).join(''),'CADBCADDADDBADACBABCDCACBCCCDBBDCAADAACBDBDCBDDACA');
for (const q of cmuChinese) {
  assert(!Object.values(q.options).some(text=>/※閱讀下列/.test(text)),q.id);
  assert.match(notes[q.id]?.explanation ?? '',new RegExp(`^${q.answer}`),q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
}
assert.equal(cmuChinese.filter(q=>q.passage).length,20);
assert.match(cmuChinese[49].passage,/雨季，消逝的金烏/);
assert.equal(cmuChinese[47].originalImages[0],'assets/cmu114-chinese-48.png');
assert.match(cmuChinese[49].passage,/最強的靈感\n在詩裡/);
assert.match(notes['114-中國醫-國文-016'].answerNote,/虛佐以待/);
for (const q of cmuChinese.filter(q=>notes[q.id].related?.length)) {
  const [target] = notes[q.id].related;
  const other = questions.find(item=>item.id===target.id);
  assert.match(notes[target.id].explanation,new RegExp(`^${other.answer}`),target.id);
  assert(notes[target.id].related.some(link=>link.id===q.id),target.id);
}
const cmuChemistry = questions.filter(q=>q.id.startsWith('114-中國醫-化學-'));
assert.equal(cmuChemistry.map(q=>q.answer).join(''),['ABCDCBDAAD','ABDDBBCADB','ACCCBCBADC','BCAABBBDCA','ACBADDDACD'].join(''));
for (const q of cmuChemistry) {
  assert.match(notes[q.id]?.explanation ?? '',new RegExp(`^${q.answer}`),q.id);
  assert(!q.possibleImageMissing && !q.incomplete,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(Object.values(q.options).every(text=>text.trim()),q.id);
}
assert.equal(cmuChemistry.filter(q=>q.originalImages?.length).map(q=>q.number).join(','),'1,3,5,6,7,8,9,11,12,16,17,18,19,21,23,24,25');
assert.match(notes['114-中國醫-化學-038'].answerNote,/C（鋁）/);
const cmu115Chemistry = questions.filter(q=>q.id.startsWith('115-中國醫-化學-'));
assert.equal(cmu115Chemistry.map(q=>q.answer).join(''),['BBACDBADBD','DDDAABBACC','AACCCBDBAB','DCCABDCBDA','BCDACCADBA'].join(''));
assert.equal(new Set(cmu115Chemistry.flatMap(q=>q.originalImages ?? [])).size,21);
for (const q of cmu115Chemistry) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.possibleImageMissing && !q.incomplete,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(Object.values(q.options).every(text=>text.trim()),q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
}
assert.match(notes['115-中國醫-化學-005'].answerNote,/結構 C 應為 R/);
assert.match(notes['115-中國醫-化學-049'].answerNote,/1\.56 V.*鋅流向銀/);
const kmu115Chemistry = questions.filter(q=>q.id.startsWith('115-高醫-化學-'));
assert.equal(kmu115Chemistry.map(q=>q.answer).join(''),['CCEBAADDCBDEDDBEEADB','DCDBCBEBDABEEADBCEBA','DABDCBBDBEAEBCCDDCBA','BCCDAECDAEBDBBEBAACD','CBDCACDABB'].join(''));
assert.equal(kmu115Chemistry.filter(q=>q.originalImages?.length).map(q=>q.number).join(','),'2,5,17,29,30,32,34,42,45,48,52,53,56,61,62,64,66,70,71,72,73,77,79,81,82,85,86');
for (const q of kmu115Chemistry) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  const options = {...q.options,...notes[q.id].options};
  assert.equal(Object.keys(options).sort().join(''),'ABCDE',q.id);
  assert(Object.values(options).every(text=>text.trim()),q.id);
  assert(!q.possibleImageMissing && !q.incomplete,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=16,q.id);
}
assert.match(notes['115-高醫-化學-032'].answerNote,/共轉/);
const private115Chemistry = questions.filter(q=>q.id.startsWith('115-私醫-化學-'));
assert.equal(private115Chemistry.map(q=>q.answer).join(''),['BCADCABADB','DDADBBCBBB','ACABDBBABC','BCCCDCBDAB','DADCDBCABD'].join(''));
assert.equal(private115Chemistry.filter(q=>q.originalImages?.length).map(q=>q.number).join(','),'13,19,22,27,43');
for (const q of private115Chemistry) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  const options = {...q.options,...notes[q.id].options};
  assert.equal(Object.keys(options).sort().join(''),'ABCD',q.id);
  assert(Object.values(options).every(text=>text.trim()),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=9,q.id);
}
assert.match(notes['115-私醫-化學-003'].answerNote,/0\.6903/);
assert.match(notes['115-私醫-化學-008'].answerNote,/NO₂ 過量.*答案為 D/);
assert.match(notes['115-私醫-化學-046'].answerNote,/沒有醯胺基/);
const tcu115Chemistry = questions.filter(q=>q.id.startsWith('115-慈濟-化學-'));
assert.equal(tcu115Chemistry.map(q=>q.answer).join(''),['BACBCBACBC','CDAACBCABD','ABAABADBCC','BAADACBADB','CCBBCBDABD'].join(''));
assert.equal(tcu115Chemistry.flatMap(q=>q.originalImages||[]).length,19);
for (const q of tcu115Chemistry) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(Object.values({...q.options,...notes[q.id].options}).every(value=>value.trim()),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=9,q.id);
}
assert.match(notes['115-慈濟-化學-006'].answerNote,/較符合 D/);
assert.match(notes['115-慈濟-化學-012'].answerNote,/較符合 B/);
assert.match(notes['115-慈濟-化學-019'].answerNote,/KCl 的 A/);
const tcu114Chemistry = questions.filter(q=>q.id.startsWith('114-慈濟-化學-'));
assert.equal(tcu114Chemistry.map(q=>q.answer).join(''),['CDACBCDADC','ABDCABCDCD','BCDDACCDAB','ADDBBACBBA','DAABAADBBD'].join(''));
assert.equal(tcu114Chemistry.flatMap(q=>q.originalImages||[]).length,18);
for (const q of tcu114Chemistry) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(Object.values({...q.options,...notes[q.id].options}).every(value=>value.trim()),q.id);
  assert(!q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=8,q.id);
}
assert.doesNotMatch(notes['114-慈濟-化學-001'].options.D,/已知/);
assert.doesNotMatch(notes['114-慈濟-化學-014'].options.D,/異構/);
assert.match(notes['114-慈濟-化學-047'].answerNote,/支持 A/);
const isu114Chemistry = questions.filter(q=>q.id.startsWith('114-義守-化學-'));
assert.equal(isu114Chemistry.map(q=>q.answer).join(''),['CCACCABABC','ACBAAACADC','BBCBCCDBAB','BDCCCDABBB','BCCBBBCCBC'].join(''));
assert.equal(isu114Chemistry.flatMap(q=>q.originalImages||[]).length,12);
for (const q of isu114Chemistry) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(q.stem.trim() && !q.incomplete && !q.possibleImageMissing,q.id);
  assert(Object.values({...q.options,...notes[q.id].options}).every(value=>value.trim()),q.id);
  assert(q.sourcePage>=1 && q.sourcePage<=8,q.id);
}
assert.match(notes['114-義守-化學-043'].answerNote,/勢壘/);
const isu115Chemistry = questions.filter(q=>q.id.startsWith('115-義守-化學-'));
assert.equal(isu115Chemistry.map(q=>q.answer).join(''),['DBBCADBBBA','BBBAAACDAA','BCABDABCDC','DBDBAADCBA','DACDBDBBCB'].join(''));
assert.equal(isu115Chemistry.flatMap(q=>q.originalImages||[]).length,13);
for (const q of isu115Chemistry) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(q.stem.trim() && !q.incomplete && !q.possibleImageMissing,q.id);
  assert(Object.values({...q.options,...notes[q.id].options}).every(value=>value.trim()),q.id);
  assert(q.sourcePage>=1 && q.sourcePage<=7,q.id);
}
assert.match(notes['115-義守-化學-003'].stem,/9 g 葡萄糖與 35 g 水/);
assert.doesNotMatch(isu115Chemistry[2].options.D,/電解池/);
assert.doesNotMatch(isu115Chemistry[7].options.D,/戊烯/);
assert.match(notes['115-義守-化學-029'].answerNote,/應選 C/);
const private114Chemistry = questions.filter(q=>q.id.startsWith('114-私醫-化學-'));
assert.equal(private114Chemistry.map(q=>q.answer).join(''),['CABBDCACDD','CACCBDCBDC','CCBDAABABC','CADCDAABDB','DBAABADBCD'].join(''));
assert.equal(private114Chemistry.flatMap(q=>q.originalImages||[]).length,8);
for (const q of private114Chemistry) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(q.stem.trim() && !q.incomplete && !q.possibleImageMissing,q.id);
  assert(Object.values({...q.options,...notes[q.id].options}).every(value=>value.trim()),q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=8,q.id);
}
assert.match(notes['114-私醫-化學-009'].answerNote,/Cr 基態/);
assert.match(notes['114-私醫-化學-011'].answerNote,/少了 CaO 的係數 2/);
const private114Biology = questions.filter(q=>q.id.startsWith('114-私醫-生物-'));
assert.equal(private114Biology.map(q=>q.answer).join(''),['ACACBDDACD','CBCCDBAADC','DDCACBDADD','BDABBCADBB','CABCCDBABB'].join(''));
for (const q of private114Biology) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(Object.values({...q.options,...notes[q.id].options}).every(value=>value.trim()),q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=9,q.id);
}
assert.equal(notes['114-私醫-生物-013'].options.C,'Mismatch repair');
assert.match(notes['114-私醫-生物-031'].answerNote,/結合位點上升/);
const private115Biology = questions.filter(q=>q.id.startsWith('115-私醫-生物-'));
assert.equal(private115Biology.map(q=>q.answer).join(''),['ABADABCBAD','ACADACBACB','ABCBDADBCD','BDCBCDADCD','BDCBCBCDCB'].join(''));
for (const q of private115Biology) {
  const options = {...q.options,...notes[q.id].options};
  assert.equal(Object.keys(options).sort().join(''),'ABCD',q.id);
  assert(Object.values(options).every(value=>value.trim()&&!/普通生物學科試題/.test(value)),q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
}
assert.equal(notes['115-私醫-生物-009'].options.A,'厚壁細胞');
assert.match(notes['115-私醫-生物-014'].answerNote,/部分交疊/);
const tcu114Biology = questions.filter(q=>q.id.startsWith('114-慈濟-生物-'));
assert.equal(tcu114Biology.map(q=>q.answer).join(''),['ADADACDDBC','BCBBBDBBCA','CCABADAACC','BADADBADBC','CBCDDBAADA'].join(''));
assert.equal(tcu114Biology.filter(q=>q.originalImages?.length).map(q=>q.number).join(','),'6,12');
for (const q of tcu114Biology) {
  const options = {...q.options,...notes[q.id].options};
  assert.equal(Object.keys(options).sort().join(''),'ABCD',q.id);
  assert(Object.values(options).every(value=>value.trim()),q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=8,q.id);
}
assert.match(notes['114-慈濟-生物-012'].answerNote,/未能與 A 或 B 對上/);
const tcu115Biology = questions.filter(q=>q.id.startsWith('115-慈濟-生物-'));
assert.equal(tcu115Biology.map(q=>q.answer).join(''),['BBBBCBBBDC','BCBDDAABBC','DBACCADCCA','ABDCDACCCD','CDADAAADDA'].join(''));
assert.equal(tcu115Biology.filter(q=>q.originalImages?.length).map(q=>q.number).join(','),'11,12');
for (const q of tcu115Biology) {
  const options = {...q.options,...notes[q.id].options};
  assert.equal(Object.keys(options).sort().join(''),'ABCD',q.id);
  assert(Object.values(options).every(value=>value.trim()),q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=9,q.id);
}
assert.match(notes['115-慈濟-生物-005'].answerNote,/轉錄與轉譯/);
const isu115Biology = questions.filter(q=>q.id.startsWith('115-義守-生物-'));
assert.equal(isu115Biology.map(q=>q.answer).join(''),['DBBCBACBAD','ACBBACDAAC','DBBCCBCDCA','BDDADBCBAD','BACADCADCB'].join(''));
for (const q of isu115Biology) {
  const options = {...q.options,...notes[q.id].options};
  assert.equal(Object.keys(options).sort().join(''),'ABCD',q.id);
  assert(Object.values(options).every(value=>value.trim()),q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=1 && q.sourcePage<=7,q.id);
}
assert.match(notes['115-義守-生物-048'].answerNote,/鈣訊號/);
const isu114Biology = questions.filter(q=>q.id.startsWith('114-義守-生物-'));
assert.equal(isu114Biology.map(q=>q.answer).join(''),['DABDCBDABA','ABCACBCACD','CCCCCBCBCB','DBDBDACBBC','DDCBDACABA'].join(''));
assert.equal(isu114Biology.find(q=>q.number===45).originalImages[0],'assets/isu114-bio-45.png');
for (const q of isu114Biology) {
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=1 && q.sourcePage<=6,q.id);
}
const cmu114Biology = questions.filter(q=>q.id.startsWith('114-中國醫-生物-'));
assert.equal(cmu114Biology.map(q=>q.answer).join(''),['BCADBCDCAD','ADBBBCADCB','BACABAADCA','CCDCDABBBB','ABCADCACDD'].join(''));
assert.equal(cmu114Biology.filter(q=>q.originalImages?.length).map(q=>q.number).join(','),'7,8,17,18,21,23,24,37');
for (const q of cmu114Biology) {
  const options = {...q.options,...notes[q.id].options};
  assert.equal(Object.keys(options).sort().join(''),'ABCD',q.id);
  assert(Object.values(options).every(value=>value.trim()&&!value.includes('題組題')),q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.incomplete && !q.possibleImageMissing,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
}
assert.match(notes['114-中國醫-生物-019'].answerNote,/D 正確/);
assert.match(notes['114-中國醫-生物-034'].answerNote,/應選 B/);
const cmu115Biology = questions.filter(q=>q.id.startsWith('115-中國醫-生物-'));
assert.equal(cmu115Biology.map(q=>q.answer).join(''),['DBDBDADCAA','CDABBCADAC','CBBCCCBDDD','CDDCBAABAC','ADCBCBDAAB'].join(''));
for (const q of cmu115Biology) {
  assert.equal(Object.keys(q.options).sort().join(''),'ABCD',q.id);
  assert(Object.values(q.options).every(value=>value.trim()&&!/題組題|背景說明/.test(value)),q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}`),q.id);
  assert(!q.incomplete && !q.possibleImageMissing && !q.originalImages?.length,q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
}
assert.equal(cmu115Biology[2].options.C,'二氧化碳 CO₂');
assert.equal(cmu115Biology[28].options.D,'過氧化氫酶（Catalase）');
assert.match(cmu115Biology[28].stem,/H₂O₂/);
assert.match(cmu115Biology[29].passage,/cAMP–CRP/);
assert.equal(cmu115Biology[29].passage,cmu115Biology[30].passage);
assert.match(notes['115-中國醫-生物-006'].answerNote,/應選 D/);
for (const q of questions.filter(q=>q.school==='義守')) {
  assert(!Object.values(q.options).some(value=>/考試日期|答案卡上作答|[不不]得攜出試場/.test(value)),q.id);
}
for (const [paper,groups] of [
  ['114-慈濟',4],['114-私醫',17],['114-義守',7],['115-中國醫',9],
  ['115-慈濟',8],['115-私醫',12],['115-義守',8]
]) {
  const items = questions.filter(q=>q.id.startsWith(`${paper}-國文-`));
  assert.equal(new Set(items.map(q=>q.passage).filter(Boolean)).size,groups,paper);
  assert(!items.some(q=>Object.values(q.options).some(value=>/閱[讀讀].{0,40}回答|為題組，閱/.test(value))),paper);
}
const isu115Chinese = questions.filter(q=>q.id.startsWith('115-義守-國文-'));
assert.equal(isu115Chinese.map(q=>q.answer).join(''),['DACBCBADAC','CCDAADBBDB','DBACDBDCCD','CCDBDBAAAB','CACCBDACBC'].join(''));
for (const q of isu115Chinese) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=1 && q.sourcePage<=9,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}。`),q.id);
  assert.doesNotMatch([q.passage??'',...Object.values(q.options)].join(' '),/考試科目|本試題必須|背面有試題|\b\d\/9\b/,q.id);
}
assert.match(isu115Chinese[38].passage,/拙效傳〉。」\n\n家有四鈍僕/);
assert.equal(isu115Chinese[49].passage.split('\n').length,5);
assert.match(isu115Chinese[49].stem,/二句是衍生自哪一首古詩/);
assert.doesNotMatch(isu115Chinese[49].options.D,/9\/9/);
assert.match(notes['115-義守-國文-018'].answerNote,/鈞啟/);
const tcu114Chinese = questions.filter(q=>q.id.startsWith('114-慈濟-國文-'));
assert.equal(tcu114Chinese.map(q=>q.answer).join(''),['DCDBBADABB','ACDCDABCAD','ACCABACDBD','BCADCBCACB','ADBDCCDDBB'].join(''));
for (const q of tcu114Chinese) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=9,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}。`),q.id);
  assert.doesNotMatch([q.passage??'',...Object.values(q.options)].join(' '),/國文科試題|如有缺頁|試題必須/,q.id);
}
assert.match(tcu114Chinese[33].passage,/曰：「吾特需此核作種。」/);
assert.match(tcu114Chinese[36].passage,/老人\n行動笨拙的人呀\n小蘭嶼/);
assert.match(tcu114Chinese[47].stem,/\n戊、檯燈/);
assert.match(notes['114-慈濟-國文-005'].answerNote,/手足無措/);
const private115Chinese = questions.filter(q=>q.id.startsWith('115-私醫-國文-'));
assert.equal(private115Chinese.map(q=>q.answer).join(''),['CBABBDACBD','DCDCBCDBCA','DDBDBDABCB','DBDDAACDAC','ABBACADCBD'].join(''));
for (const q of private115Chinese) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=11,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}。`),q.id);
  assert.doesNotMatch([q.passage??'',...Object.values(q.options)].join(' '),/國文科試題|本試題.{0,10}共11頁/,q.id);
}
assert.match(private115Chinese[30].passage,/忘記。\n\n是的，我經常忘記。\n\n於是/);
assert.match(private115Chinese[39].passage,/西樓。\n\n花自飄零/);
assert.match(private115Chinese[46].passage,/斷雁叫西風。\n\n而今聽雨/);
assert.match(notes['115-私醫-國文-015'].answerNote,/容量/);
const isu114Chinese = questions.filter(q=>q.id.startsWith('114-義守-國文-'));
assert.equal(isu114Chinese.map(q=>q.answer).join(''),['BDADDCDBDC','AADCCBBBAC','ADBCAABDDC','DDBDADCDCD','DBCCABDADC'].join(''));
for (const q of isu114Chinese) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=1 && q.sourcePage<=9,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}。`),q.id);
  assert.doesNotMatch([q.passage??'',...Object.values(q.options)].join(' '),/考試科目|本試題必須|背面有試題/,q.id);
}
assert.match(isu114Chinese[33].stem,/無不 _____！.*樹間 _____ 而下/);
assert.match(isu114Chinese[41].stem,/〈_____鳥居龍藏〉/);
assert.equal(isu114Chinese[43].originalImages[0],'assets/isu114-zh-44.png');
assert.match(isu114Chinese[43].passage,/每類別限投一篇/);
assert.equal(isu114Chinese[44].passage.split('\n').length,10);
const private114Chinese = questions.filter(q=>q.id.startsWith('114-私醫-國文-'));
assert.equal(private114Chinese.map(q=>q.answer).join(''),['ACBAADABBA','AAACDCDABD','CBCCBBDDBB','CCDABCAADC','DCDCDDCBBD'].join(''));
for (const q of private114Chinese) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=11,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}。`),q.id);
  assert.doesNotMatch([q.passage??'',...Object.values(q.options)].join(' '),/國文科試題|本試題.{0,10}共11頁/,q.id);
}
assert.equal(private114Chinese[34].passage.split('\n').length,9);
assert.match(private114Chinese[38].passage,/\n\n\(二\)遭受父母或監護人虐待/);
assert.match(private114Chinese[47].passage,/一個［丙］的體系/);
assert.match(notes['114-私醫-國文-040'].answerNote,/委託/);
const tcu115Chinese = questions.filter(q=>q.id.startsWith('115-慈濟-國文-'));
assert.equal(tcu115Chinese.map(q=>q.answer).join(''),['DADDAAABAB','ADBCDBBCCD','CBDCBDBCCA','DACABDACCB','DABDBDABCB'].join(''));
for (const q of tcu115Chinese) {
  assert(q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=10,q.id);
  assert.match(notes[q.id].explanation,new RegExp(`^${q.answer}。`),q.id);
  assert.doesNotMatch([q.passage??'',...Object.values(q.options)].join(' '),/國文科試題|如有缺頁|試題必須/,q.id);
}
assert.match(tcu115Chinese[0].options.D,/變本加「□」.*聲色俱「□」/);
assert.equal(tcu115Chinese[1].options.D,'他的老公寓在地震中受損需要修茸。');
assert.equal(tcu115Chinese[2].options.D,'肝腦塗地／鋌而走險／富麗堂皇');
assert.equal(tcu115Chinese[4].options.D,'全異');
assert.match(tcu115Chinese[5].options.D,/草枯鷹眼「疾」/);
assert.equal(tcu115Chinese[25].passage.split('\n').length,3);
assert.equal(tcu115Chinese[26].passage.split('\n').length,8);
assert.match(tcu115Chinese[49].stem,/\n戊、一遍一遍又一遍/);
for (const q of questions.filter(q=>q.subject==='英文'&&q.school==='慈濟'&&q.number>=16&&q.number<=30)) {
  assert(!q.incomplete && q.passage && Object.keys(q.options).length===4,q.id);
}
assert.match(notes['115-中興-英文-036'].passage,/__36__/);
assert.match(notes['115-中興-英文-050'].passage,/Vaccines are biological/);
assert.equal(questions.length, ids.size);
const key = 'postbac_exam_progress_v1';
assert.equal(questions.filter(q=>q.id.startsWith('115-中興-化學')).map(q=>q.answer).join(''),
  'BCBDAACABDABDDDDAEDDDBEACADCADBCADEBCAADCCDADEDCDC');
for (const [id,n] of Object.entries(notes)) {
  assert(ids.has(id));
  assert(n.related?.every(r=>ids.has(r.id)) ?? true);
  for (const src of [...(n.image?[n.image]:[]),...(n.passageImages||[])]) assert.equal(fs.readFileSync(new URL('../'+src,import.meta.url)).subarray(1,4).toString(),'PNG');
}
for (const q of questions) for (const src of q.originalImages||[]) {
  assert.equal(fs.readFileSync(new URL('../'+src,import.meta.url)).subarray(1,4).toString(),'PNG');
}
function click(container,id,action,extra) {
  const article = {dataset:{id},replaceWith(next){
    container.replaced=true;
    container.replacement=next;
  }};
  const target = {dataset:{do:action,...extra},closest:()=>article};
  const template = {content:{firstElementChild:{querySelectorAll:()=>[]}}};
  context.document.createElement = () => template;
  container.onclick({target:{closest:()=>target}});
  return template.innerHTML || '';
}
const app=node('app'), popup=node('relatedContent');
const qid='115-中興-化學-003';
click(app,qid,'pick',{option:'A'});
let markup=click(app,qid,'submit');
assert.match(markup,/selected\s+wrong/);
assert.match(markup,/正解/);
assert.match(markup,/答錯/);
assert.doesNotMatch(markup,/Hofmann 消去中/);
assert.match(click(app,qid,'explain'),/Hofmann 消去中/);
const saved=db.get(key);
click(app,qid,'related',{target:'115-中興-化學-031'});
assert(node('relatedDialog').open);
click(popup,'115-中興-化學-031','pick',{option:'A'});
assert.match(click(popup,'115-中興-化學-031','answer'),/原卷答案 <b>B/);
assert.match(click(popup,'115-中興-化學-031','explain'),/硫酸先質子化/);
node('closeRelated').onclick();
assert.equal(db.get(key),saved);
const cmu113English = questions.filter(q=>q.id.startsWith('113-中國醫-英文-'));
assert.equal(cmu113English.map(q=>q.answer).join(''),
  ['DAABCDCBCA','DABCCBCABA','BDACBDBACA','CACBDDBCAD','ADCBCDDADB'].join(''));
assert.equal(new Set(cmu113English.filter(q=>q.passage).map(q=>q.passage)).size,6);
for (const q of cmu113English) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
}
assert.equal(cmu113English[9].options.D,'sedulous');
assert.match(click(app,'113-中國醫-英文-026','answer'),/<mark>__26__<\/mark>.*they portray into whatever priests/s);
const reportingMarkup=click(app,'113-中國醫-英文-047','answer');
assert.match(reportingMarkup,/<u>mandate<\/u>.*safety risks reported to the manufacturer/s);
assert.match(reportingMarkup,/原卷答案 <b>D<\/b>.*既定要求/s);
const cmu113Biology = questions.filter(q=>q.id.startsWith('113-中國醫-生物-'));
assert.equal(cmu113Biology.map(q=>q.answer).join(''),
  ['DBBCACAABB','ABCCABCDCD','CDBABABCCD','CACDDADAAC','BDDCDBBCDA'].join(''));
for (const q of cmu113Biology) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===4 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'(?:。| 是官方答案)'),q.id);
}
assert.equal(cmu113Biology[26].options.D.includes('10⁻⁵'),true);
assert.equal(cmu113Biology[47].options.C,'9 Acetyl-CoA + 8 FADH₂ + 8 NADH + 8 H⁺');
const rna = '113-中國醫-生物-031';
assert.match(click(app,rna,'answer'),/src="assets\/cmu113-bio-31\.png".*原卷答案 <b>C<\/b>/s);
assert.match(click(app,rna,'explain'),/5′ 帽.*poly\(A\).*AUG/s);
assert.match(click(app,'113-中國醫-生物-040','answer'),/原卷答案 <b>C<\/b>.*ACTH.*應選 D/s);
const cmu113Chemistry = questions.filter(q=>q.id.startsWith('113-中國醫-化學-'));
assert.equal(cmu113Chemistry.map(q=>q.answer).join(''),
  ['CBBDBBBABD','BDCDCAADBC','DCACADDBDA','CACCBCCDDC','ACAABADBAB'].join(''));
for (const q of cmu113Chemistry) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===2 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'(?:。| 是官方答案)'),q.id);
}
assert.equal(cmu113Chemistry.filter(q => q.originalImages?.length).length,18);
assert.equal(cmu113Chemistry.filter(q => q.stemUnderlines?.length).length,6);
assert.match(cmu113Chemistry[26].stem,/\[Ag\(NH₃\)₂\]⁺ \+ 2CN⁻ ⇌ \[Ag\(CN\)₂\]⁻ \+ 2NH₃/);
assert.match(cmu113Chemistry[33].stem,/C₂H₆\(g\) → 2CH₃\(g\)/);
assert.equal(cmu113Chemistry[39].options.C,'SiCl₄、CI₄、CdCl₄²⁻');
assert.match(click(app,'113-中國醫-化學-028','answer'),/原卷答案 <b>B<\/b>.*四個未成對電子/s);
assert.match(click(app,'113-中國醫-化學-050','explain'),/src="assets\/cmu113-chem-50\.png".*cryptotanshinone/s);
const cmu113Chinese = questions.filter(q=>q.id.startsWith('113-中國醫-國文-'));
assert.equal(cmu113Chinese.map(q=>q.answer).join(''),
  ['CAADBACBDD','CDABABDCAB','CCDBABBBAC','DDCADABBCD','CBDCCDACAA'].join(''));
for (const q of cmu113Chinese) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===1 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
}
assert.equal(new Set(cmu113Chinese.filter(q=>q.passage).map(q=>q.passage)).size,12);
assert.equal(cmu113Chinese.filter(q=>q.stemUnderlines?.length).length,12);
assert.equal(cmu113Chinese[21].passage,cmu113Chinese[22].passage);
assert.equal(cmu113Chinese[45].passage,cmu113Chinese[46].passage);
assert(!cmu113Chinese[44].options.D.includes('移舟'));
assert.match(click(app,'113-中國醫-國文-035','explain'),/src="assets\/cmu113-chinese-35\.png".*顏淵願不自誇/s);
assert.match(click(app,'113-中國醫-國文-046','answer'),/雨中留得蓋鴛鴦.*千磨萬擊.*<u>最不適當<\/u>/s);
assert.match(click(app,'113-中國醫-國文-050','explain'),/src="assets\/cmu113-chinese-50\.png".*秋菊狂餐/s);
const isu113English = questions.filter(q=>q.id.startsWith('113-義守-英文-'));
assert.equal(isu113English.map(q=>q.answer).join(''),
  ['DDBACCBBAC','CBADBACBAD','CABBDABDCA','ADBCABDACC','ACBDCABCBD'].join(''));
for (const q of isu113English) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===1 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
}
assert.equal(new Set(isu113English.filter(q=>q.passage).map(q=>q.passage)).size,5);
assert.equal(isu113English[42].sourcePage,5);
assert.equal(isu113English[43].sourcePage,6);
assert.equal(isu113English[42].passage,isu113English[43].passage);
assert.equal(isu113English[44].options.D,'50 foreign investors');
assert.match(click(app,'113-義守-英文-032','answer'),/<mark>__32__<\/mark>.*fishermen and sailors/s);
assert.match(click(app,'113-義守-英文-037','answer'),/<u>meridians<\/u>/);
assert.match(click(app,'113-義守-英文-047','answer'),/原卷答案 <b>B<\/b>.*超額死亡/s);
const isu113Biology = questions.filter(q => q.id.startsWith('113-義守-生物-'));
assert.equal(isu113Biology.map(q => q.answer).join(''),
  ['DCADCDACCA','DDBBADBBCC','DCADADBDBD','ADBBCCCBCA','ACBBAACBBA'].join(''));
for (const q of isu113Biology) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===1 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'(?:。| 是官方答案)'),q.id);
}
assert.equal(isu113Biology[6].stem.split('\n').length,6);
assert.match(isu113Biology[23].stem,/△Ct₁ = 20，△Ct₂ = 23/);
assert.match(click(app,'113-義守-生物-025','answer'),/原卷答案 <b>A<\/b>.*肺泡通氣量 3,040.*應選 B，4,000/s);
assert.match(click(app,'113-義守-生物-036','explain'),/斑塊.*主要在細胞外.*tau/s);
const isu113Chemistry = questions.filter(q => q.id.startsWith('113-義守-化學-'));
assert.equal(isu113Chemistry.map(q => q.answer).join(''),
  ['BACDDABDCB','CDBCDDCABA','DADBDACDAC','BBDABBCBAC','BCBAADAABB'].join(''));
for (const q of isu113Chemistry) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===1 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
}
assert.equal(isu113Chemistry.filter(q => q.originalImages?.length).length,33);
assert.equal(isu113Chemistry[8].options.D,'Rate = k[A][B]²[C]⁻¹');
assert.match(isu113Chemistry[47].stem,/E2消除/);
assert.match(click(app,'113-義守-化學-016','explain'),/src="assets\/isu113-chem-16\.png".*CH₂CH₂NH₂/s);
assert.match(click(app,'113-義守-化學-049','explain'),/src="assets\/isu113-chem-49\.png".*3.0×10⁻³ M/s);
const isu113Chinese = questions.filter(q => q.id.startsWith('113-義守-國文-'));
assert.equal(isu113Chinese.map(q => q.answer).join(''),
  ['CDBBBCDBCA','ACCDDCADCC','BCBBBCCBCB','CCDCACABDB','DABDCDBBAD'].join(''));
for (const q of isu113Chinese) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===1 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
}
assert.equal(new Set(isu113Chinese.filter(q=>q.passage).map(q=>q.passage)).size,7);
assert.match(isu113Chinese[31].stem,/禮義文理亡焉/);
assert.match(isu113Chinese[36].stem,/萬物.*而充滿故事與象徵/);
assert.match(isu113Chinese[43].options.D,/正經界，籌軍防/);
assert(!isu113Chinese[43].options.D.includes('月球小鎮'));
assert.equal(isu113Chinese[46].passage,isu113Chinese[47].passage);
assert.match(click(app,'113-義守-國文-042','explain'),/src="assets\/isu113-chinese-42\.png".*過敏.*感冒.*頭昏.*抽筋/s);
const tcu113English = questions.filter(q => q.id.startsWith('113-慈濟-英文-'));
assert.equal(tcu113English.map(q => q.answer).join(''),
  ['CDCBACABAD','DABCDDCDAA','BCDCABCBAD','ABBCDACDAB','CBDADBDCAB'].join(''));
for (const q of tcu113English) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===3 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
  if (q.number >= 16 && q.number <= 30) assert(q.passage.includes('__'+q.number+'__'),q.id);
}
assert.equal(new Set(tcu113English.filter(q=>q.passage).map(q=>q.passage)).size,7);
assert.match(tcu113English[15].passage,/adapt to their changing world\.$/);
assert.match(tcu113English[23].passage,/than those of non-musicians/);
assert.match(tcu113English[30].passage,/Some countries have developed cures, like Madagascar/);
assert.equal(tcu113English[36].passage.slice(...tcu113English[36].passageBold[0]),'hampering');
assert.match(notes['113-慈濟-英文-040'].explanation,/67% 是女性占全球有酬健康與照護人力/);
assert(notes['113-慈濟-英文-028'].related.some(item=>item.id==='114-中興-英文-039'));
const tcu113Biology = questions.filter(q => q.id.startsWith('113-慈濟-生物-'));
assert.equal(tcu113Biology.map(q=>q.answer).join(''),
  ['ACDBCADABB','CACABCDBDD','ADCBCBADDA','DBCBDABABD','CBCABCBACD'].join(''));
for (const q of tcu113Biology) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===4 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'(?:。| 為官方)'),q.id);
}
assert.match(tcu113Biology[7].options.A,/K⁺/);
assert.match(tcu113Biology[27].options.A,/V\(D\)J/);
assert.match(tcu113Biology[33].options.D,/actin potential/);
assert.match(tcu113Biology[36].options.B,/NAD⁺/);
assert.match(tcu113Biology[36].options.C,/CO₂/);
assert.match(notes['113-慈濟-生物-038'].answerNote,/功能性黃體素撤退/);
assert(notes['115-義守-生物-004'].related.some(item=>item.id==='113-慈濟-生物-008'));
const tcu113Chemistry = questions.filter(q => q.id.startsWith('113-慈濟-化學-'));
assert.equal(tcu113Chemistry.map(q=>q.answer).join(''),
  ['ACBBDCCDBA','DDBCDBABAA','DDCBBAACAA','DADCADBBBB','CACCACDACC'].join(''));
assert.equal(tcu113Chemistry.filter(q=>q.originalImages?.length).length,25);
for (const q of tcu113Chemistry) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===2 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'(?:。| 是官方)'),q.id);
}
assert.equal(tcu113Chemistry[11].stem.match(/⇌/g).length,2);
assert.equal(tcu113Chemistry[11].options.D,'1/K²');
assert.match(notes['113-慈濟-化學-012'].answerNote,/化學推導應選 A/);
assert.match(tcu113Chemistry[32].stem,/1715 cm⁻¹/);
assert.match(tcu113Chemistry[38].stem,/\(2R,3S,4S\)/);
assert.equal(tcu113Chemistry[47].options.D,'見原圖選項 D');
assert(notes['111-義守-化學-018'].related.some(item=>item.id==='113-慈濟-化學-045'));
const tcu113Chinese = questions.filter(q=>q.id.startsWith('113-慈濟-國文-'));
assert.equal(tcu113Chinese.map(q=>q.answer).join(''),
  ['BCABDACBAC','DBCADCCBAD','CBDCDABCAD','BACDADCBAB','BDCACBDABD'].join(''));
for (const q of tcu113Chinese) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===1 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
}
assert.equal(new Set(tcu113Chinese.filter(q=>q.passage).map(q=>q.passage)).size,4);
assert.equal(tcu113Chinese[6].stem.slice(...tcu113Chinese[6].stemBold[0]),'無關');
assert.match(tcu113Chinese[25].stem,/一九四三年\n\n他曾聽到過歷史和笑/);
assert.equal(tcu113Chinese[34].passage,tcu113Chinese[36].passage);
assert.doesNotMatch(tcu113Chinese[34].options.D,/國文科試題|子良認為/);
assert.match(tcu113Chinese[49].stem,/楊氏家譜中\n□□□□.*\n泡沫.*\n\n據詩意/);
assert(notes['112-慈濟-國文-009'].related.some(item=>item.id==='113-慈濟-國文-007'));
const private113English = questions.filter(q=>q.id.startsWith('113-私醫-英文-'));
assert.equal(private113English.map(q=>q.answer).join(''),
  ['ACDBBACDDB','DABADABDCC','ABACDBDDAC','CABBDCADBA','ACCBDCCDBA'].join(''));
for (const q of private113English) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===3 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
  if (q.number>=21 && q.number<=35) assert(q.passage.includes('__'+q.number+'__'));
}
assert.equal(new Set(private113English.filter(q=>q.passage).map(q=>q.passage)).size,6);
assert.match(private113English[35].passage,/Thus, changes within a family are viewed/);
assert.match(private113English[45].passage,/landfills for centuries\.\n\nIn addition to its environmental impacts/);
assert.equal(private113English[22].options.D,'threathing');
assert.match(private113English[48].options.A,/form landfills/);
const private113Biology = questions.filter(q=>q.id.startsWith('113-私醫-生物-'));
assert.equal(private113Biology.map(q=>q.answer).join(''),
  ['DCADDCBADB','CBABCACBAA','DCBDCACBDC','BBABBADCAD','ABBDBACDCC'].join(''));
for (const q of private113Biology) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===4 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'(?:。| 是官方)'),q.id);
}
assert.equal(private113Biology[20].options.D,'① → ③ → ④ → ②');
assert.equal(private113Biology[32].stem.match(/＿＿＿＿/gu).length,2);
assert.match(notes['113-私醫-生物-018'].answerNote,/廣義定義.*食泡/);
assert.match(notes['113-私醫-生物-020'].answerNote,/芬多斯羊供體細胞，黑面蘇格蘭羊供卵/);
assert(notes['111-高醫-生物-014'].related.some(item=>item.id==='113-私醫-生物-043'));
const private113Chemistry=questions.filter(q=>q.id.startsWith('113-私醫-化學-'));
assert.equal(private113Chemistry.map(q=>q.answer).join(''),
  ['DDACAABDAB','BDBDBBABBA','ACCCACCBCA','CCDDADAABC','CBDCBADCBA'].join(''));
for (const q of private113Chemistry) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===2 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'(?:。| 為官方)'),q.id);
}
assert.equal(private113Chemistry.filter(q=>q.originalImages?.length).length,7);
assert.match(private113Chemistry[22].stem,/澄清溶液\(B\).*3\. C沉澱/s);
assert.equal(private113Chemistry[22].options.C,'2, 3');
assert.match(private113Chemistry[37].stem,/6\.02 × 10⁻²³/);
assert.match(notes['113-私醫-化學-038'].answerNote,/6\.02×10²³/);
assert.match(private113Chemistry[39].stem,/N₂⁺/);
assert.equal(private113Chemistry[49].options.B,'CH₂Cl₂');
const private113Chinese=questions.filter(q=>q.id.startsWith('113-私醫-國文-'));
assert.equal(private113Chinese.map(q=>q.answer).join(''),
  ['CACBDDBDAB','DDBBCCDACA','CABCBBBDBA','DBBADADACA','BCACBDCDAC'].join(''));
for (const q of private113Chinese) {
  assert.equal(Object.keys(q.options).join(''),'ABCD',q.id);
  assert(q.answerPage===1 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
  assert.doesNotMatch(JSON.stringify(q),/113\s*學年度|國文科試題|本試題（/);
}
assert.equal(new Set(private113Chinese.filter(q=>q.passage).map(q=>q.passage)).size,14);
assert.equal(private113Chinese[32].passage,private113Chinese[33].passage);
assert.equal(private113Chinese[33].sourcePage,8);
assert.match(private113Chinese[42].passage,/□□\n一切愛情都在心裡/);
assert.match(notes['113-私醫-國文-010'].answerNote,/秋風聲/);
const kmu113English=questions.filter(q=>q.id.startsWith('113-高醫-英文-'));
assert.equal(kmu113English.length,51);
assert.equal(kmu113English.slice(0,50).map(q=>q.answer).join(''),
  ['AEEDDEBEEB','DACDEEEBCA','ECCDBECCBC','ACBDCEBBCE','ADCABABCDA'].join(''));
for (const q of kmu113English.slice(0,50)) {
  assert.equal(Object.keys(q.options).join(''),'ABCDE',q.id);
  assert(q.answerPage===1 && q.pdfLayoutChecked && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
  assert.doesNotMatch(JSON.stringify(q),/113\s*學年度|本試題（|\b(?:comple ment|comm unal)\b/);
  if (q.number>=26 && q.number<=30) {
    assert.deepEqual(Array.from(q.stemUnderlines,([start,end,label])=>[label,q.stem.slice(start,end)]),
      Object.entries(q.options),q.id);
  }
}
assert.deepEqual([...new Set(kmu113English.filter(q=>q.passage).map(q=>q.passage))]
  .map(passage=>passage.split('\n\n').length),[3,6,3,4]);
assert.equal(kmu113English[42].passage.slice(...kmu113English[42].passageUnderlines[0]),'Volcanic eruptions can wreak havoc');
assert.match(kmu113English[49].passage,/fostering a win-win outcome/);
const kmu113Essay=kmu113English[50];
assert.equal(kmu113Essay.type,'written');
assert.equal(kmu113Essay.points,20);
assert.equal(kmu113Essay.answer,null);
assert.match(kmu113Essay.stem,/at least 200 words/);
assert(notes[kmu113Essay.id].explanation.split('練習範文\n')[1].match(/[A-Za-z]+(?:[-’][A-Za-z]+)*/g).length>=200);
const kmu113Biology=questions.filter(q=>q.id.startsWith('113-高醫-生物-'));
assert.equal(kmu113Biology.length,90);
assert.equal(kmu113Biology.map(q=>q.answer).join(''),
  ['DACDBBDCAB','EBCBCADEBA','EDABCDAAEB','ADEACEADBA','CEDEBCCBAB',
    'DCDAECBDAE','EDCEACEBAD','ACCBEDBCBC','DABCCBBBDC'].join(''));
for (const q of kmu113Biology) {
  assert.equal(Object.keys(q.options).join(''),'ABCDE',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=16 && q.answerPage===1 && q.pdfLayoutChecked
    && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
  assert.doesNotMatch(JSON.stringify([q.stem,q.options]),/[\u3400-\u9fff\ue000-\uf8ff]/u);
}
assert.equal(kmu113Biology[24].options.C,'5′ to 3′ exonuclease activity');
assert.match(kmu113Biology[48].stem,/④ .*NADP⁺\n⑤ .*CO₂/);
assert.equal(kmu113Biology[86].stem.split('\n').length,11);
assert.match(notes['113-高醫-生物-030'].answerNote,/C、D/);
assert.match(notes['113-高醫-生物-054'].answerNote,/C 所列 B 細胞/);
assert(notes['113-義守-生物-022'].related.some(item=>item.id==='113-高醫-生物-034'));
const kmu113Chemistry=questions.filter(q=>q.id.startsWith('113-高醫-化學-'));
assert.equal(kmu113Chemistry.length,90);
assert.equal(kmu113Chemistry.map(q=>q.answer).join(''),
  ['EDEBDBCDCB','BBDBEABDEE','DACADCABCD','BCCDCBADBE','AEAAADAEDD',
    'AAECAADADE','ECDBCBEDAB','EDBCDCDBCA','ECEADBBEAC'].join(''));
assert.deepEqual(Array.from(kmu113Chemistry.filter(q=>q.originalImages?.length),q=>q.number),
  [4,8,9,12,35,36,37,38,43,45,49,52,61,71,74,77,88,89,90]);
for (const q of kmu113Chemistry) {
  assert.equal(Object.keys(q.options).join(''),'ABCDE',q.id);
  assert(q.sourcePage>=2 && q.sourcePage<=15 && q.answerPage===1 && q.pdfLayoutChecked
    && !q.incomplete && !q.possibleImageMissing,q.id);
  assert.match(notes[q.id].explanation,new RegExp('^'+q.answer+'。'),q.id);
  assert.doesNotMatch(JSON.stringify([q.stem,q.options]),/[\u0d00-\u0d7f\u3400-\u9fff\ue000-\uf8ff]/u);
}
assert.equal(kmu113Chemistry[39].options.E,'√(3k/4m)/(2π)');
assert.equal(kmu113Chemistry[48].options.D,'−20 J');
assert.match(notes['113-高醫-化學-049'].answerNote,/−20 kJ/);
assert.match(kmu113Chemistry[58].stem,/O₂⁺.*10⁻²⁷/);
assert.match(kmu113Chemistry[77].stem,/Au³⁺ \+ 3Cr²⁺ → 3Cr³⁺ \+ Au/);
assert(notes['115-私醫-化學-027'].related.some(item=>item.id==='113-高醫-化學-071'));
const multi='114-中興-化學-041';
click(app,multi,'pick',{option:'B'});
click(app,multi,'pick',{option:'A'});
assert.match(click(app,multi,'submit'),/AB<\/b> · 答對/);
const savedWithMulti=db.get(key);
tabs[1].onclick();
node('exam-year').value='115';
node('exam-school').value='中興';
node('exam-subject').value='化學';
node('exam-count').value='all';
node('preview').onclick();
assert.match(app.innerHTML,/錯題觀念/);
assert.match(app.innerHTML,/化學鍵與鍵級/);
assert.equal(db.get(key),savedWithMulti);
node('again').onclick();
node('start').onclick();
assert.doesNotMatch(app.innerHTML,/顯示詳解|原卷答案|class="answer/);
now+=3000;
tick();
assert.equal(node('clock').textContent,'00:03');
node('pause').onclick();
now+=3000;
tick();
assert.equal(node('clock').textContent,'00:03');
node('pause').onclick();
now+=1000;
tick();
assert.equal(node('clock').textContent,'00:04');
node('reset').onclick();
assert.equal(node('clock').textContent,'00:00');
assert(node('finish').disabled);
for (const q of questions.filter(q=>q.id.startsWith('115-中興-化學'))) click(app,q.id,'pick',{option:q.answer});
assert(!node('finish').disabled);
node('finish').onclick();
assert.match(app.innerHTML,/100\.0 分/);
node('theme').value='dark';
node('theme').onchange();
assert.equal(context.document.documentElement.dataset.theme,'dark');
assert.equal(db.get('postbac_exam_theme'),'"dark"');
tabs[0].onclick();
click(app,qid,'favorite');
click(app,qid,'uncertain');
click(app,qid,'explain');
const beforeRetry=JSON.parse(db.get(key));
const retried=click(app,qid,'retry');
assert.doesNotMatch(retried,/aria-pressed="true".*正解|class="answer open"|class="explanation open"/s);
assert.match(retried,/累計作答 2 次 · 答對 1 次 · 答錯 1 次/);
const {gradedAnswer:priorGrade,...history}=beforeRetry[qid];
assert.deepEqual(JSON.parse(db.get(key)),{...beforeRetry,[qid]:history});
click(app,qid,'pick',{option:priorGrade});
assert.match(click(app,qid,'submit'),/累計作答 3 次 · 答對 2 次 · 答錯 1 次/);
click(app,qid,'submit');
assert.equal(JSON.parse(db.get(key))[qid].attempts,3);
const beforeBulk=JSON.parse(db.get(key));
node('retry-all').onclick();
const afterBulk=JSON.parse(db.get(key));
assert.deepEqual(afterBulk,Object.fromEntries(Object.entries(beforeBulk).map(([id,{gradedAnswer,...history}])=>[id,history])));
assert.match(node('bank-progress').textContent,/本輪已提交 0 題選擇題/);
console.log(`PASS · ${ids.size} questions and explanations · ${referencedImages.size} images · grading, retry and history, popup isolation, timer, preview, submission and theme`);

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {repairEnglish} from './english-layout.mjs';
import {applyVerifiedEnglish} from './english-verified.mjs';
import {applyCmu114Chemistry} from './cmu114-chemistry.mjs';
import {applyCmu115Chemistry} from './cmu115-chemistry.mjs';
import {chemistryTranscription} from './nchu114-chemistry.mjs';
import {biologyTranscription} from './nchu114-biology.mjs';

const ROOT = path.resolve(import.meta.dirname, '..', '..');
const OUT = path.resolve(import.meta.dirname, '..', 'questions.js');
const SUBJECTS = ['國文', '英文', '化學', '生物'];
const scanTranscriptions = JSON.parse(fs.readFileSync(new URL('./scan-transcriptions.json', import.meta.url), 'utf8'));
scanTranscriptions['114年/114中興/化學.pdf.md'] = chemistryTranscription();
scanTranscriptions['114年/114中興/生物.pdf.md'] = biologyTranscription();

function read(file) { return fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''); }
function rel(file) { return path.relative(ROOT, file).replaceAll('\\', '/'); }
function schoolFrom(dir) { return path.basename(dir).replace(/^11[45]/, ''); }
function subjectFrom(name) {
  if (name.includes('國文')) return '國文';
  if (name.includes('英文')) return '英文';
  if (name.includes('化學')) return '化學';
  if (name.includes('生物') || name.includes('物學')) return '生物';
  return null;
}
function headingSubject(line) {
  if (/^\s*後醫[-－]|^\s*(?:考試)?科目\s*[:：]/.test(line) && !/(國文|英文|生物|生化|化學)/.test(line)) return '未收錄科目';
  if (!/(答案|參考答案|科目|後醫-|試題參考答案)/.test(line)) return null;
  if (line.includes('國文')) return '國文';
  if (line.includes('英文')) return '英文';
  if (line.includes('生物') || line.includes('生化')) return '生物';
  if (line.includes('化學')) return '化學';
  return null;
}

function answerSections(text) {
  const lines = text.replaceAll('\f', '\n').split(/\r?\n/);
  const markers = [];
  lines.forEach((line, i) => { const subject = headingSubject(line); if (subject) markers.push({ i, subject }); });
  const out = {};
  for (const subject of SUBJECTS) {
    const starts = markers.filter(x => x.subject === subject).map(x => x.i);
    if (!starts.length) continue;
    const start = Math.min(...starts);
    const next = markers.find(x => x.i > start && x.subject !== subject);
    out[subject] = lines.slice(start, next ? next.i : lines.length).join('\n');
  }
  return out;
}

function parseAnswerSection(section) {
  const result = new Map();
  const lines = section.split(/\r?\n/).map(x => x.replaceAll('|', ' ').replace(/\s+/g, ' ').trim()).filter(Boolean);
  for (const line of lines) {
    for (const m of line.matchAll(/(?:第\s*)?(\d{1,3})\s*(?:題)?\s+([A-E])\b/g)) result.set(Number(m[1]), m[2]);
  }
  for (let i = 0; i < lines.length - 1; i++) {
    const nums = [...lines[i].matchAll(/\b(\d{1,3})\b/g)].map(m => Number(m[1]));
    if (nums.length < 2 || !/^(?:題號\s+)?\d+(?:\s+\d+)+$/.test(lines[i])) continue;
    for (let look = 1; look <= 3 && i + look < lines.length; look++) {
      if (/\d/.test(lines[i + look])) break;
      if (!/^(?:答案\s+)?[A-E](?:\s+[A-E])+$/.test(lines[i + look])) continue;
      const letters = [...lines[i + look].matchAll(/\b([A-E])\b/g)].map(m => m[1]);
      if (nums.length === letters.length) { nums.forEach((n, j) => result.set(n, letters[j])); break; }
    }
  }
  return result;
}

function cleanMarkdown(text) {
  return text.replaceAll('\f', '\n')
    .replace(/^\s*\|?\s*:?-{3,}[^\n]*$/gm, '')
    .replaceAll('|', ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/^(?:[ \t]*(?:背面有試題|\d+\/\d+)[ \t]*\r?\n)*(?:[ \t]*\r?\n)*[ \t]*義守大學 11[45] 學[年年][度度] 學士後中醫學系 入學招生考試試題[ \t]*\r?\n[ \t]*考試科目[\s\S]{0,80}?考試日期[^\n]*頁碼\/總頁[數數][^\n]*\r?\n(?:[ \t]*[（(]含[^\n]*\r?\n)?[ \t]*[說說]明：[\s\S]{0,450}?三、本試題必須隨同答案卡一併繳回，[不不]得攜出試場。/gm, '')
    .replace(/\n{3,}/g, '\n\n');
}
function cleanPart(text) {
  return text.split(/\r?\n/)
    .filter(line => !/^\s*(?:中國醫藥大學\s*11[45]\s*學年度學士後中醫學系入學招生考試|慈濟大學\s*11[45]\s*學年度學士後中醫學系招生考試|11[45]\s*學年度(?:學士後醫學系招生考試|私立醫學校院聯合招考轉學生考試)|[（(]如有缺頁或[毀毁]損，應立即舉手請監試人員補發[）)]|(?:國文|化學|生物學|英文|物理及化學|普通生物及生化概論)\s*(?:科)?試題)\s*$/.test(line))
    .filter(line => !/(本科目試題共.*頁|本試題.*共.*頁|背面有題|請繼續作答|招生考試試題\s*$|^\s*科目：|^\s*系所：|^\s*頁碼\/總頁)/.test(line))
    .join('\n').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();
}
function questionStarts(text, expectedMax) {
  const all = [...text.matchAll(/^\s*(\d{1,3})[.．、]\s*/gm)].map(m => ({ n: Number(m[1]), at: m.index, len: m[0].length }));
  const picked = [];
  let cursor = -1;
  for (let n = 1; n <= expectedMax; n++) {
    const hit = all.find(x => x.n === n && x.at > cursor);
    if (!hit) continue;
    picked.push(hit); cursor = hit.at;
  }
  return picked;
}
function likelyImageMissing(stem, options) {
  const cue = /(下圖|如下圖|附圖|圖中|shown below|following (?:figure|structure|compound|reaction)|compound below|spectrum below)/i.test(stem);
  const broken = Object.values(options).some(v => v.length < 2 || /^[A-Z0-9+−\-(). ]{0,3}$/.test(v));
  return cue || broken;
}
const chinesePassageHeadings = [
  /^[ \t]*※?[ \t]*閱[讀讀][^\n]{1,24}[，,][ \t]*回答[ \t]*第?[ \t]*(\d+(?:[ \t]*[〜～~–、-][ \t]*\d+)*)[ \t]*題[：:。.]?[ \t]*$/m,
  /^[ \t]*※[ \t]*(\d+[ \t]*[-–][ \t]*\d+)[ \t]*為題組，閱[讀讀]下文後，請依序作答[ \t]*$/m,
  /^[ \t]*為題組，閱[讀讀]下文後，請依序作答[ \t]*\r?\n[ \t]*※[ \t]*(\d+[ \t]*[-–][ \t]*\d+)[ \t]*$/m,
  /^[ \t]*※閱讀下列短文，回答問題[ \t]*$/m
];
function parseQuestions(text, expectedMax, subject) {
  const normalized = cleanMarkdown(text);
  const starts = questionStarts(normalized, expectedMax || 150);
  const questions = [];
  const passages = new Map();
  for (let i = 0; i < starts.length; i++) {
    const s = starts[i];
    const next = starts[i + 1];
    let raw = normalized.slice(s.at + s.len, next?.at ?? normalized.length);
    if (subject === '國文' && next) {
      const heading = chinesePassageHeadings.map(pattern=>pattern.exec(raw)).find(match=>match);
      if (heading) {
        const numbers = (heading[1]?.match(/\d+/g) ?? [next.n]).map(Number);
        const first = numbers[0], last = numbers.at(-1);
        if (first === next.n && last >= first) {
          const passage = cleanPart(raw.slice(heading.index + heading[0].length));
          for (let n = first; n <= last; n++) passages.set(n, passage);
          raw = raw.slice(0, heading.index);
        }
      }
    }
    const marks = [...raw.matchAll(/[（(]\s*([A-E])\s*[)）]/g)];
    const options = {};
    if (marks.length >= 2) {
      for (let j = 0; j < marks.length; j++) {
        const key = marks[j][1];
        if (options[key] != null) continue;
        options[key] = cleanPart(raw.slice(marks[j].index + marks[j][0].length, j + 1 < marks.length ? marks[j + 1].index : raw.length));
      }
    }
    const stem = cleanPart(raw.slice(0, marks.length ? marks[0].index : raw.length));
    const q = { number: s.n, stem, options, incomplete: !stem || Object.keys(options).length < 2, possibleImageMissing: likelyImageMissing(stem, options) };
    if (passages.has(s.n)) q.passage = passages.get(s.n);
    questions.push(q);
  }
  return questions;
}

function applyCmu114Chinese(questions) {
  const pageEnds = [8,13,19,22,28,32,40,44,50];
  const paragraphStarts = [
    '任何人的心靈','織補絲襪的行業','吃了被嗜鹽菌污染','嗜鹽菌食物中毒常有集體傾向',
    '嗜鹽菌食物中毒重在預防','記得約當歸','（宋‧陳亞','一彎弧線，輕柔地',
    '余因是思之','昔之天下','余賤，不敢謀國'
  ];
  const poemLines = ['最強的靈感','在詩裡，你是全部街燈','雨季，消逝的金烏','小晴朗夜的月暈','它們的父親','(節錄楊佳嫻'];
  for (const q of questions) {
    q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
    if (q.passage) {
      for (const start of q.number === 50 ? poemLines : paragraphStarts) {
        q.passage = q.passage.replace(' '+start,'\n'+start);
      }
    }
    if (q.number === 8) q.stem = q.stem.replace(/ (?=\([甲乙丙丁]\))/g,'\n');
    if (q.number === 48) q.originalImages = ['assets/cmu114-chinese-48.png'];
  }
}

function applyCmu115Chinese(questions) {
  const pageEnds = [10,17,22,29,32,37,43,50];
  const passageBreaks = [
    '愛迪生為了幫忙家計','雨果的《孤星淚》','今年婆家有急事','福德正神廟的香火','儀式仍然繼續','(乙)的歷流光小'
  ];
  const stemBreaks = new Map([
    [15,['上文中「惟口']],
    [16,['主動迎接磨難的人','就人生而言','依據上文']],
    [17,['投我以木桃','投我以木李','依據上詩']],
    [18,['這是一首新詩']],
    [19,['炎天赤日頭','日頭那落山','上文是台灣民謠']],
    [37,['一隻失群','(甲)','(乙)','(丙)','(丁)','你，你在哪裡']]
  ]);
  const removeLineWrapSpaces = text => text.replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,'');
  for (const q of questions) {
    q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
    q.pdfLayoutChecked = true;
    q.possibleImageMissing = false;
    for (const start of stemBreaks.get(q.number) ?? []) q.stem = q.stem.replace(' '+start,'\n'+start);
    q.stem = removeLineWrapSpaces(q.stem);
    if (q.passage) {
      for (const start of passageBreaks) q.passage = q.passage.replace(' '+start,'\n\n'+start);
      q.passage = removeLineWrapSpaces(q.passage);
    }
    if (q.number === 11) q.options = {A:'晚上7至9點',B:'晚上9至11點',C:'晚上11至凌晨1點',D:'凌晨1至3點'};
  }
}

function applyKmu115Biology(questions) {
  const pageEnds = [6,11,16,23,30,35,40,45,49,53,57,61,66,73,79,85,90];
  for (const q of questions) {
    q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
    q.pdfLayoutChecked = true;
    q.possibleImageMissing = false;
    q.stem = q.stem.replaceAll('\uF061','α').replaceAll('𝛼 -','α-');
    for (const [letter,value] of Object.entries(q.options)) {
      q.options[letter] = value.replaceAll('\uF061','α').replaceAll('\uF062','β').replaceAll('\uF067','γ').replaceAll('\uF0A2','′');
    }
    if (q.number === 15) q.options.E = 'Removal of the poly(A) tail from mature mRNA';
    if (q.number === 24) {
      q.stem = 'Which combination of cofactors is involved in the conversion of pyruvate to acetyl-CoA?';
      q.options.A = 'TPP, lipoic acid, and NAD⁺';
      q.options.B = q.options.B.replace('NAD+','NAD⁺');
      q.options.E = q.options.E.replace('NAD+','NAD⁺');
    }
    if (q.number === 30) q.options.E = 'Dopamine';
    if (q.number === 46) q.options.B = 'It allows cells to bypass the G₁/S checkpoint, leading to a shortened call cycle and faster tumor growth.';
    if (q.number === 50) q.options.E = 'Fats are converted to NADH and FADH₂ without entering glycolysis or citric acid cycle.';
    if (q.number === 54) {
      q.stem = 'In guinea pigs, black fur (B) is dominant to brown fur (b). If two heterozygous black guinea pigs are crossed and produce exactly two offspring, what is the probability that the first offspring is black and the second is brown?';
      q.options = {A:'1/16',B:'1/8',C:'3/16',D:'1/4',E:'3/8'};
    }
    if (q.number === 57) q.stem = q.stem.replace('G protein- coupled','G protein-coupled');
    if (q.number === 61) q.options.C = q.options.C.replace('glutaryl- CoA','glutaryl-CoA');
    if (q.number === 70) q.stem = 'Which of the following G proteins decrease the concentration of their respective second messengers upon stimulation?\n① Gᵢ protein  ② Gₛ protein  ③ transducin  ④ G_olf protein  ⑤ G_gust protein';
    if (q.number === 83) {
      q.stem = 'To determine an enzyme’s turnover number (k_cat), you need to know:';
      for (const key of ['A','B','D']) q.options[key] = q.options[key].replace('K m','Kₘ');
    }
  }
}

function applyChineseLayoutRepairs(year,school,questions) {
  const byNumber = new Map(questions.map(q=>[q.number,q]));
  const repair = (number,sourcePage,stem,options) => {
    const q = byNumber.get(number);
    if (stem) q.stem = stem;
    if (options) q.options = Object.fromEntries(options.map((text,index)=>['ABCD'[index],text]));
    Object.assign(q,{sourcePage,pdfLayoutChecked:true,possibleImageMissing:false,incomplete:false});
    return q;
  };
  if (year==='114' && school==='慈濟') {
    const pageEnds = [9,16,21,28,33,39,44,50];
    const differentLines = new Set([10,28,46,47,48,49]);
    for (const q of questions) {
      const page = pageEnds.findIndex(end=>q.number<=end)+2;
      const stem = differentLines.has(q.number)
        ? q.stem.replace(/ (?=(?:[甲乙丙丁戊][、：]|以上四段|請依序選出))/g,'\n')
        : q.stem;
      repair(q.number,page,stem);
    }
    for (const n of [34,35,36]) {
      const q = byNumber.get(n);
      q.passage = q.passage.replace(' 特需此核作種。','特需此核作種。').replace(' 初，道士作法時','\n\n初，道士作法時');
    }
    for (const n of [37,38]) {
      const q = byNumber.get(n);
      q.passage = q.passage.replace('祖 父','祖父').replace(/\s*／\s*/g,'\n');
    }
  }
  if (year==='115' && school==='慈濟') {
    const pageEnds = [7,13,19,24,29,35,39,45,50];
    const pageNotice = /\s*頁（如有缺頁或毀損，應立即舉手請監試人員補發）/g;
    for (const q of questions) {
      const page = pageEnds.findIndex(end=>q.number<=end)+2;
      repair(q.number,page,q.stem.replace(pageNotice,'').replace(/ (?=[甲乙丙丁戊己]、)/g,'\n'));
      for (const letter of Object.keys(q.options)) {
        q.options[letter] = q.options[letter].replace(pageNotice,'').trim();
        if (q.number===1) q.options[letter] = q.options[letter].replaceAll('「」','「□」');
      }
      if (q.passage) q.passage = q.passage.replace(pageNotice,'').replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,'');
    }
    repair(2,2,null,[
      '他的醫療成就蜚聲中外。','他自翊為班上最聰明的人。',
      '他的性格急燥而行事莽撞。','他的老公寓在地震中受損需要修茸。'
    ]);
    repair(3,2,null,[
      '中流底柱／集思廣益／默守成規','貽笑大方／名列前矛／博君一粲',
      '骨瘦如才／滄海一栗／超前部署','肝腦塗地／鋌而走險／富麗堂皇'
    ]);
    repair(5,2,null,['甲乙同','甲丙同','乙丙同','全異']);
    byNumber.get(6).options.D = '順風而呼，聲非加「疾」也，而聞者彰。／草枯鷹眼「疾」，雪盡馬蹄輕。';
    for (const q of questions) {
      q.options = Object.fromEntries(Object.entries(q.options).sort(([a],[b])=>a.localeCompare(b)));
    }
    for (const [number,prompt] of [[26,'關於這段詩句'],[27,'根據詩意']]) {
      const q = byNumber.get(number);
      const boundary = q.stem.lastIndexOf(' '+prompt);
      q.passage = q.stem.slice(0,boundary).replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,'')
        .replace(/\s*／\s*/g,'\n');
      q.stem = q.stem.slice(boundary+1);
    }
  }
  if (year==='114' && school==='私醫') {
    repair(9,3,'下列關於題辭的使用，何者最不適當？',[
      '親戚考試錄取時，送匾祝賀「蟾宮折桂」','在爺爺逝世的追思會上，祭聯寫「福壽雙全」',
      '在書畫家好友的個展開幕時，贈匾題作「丹青不渝」','在某位教授榮退感恩茶會中，掛上「春風化雨」的條幅'
    ]);
    repair(10,3,null,[
      '「希照辦」是對平行機關之期望用語','「請鑒核」是對上級機關或首長之期望用語',
      '「臺端」是機關或首長對屬員，或機關對人民的用語','「鈞座」是有隸屬關係之下級機關首長對上級機關首長之用語'
    ]);
    repair(15,3,'曾子曰：「同游而不見愛者，吾必不仁也；交而不見敬者，吾必不長也；臨財而不見信者，吾必不信也。三者在身曷怨人。」依據上文，最適當描述曾子為人處世特質的選項是：',
      ['推己及人','克己復禮','悲天憫人','反求諸己']);
    const pageEnds = [8,17,24,28,33,38,41,45,48,50];
    for (const q of questions) {
      const page = pageEnds.findIndex(end=>q.number<=end)+2;
      repair(q.number,page,q.stem.replace(/ (?=[甲乙丙丁]、)/g,'\n'));
    }
    const readingPrompts = [
      [18,'請依文意'],[24,'關於孔子所言'],[25,'上文中'],[26,'依據上文'],[34,'依據上文'],
      [38,'依據上文'],[41,'依據上文'],[48,'請依文意'],[49,'依據上文'],[50,'依據上文']
    ];
    for (const [number,prompt] of readingPrompts) {
      const q = byNumber.get(number);
      const boundary = q.stem.lastIndexOf(' '+prompt);
      q.passage = q.stem.slice(0,boundary).trim();
      q.stem = q.stem.slice(boundary+1);
    }
    for (const number of [18,48]) {
      const q = byNumber.get(number);
      q.passage = q.passage.replace(/\s([甲乙丙丁])\s/g,'［$1］');
    }
    for (const number of [35,36,37]) {
      const q = byNumber.get(number);
      q.passage = q.passage.replace(/ (?=那等在|東風不來|你的心如|恰若|跫音不響|你底心是|我達達|我不是歸人)/g,'\n');
    }
    for (const number of [39,40]) {
      const q = byNumber.get(number);
      q.passage = q.passage.replace(/ (?=\([一二三四]\))/g,'\n\n')
        .replace(/ (?=失蹤達六個月|符合全民健保重大傷病標準者|因特殊災害受傷|死亡者)/g,'\n');
    }
    const singlePassageParagraphs = [[26,'以文學為例'],[41,'就其本身而言']];
    for (const [number,start] of singlePassageParagraphs) {
      const q = byNumber.get(number);
      q.passage = q.passage.replace(' '+start,'\n\n'+start);
    }
    for (const q of questions.filter(q=>q.passage)) {
      q.passage = q.passage.replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,'');
    }
  }
  if (year==='114' && school==='義守') {
    const pageEnds = [8,17,24,31,38,41,44,49,50];
    for (const q of questions) repair(q.number,pageEnds.findIndex(end=>q.number<=end)+1);
    repair(1,1,byNumber.get(1).stem.replace('拜 路塵','拜路塵'),['陸機','潘岳','李商隱','王安石']);
    const q11 = byNumber.get(11);
    for (const letter of ['C','D']) q11.options[letter] = q11.options[letter].replaceAll('一','ㄧ');
    const q34 = byNumber.get(34);
    q34.stem = q34.stem.replace('填入 的選項','填入 _____ 的選項').replace('無不 ！','無不 _____！').replace('樹間 而下','樹間 _____ 而下');
    const q39 = byNumber.get(39);
    const reading = q39.stem.indexOf(' 鄭子產晨出');
    q39.passage = q39.stem.slice(reading+1);
    q39.stem = q39.stem.slice(0,reading);
    const q42 = byNumber.get(42);
    q42.stem = q42.stem.replace('〈 鳥居龍藏〉','〈_____鳥居龍藏〉');
    for (const number of [42,43]) {
      const q = byNumber.get(number);
      q.passage = q.passage.replace(/ (?=在佳興社時|當他攀登玉山)/g,'\n\n').replace('〈 鳥居龍藏〉','〈_____鳥居龍藏〉');
    }
    const q44 = byNumber.get(44);
    const tableStart = q44.stem.indexOf(' 臺灣的新住民');
    q44.stem = q44.stem.slice(0,tableStart);
    q44.originalImages = ['assets/isu114-zh-44.png'];
    q44.passage = [
      '活動宗旨　臺灣的新住民，包括透過跨國婚姻及其他原因取得本國國籍及身分證的人口超過65萬人、來自東南亞的移工將近50萬人、新移民二代也已達30萬人。新北市政府為鼓勵新住民透過文學及攝影等創作形式，記錄下「新北經驗」，藉以增進多元文化交流、互相學習及融合。',
      '徵件資格　曾經或正在新北市工作、求學、生活之新住民及其子女。（每類別限投一篇）',
      '類別與作品字數\n散文（中文）組：字數1,000～2,000字為宜。繁體、簡體不拘。\n散文（非中文）組：字數1,000～2,000字為宜。以日文、印尼文、柬埔寨文、英文、泰文、菲律賓文、越南文、韓文書寫為限。\n影像短文組：照片1張及字數100～200字的文字說明。語言不限。',
      '作品審查　三類組分別各錄取首獎1名、優等2名、佳作3名。由承辦單位聘請專家學者組成評審委員會進行初、複審（決審），若評審認為作品未達水準，得決議獎項從缺或增減錄取名額。'
    ].join('\n\n');
    const q45 = byNumber.get(45);
    const poemStart = q45.stem.indexOf(' 孤獨是一匹');
    q45.passage = q45.stem.slice(poemStart+1)
      .replace(/ (?=潛伏在|背上有|那是，|他的眼神|遙遙的|天上的|低頭沉思|他委棄的|他風化的)/g,'\n');
    q45.stem = q45.stem.slice(0,poemStart);
    const q = repair(50,9,'下列兩視窗為「內海」與其友人「瀨戶」的對話，試根據對話推測他們各自的想法，並選出他們最有可能的行動：');
    q.originalImages = ['assets/isu114-zh-50.png'];
  }
  if (year==='115' && school==='私醫') {
    repair(2,2,null);
    repair(20,5,'「凡是年滿 65 歲搭高鐵可享票價 5 折優待，江先生持優待票搭高鐵，所以他已年滿 65 歲。」以上推論無效。因為 5 折票價優待的對象，不只是年滿 65 歲者。下列不屬於這種「無效」推論的選項是：',[
      '所有在學的學生都必須參加考試。琳茵是在學的學生，所以她要參加考試',
      '飲食不均衡，健康狀況必不佳。黛玉健康狀況不佳，她的飲食一定不均衡',
      '喜愛吃甜食的人，牙齒比較不健康。陳琳牙齒不健康，一定是喜愛吃甜食',
      '詐騙他人財物，是犯罪的行為。張建犯罪入獄，必然是詐騙了他人的財物'
    ]);
    repair(21,5,'余光中詩：「□□□□你知不知／永恆的夏天多永恆／夏天的後面是秋季／鋸齒參參又差差／可憐短短的金鋸子／只拍拉不到秋季」。\n依照詩意，下列□□□□應填入的選項是：',
      ['星星月亮','螽斯螽斯','風兒風兒','知了知了']);
    const q22 = byNumber.get(22);
    repair(22,5,q22.stem.slice(0,q22.stem.indexOf('雨刷／時鐘')).trim().replace(/ (?=(?:[乙丙]、|以上三首))/g,'\n').replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,''),
      ['雨刷／時鐘／檳榔','斗笠／冷氣機／葡萄','百葉窗／螢火蟲／芭樂','雨傘／蚊／水蜜桃']);
    const pageEnds = [8,14,19,25,30,35,39,42,47,50];
    for (const q of questions) {
      const page = pageEnds.findIndex(end=>q.number<=end)+2;
      repair(q.number,page,q.stem.replace(/ (?=[甲乙丙丁戊己庚]、)/g,'\n'));
    }
    const readingPrompts = [
      [30,'根據本文'],[31,'根據本文'],[36,'文中連用'],[37,'關於上文'],
      [38,'根據上文'],[39,'與上文意思'],[40,'關於以上詞作']
    ];
    for (const [number,prompt] of readingPrompts) {
      const q = byNumber.get(number);
      const boundary = q.stem.lastIndexOf(' '+prompt);
      q.passage = q.stem.slice(0,boundary).trim();
      q.stem = q.stem.slice(boundary+1);
    }
    const q31 = byNumber.get(31);
    q31.passage = q31.passage.replace(/ (?=是的，我經常忘記。|於是它又經常)/g,'\n\n');
    const q40 = byNumber.get(40);
    q40.passage = q40.passage.replace('西樓。 花 自飄零','西樓。\n\n花自飄零');
    for (const n of [47,48]) {
      const q = byNumber.get(n);
      q.passage = q.passage.replace(' 而今聽雨','\n\n而今聽雨');
    }
    for (const q of questions.filter(q=>q.passage)) {
      q.passage = q.passage.replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,'');
    }
  }
  if (year==='115' && school==='義守') {
    const pageEnds = [8,15,21,26,33,36,40,45,50];
    for (const q of questions) {
      const page = pageEnds.findIndex(end=>q.number<=end)+1;
      repair(q.number,page,q.stem.replace(/ (?=\([甲乙丙丁戊己庚辛]\))/g,'\n'));
    }
    for (const n of [39,40]) {
      const q = byNumber.get(n);
      q.passage = q.passage.replace(' 家有四鈍僕','\n\n家有四鈍僕');
    }
    const last = byNumber.get(50);
    const [intro,poem,prompt] = last.stem.split(/ (?=「你的跫音)/);
    last.stem = intro + '\n' + prompt;
    last.passage = poem.replace(/ (?=則我將|為守護|伴風也|不眠地)/g,'\n');
    last.options.D = last.options.D.replace(/\s+9\/9$/,'');
  }
}

function tokens(s) {
  const t = s.toLowerCase().replace(/[\s\p{P}\p{S}]+/gu, '');
  const out = new Set();
  for (let i = 0; i < t.length - 1; i++) out.add(t.slice(i, i + 2));
  return out;
}
function similarity(A, B) {
  if (!A.size || !B.size) return 0;
  let hit = 0; for (const x of A) if (B.has(x)) hit++;
  return hit / Math.sqrt(A.size * B.size);
}
function addRelated(qs) {
  const bySubject = Object.groupBy(qs, q => q.subject);
  for (const group of Object.values(bySubject)) {
    const tokenSets = group.map(q => tokens(q.stem));
    for (let i = 0; i < group.length; i++) {
      const ranked = [];
      for (let j = 0; j < group.length; j++) {
        if (i === j || (group[i].year === group[j].year && group[i].school === group[j].school)) continue;
        if (/^Choose the best answer for blank/.test(group[i].stem) || /^Choose the best answer for blank/.test(group[j].stem)) continue;
        const score = similarity(tokenSets[i], tokenSets[j]);
        if (score >= 0.5) ranked.push({ id: group[j].id, score: Number(score.toFixed(3)) });
      }
      group[i].related = ranked.sort((a, b) => b.score - a.score).slice(0, 3);
    }
  }
}

const records = [];
const report = { generatedAt: new Date().toISOString(), sources: [], excluded: [], totals: {} };
const verifiedQuestionPageEnds = {
  '114-高醫-化學': [6,13,20,27,32,37,43,50,57,62,68,74,79,84,90],
  '114-高醫-生物': [6,13,19,25,31,37,42,46,51,56,61,66,71,76,81,86,90],
  '115-中興-化學': [6,12,17,23,27,33,40,46,50],
  '115-中興-生物': [11,21,31,38,44,50,57,66,72,75],
  '115-中興-英文': [8,15,23,31,45,45,50]
};
for (const year of ['114', '115']) {
  const yearDir = path.join(ROOT, `${year}年`);
  for (const ent of fs.readdirSync(yearDir, { withFileTypes: true }).filter(x => x.isDirectory())) {
    if (ent.name.includes('中山')) { report.excluded.push({ path: rel(path.join(yearDir, ent.name)), reason: '掃描 PDF，依需求延後 OCR' }); continue; }
    const dir = path.join(yearDir, ent.name);
    const school = schoolFrom(dir);
    const answerFile = path.join(dir, '答案.pdf.md');
    const sections = fs.existsSync(answerFile) ? answerSections(read(answerFile)) : {};
    const answers = Object.fromEntries(Object.entries(sections).map(([k, v]) => [k, parseAnswerSection(v)]));
    for (const fileName of fs.readdirSync(dir).filter(x => x.endsWith('.pdf.md') && x !== '答案.pdf.md')) {
      const subject = subjectFrom(fileName); if (!subject) continue;
      const file = path.join(dir, fileName); const text = read(file); const key = answers[subject] || new Map();
      const scan = !text.trim() ? scanTranscriptions[rel(file)] : null;
      if (!text.trim() && !scan) { report.excluded.push({ path: rel(file), reason: '掃描卷，需 OCR 並核對原頁與答案表' }); continue; }
      if (scan && scan.questions.length < scan.expected) report.excluded.push({path:rel(file),reason:`掃描卷已核對 ${scan.questions.length}／${scan.expected} 題，其餘待轉錄`});
      const maxAnswer = key.size ? Math.max(...key.keys()) : 150;
      const cmuChinese = year === '114' && school === '中國醫' && subject === '國文';
      const parsed = scan ? scan.questions.map(q => ({...q, options:q.options ?? scan.optionGroups?.[q.optionGroup]})) : parseQuestions(text, maxAnswer, subject);
      if (cmuChinese) applyCmu114Chinese(parsed);
      if (year === '115' && school === '中國醫' && subject === '國文') applyCmu115Chinese(parsed);
      if (subject === '國文') applyChineseLayoutRepairs(year,school,parsed);
      if (year === '115' && school === '高醫' && subject === '生物') applyKmu115Biology(parsed);
      if (!scan && subject === '英文') {
        repairEnglish(year,school,parsed,text,cleanPart);
        applyVerifiedEnglish(year,school,parsed,text);
      }
      const located = verifiedQuestionPageEnds[`${year}-${school}-${subject}`];
      if (located) {
        for (const q of parsed) q.sourcePage = located.findIndex(end=>q.number<=end)+2;
      }
      if (year === '114' && school === '高醫' && subject === '生物') {
        const q = parsed.find(q=>q.number===65);
        q.originalImages = ['assets/kmu114-bio-65.png'];
        q.stem = q.stem.replace(/ Protein pI Size \(Mr\) Binds to DNA\?.*?(?= Which sequence)/,'\n')
          .replace(/ (?=[①②③])/g,'\n');
        q.passage = 'Protein · pI · Size (Mr) · Binds to DNA?\nA · 7.4 · 35,000 · Yes\nB · 6.8 · 21,500 · Yes\nC · 7.9 · 23,000 · No\nX · 7.8 · 22,000 · Yes';
      }
      if (year === '114' && school === '高醫' && subject === '化學') {
        parsed.find(q=>q.number===18).originalImages = ['assets/kmu114-chem-18.png'];
      }
      if (year === '114' && school === '中國醫' && subject === '化學') {
        applyCmu114Chemistry(parsed);
      }
      if (year === '115' && school === '中國醫' && subject === '化學') {
        applyCmu115Chemistry(parsed);
      }
      if (year === '115' && school === '高醫' && subject === '化學') {
        const pageEnds = [5,12,20,28,32,37,43,49,55,60,65,71,77,84,90];
        const figures = new Set([2,5,17,29,30,32,34,42,45,48,52,53,56,61,62,64,66,70,71,72,73,77,79,81,82,85,86]);
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          if (figures.has(q.number)) q.originalImages = [`assets/kmu115-chem-${q.number}.png`];
          q.possibleImageMissing = false;
        }
      }
      if (year === '115' && school === '私醫' && subject === '化學') {
        const pageEnds = [8,14,20,26,32,40,48,50];
        const figures = new Set([13,19,22,27,43]);
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          if (figures.has(q.number)) q.originalImages = [`assets/private115-chem-${q.number}.png`];
          if (q.number===26) delete q.options.E;
          q.possibleImageMissing = false;
        }
      }
      if (year === '114' && school === '私醫' && subject === '化學') {
        const pageEnds = [7,14,23,30,38,44,50];
        const figures = new Set([4,10,14,16,27,32,39,48]);
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          if (figures.has(q.number)) q.originalImages = [`assets/private114-chem-${q.number}.png`];
          q.possibleImageMissing = false;
        }
      }
      if (year === '114' && school === '私醫' && subject === '生物') {
        const pageEnds = [7,13,20,28,33,40,46,50];
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          q.possibleImageMissing = false;
        }
      }
      if (year === '115' && school === '私醫' && subject === '生物') {
        const pageEnds = [6,11,17,23,28,34,39,45,50];
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          q.possibleImageMissing = false;
        }
      }
      if (year === '115' && school === '慈濟' && subject === '化學') {
        const pageEnds = [6,13,24,28,34,39,47,50];
        const figures = new Set([1,7,13,26,27,28,29,32,33,34,35,36,37,40,41,42,48,49]);
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          if (figures.has(q.number)) q.originalImages = [`assets/tcu115-chem-${q.number}.png`];
          if (q.number===1) q.originalImages.push('assets/tcu115-chem-1-options.png');
          q.possibleImageMissing = false;
        }
      }
      if (year === '114' && school === '慈濟' && subject === '化學') {
        const pageEnds = [8,14,25,30,37,44,50];
        const figures = new Set([9,12,14,26,27,28,29,31,33,34,36,37,39,41,44,46,47,50]);
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          if (figures.has(q.number)) q.originalImages = [`assets/tcu114-chem-${q.number}.png`];
          q.possibleImageMissing = false;
        }
      }
      if (year === '114' && school === '慈濟' && subject === '生物') {
        const pageEnds = [6,13,21,29,36,45,50];
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          if (q.number===6 || q.number===12) q.originalImages = [`assets/tcu114-bio-${q.number}.png`];
          q.possibleImageMissing = false;
        }
      }
      if (year === '115' && school === '慈濟' && subject === '生物') {
        const pageEnds = [5,13,19,25,30,36,43,50];
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          if (q.number===11 || q.number===12) q.originalImages = ['assets/tcu115-bio-11.png'];
          q.possibleImageMissing = false;
        }
      }
      if (year === '114' && school === '義守' && subject === '化學') {
        const pageEnds = [7,12,17,24,30,38,44,50];
        const figures = new Set([13,14,15,16,18,19,24,26,30,39,42,44]);
        const recoveredStems = new Map([
          [2,'下列何者是膠體？'],
          [38,'凍乾技術常應用於藥材保存，凍乾過程通常運行於水的相圖中的哪個區域？'],
          [50,'碳-14 的半衰期約為 5730 年，如果某古代中藥標本中的 ¹⁴C 含量變為原來的 1/4，則其年齡約為？']
        ]);
        const finalOptions = new Map([[1,'計算過程中的數字應取整至最接近的整數'],[37,'無法確定'],[49,'酮類']]);
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 1;
          if (figures.has(q.number)) q.originalImages = [`assets/isu114-chem-${q.number}.png`];
          if (recoveredStems.has(q.number)) {
            q.stem = recoveredStems.get(q.number);
            q.incomplete = false;
          }
          if (finalOptions.has(q.number)) q.options.D = finalOptions.get(q.number);
          q.possibleImageMissing = false;
        }
      }
      if (year === '115' && school === '義守' && subject === '化學') {
        const pageEnds = [9,15,24,29,33,40,50];
        const figures = new Set([14,15,16,25,26,27,28,29,30,31,32,33]);
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 1;
          if (figures.has(q.number)) q.originalImages = [`assets/isu115-chem-${q.number}.png`];
          if (q.number===16) q.originalImages.push('assets/isu115-chem-16-options.png');
          if (q.number===3) q.options.D = '200 g/mol';
          if (q.number===8) q.options.D = '46.8 克';
          if (q.number===9) {
            q.stem = '將 HCl 加入 3-甲基-1-戊烯會產生兩種產物，其中一個是 2-氯-3-甲基戊烷。另一個產物為何？';
            q.incomplete = false;
          }
          if (q.number===50) q.options.D = '因為五員環內酯才是唯一穩定的形式';
          q.possibleImageMissing = false;
        }
      }
      if (year === '115' && school === '義守' && subject === '生物') {
        const pageEnds = [11,19,26,32,39,46,50];
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 1;
          q.possibleImageMissing = false;
        }
      }
      if (year === '114' && school === '義守' && subject === '生物') {
        const pageEnds = [9,19,29,37,45,50];
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 1;
          if (q.number===45) q.originalImages = ['assets/isu114-bio-45.png'];
          q.possibleImageMissing = false;
        }
      }
      if (year === '114' && school === '中國醫' && subject === '生物') {
        const pageEnds = [6,10,16,21,25,32,39,46,50];
        const figures = new Map([[7,7],[8,7],[17,17],[18,17],[21,21],[23,23],[24,23],[37,37]]);
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          if (figures.has(q.number)) q.originalImages = [`assets/cmu114-bio-${figures.get(q.number)}.png`];
          q.possibleImageMissing = false;
        }
      }
      if (year === '115' && school === '中國醫' && subject === '生物') {
        const pageEnds = [8,14,20,26,31,36,41,46,50];
        const regulationPassage = '背景說明：在研究大腸桿菌（Escherichia coli）的基因調控時，科學家分析其在不同營養條件下的適應機制，特別關注 lac 操縱子（分解代謝）與 trp 操縱子（合成代謝）的表現，以及細胞內 cAMP–CRP 調控系統。';
        for (const q of parsed) {
          q.sourcePage = pageEnds.findIndex(end=>q.number<=end) + 2;
          q.possibleImageMissing = false;
          q.stem = q.stem.replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,'');
          for (const [letter,option] of Object.entries(q.options)) {
            q.options[letter] = option.replace(/(?<=\p{Script=Han}) (?=\p{Script=Han})/gu,'');
          }
          if (q.number === 3) {
            q.options = {A:'氧 O₂',B:'水 H₂O',C:'二氧化碳 CO₂',D:'菸鹼醯胺腺嘌呤二核苷酸磷酸（NADP⁺）'};
          }
          if (q.number === 29) {
            q.stem = q.stem.replace('H O ）還原為水， 2 2','H₂O₂）還原為水，');
            q.options.D = '過氧化氫酶（Catalase）';
          }
          if (q.number === 30 || q.number === 31) q.passage = regulationPassage;
        }
      }
      for (const q of parsed) {
        const answer = scan ? q.answer : key.get(q.number) || null;
        if (scan && (!answer || !(q.multiple ? [...answer].every(k=>Object.hasOwn(q.options,k)) : Object.hasOwn(q.options,answer)))) throw new Error(`Invalid scanned answer: ${rel(file)} #${q.number}`);
        const id = `${year}-${school}-${subject}-${String(q.number).padStart(3, '0')}`;
        records.push({ ...q, id, year, school, subject, answer, sourceFile: rel(file), answerFile: fs.existsSync(answerFile) ? rel(answerFile) : null,
          ...(scan ? {sourceType:'scan', answerPage:scan.answerPage, answerSource:'original'} : {}),
          explanation: '', references: [], reviewed: false });
      }
      report.sources.push({ path: rel(file), sha256: crypto.createHash('sha256').update(fs.readFileSync(scan ? file.slice(0,-3) : file)).digest('hex'), subject, school, year,
        parsed: parsed.length, answers: parsed.filter(q => scan ? !!q.answer : key.has(q.number)).length, incomplete: parsed.filter(q => q.incomplete).length,
        possibleImageMissing: parsed.filter(q => q.possibleImageMissing).length });
    }
  }
}
const pdfPapers = new URL('./pdf-papers/', import.meta.url);
for (const filename of fs.readdirSync(pdfPapers).filter(name => name.endsWith('.json')).sort()) {
  const {year, school, subject, sourceFile, answerFile, answerPage, questions} =
    JSON.parse(fs.readFileSync(new URL(filename, pdfPapers), 'utf8'));
  const pdf = path.join(ROOT, sourceFile);
  if (answerFile && !fs.existsSync(path.join(ROOT, answerFile))) {
    throw new Error(`Missing answer PDF: ${answerFile}`);
  }
  const numbers = new Set();
  for (const q of questions) {
    if (!Number.isInteger(q.number) || q.number < 1 || numbers.has(q.number) || !q.sourcePage) {
      throw new Error(`Invalid question number or source page: ${sourceFile} #${q.number}`);
    }
    numbers.add(q.number);
    if (q.type === 'written' && (!q.section || !q.stem?.trim() || q.answer || Object.keys(q.options).length)) {
      throw new Error(`Invalid written question: ${sourceFile} #${q.number}`);
    }
    if (q.type !== 'written' && (!q.answer || (!q.multiple && q.answer.length !== 1)
        || ![...q.answer].every(letter => q.options[letter]?.trim()))) {
      throw new Error(`Invalid official answer: ${sourceFile} #${q.number}`);
    }
    records.push({
      ...q, id: `${year}-${school}-${subject}-${String(q.number).padStart(3, '0')}`,
      year, school, subject, sourceFile,
      ...(q.type === 'written' ? {answerFile:null, answerPage:null} : {answerFile, answerPage, answerSource:'original'}),
      explanation: '', references: [], reviewed: false
    });
  }
  report.sources.push({
    path: sourceFile, sha256: crypto.createHash('sha256').update(fs.readFileSync(pdf)).digest('hex'),
    subject, school, year, parsed: questions.length, answers: questions.filter(q=>q.answer).length,
    incomplete: questions.filter(q => q.incomplete).length,
    possibleImageMissing: questions.filter(q => q.possibleImageMissing).length
  });
}
if (new Set(records.map(q => q.id)).size !== records.length) throw new Error('Duplicate question ID');
addRelated(records);
report.totals = {
  questions: records.length,
  withAnswer: records.filter(q => q.answer).length,
  incomplete: records.filter(q => q.incomplete).length,
  possibleImageMissing: records.filter(q => q.possibleImageMissing).length,
  relatedLinks: records.reduce((n, q) => n + q.related.length, 0),
  reviewedExplanations: records.filter(q => q.reviewed).length
};
fs.writeFileSync(OUT, `window.QUESTION_DATA=${JSON.stringify(records)};\nwindow.IMPORT_REPORT=${JSON.stringify(report, null, 2)};\n`);
fs.writeFileSync(path.resolve(import.meta.dirname, '..', 'import-report.json'), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.totals));

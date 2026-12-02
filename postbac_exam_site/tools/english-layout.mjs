// Start of each passage and the first and last numbered items that use it.
// These markers also delimit the last option of the preceding item.
const layouts = {
  '114-中國醫': [
    [16,20,'Loneliness is a common problem'],[21,25,'Charles Dickens, one of'],
    [26,28,'The post-COVID-19 condition'],[29,31,'Speech-language pathologists (SLPs) are'],
    [32,35,'The derogatory image of'],[36,40,'This survey study examined'],
    [41,45,'In contemporary global discourse'],[46,50,'This umbrella review critically evaluates']
  ],
  '115-中國醫': [
    [11,15,'Psychological research on resilience'],[16,20,'In public discussions of nutrition'],
    [21,25,'The distinction between Key Opinion Leaders'],[26,30,'Recent journalistic accounts'],
    [31,35,'Ovid’s Metamorphoses'],[36,40,'In contemporary higher education'],
    [41,45,'Cancer prevention is often discussed'],[46,50,'Obesity has become a major']
  ],
  '114-私醫': [
    [21,25,'Australia is facing growing'],[26,30,'Did you ever have that sensation'],
    [31,35,'The advent of online education'],[36,40,'Navigating the outdoors'],
    [41,45,'Chronic joint aches and pains'],[46,50,'In 2010, Steve Jobs']
  ],
  '115-私醫': [
    [21,25,'The rise of synthetic biology'],[26,30,'It seems that most universities'],
    [31,35,'Tourette’s syndrome'],[36,40,'The Mediterranean diet, modeled'],
    [41,45,'Many major supermarket chains'],[46,50,'For centuries, human civilization']
  ],
  '114-義守': [
    [26,30,'Mattson, who studies'],[31,35,'Antibiotics are powerful medication'],
    [36,40,'Infants are born as scientists'],[41,45,'Smart healthcare integrates advanced technologies'],[46,50,'The Ministry of Labor (MOL)']
  ],
  '115-義守': [
    [26,30,'The country has been paralyzed'],[31,35,'Cholesterol only becomes'],
    [36,40,'A new Italian restaurant'],[41,45,'Historians can trace the foundations'],
    [46,50,'In a woman’s life']
  ],
  '114-慈濟': [
    [31,35,'What we recognize today as depression'],[36,40,'One year after Russia’s invasion'],
    [41,45,'Seed plants are the foundation'],[46,50,'Chickenpox is a highly contagious']
  ],
  '115-慈濟': [
    [16,20,'Nearly 70% of American adults'],[21,25,'Integrating Social and Emotional Learning'],
    [26,30,'Generative AI has evolved'],[31,35,'In recent years, mindfulness practices'],[36,40,'The U.S. Food and Drug Administration (FDA) approved'],
    [41,45,'It is widely known that music'],[46,50,'The 2026 Milan-Cortina Winter Olympics']
  ],
  '114-高醫': [
    [31,35,'In the Amazon rainforest'],[36,40,'World Allergy Organization (WAO) published'],
    [41,45,'Global coffee prices have soared'],[46,50,'Allison Burk’s daughter']
  ],
  '115-高醫': [
    [31,35,'For centuries, real human bodies'],[36,40,'Bangladesh, a South Asian country'],
    [41,45,'The 2025 Dietary Guidelines for Americans'],[46,50,'In response to sustained inflationary pressure']
  ]
};

const scaffold = /\s+(?:(?:[IVⅢⅣⅡ]+\.\s*)?(?:Cloze(?: Test)?|Reading Comprehension|Essay Writing|Discourse Structure|Grammar)(?:\s*[:：]|\s*$)|(?:Passage|Article|Reading)\s+[A-D1-4]\s*$|【[A-D]】\s*$|Questions\s+\d+\s*[-–]\s*\d+[:：]|[三四]、(?:語文填空|閱讀測驗)|背面有試題|考試科目\s*英\s*文|(?:慈濟大學|中國醫藥大學|國立中興大學)\s*11[45]|11[45]\s*學年度(?:私立醫學校院聯合|學士後醫學系招生)考試?|本科目不可以使用計算機)/i;
const leftover = /(?:\b(?:Passage|Article|Reading)\s+[A-D1-4]\s+[A-Z]|【[A-D]】\s*\S|閱讀測驗[（(]|學年度.{0,22}招生考試|(?:Reading Comprehension|Discourse Structure|Essay Writing)\s*[:：])/;
function trimMeta(text) {
  const cut = text.search(scaffold);
  return (cut < 0 ? text : text.slice(0,cut)).trim();
}

export function repairEnglish(year, school, questions, raw, cleanPart) {
  if (school === '中興') return; // Both years use separately verified notes and transcriptions.
  const sections = layouts[`${year}-${school}`] || [];
  const byNumber = new Map(questions.map(q=>[q.number,q]));
  const body = raw.replaceAll('\f','\n').replace(/\s+/g,' ');
  for (const [first,last,marker] of sections) {
    if (!marker) continue;
    const previous = byNumber.get(first-1);
    let passage = '';
    for (const [key,value] of Object.entries(previous?.options ?? {})) {
      const at = value.indexOf(marker);
      if (at < 0) continue;
      previous.options[key] = trimMeta(value.slice(0,at));
      passage = cleanPart(value.slice(at));
    }
    if (!passage) {
      const start = body.indexOf(marker);
      const question = byNumber.get(first);
      const suffix = start < 0 ? '' : body.slice(start);
      const stemStart = question?.stem.slice(0,45);
      const end = stemStart ? suffix.indexOf(`${first}. ${stemStart}`) : suffix.search(new RegExp(`\\|?\\s${first}\\.\\s*\\(?A\\)`));
      if (end > 0) passage = suffix.slice(0,end).trim();
    }
    if (passage.length < 80) continue;
    for (let n=first;n<=last;n++) {
      const q = byNumber.get(n);
      if (!q) continue;
      q.passage = passage;
      if (!q.stem && Object.keys(q.options).length >= 4) {
        q.stem = `Choose the best answer for blank ${n}.`;
        q.incomplete = false;
      }
    }
  }
  for (const q of questions) {
    for (const [key,value] of Object.entries(q.options)) {
      const trimmed = trimMeta(value);
      // Keep the original for audit. If the remaining text is uncertain, block scoring.
      if (trimmed !== value) q.options[key] = trimmed;
      if (leftover.test(trimmed) || trimmed.length > 450) {
        q.layoutReview = true;
        q.incomplete = true;
      }
    }
  }
}

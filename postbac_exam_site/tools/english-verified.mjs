const tzuChose = {
  '114': [
    ['in','to','on','at'],['resulted from','distinguished from','together with','derived from'],
    ['them','whom','which','those'],['with','by','which','who'],['whose','what','which','where'],
    ['undocumented','inexcusable','expectant','condemnable'],['overestimate','overabundance','overwhelm','overhaul'],
    ['ominous','ostensible','objectionable','omnibus'],['integrity','amnesty','community','amenity'],
    ['consummation','concomitant','compromise','consequence'],['coarse','uncultured','rugged','crude'],
    ['on','of','down','to'],['life-and-death','black-and-white','up-and-down','long-and-short'],
    ['undermined','undertaken','undergone','underscored'],['particular','peculiar','circular','spectacular']
  ],
  '115': [
    ['anomalous','archipelagic','archaic','archetypal'],['posing','posing as','posing for','poses'],
    ['centenarians','adolescents','utilitarians','humanitarians'],['when','how','what','why'],
    ['by','with','which','as'],['aligning','encountering','installing','separating'],
    ['As far as','For example','In addition','On the other hand'],['ignore','pretend','provoke','regulate'],
    ['abstracts','enhances','hinders','interferes'],['actions','decisions','qualities','visions'],
    ['transform','to transform','transformed','transforming'],['it improves','does it improve','improved it','it has improved'],
    ['whether','if','unless','since'],['more than','inferior to','rather than','as soon as'],
    ['remain','remained','are remaining','would remain']
  ]
};
const tzuPassages = {
  '114': ['The world is witnessing an alarming increase','Comprehensive immigration reform has eluded','The Alaska pipeline starts'],
  '115': ['Nearly 70% of American adults','Integrating Social and Emotional Learning','Generative AI has evolved']
};
const cmuGroups = [
  [26,28,4,'Nerli conducted a randomized','The post-COVID-19 condition','immune parameters, but also outperforms pharmacologic treatments.'],
  [29,31,5,'Numerous other studies have documented','Speech-language pathologists (SLPs) are','measure of current word reading and vocabulary was considered.'],
  [32,35,5,'The etymology of “Karen” remains','The derogatory image of “Karen”','social justice objectives.']
];

const choices = values => Object.fromEntries(values.map((text,i)=>['ABCDE'[i],text]));
const flat = text => text.replace(/\s+/g,' ').trim();
function segment(text, from, to) {
  const start = text.indexOf(from);
  const end = text.indexOf(to,start+from.length);
  if (start<0 || end<0) throw new Error(`Passage marker missing: ${from} / ${to}`);
  return text.slice(start,end+to.length);
}
function withoutHeadings(text) {
  return text.replace(/^\s*(?:本試題.*?頁.*|.+(?:學年度|學年度).+招生考試\s*|英文\s*科?試題\s*|（如有缺頁.*)\s*$/gm,'');
}
function revive(q, n, options, passage, page) {
  Object.assign(q,{number:n,stem:`Choose the best answer for blank ${n}.`,options,passage,
    sourcePage:page,incomplete:false,possibleImageMissing:false,pdfLayoutChecked:true});
}
function underlineStem(q,segments,labelled=false) {
  let cursor = labelled ? q.stem.indexOf('\n')+1 : 0;
  q.stemUnderlines = segments.map((segment,index)=>{
    const start = q.stem.indexOf(segment,cursor);
    if (start<0) throw new Error(`Underlined text missing from question ${q.number}: ${segment}`);
    cursor = start + segment.length;
    return labelled ? [start,cursor,'ABCDE'[index]] : [start,cursor];
  });
}
function restoreEditingQuestions(byNumber,items) {
  for (const [index,[sentence,segments]] of items.entries()) {
    const q = byNumber.get(26+index);
    Object.assign(q,{
      stem:`Choose the underlined part that contains ungrammatical use of English.\n${sentence}`,
      options:choices(segments),
      incomplete:false,
      layoutReview:false
    });
    underlineStem(q,segments,true);
  }
}
export function applyVerifiedEnglish(year,school,questions,raw) {
  const source = flat(withoutHeadings(raw));
  if (school==='慈濟') {
    for (const [i,marker] of tzuPassages[year].entries()) {
      const n = 16+i*5;
      const start = source.indexOf(marker);
      const end = source.indexOf(`${n}. (A)`,start);
      if (start<0 || end<0) throw new Error(`Tzu Chi ${year} passage ${n} not found`);
      const passage = source.slice(start,end);
      for (let offset=0;offset<5;offset++) {
        const q = questions.find(x=>x.number===n+offset);
        revive(q,n+offset,choices(tzuChose[year][i*5+offset]),passage,
          year==='115' && i===1 && offset>0 ? 4 : i===2 ? 4 : 3);
        q.layoutReview = false;
      }
    }
    if (year==='115') {
      const pageEnds = [13,21,30,35,40,42,45,50];
      const mindfulness = segment(source,'In recent years, mindfulness practices','ultimately serve.')
        .replace(/英文科試題\s*本試題（含封面）共\s*9\s*頁：第\s*5\s*頁\s*/,'')
        .replace('___, the debate','__35__, the debate');
      const paragraphStarts = [
        [],['In academic subjects','Assessment of SEL'],[],
        ['As a result, mindfulness','Nevertheless, critics','According to these critics'],
        ['The plant, just outside','The Wegovy pill starts','After the fermentation','While this semaglutide','When diabetes patients','The Wegovy pill has'],
        ['Sound healing is an ancient','Sound healing sessions','Sound impacts us','A 2020 review','Sound healing is gaining'],
        ['Liu’s rise to prominence','During her two-year hiatus','Her performance in Milan','The narrative of Liu’s victory','In the aftermath of her victory']
      ];
      for (const q of questions) {
        q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
        q.pdfLayoutChecked = true;
        q.possibleImageMissing = false;
        q.options = Object.fromEntries(Object.entries(q.options).sort(([a],[b])=>a.localeCompare(b)));
        if (q.number>=31 && q.number<=35) q.passage = mindfulness;
        if (!q.passage) continue;
        const first = 16+5*Math.floor((q.number-16)/5);
        q.passage = q.passage.trim();
        for (const start of paragraphStarts[(first-16)/5]) q.passage = q.passage.replace(' '+start,'\n\n'+start);
        if (first<=26) {
          for (let blank=first;blank<first+5;blank++) q.passage = q.passage.replace(new RegExp(` ${blank}(?= )`),` __${blank}__`);
        }
      }
    }
    if (year==='114') {
      const pageEnds = [14,25,30,35,36,40,45,47,50];
      const passageContinuation = segment(source,'Much like depression today','little choice but to turn to an asylum.');
      const paragraphStarts = [
        [],[],['The steel pipe','Resting 27','One of the largest'],
        ['According to Dr. Wooster Beach','Unfortunately for Victorian doctors','Some Victorian doctors'],
        ['In Europe, the debate','Nonetheless, this strategic vision','As the social and economic','However, the risks','Both the situation','Europe’s security'],
        ['Staple crops are not the only foods','Seed plants have many other uses','Biodiversity ensures','The number of plant species'],
        ['A vaccine against chickenpox','Strong belief in that view','Another reason that','Today, use of the chickenpox vaccine']
      ];
      for (const q of questions) {
        q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
        q.pdfLayoutChecked = true;
        q.possibleImageMissing = false;
        q.options = Object.fromEntries(Object.entries(q.options).sort(([a],[b])=>a.localeCompare(b)));
        if (!q.passage) continue;
        const first = 16+5*Math.floor((q.number-16)/5);
        q.passage = q.passage.trim();
        if (first===31) q.passage += '\n\n'+passageContinuation;
        for (const start of paragraphStarts[(first-16)/5]) q.passage = q.passage.replace(' '+start,'\n\n'+start);
        if (first<=26) {
          for (let blank=first;blank<first+5;blank++) q.passage = q.passage.replace(new RegExp(` ${blank}(?= )`),` __${blank}__`);
        }
      }
    }
  }
  if (year==='114' && school==='中國醫') {
    for (const [first,last,page,optionStart,articleStart,articleEnd] of cmuGroups) {
      const at = source.indexOf(optionStart);
      const to = source.indexOf(articleStart,at);
      if (at<0 || to<0) throw new Error(`CMU ${first}: options not found`);
      const options = choices(source.slice(at,to).split(/\([B-D]\)\s*/).map(x=>x.trim()));
      const passage = segment(source,articleStart,articleEnd);
      for (let n=first;n<=last;n++) {
        const q = questions.find(x=>x.number===n) ?? {};
        revive(q,n,options,passage,n>=33?6:page);
        if (!questions.includes(q)) questions.push(q);
      }
    }
    const q25=questions.find(q=>q.number===25);
    q25.options.D='Centrally';
    q25.pdfLayoutChecked=true;
    const pageEnds = [11,20,28,32,35,38,40,40,45,46,50];
    for (const q of questions) {
      q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
      if (!q.passage) continue;
      q.passage=q.passage
        .replace(/(?:本試題[（(]含封面[）)]共計\s*12\s*頁之第\s*\d+\s*頁\s*)?中國醫藥大學\s*114\s*學年度學士後中醫學系入學招生考試\s*英文\s*試題\s*/g,' ')
        .trim();
    }
    const q40=questions.find(q=>q.number===40);
    q40.options={A:'Setting up national standards for their assessment is crucial.',
      B:'The ideal care models need not be specialized ones.',
      C:'Most hospitals prioritize recruiting qualified practitioners for the programs.',
      D:'Computerized health records and treatment summaries are widely used.'};
    q40.sourcePage=8;
    q40.pdfLayoutChecked=true;
    questions.sort((a,b)=>a.number-b.number);
  }
  if (year==='115' && school==='中國醫') {
    const pageEnds = [10,20,30,34,35,40,41,45,46,50];
    const paragraphStarts = new Map([
      [21,['A primary divergence']],
      [26,['Furthermore, the administration']],
      [31,['The thematic malleability','Furthermore, Ovid’s work','Perhaps the most significant']],
      [36,['The cognitive power of metaphors','The “assistant” metaphor','To counteract these cognitive distortions']],
      [41,['To generate globally comparable estimates','The central finding','Across all regions','The study’s contribution','The researchers also emphasize']],
      [46,['The purpose of the study','The researchers assessed','The findings showed','Biochemical results','The study contributes']]
    ]);
    for (const q of questions) {
      q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
      q.pdfLayoutChecked = true;
      q.possibleImageMissing = false;
      if (q.number === 10) q.options.D = 'verbose';
      if (q.number === 30) q.options.D = 'on';
      if (q.number === 42 || q.number === 47) q.stem = q.stem.replace(/ \.$/,' _____.');
      if (!q.passage) continue;
      const first = 11+5*Math.floor((q.number-11)/5);
      for (const start of paragraphStarts.get(first) ?? []) q.passage = q.passage.replace(' '+start,'\n\n'+start);
      if (first<=26) {
        for (let blank=first; blank<first+5; blank++) {
          q.passage = q.passage.replace(new RegExp(` ${blank}(?: (?=-)|(?= ))`),` __${blank}__`);
        }
      }
    }
  }
  if (year==='114' && school==='高醫') {
    const pageEnds = [9,19,27,30,34,37,40,44,46,50];
    const vocabulary = ['prolific','interim','stringent','initial','withdrew','fallacious','insinuate','judiciously','astute','impairs'];
    const paragraphStarts = [
      ['These carbon cowboys','The main issue with carbon credits','To ensure that carbon credits'],
      ['Allergy is often associated'],
      ['Last time coffee traded','Brazil, which produces','In Vietnam, which produces','Surging coffee prices','Consumers who drink out'],
      ['More adults are being diagnosed','Some doctors say','ADHD diagnoses and medication']
    ];
    for (const q of questions) {
      q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
      q.pdfLayoutChecked = true;
      q.possibleImageMissing = false;
      if (q.number<=10) underlineStem(q,[vocabulary[q.number-1]]);
      if (q.passage && q.number>=31) {
        for (const start of paragraphStarts[Math.floor((q.number-31)/5)]) {
          q.passage = q.passage.replace(' '+start,'\n\n'+start);
        }
        q.passage = q.passage.replace('COVID- 19','COVID-19');
      }
    }
    const byNumber = new Map(questions.map(q=>[q.number,q]));
    for (const [number,value] of [[10,'supplants'],[20,'untrammeled'],[25,'Never having before']]) byNumber.get(number).options.E = value;
    restoreEditingQuestions(byNumber,[
      ['Reaching seven hours of blissful, undisturbed sleep could very well involve placing limits on caffeine intake, drinking chamomile tea and averting our eyes to blue light before bedtime.', ['Reaching','undisturbed','placing','on','to']],
      ['If you would have gone to last night’s game, I am sure you would have enjoyed seeing our team win.', ['would have gone','night’s','would have','seeing','win']],
      ['Since the beginning of recorded history, man has struggled for full freedom and equality, and fought against oppression and restrain.', ['Since','recorded','has struggled','fought','restrain']],
      ['We’re in the unprecedenting situation where innumerable cultural forces are spinning our brains into fear-based thinking that not only leads to anxiety but also teaches us to use the anxiety-prone parts of our brain.', ['unprecedenting','where','are spinning','that','teaches']],
      ['Signs that someone is emotionally abusing you include them being demeaning, insulting, threatening, controlling, limiting your contact with friends and family, humiliating, intimidating, shaming, and overlooking your needs and wants.', ['emotionally','include','them','with','overlooking']]
    ]);
  }
  if (year==='114' && school==='私醫') {
    const pageEnds = [10,20,25,35,38,40,45,47,50];
    const paragraphStarts = [
      [],[],[],
      ['Pet Tag integrates','The accompanying Petstapic','Pet Tag and Petstapic ecosystem'],
      ['“As the progression','The criteria used','Before arthritic pain','“No one is too young'],
      ['Jobs’ apprehension','While adults may struggle','Addressing screen overuse','Importantly, not all screen time','Jobs’ primary concern']
    ];
    for (const q of questions) {
      q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
      q.pdfLayoutChecked = true;
      q.possibleImageMissing = false;
      q.options = Object.fromEntries(Object.entries(q.options).sort(([a],[b])=>a.localeCompare(b)));
      if (q.number===10) q.options.D = 'resignation';
      if (!q.passage) continue;
      const first = 21+5*Math.floor((q.number-21)/5);
      for (const start of paragraphStarts[(first-21)/5]) q.passage = q.passage.replace(' '+start,'\n\n'+start);
      if (first<=31) {
        for (let blank=first;blank<first+5;blank++) q.passage = q.passage.replace(new RegExp(` ${blank}(?= )`),` __${blank}__`);
      }
      if (first===41) q.passage = q.passage.replace(/ - (?=[A-Z])/g,'\n• ');
    }
  }
  if (year==='115' && school==='私醫') {
    // Page 9 contains the reading passage, with all its questions beginning on page 10.
    const pageEnds = [11,20,30,35,40,41,45,45,50];
    const paragraphStarts = [
      [],['Higher education institutions came to understand'],[],
      ['Sociological and epidemiological studies','Despite its documented benefits'],
      ['However, supermarkets and grocers','Supermarkets have also responded','Meanwhile, smaller companies','There is no doubt'],
      ['Physiologically, dreaming occurs','One of the leading contemporary frameworks','Simultaneously, psychologists','From an evolutionary perspective']
    ];
    for (const q of questions) {
      q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
      q.pdfLayoutChecked = true;
      q.possibleImageMissing = false;
      q.options = Object.fromEntries(Object.entries(q.options).sort(([a],[b])=>a.localeCompare(b)));
      if (q.number===10) q.options.D = 'manipulation';
      if (q.number===43) q.options.A = q.options.A.replace('own- brand','own-brand');
      if (!q.passage) continue;
      const first = 21+5*Math.floor((q.number-21)/5);
      for (const start of paragraphStarts[(first-21)/5]) q.passage = q.passage.replace(' '+start,'\n\n'+start);
      if (first<=31) {
        for (let blank=first;blank<first+5;blank++) q.passage = q.passage.replace(new RegExp(` ${blank}(?= )`),` __${blank}__`);
      }
    }
  }
  if (year==='114' && school==='義守') {
    const pageEnds = [11,23,30,35,40,43,45,50];
    const stemBlanks = new Map([
      [1,['consistently and','consistently _____ and']],
      [2,['extremely student','extremely _____ student']],
      [3,['expected to many','expected to _____ many']],
      [4,['a/an membrane','a/an _____ membrane']],
      [5,['he seemed and','he seemed _____ and']],
      [6,['try to this','try to _____ this']],
      [7,['meat sales .','meat sales _____.']],
      [8,['took over','took _____ over']],
      [9,['become in modern','become _____ in modern']],
      [10,['particularly disease','particularly _____ disease']],
      [11,['bitter, and salty','bitter, _____ and salty']],
      [12,['through pulse at','through pulse _____ at']],
      [13,['be all the and','be all the _____ and']],
      [14,['breed when','breed _____ when']],
      [15,['anti- compounds','anti-_____ compounds']],
      [19,['days, I keep','days, I _____ keep']],
      [20,['before .','before _____.']],
      [21,['If I the house last year, I rich now','If I _____ the house last year, I _____ rich now']],
      [22,['going on their','going _____ on their']],
      [23,['conducted herself .','conducted herself _____.']],
      [24,['insomnia, to fall','insomnia, _____ to fall']],
      [25,['engineer, in job','engineer, _____ in job']]
    ]);
    const paragraphStarts = [
      [],[],
      ['According to psycholinguist','However, it is important','During the first few months','This ability to recognize'],
      ['AI-powered tools','Despite significant advancements','The future of smart healthcare'],
      ['It is estimated','At the end of last year','The revision to Article','The president promulgated','Hung explained',
       'Families with critically ill','Furthermore, once','The ministry must','The MOL hopes','The ministry is not stalling']
    ];
    const pageHeading = /\s*(?:背面有試題\s*)?考試科目\s*英\s*文\s*考試日期\s*114\/4\/13\s*頁碼\/總頁[數數]\s*\d\/8\s*說明：.{0,700}?不得\s*攜出試場。\s*/g;
    for (const q of questions) {
      q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+1;
      q.pdfLayoutChecked = true;
      q.possibleImageMissing = false;
      q.options = Object.fromEntries(Object.entries(q.options).sort(([a],[b])=>a.localeCompare(b)));
      const blank = stemBlanks.get(q.number);
      if (blank) q.stem = q.stem.replace(...blank);
      if ((q.number>=36&&q.number<=40)||(q.number>=42&&q.number<=44)) q.stem = q.stem.replace(/ \.$/,' _____.');
      if (q.number===15) q.options.D = 'inflectional';
      if (!q.passage) continue;
      const first = 26+5*Math.floor((q.number-26)/5);
      q.passage = q.passage.replace(pageHeading,' ').trim();
      for (const start of paragraphStarts[(first-26)/5]) q.passage = q.passage.replace(' '+start,'\n\n'+start);
      if (first<=31) {
        for (let n=first;n<first+5;n++) q.passage = q.passage.replace(new RegExp(` ${n}(?= )`),` __${n}__`);
      }
    }
  }
  if (year==='115' && school==='義守') {
    const pageEnds = [12,20,30,40,43,45,50];
    const pageHeading = /\s*\d\/7\s+考試科目\s*英\s*文\s*考試日期\s*115\/3\/22\s*頁碼\/總頁[數數]\s*\d\/7\s*說明：.{0,700}?不得\s*攜出試場。\s*/g;
    const paragraphStarts = [
      [], ['Some say that cholesterol-rich'], [],
      ['The birth of cosmetic','However, it is not limited','The image of beauty','Sadly, for many people'],
      ['About ten years before']
    ];
    for (const q of questions) {
      q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+1;
      q.pdfLayoutChecked = true;
      q.possibleImageMissing = false;
      for (const letter of Object.keys(q.options)) {
        q.options[letter] = q.options[letter].replace(/\s+(?:背面有試題\s*)?\d\/7$/, '');
      }
      if (!q.passage) continue;
      const first = 26+5*Math.floor((q.number-26)/5);
      q.passage = q.passage.replace(pageHeading,' ').trim();
      for (const start of paragraphStarts[(first-26)/5]) q.passage = q.passage.replace(' '+start,'\n\n'+start);
      if (first<=36) {
        for (let n=first;n<first+5;n++) q.passage = q.passage.replace(new RegExp(` ${n}(?= )`),` __${n}__`);
      }
    }
  }
  if (year==='115' && school==='高醫') {
    const pageEnds = [10,20,27,30,35,37,40,44,45,50];
    const vocabulary = ['quashed','exhaustive','vigil','mitigate','persistent','adverse','sanctions','encroachment','recalcitrant','moribund'];
    const paragraphStarts = [
      ['An exhibition titled','Anatomical illustrations were','Access to bodies'],
      ['Local tour operators','Tourism is also seen'],
      ['Despite the administration’s','Controversy surrounds','Experts have identified'],
      ['The cumulative effect','That principle, however','A further complication']
    ];
    for (const q of questions) {
      q.sourcePage = pageEnds.findIndex(end=>q.number<=end)+2;
      q.pdfLayoutChecked = true;
      q.possibleImageMissing = false;
      if (q.number<=10) underlineStem(q,[vocabulary[q.number-1]]);
      if (q.passage && q.number>=31) {
        for (const start of paragraphStarts[Math.floor((q.number-31)/5)]) {
          q.passage = q.passage.replace(' '+start,'\n\n'+start);
        }
        q.passage = q.passage.replace(/\b(UNESCO-|visas-|ten-|middle-) (?=\w)/g,'$1');
      }
    }
    const byNumber = new Map(questions.map(q=>[q.number,q]));
    for (const [number,value] of [[10,'volatile'],[20,'scorched'],[25,'to submit']]) {
      byNumber.get(number).options.E = value;
    }
    const editingQuestions = [
      ['According to an index developed by London-based advisory firm Henley & Partners and based on proprietary data from the International Air Transport Association, Singaporeans can travel visa-free to 192 of the 227 countries and territories survey.',
        ['According to','London-based','proprietary','visa-free','survey']],
      ['The lawsuit was filed in the U.S. District Court for the District of Minnesota just days after a 37-year-old woman, Renee Macklin Good, shot in her car by an Immigration and Customs Enforcement agent.',
        ['was filed','for','37-year-old','shot','Immigration and Customs Enforcement']],
      ['The attending physician at the regional emergency department insisted that the critically ill patient was transferred to the intensive care unit without any delay, given that her overall condition had deteriorated significantly during the previous overnight monitoring period.',
        ['attending','at','was','given','had deteriorated']],
      ['Much as I liked her paintings, I couldn’t act as she was Picasso or someone like that when she clearly was an amateur, though very good for a beginner, of course.',
        ['Much as','act as','like that','when','though']],
      ['Everyone who was on the committee agreed that we should set aside some of the money we had collected to pay whoever still had to be paid for their work and then we should put all which was left into a savings account.',
        ['who was on the committee','we had collected','whoever still had to be paid','which was left','savings account']]
    ];
    restoreEditingQuestions(byNumber,editingQuestions);
  }
}

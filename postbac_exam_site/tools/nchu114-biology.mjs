const pages = [
  [2,[[164,234],[246,313],[327,394],[407,475],[487,555],[568,691],[[2,703,770],[3,148,162]]]],
  [3,[[177,259],[271,395],[405,475],[485,580],[592,674],[689,754]]],
  [4,[[151,220],[232,357],[367,437],[450,529],[540,610],[622,705],[[4,717,770],[5,150,176]]]],
  [5,[[198,270],[281,352],[363,444],[454,523],[534,606],[615,685],[696,765]]],
  [6,[[150,258],[273,342],[352,448],[459,529],[540,625],[635,705],[[6,716,770],[7,149,162]]]],
  [7,[[176,258],[269,352],[363,433],[443,514],[525,596],[606,704],[[7,714,769],[8,149,177]]]],
  [8,[[189,274],[283,368],[377,463],[471,543],[552,625],[633,705],[[8,714,770],[9,149,177]]]],
  [9,[[188,261],[270,340],[350,433],[445,515],[527,597],[608,676],[688,758]]],
  [10,[[149,220],[230,313],[324,408],[419,489],[501,570],[581,662],[675,756]]],
  [11,[[149,232],[242,326],[337,435],[446,740]]],
  [12,[[162,482],[502,633]]],
  [13,[[150,427],[435,716]]]
];
const answers = 'BACCDDACBBBADBA'
  + 'ABADACACCDABADD'
  + 'CDCCCDABBC CDBDB'.replaceAll(' ','')
  + 'BCBBDBBCCACACCB'
  + 'CDCABBCCAA';
const titles = [
  'Vitamin deficiency','Patellar reflex','Germ layers','Microglia','Reproductive homology','Inhalation','Neurotransmitters',
  'Smooth muscle','Myelin','Extracellular matrix','Cell determination','Lipoproteins','Pancreatic hormones',
  'Coronary flow','Acetylcholinesterase','Innate immunity','Toll-like receptors','Septic shock','Inflammation','Antigen presentation',
  'Gram-negative bacteria','Bacterial outer membrane','Immune recognition','Granulomatous infection','Fimbriae','Saturated fats','ATP structure',
  'Enzyme catalysis','Monosomy','Natural selection','Tetracyclines','Neuraminidase','Cholesterol synthesis','Insulin disulfide bonds',
  'Apolipoprotein RNA editing','Eicosanoids','Aromatase','Proline','Hematopoiesis','Apolipoprotein B','Interleukin 11',
  'TCA cofactors','Vitamin K and coagulation','Voltage-gated sodium channels','Collagen modification','Cytochrome c','Oxidative phosphorylation','Phosphofructokinase',
  'Urea cycle','Telomerase','Gluconeogenesis','Ubiquitin','Topoisomerase','Methionine','Chitin',
  'Pompe disease','Immune tolerance','Bacterial translation initiation','Calcitonin','Glycogen phosphorylase','Erythropoietin','Vitamin K recycling',
  'Feedback inhibition','Genome editing','Sickle cell disease','Reverse transcription','ATP cycle','Menstrual cycle','Nephron transport','Action potential'
];
export const biologyPaper = pages.flatMap(([p,items])=>items.map(rect=>Array.isArray(rect[0])?rect:[[p,...rect]]))
  .map((crops,i)=>[answers[i],titles[i],crops]);
if (biologyPaper.length !== 70 || answers.length !== 70 || titles.length !== 70) throw new Error('114 NCHU biology sequence must contain 70 items');
export function biologyTranscription() {
  return {expected:70,answerPage:4,questions:biologyPaper.map(([answer,stem,crops],i)=>({
    number:i+1,answer,stem,sourcePage:crops[0][0],imageQuestion:true,
    options:Object.fromEntries([... 'ABCD'].map(key=>[key,`見原卷選項 ${key}`])),
    originalImages:crops.map((_,k)=>`assets/nchu114-bio-${i+1}-${k+1}.png`)
  }))};
}

// PDF page, crop-top and crop-bottom in pixels at 75 DPI, verified on the original.
export const paper = [
  ['A','Gibbs free energy outside standard conditions',[[2,173,272]]],
  ['E','Gibbs free energy at equilibrium',[[2,288,373]]],
  ['E','Catalyst and equilibrium',[[2,389,476]]],
  ['B','History of atomic theory',[[2,490,575]]],
  ['B','Quantum numbers',[[2,590,698]]],
  ['B','Diastereotopic groups in proton NMR',[[2,708,811],[3,155,271]]],
  ['E','Arrhenius pre-exponential factor',[[3,283,372]]],
  ['A','Enzyme turnover number',[[3,386,474]]],
  ['C','Enzyme inhibition',[[3,486,603]]],
  ['D','Identify a structure from proton NMR',[[3,615,813],[4,153,315]]],
  ['B','Identify an ester from IR and NMR',[[4,327,713]]],
  ['D','Identify the final reaction product',[[4,725,825],[5,169,355]]],
  ['C','Third law of thermodynamics',[[5,371,470]]],
  ['A','Reversible isothermal expansion',[[5,484,573]]],
  ['C','Constant-volume process',[[5,600,688]]],
  ['B','van der Waals equation',[[5,703,792]]],
  ['D','First-order half-life',[[5,816,828],[6,154,228]]],
  ['B','Diels–Alder reaction',[[6,240,467]]],
  ['E','Identify the final reaction product',[[6,481,691]]],
  ['C','Identify the cycloaddition product',[[6,704,825],[7,151,313]]],
  ['C','Ionic strength and activity coefficient',[[7,325,415]]],
  ['B','Quadrupole mass spectrometry',[[7,427,515]]],
  ['D','Limitation of Beer–Lambert law',[[7,528,614]]],
  ['B','Reversible inhibition by increased substrate',[[7,630,717]]],
  ['B','Pauli exclusion principle',[[7,731,831]]],
  ['C','Valid atomic orbitals',[[8,170,256]]],
  ['C','Assign an R stereocenter',[[8,268,456]]],
  ['D','Hydrolysis of acyl derivatives',[[8,468,614]]],
  ['A','Chromatographic separation',[[8,629,716]]],
  ['B','UV–visible absorbance',[[8,731,818]]],
  ['B','Protein separation by molecular size',[[9,153,273]]],
  ['B','Entropy of mixing',[[9,285,372]]],
  ['A','Exothermic equilibrium and temperature',[[9,383,484]]],
  ['C','Reaction energy diagram',[[9,501,746]]],
  ['A','Determine the final reaction product',[[9,759,779],[10,151,367]]],
  ['D','IUPAC naming of a cycloalkene',[[10,375,513]]],
  ['C','Substrate reactivity in SN2',[[10,526,615]]],
  ['B','1,2-addition to a carbonyl',[[10,624,712]]],
  ['D','Tollens reagent',[[10,726,815]]],
  ['B','SN1 mechanism',[[11,151,241]]],
  ['AB','Factors affecting the equilibrium constant',[[11,286,375]]],
  ['BCE','Deviations from ideal-gas behavior',[[11,388,477]]],
  ['ABDE','Enzyme kinetics at saturation',[[11,488,595]]],
  ['AB','Maximum catalytic efficiency',[[11,606,706]]],
  ['BCE','Tailing in HPLC',[[11,719,818]]]
];

export function chemistryTranscription() {
  return {
    expected: paper.length, answerPage:3,
    questions:paper.map(([answer,title,crops],i)=>{
      const number=i+1;
      return {number,sourcePage:crops[0][0],answer,stem:title, imageQuestion:true,
        multiple:number>=41, options:Object.fromEntries([... 'ABCDE'].map(key=>[key,`見原卷選項 ${key}`])),
        originalImages:crops.map((_,k)=>`assets/nchu114-chem-${number}-${k+1}.png`)};
    })
  };
}

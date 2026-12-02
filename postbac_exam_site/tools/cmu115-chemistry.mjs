// Source pages and figures in 115年/中國醫/化學.pdf.
const pageEnds = [4,9,13,17,21,27,35,42,50];
const figures = new Map([[1,1],[2,1],[3,1],...[5,6,7,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24,25,47].map(n=>[n,n])]);
const imageChoices = new Set([7,12,13,15,16,17,18,19,20,21,22,23,24,25]);
const stems = new Map([
  [11,'關於酒石酸（tartaric acid，結構式為 HO₂CCH(OH)CH(OH)CO₂H）的敘述，下列選項何者正確？'],
  [21,'下列反應預期產生的主要產物為何？'],
  [30,'各反應 (1) 至 (3) 的焓變化量（ΔH）：\n(1) 2C₂H₂(g) + 5O₂(g) → 4CO₂(g) + 2H₂O(l)，ΔH = −2600 kJ\n(2) C(s) + O₂(g) → CO₂(g)，ΔH = −394 kJ\n(3) 2H₂(g) + O₂(g) → 2H₂O(l)，ΔH = −572 kJ\n求下列反應的焓變化量大小：2C(s) + H₂(g) → C₂H₂(g)。'],
  [34,'某係數未平衡的反應式如下：\nFeCr₂O₄(s) + K₂CO₃(s) + O₂(g) → K₂CrO₄(s) + Fe₂O₃(s) + CO₂(g)\n將 120 kg 的 FeCr₂O₄、288 kg 的 K₂CO₃ 與 75 kg 的 O₂ 置於反應容器中，實際得到 150 kg 的 K₂CrO₄。原子量：Fe = 55.85，Cr = 52.00，O = 16.00，C = 12.01，K = 39.10。下列選項何者正確？'],
  [35,'分子式為 C₃H₄ 的化合物，其結構異構物（structural isomers）及幾何異構物（geometric isomers）的總數為何？'],
  [37,'下列化合物具有何種官能基？\nHC≡CCH₂CH₂C(=O)NH₂'],
  [43,'下列哪一個配位化合物的中心金屬不具有 d⁸ 電子組態？'],
  [45,'第 5A 族元素與氫形成的氫化物，其沸點如下：SbH₃（−17 °C）、AsH₃（−55 °C）、PH₃（−87 °C）、NH₃（−33 °C）。前三者的沸點隨分子量降低而下降。下列何者是造成 NH₃ 沸點偏離趨勢的主要原因？'],
  [47,'依圖所示的 POCl₃ 分子結構，各原子的形式電荷（formal charge）為何？'],
  [49,'電化學電池由兩半反應組成，其標準還原電位如下：\nAg⁺(aq) + e⁻ → Ag(s)，E° = +0.80 V\nZn²⁺(aq) + 2e⁻ → Zn(s)，E° = −0.76 V\n根據上述資訊，在標準狀態下，判斷標準自由能變化量、標準電池電位與反應自發性的關係。下列選項何者正確？'],
  [50,'某原電池的標準電池電位 E° 為 1.10 V，反應過程中轉移的電子數為 2。試計算該反應的標準自由能變化量 ΔG°。（法拉第常數 F = 9.65 × 10⁴ C/mol）']
]);
const options = new Map([
  [28,['鑽石的反鍵結軌域能量較低，因此電子容易移動且具有金屬性','石墨烯的碳原子以 sp² 混成，容易導電','鑽石的碳原子以 sp³ 混成，形成三維共價網狀結構，容易導電','石墨烯的 π 軌域能量差較大，因此電子不易移動']],
  [29,['PCl₅','D₂O','NH₃','CH₃Cl']],
  [31,['Na₂S','BaO','CH₃NH₂','H₂O']],
  [34,['FeCr₂O₄ 為限量試劑','理論產量為 253 kg 的 K₂CrO₄','實際產率為 82%','O₂ 為催化劑']],
  [43,['[Ni(CN)₄]²⁻','[PdCl₄]²⁻','[Pt(NH₃)₄]²⁺','[Co(NH₃)₆]³⁺']],
  [44,['[Ni(CN)₄]²⁻','[NiCl₄]²⁻','[Zn(NH₃)₄]²⁺','[CoCl₄]²⁻']],
  [45,['NH₃ 分子間具有離子–偶極作用力，故沸點上升','NH₃ 分子結構為平面三角形，有利於分子間緊密堆積','NH₃ 分子可形成分子間氫鍵，導致其沸點顯著高於預期','NH₃ 分子中的氮原子電負度較低，使分子間作用力增強']],
  [46,['H₂O > NH₃ > HF > CH₄','HF > H₂O > NH₃ > CH₄','H₂O > HF > NH₃ > CH₄','CH₄ > NH₃ > HF > H₂O']]
]);

export function applyCmu115Chemistry(questions) {
  for (const q of questions) {
    const n = q.number;
    q.sourcePage = pageEnds.findIndex(end=>n<=end) + 2;
    if (figures.has(n)) q.originalImages = [`assets/cmu115-chem-${figures.get(n)}.png`];
    if (stems.has(n)) q.stem = stems.get(n);
    const choices = imageChoices.has(n) ? Array(4).fill('見上方原卷圖') : options.get(n);
    if (choices) q.options = Object.fromEntries(choices.map((value,i)=>['ABCD'[i],value]));
    if (Object.keys(q.options).join('') !== 'ABCD' || Object.values(q.options).some(text=>!text.trim())) {
      throw new Error(`115 中國醫化學第 ${n} 題選項有缺漏`);
    }
    q.possibleImageMissing = false;
  }
}

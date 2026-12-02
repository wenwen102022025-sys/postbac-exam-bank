// Read against 114年/114中國醫/化學.pdf. Image choices keep the A–D positions in the original figure.
const crops = new Set([1,3,5,6,7,8,9,11,12,16,17,18,19,21,23,24,25]);
const imageChoices = new Set([1,3,5,7,8,9,12,19,21,23,24]);
const pageEnds = [7,13,20,27,37,46,50];
const stems = new Map([
  [13,'分子式為 C₃H₄Cl₂ 的化合物總共有多少個（包含光學異構物）？'],
  [26,'將 10 mL 的 0.1 M 苯甲酸（C₆H₅COOH）水溶液與 10 mL 的 0.1 M 氫氧化鈉（NaOH）水溶液混合，關於反應後的混合溶液，下列何者為正確選項？'],
  [27,'當氧氣分子（O₂）獲得一個電子後，所得化合物之鍵級（bond order）為多少？'],
  [29,'下列哪一個配位化合物中的過渡金屬具有 d⁸ 電子組態？'],
  [32,'在一大氣壓且 0 °C 下，下列哪一個分子是液態？'],
  [33,'在氫氧化銨水溶液（NH₄OH(aq)）中，最主要存在於分子間的作用力類型為下列何者？'],
  [36,'某生將 15.7 g 的硝酸銨（NH₄NO₃）溶解於 150.0 mL 水中，配製為溶液 I。取出 20.0 mL 的溶液 I，加水使總體積達到 75.0 mL（溶液 II）。取出 15.0 mL 的溶液 II，加入 25.0 mL 的水（溶液 III）。最後混合 10.0 mL 的溶液 II 和 10.0 mL 的溶液 III，得到溶液 IV。請問最終溶液 IV 的硝酸銨濃度最接近下列何者？'],
  [41,'以水為溶劑配製溶液，HC₂H₃O₂ 和 HF 都是弱酸，且 HF 酸性較強，HCl 則是強酸。根據以上資訊，下列物質在水中的鹼性強度由強至弱，何者是正確選項？'],
  [43,'根據價殼層電子對排斥（VSEPR）理論，PCl₃ 的 Cl–P–Cl 鍵角最接近下列哪個值？'],
  [45,'根據分子軌域理論，下列哪一個分子可用以下電子組態描述？(σ₁ₛ)²(σ*₁ₛ)²(σ₂ₛ)²(σ*₂ₛ)²(π₂ₚ)⁴(σ₂ₚ)²'],
  [48,'一溶液中含有 2.0 × 10⁻³ M 的 Pb²⁺ 和 1.0 × 10⁻⁴ M 的 Cu⁺，兩種離子互相不影響。慢慢加入碘化鈉，請問混合溶液中的碘離子濃度至少要達到多少，才開始形成 CuI(s) 沉澱？（Kₛₚ(PbI₂) = 1.4 × 10⁻⁸，Kₛₚ(CuI) = 5.3 × 10⁻¹²）'],
  [49,'將氨水緩慢滴加至含有 Cu²⁺ 的水溶液中，一開始觀察到沉澱物產生，最可能是下列哪個化合物？'],
  [50,'下列哪一種配位化合物與硝酸銀水溶液（AgNO₃(aq)）反應時，最容易形成氯化銀（AgCl(s)）沉澱？']
]);
const options = new Map([
  [10,['Rh(PPh₃)₃CO','Ru(PPh₃)₃Cl','Rh(PPh₃)₄Cl','Rh(PPh₃)₃Cl']],
  [17,['(E)-pent-1-yn-3-ene','(E)-pent-2-en-4-yne','(E)-pent-3-en-1-yne','(E)-pent-4-yn-2-ene']],
  [28,['NO','CO','N₂','Ni(CO)₄']],
  [29,['[Ti(H₂O)₆]²⁺','[Zn(NH₃)₄]²⁺','[Mn(CN)₆]³⁻','[NiBr₄]²⁻']],
  [30,['NCl₃','PBr₃','CO₂','SF₂']],
  [32,['二氧化碳（CO₂）','氫化鈉（NaH）','溴（Br₂）','甲烷（CH₄）']],
  [35,['標準自由能變化 ΔG° = 0','自由能變化 ΔG = 0','標準電池電位 E° = 0','反應商 Q = 1']],
  [38,['碳（C）','磷（P）','鋁（Al）','鎂（Mg）']],
  [40,['共 1 個','共 2 個','共 3 個','共 4 個']],
  [41,['C₂H₃O₂⁻ > F⁻ > H₂O > Cl⁻','Cl⁻ > F⁻ > C₂H₃O₂⁻ > H₂O','C₂H₃O₂⁻ > F⁻ > Cl⁻ > H₂O','OH⁻ > C₂H₃O₂⁻ > Cl⁻ > F⁻']],
  [42,['1s²2s²2p⁶3s²3p⁴','1s²2s²2p⁶3s²3p⁶4s²4p⁴','3s²3p⁴','1s²2s²2p⁴']],
  [44,['NaH(s) + H₂O(l) → H₂(g) + NaOH(aq)','4NaH(s) + 2H₂O(l) → 4H₂(g) + 4Na(s) + O₂(g)','2NaH(s) + H₂O(l) → Na₂O(s) + 2H₂(g)','NaH(s) + 3H₂O(l) → 3H₂(g) + O₂(g) + NaOH(aq)']],
  [45,['NO','HF','B₂','CO']],
  [46,['在恆溫條件下，化學反應的標準焓變（ΔH°）必定為零','根據熱力學第二定律，系統的熵變（ΔSₛᵧₛ）必須大於零，即為自發過程','如果 ΔSₛᵤᵣᵣ > 0，則該過程處於平衡狀態','放熱反應不一定是自發過程']],
  [49,['CuO','Cu₂O','Cu(OH)₂','[Cu(NH₃)₄]²⁺']],
  [50,['Na₃CrCl₆','Cr(NH₃)₃Cl₃','Na₂Cr(C₂O₄)₂Cl₂','Cr(NH₃)₆Cl₃']]
]);

export function applyCmu114Chemistry(questions) {
  for (const q of questions) {
    const n = q.number;
    q.sourcePage = pageEnds.findIndex(end=>n<=end) + 2;
    if (stems.has(n)) q.stem = stems.get(n);
    const values = imageChoices.has(n) ? Array(4).fill('見上方原卷圖') : options.get(n);
    if (values) q.options = Object.fromEntries(values.map((value,i)=>['ABCD'[i],value]));
    if (crops.has(n)) q.originalImages = [`assets/cmu114-chem-${n}.png`];
    if (Object.keys(q.options).join('') !== 'ABCD' || Object.values(q.options).some(text=>!text.trim())) {
      throw new Error(`114 中國醫化學第 ${n} 題選項有缺漏`);
    }
    q.possibleImageMissing = false;
  }
}

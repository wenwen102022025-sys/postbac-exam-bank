(() => {
  const prefix = '115-中興-生物-';
  const id = n => prefix + String(n).padStart(3,'0');
  const rows = [
    ['消化與內分泌','C。胰臟的外分泌腺泡把消化酵素經導管送到十二指腸，胰島則把胰島素、升糖素等送入血液。A、D、E 是主要內分泌腺；B 卵巢會釋放卵母細胞與激素，但沒有胰臟這種經導管分泌消化液的外分泌部。'],
    ['含氮廢物排泄','D。鳥類主要排出尿酸，尿酸溶解度低，可用較少水分排出。鮭魚多經鰓排氨，成蛙多排尿素（蝌蚪多排氨），哺乳類如虎主要排尿素。'],
    ['受精與著床','B。人類通常在輸卵管壺腹部受精。A 卵巢負責排卵，C 陰道是精子進入的通道，D 子宮主要是囊胚著床及胎兒發育的位置。'],
    ['跨膜運輸','A。腸腔側 SGLT1 利用 Na⁺ 順電化學梯度進入的能量共同運輸葡萄糖。基底外側 Na⁺/K⁺-ATPase 維持鈉梯度，GLUT2 則讓葡萄糖往血側移動。K⁺、H⁺ 與 Co²⁺ 不是 SGLT1 的共運離子。'],
    ['類固醇與腎上腺','D。膽固醇先轉成 pregnenolone，再依組織酵素生成皮質醇、醛固酮或性類固醇。A 色胺酸可生成血清素，B 酪胺酸可生成兒茶酚胺，C 葡萄糖不是類固醇生成的直接前驅物。'],
    ['受精與著床','D。著床後的合體滋養層分泌 hCG，刺激黃體 LH 受體，讓黃體持續分泌黃體素以維持子宮內膜。A 泌乳激素主要介入泌乳；B 雌激素與 C DHEAS 不負責此項黃體救援，也不是妊娠檢測的目標。'],
    ['性腺分化','C。Y 染色體上的 SRY 促進 SOX9 表現與睪丸分化。A 雄激素受體負責接收雄激素，B 雌激素受體負責接收雌激素，D 抗穆勒氏管激素（題中的 MIF）則是睪丸分化後的下游訊號。'],
    ['膜電位與動作電位','C。典型神經元內 K⁺ 高、外 Na⁺ 高，靜息時 K⁺ 漏通道讓電位接近 K⁺ 平衡電位。A、B 把濃度分布說反或說平；D 細胞內 Cl⁻ 在典型成熟神經元通常較低；E Ca²⁺ 通透並非此靜息電位的主要決定因素。'],
    ['蛋白質構形','C。Ramachandran plot 的兩軸是主鏈 φ（N–Cα）和 ψ（Cα–羰碳）二面角，顯示受立體障礙約束的允許區域。側鏈 pKa、整體熱穩定性與二硫鍵位置都不是圖的軸。'],
    ['蛋白質構形','C。分子伴護蛋白暫時遮蔽易聚集表面，協助蛋白質避免錯折。A 折疊資訊主要來自胺基酸序列，B 肽鍵由核糖體催化，D 真核細胞也有 Hsp70 等伴護蛋白。'],
    ['血紅素與氣體運輸','C。O₂ 結合使四聚體由低親和力 T 態偏向高親和力 R 態，其他次單元更容易結合 O₂，因此飽和曲線為 S 形。若獨立結合就沒有合作性；主要是次單元間構形改變，血紅素的 Fe²⁺ 在可逆氧合時也未轉為 Fe³⁺。'],
    ['粒線體與氧化磷酸化','D。依選項，電子傳遞鏈所驅動的氧化磷酸化產生最多 ATP。電子傳遞鏈建立質子梯度，由 ATP synthase 合成 ATP。糖解與 TCA 循環直接產生的 ATP 或 GTP 較少，乳酸發酵本身只再生 NAD⁺。'],
    ['粒線體與氧化磷酸化','B。精確地說，細胞質 NADH 的還原當量經蘋果酸–天門冬胺酸或甘油磷酸穿梭轉入粒線體的氧化磷酸化，NADH 分子本身不穿過內膜。FADH₂ 的電子經載體進入鏈，O₂ 在複合體 IV 接受電子；其目的也不是合成葡萄糖或必然生成乙醯乙酸。'],
    ['胺基酸氮代謝','A。Glutamine synthetase 用 ATP 把 NH₄⁺ 接到麩胺酸，生成可供核苷酸及胺基糖合成的麩醯胺。B 互轉麩胺酸與 α-酮戊二酸，C 合成天門冬醯胺，D 消耗麩醯胺生成麩胺酸。'],
    ['轉錄與轉譯','A。有 TATA box 的真核啟動子可由 TFIID 的 TBP 辨認；許多真核啟動子其實不含 TATA。B 與 D 分別是細菌、真核轉譯起始訊號；C 是細菌典型 −10 啟動子元件。'],
    ['呼吸力學','B。以常用的考試分類，內肋間肌骨間部協助用力呼氣。吸氣時橫膈收縮、外肋間肌抬高肋骨，胸鎖乳突肌在用力吸氣時協助抬高胸骨。內肋間肌肋軟骨間部可協助吸氣，故原選項所稱內肋間肌需依部位理解。'],
    ['心臟電生理','A。竇房結在正常情況有最快的自發舒張期去極化，率先達到閾值而主導心律。房室結、希氏束與浦肯野系統主要傳導，亦可在更快的節律來源失效時產生較慢的逸搏。'],
    ['體液調節','B。酒精可抑制 ADH（vasopressin）釋放，降低集合管水分再吸收而增加尿量，可能加重口渴與脫水。Renin、aldosterone、angiotensin II 屬腎素－血管張力素－醛固酮系統；宿醉也受其他機制影響。'],
    ['受精與著床','D。初級卵母細胞出生前停在減數分裂 I 前期，排卵前後完成 I，次級卵母細胞則停在 II 中期，通常由精子進入後的 Ca²⁺ 訊號觸發完成 II，排出第二極體。性交本身不構成該訊號。'],
    ['細胞死亡','B。典型成體雌雄同體線蟲的體細胞譜系有 131 個細胞依發育程式凋亡，1090 − 131 = 959。吞噬主要清除細胞殘骸；自噬回收胞內成分；鐵死亡的特徵是鐵依賴的脂質過氧化。'],
    ['細胞訊息傳導','C。胰島素受體具有內在酪胺酸激酶活性，刺激後自磷酸化並透過 IRS 傳至 PI3K–Akt 等路徑。A adenylate cyclase 與 B PLC 常是其他受體的下游效應器，D GPCR 不屬胰島素受體的結構類別。'],
    ['類固醇與腎上腺','C。長期糖皮質激素過多可見滿月臉與背頸脂肪堆積，集合稱 Cushing syndrome。嗜鉻細胞瘤涉及兒茶酚胺，Addison 病涉及原發性腎上腺皮質低下，Graves 病涉及甲狀腺活性過高。'],
    ['消化與內分泌','D。Ghrelin 多由胃分泌，空腹時上升並促進食慾。Gastrin 促進胃酸分泌，histamine 可經 H₂ 受體刺激胃壁細胞，somatostatin 廣泛抑制消化與內分泌分泌。'],
    ['維生素 K 與凝血','D。部分腸道菌可製造 menaquinones（維生素 K₂）。維生素 K 供凝血因子 II、VII、IX、X 等做 γ-羧化。A 涉及視覺與上皮，B₆ 常參與胺基酸代謝，C 參與膠原羥化。腹瀉是否造成缺乏，仍視吸收與病程而定。'],
    ['血糖與胰島素','B。第一型糖尿病典型是自體免疫破壞胰島 β 細胞，使胰島素不足；α 細胞主要分泌升糖素。慢性高血糖、第二型常有胰島素阻抗，以及腎、眼、心血管與足部併發症都符合其餘選項。'],
    ['血紅素與氣體運輸','C。胎兒 HbF 是 α₂γ₂，γ 鏈構成的中央腔與 2,3-BPG 結合較弱，使 HbF 比母體 HbA 親氧力高。α 鏈兩者共有，β 是成人 HbA 所用，ζ 主要見於較早期胚胎型血紅素。'],
    ['感覺生理','A。相同面積有更多感覺受器時，每個感覺單位的受器野通常較小，刺激位置較易辨別。減少受器密度會降低辨識能力，運動單位不直接決定定位，快速適應受器也不擅長持續回報固定刺激。'],
    ['視覺生理','B。水平細胞在視網膜外網狀層整合鄰近感光細胞訊號，形成側抑制與中心－周圍拮抗，強化局部對比。動作方向、色素再生、中央凹的高密度錐細胞及暗適應，分別涉及其他較直接的機轉。'],
    ['鈣訊號與肌肉','B。骨骼肌 Ca²⁺ 結合 troponin C，移動 tropomyosin；平滑肌用 Ca²⁺–calmodulin 活化 MLCK，再磷酸化肌球蛋白輕鏈。骨骼肌單次收縮主要由肌漿網放鈣；平滑肌無典型 T 小管，且仍含 tropomyosin。'],
    ['類固醇與腎上腺','C。醛固酮不足降低遠端腎元鈉再吸收與鉀分泌，易出現低血壓、低血鈉、高血鉀。高 ACTH 可伴隨原發性腎上腺低下，但不足以直接解釋此電解質組合；PTH 與甲狀腺素調節的標的不同。'],
    ['血糖與胰島素','C。血腦障壁以 GLUT1 為主，神經元多用高親和力 GLUT3，主要攝取並不要求胰島素即時刺激。腦仍有胰島素受體、平時以葡萄糖為重要燃料，攝取不限定進食期，肝臟才是重要肝醣儲存器官。'],
    ['細胞訊息傳導','D。β 腎上腺素受體經 Gs 活化 adenylyl cyclase，使 ATP 轉為 cAMP，cAMP 活化 PKA，PKA 再磷酸化靶蛋白。PDE 負責水解 cAMP，且蛋白質磷酸化位於 PKA 活化之後。'],
    ['感覺生理','B。纖毛束朝較高端偏轉使機械閘控陽離子通道開啟；內淋巴富含 K⁺ 且電位較正，K⁺ 進入毛細胞，使其去極化。成熟哺乳類耳蝸毛細胞已無 kinocilium，題幹是以偏轉方向的通用模型表述。'],
    ['膜電位與動作電位','C。尖峰時 Na⁺ 通道快速失活，向內電流減少；延遲整流 K⁺ 通道開啟，K⁺ 外流接手再極化。這不是 Na⁺ 通道單純關閉、Cl⁻ 內流或泵在毫秒內直接把尖峰拉回，也不需要細胞外鈉突然下降。'],
    ['神經突觸','C。考點是突觸前乙醯膽鹼釋放依賴 SNARE 介導的囊泡融合，肉毒桿菌毒素干擾這一步。突觸後受體阻斷、膽鹼酯酶增強、直接阻止肌膜去極化及直接阻斷鈣內流都不是本題機轉。'],
    ['DNA 複製與修復','D。Topoisomerase 暫時切開一股或兩股 DNA 並再接合以更改拓樸，釋放解旋前方的超螺旋張力。聚合酶延伸 DNA，連接酶封合缺口，解旋酶分開配對股但不能單獨排除累積扭轉。'],
    ['糖解與丙酮酸代謝','A。糖解每分子葡萄糖淨得 2 ATP、產生 2 NADH；乳酸去氫酶把丙酮酸還原成乳酸時又消耗 2 NADH，再生 NAD⁺，所以整段淨 NADH 為零。4 ATP 是糖解產生的毛額；36 ATP 不適用乳酸發酵。'],
    ['蛋白質構形','B。摺疊限制多肽可採取的構形，多肽本身的構形熵下降。整個系統還要看溶劑，不能由此推論總熵一定下降。變性可破壞非共價作用，二硫鍵通常需還原條件；固有無序蛋白也沒有固定緊密構形。'],
    ['胺基酸氮代謝','A。葡萄糖－丙胺酸循環中，肌肉的丙酮酸接受胺基成為 alanine。肝臟回收丙酮酸供糖質新生，移出的氮可進入尿素循環。其他組織也常以麩醯胺運氮，但題目指的是連結丙酮酸的循環。'],
    ['蛋白質修飾','C。N-linked glycosylation 多從 ER 在 Asn–X–Ser/Thr（X 通常非 Pro）的 Asn 側鏈醯胺氮添加寡醣。Ser、Thr 是常見 O-linked 位點，Tyr 也不是典型 N-linked 位點。'],
    ['酵素動力學','A。競爭抑制劑與底物競逐結合，需更高底物濃度才能達到一半 Vmax，因此表觀 Km 上升。底物極高時可克服抑制，使 Vmax 不變；Vmax 下降常提示其他抑制模式。'],
    ['糖解與丙酮酸代謝','B。丙酮酸脫氫酶複合體將丙酮酸氧化脫羧，產生 acetyl-CoA、CO₂、NADH。A 將丙酮酸羧化為 oxaloacetate；C 的方向是 PEP 至丙酮酸；D 催化 oxaloacetate 至 PEP。'],
    ['鈣訊號與肌肉','A。Calmodulin 的四個 EF-hand 由兩段 α 螺旋夾住配位 Ca²⁺ 的環。D「helix-loop-helix」可概述外形，但 EF-hand 是特定的鈣結合模體。Leucine zipper 與 zinc finger 典型參與蛋白配對與鋅配位等功能。'],
    ['醣類結構','D。α-、β-D-glucose 只在 C1 異頭碳不同；開環成醛後再閉合可由兩面形成不同異頭物。D/L 是對映異構，葡萄糖與果糖的羰基類型不同，半乳糖與葡萄糖則在 C4 差向。'],
    ['粒線體與氧化磷酸化','C。此調控特徵符合粒線體 NAD⁺ 依賴的 isocitrate dehydrogenase：ADP 促進，ATP 與 NADH 抑制。α-ketoglutarate dehydrogenase 也受 NADH 等調控；檸檬酸合成酶與琥珀酸脫氫酶不符合題目的特定組合。'],
    ['核苷酸代謝','C。PRPP 提供活化的核糖磷酸，供嘌呤從頭合成、乳清酸轉成 OMP，以及使用磷酸核糖轉移酶的補救路徑。PRA、GAR、FGAR 都是嘌呤從頭合成的專屬後續中間物。'],
    ['糖解與丙酮酸代謝','C。Phosphoglycerate kinase 將 1,3-BPG 的高能磷酸轉給 ADP、形成 ATP 和 3-PG。葡萄糖-6-磷酸與果糖-1,6-二磷酸在前半段，3-PG 是這一步的產物。另一個底物層次磷酸化底物是 PEP。'],
    ['粒線體與氧化磷酸化','A。複合體 III 的 Q cycle 與複合體 IV 偶聯的質子轉移，都使膜間腔側質子增加。H⁺ 沿梯度往基質回流主要在 ATP synthase，並非 Ca²⁺ 或 K⁺ 是該鏈的主要耦聯離子。'],
    ['核苷酸代謝','C。5-FU 的代謝物 FdUMP 與 thymidylate synthase 及還原型葉酸形成穩定複合物，使 dUMP 難以轉成 dTMP。其他代謝物也可影響 RNA。DHFR、ribonucleotide reductase 與 topoisomerase 不是題目問的主要酵素標的。'],
    ['醇類代謝','A。Ethanol 先由 alcohol dehydrogenase 轉成 acetaldehyde，再由 aldehyde dehydrogenase 氧化成 acetate。Disulfiram 主要抑制第二步，讓乙醛累積。COMT 與 dopa decarboxylase 是其他神經傳遞物代謝酵素。'],
    ['轉錄與轉譯','C。在典型細菌轉錄模型，σ 協助核心 RNA 聚合酶辨認啟動子；啟動子逃逸後，延伸由多次單元核心酶執行。σ 可能暫時保留，非延伸的必備組件。TFIIH 屬真核 RNA polymerase II 起始機制。'],
    ['脂肪酸代謝','C。胰島素促進 acetyl-CoA carboxylase 生成 malonyl-CoA；它既供脂肪酸合成，也抑制 CPT1，使長鏈脂醯基較少進入粒線體 β 氧化。Citrate 可促進 ACC，acetyl-CoA 是原料，succinyl-CoA 不直接扮演此回饋訊號。'],
    ['染色體結構','C。端粒富 G 的單股 DNA 可由四個 guanine 組成平面的 G quartet，多層堆疊形成 G-quadruplex，並受單價陽離子穩定。α 螺旋是典型蛋白質結構；hairpin、cruciform 是其他核酸摺疊，並非此題的富 G 模體。'],
    ['DNA 複製與修復','B。Holliday junction 是同源重組過程中 DNA 股交換形成的四臂交叉中間物。複製叉是解旋並複製的 Y 形結構，bubble 是局部打開的雙股區，primosome 是啟動引子合成的蛋白複合體。'],
    ['蛋白質修飾','C。E3 泛素連接酶辨認底物及其 degron，協助把泛素交給該底物，決定多數選擇性。E1 活化泛素，E2 攜帶泛素，26S 蛋白酶體辨識多泛素化蛋白並降解。'],
    ['跨膜運輸','C。分泌性腹瀉可由腸腔 Cl⁻ 分泌增加或 NaCl 吸收減少造成；Cl⁻ 進入腔側時 Na⁺ 隨電化學梯度、水隨滲透梯度移動。單談 K⁺ 吸收或分泌不能概括主要機轉，基底側細胞攝入電解質也不等同腔內淨分泌。'],
    ['神經突觸','B。X 單獨是閾下 EPSP，合併 Y 達閾值，最簡單解釋是第二個興奮輸入的空間加成。合併 Z 時電位接近靜息，符合抑制性超極化或分流降低 X 的作用。兩者均興奮或均抑制無法同時解釋這組結果。'],
    ['膜電位與動作電位','B。外 Na⁺ 較高且細胞內帶負電，兩者都驅動 Na⁺ 內流。K⁺ 濃度梯度向外而電力向內；Cl⁻ 的電力通常向外、濃度梯度通常向內，兩者並不都指向細胞外。'],
    ['自律神經','B。Muscarinic 阻斷減少瞳孔括約肌與睫狀肌作用、減少汗腺分泌並解除心臟迷走神經作用，符合散瞳、視糊、乾燥與心搏過速。A、E 可解釋部分交感徵象；膽鹼酯酶抑制常導致分泌增加與縮瞳，nicotinic 活化的位點也不吻合。'],
    ['視覺生理','A。低照度以視桿為主。通往主要視覺皮質的典型路徑依序經雙極細胞、神經節細胞、視神經與外側膝狀體。哺乳類主要暗視路徑另可經 AII 無軸突細胞轉接；上丘與頂蓋前區主要處理其他視覺反射或定位。'],
    ['血紅素與氣體運輸','A。紅血球內 carbonic anhydrase 加速 CO₂ + H₂O ⇄ H₂CO₃ ⇄ HCO₃⁻ + H⁺。組織端生成 HCO₃⁻ 後經 AE1 換出、Cl⁻ 換入；肺端逆向。Catalase 分解過氧化氫，淋巴球不是氣體運輸主力。'],
    ['消化與內分泌','C。Tirzepatide 同時活化 GIP 與 GLP-1 受體，屬雙重腸泌素受體促效劑。Ghrelin 是飢餓訊號、insulin 主要作用於自身受體、leptin 為脂肪組織的能量儲存訊號，皆非此藥直接模擬的兩個靶點。'],
    ['細胞訊息傳導','B。Sildenafil 抑制 PDE5，降低 cGMP 分解，使 NO–可溶性 guanylyl cyclase 的 cGMP 訊號維持較久。PDE5 的主要底物是 cGMP；ribonuclease 的底物是 RNA，不是此路徑的酵素。'],
    ['胚胎發育','C。肢芽後緣極化活性區的 Sonic hedgehog（SHH）建立前後軸指趾模式；異位 SHH 訊號可導致額外指／趾。FGF 維持肢芽長出，BMP 參與骨骼與趾間組織發育，HOX 也影響肢體模式，但題目指的是這個經典的誘導訊號。'],
    ['胺基酸氮代謝','D。Leucine 和 lysine 是兩種純生酮胺基酸。Leucine 的分解可供 acetyl-CoA 與 acetoacetate；alanine、serine 可轉成丙酮酸，glutamate 可轉 α-酮戊二酸，皆有生糖碳骨架。是否出現酮症仍取決於整體代謝狀態。'],
    ['蛋白質構形','A。Intrinsically disordered proteins 在生理情況常為動態構形集合，仍可參與訊息傳遞、調控及多方結合。伴護蛋白依功能、纖維蛋白依形態、膜蛋白依位置分類，不能由那三個名稱推論沒有固定構形。'],
    ['維生素 K 與凝血','D。還原型維生素 K 是 γ-glutamyl carboxylase 的輔因子，使凝血因子部分 Glu 變成可結合 Ca²⁺ 的 Gla，協助附著在帶負電的膜表面。維生素 A、D、E 的典型生理功能不同。'],
    ['DNA 複製與修復','C。DNA glycosylase 切斷受損鹼基與去氧核糖的糖苷鍵，先留下無鹼基 AP site。AP endonuclease 後續切開骨架，DNA polymerase 補上缺口，DNA ligase 最後封合。'],
    ['轉錄與轉譯','E。A 位 aminoacyl-tRNA 的 α-胺基進攻 P 位 peptidyl-tRNA 的酯羰基，生長中的肽鏈轉移到 A 位。催化中心主要由 rRNA 構成，沒有每次成鍵直接消耗四個 ATP；水不是延伸時的親核體。A 描述的直接鹼催化並非本題可確立的機制。'],
    ['細胞訊息傳導','B。cAMP 結合 PKA 的調節次單元，使催化次單元能磷酸化目標。cGMP 典型活化 PKG；膜上鈣通道不是 PKA 的直接啟動器；PKA 的代謝效果因組織及刺激而異，不能歸為促進脂肪酸合成。'],
    ['細胞訊息傳導','D。PLC 將膜上的 PIP₂ 裂成可擴散的 IP₃ 與留在膜上的 DAG。IP₃ 再促進 ER 放出 Ca²⁺，DAG 可協助活化 PKC。Ca²⁺ 因此是下游訊號，不是 PLC 直接水解的產物。'],
    ['胺基酸氮代謝','B。PLP 是維生素 B₆ 的活性型，與胺基酸形成 Schiff base，反應中可暫以 pyridoxamine phosphate 攜帶胺基。TPP 常用於氧化脫羧，CoA 攜帶醯基，FAD 參與氧化還原。'],
    ['粒線體與氧化磷酸化','B。UCP1 讓質子從膜間腔回到基質而繞過 ATP synthase，部分梯度能量就以熱釋放。Complex IV 建立梯度，ATP synthase 將梯度耦聯至 ATP，hexokinase 位於糖解起始步驟。'],
    ['糖解與丙酮酸代謝','B。紅血球以 PPP 氧化支路製造 NADPH，讓 glutathione reductase 維持 GSH，抵抗氧化壓力。ATP 與供乳酸去氫酶使用的 NADH 主要來自糖解；成熟紅血球無核，也非依賴 PPP 做新核酸。'],
    ['血糖與胰島素','B。Glargine 將 A21 的 Asn 換成 Gly，B 鏈末端增加兩個 Arg。皮下接近生理 pH 時形成微沉澱，讓胰島素緩慢釋出。B28/B29 互換屬 lispro，刪除三個末端殘基或搬移雙硫鍵都不是這項修飾。']
  ];
  const notes = window.QUESTION_NOTES;
  rows.forEach(([topic,explanation],i) => {
    notes[id(i+1)] = {
      topic, explanation,
      related: rows.flatMap(([otherTopic],j)=>otherTopic===topic && i!==j ? [{id:id(j+1)}] : []).slice(0,3)
    };
  });
  const fix = (n, stem, options) => Object.assign(notes[id(n)],{stem,options,transcriptionChecked:true});
  fix(2,'The excretory system is essential for animals for the excretion of nitrogenous wastes. Which of the following vertebrates excretes in the form of uric acid?',{A:'frogs',B:'salmons',C:'tigers',D:'birds'});
  fix(3,'Fertilization of sperm and egg occurs in which of the following female reproductive structures?',{A:'ovary',B:'fallopian tube',C:'vagina',D:'uterus'});
  fix(5,'Steroid hormones are mainly produced in the adrenal cortex and gonads. These steroid hormones are derived from which of the following molecules?',{A:'tryptophan',B:'tyrosine',C:'glucose',D:'cholesterol'});
  fix(6,'Implantation of the blastocyst in the endometrium occurs between the 6th and 10th day after fertilization. Which hormone is secreted by the blastocyst to maintain the corpus luteum and can serve as a biomarker for pregnancy in women?',{A:'prolactin',B:'estrogen',C:'DHEAS',D:'hCG'});
  fix(7,'Sex determination is influenced by the contributing sperm. Which gene on the Y chromosome makes this fetus a boy?',{A:'androgen receptor',B:'estrogen receptor',C:'SRY',D:'MIF'});
  for (const n of [18,64]) notes[id(n)].imageChecked = true;
  const footer = /\s+(?:本科目不可以使用計算機|第[二三]大題，每題).*$/;
  for (const q of window.QUESTION_DATA.filter(q=>q.id.startsWith(prefix))) {
    const note = notes[q.id];
    note.stem ??= q.stem.replace(footer,'');
    note.options ??= Object.fromEntries(Object.entries(q.options).map(([k,v])=>[k,v.replace(footer,'')]));
  }
  notes[id(62)].reference = ['DailyMed · Mounjaro 仿單','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0'];
  notes[id(75)].reference = ['DailyMed · Basaglar 仿單','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ad21db3-2b1c-4ed9-a687-bdd6a74d0aae'];
})();

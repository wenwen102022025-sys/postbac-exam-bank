(() => {
  const notes = window.QUESTION_NOTES;
  const id = n => `115-高醫-化學-${String(n).padStart(3,'0')}`;
  const rows = [
    ['靜水壓力與單位換算','C。用 P = ρgh。13.6 g/cm³ = 13 600 kg/m³，80 mm = 0.080 m，再乘題給 g = 10 m/s²，得到 13 600 × 10 × 0.080 = 10 880 Pa，即 1.088 × 10⁴ Pa。'],
    ['拋體速度分量','C。忽略空氣阻力，水平速度固定為 50 × 0.8 = 40 m/s，6 s 時垂直速度為 50 × 0.6 − 10 × 6 = −30 m/s。所以速率 √(40² + 30²) = 50 m/s。以這組數值反算高度，30 × 6 − 5 × 6² = 0，示意圖的正屋頂高度和數值條件有出入。速度答案依題給數值計算。'],
    ['垂直圓周運動與能量','E。最低點速率最大，最高點最小，兩者相差 2R 高度，正向力與位移垂直而不作功。能量守恆給 v_max² − v_min² = 4gR，代入 v_max = (6/5)v_min，得 (11/25)v_min² = 4gR，所以 v_min = √(100gR/11)。'],
    ['碰撞衝量與動量','B。取向右為正，速度由 −30 m/s 變為 +20 m/s。淨衝量 J = Δp = 0.80 × (20 − (−30)) = +40 N·s，方向向右。若進一步算平均力才需除以接觸時間。'],
    ['串並聯電容','A。先看中間兩個節點，右支路兩個 2 μF 串聯為 1 μF，和左、中央各 2 μF 並聯，共 5 μF。這個 5 μF 再與接近 a、b 的兩個 2 μF 串聯，因此 1/C = 1/2 + 1/5 + 1/2，C 約 0.83 μF。'],
    ['不可壓縮流體連續方程','A。質量流率為 ρAv，密度固定且管中無分流，所以 A₁v₁ = A₂v₂。截面積與直徑平方成正比，直徑加倍使面積變為 4 倍，因此 v₂ = v₁/4。'],
    ['分貝與對數刻度','D。聲強級 β = 10 log₁₀(I/I₀)。此處 I/I₀ = 10，所以 β = 10 dB。因題目給的是聲強比，使用 10 log，而非用於聲壓振幅比的 20 log。'],
    ['小角度單擺頻率','D。小振幅時 f = (1/2π)√(g/L)。把 L 改為 2L，週期變成原來的 √2 倍，頻率變成原來的 1/√2。'],
    ['平行電流的磁力平衡','C。官方選項相當於假設上方導線由磁力支撐。反向電流相斥，磁力向上且每單位長度為 μ₀I²/(2πd)。令它等於 w，算得 I = √(2πdw/μ₀) = √8 ≈ 2.8 A。題幹沒有明說上方導線靠磁力平衡，若另有支架承重，單憑題給數據無法決定電流。'],
    ['電偶極位能與外力功','B。均勻電場中的偶極位能 U = −pE cos θ。從 60° 轉到 240°，cos 值由 +0.5 變為 −0.5，所以 ΔU = pE = 1.0 J。在緩慢轉動或初末動能相同時，外力作功等於這個位能增加量。'],
    ['望遠鏡口徑與繞射極限','D。圓形孔徑的最小可分辨角約 θ_min = 1.22λ/D。口徑 D 變大，繞射極限角縮小，便可分開更接近的兩個點源。大口徑也增加集光量，所以 A 也是大口徑的效益，本題官方選 D 對應角解析度。'],
    ['電磁波電場與磁場','E。空氣中可把波速近似為真空光速 c，電場與磁場振幅滿足 E₀ = cB₀。代入 3.0 × 10⁸ m/s 與 1.5 × 10⁻⁷ T，得到 45 V/m，即 45 N/C。'],
    ['凹面鏡與虛像','D。放大的正立像其放大率 m = +1.50。用 m = −dᵢ/dₒ，物距 dₒ = 30.0 cm 時，像距 dᵢ = −45.0 cm，負號對應鏡後虛像。代入 1/f = 1/30 − 1/45 = 1/90，焦距是 90.0 cm。'],
    ['正負電子湮滅','D。依題意假設電子與正電子在質心系中近似靜止，總靜能為 2m₀c²。兩個光子為保持總動量為零，須方向相反且能量相同，所以各為 m₀c²。若初始動能不可忽略，就還要計入其能量。'],
    ['核反應的電荷與質量數守恆','B。α 粒子質量數 4、原子序 2，與鈹-9 的質量數 9、原子序 4 相加，總數為 13 與 6。生成的碳-12 帶走 12 與 6，故 X 的質量數為 1、電荷數為 0，是中子。'],
    ['氯化物的溶解度規則','E。多數氯化物易溶於水，但 PbCl₂ 是常見的微溶例外。Na⁺、NH₄⁺ 的鹽通常易溶，CaCl₂ 和 FeCl₃ 也不屬此氯化物例外。'],
    ['有機分子的立體中心','E。Lovastatin 的稠合碳環含 5 個立體中心，內酯環含 2 個，支鏈的 2-甲基丁酸酯部分有 1 個，共 8 個。數的是連著四條可區分路徑的四面體碳，雙鍵碳不列入。原卷左側支鏈圖漏畫酯羰基，PubChem 完整結構仍可核對這八處。'],
    ['等電子離子與離子半徑','A。五個離子都有 10 個電子。在同一等電子系列，質子數越多，對電子的吸引越強，半徑越小。O²⁻ 只有 8 個質子，最少，因此最大。'],
    ['胺氮的電子域與鍵角','D。原卷採入門 VSEPR 判法：氮周圍三個成鍵電子域和一對孤對電子，常以 sp³ 描述，分子呈三角錐形。用孤對電子會壓縮鍵角的模型得到 D。實際 C–N–C 角還受乙基立體效應與構形影響，不能僅憑有孤對電子就斷定每個角都小於 109.5°。'],
    ['Pauling 電負度','B。Pauling 尺度的順序為 Cl（3.16）> Br（2.96）> C（2.55）> H（2.20）> Si（1.90），對應 III、IV、I、II、V。其中 H 與 Si 的相對順序可用尺度數值確認。'],
    ['未成對電子與順磁性','D。Cr³⁺ 為 [Ar]3d³，三個 d 電子有未成對自旋，具順磁性。Cu⁺、Zn²⁺ 為 d¹⁰，Na⁺ 為閉殼層。O₂²⁻ 的兩個 π* 軌域已各填滿一對電子。'],
    ['體心立方的配位數','C。以 BCC 晶胞的體心原子為中心，距離最近的是立方體八個角落的原子，配位數是 8。角落原子被多個晶胞共享，會影響每胞原子數，配位數仍須直接數最近鄰。'],
    ['酸性氧化還原配平','D。MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O；Fe → Fe²⁺ + 2e⁻。將前式乘 2、後式乘 5 消去 10 個電子，得 2MnO₄⁻ + 5Fe + 16H⁺ → 5Fe²⁺ + 2Mn²⁺ + 8H₂O，故水係數為 8。'],
    ['標準電位與金屬置換','B。讓 Zn²⁺ 還原時，若 Cu 作陽極，E° = −0.76 − 0.34 = −1.10 V。若改由 Ni 氧化，E° = −0.76 − (−0.23) = −0.53 V。兩個電池方向都得到負的標準電位，所以在題設標準條件下兩種金屬皆無法自發置換出 Zn。'],
    ['相態與反應熵變','C。CaCO₃ 分解原本只有固體，生成 CO₂ 氣體後，可占據的微觀狀態增加，預期 ΔS° > 0。A 為液態凝固，D 為氣態沉積成固體。B 的氣體化學計量由 4 mol 變成 2 mol，亦預期熵減。'],
    ['弱電解質與部分解離','B。氨是弱鹼，在水中只有一部分 NH₃ 與水形成 NH₄⁺、OH⁻，因此為弱電解質。蔗糖主要以分子溶解，KI、NaCl 及硫酸在入門分類均為強電解質。'],
    ['氫同位素與核組成','E。¹H 與 ²H 的核穩定，³H 有放射性、會發生 β⁻ 衰變。氘代溶劑可減少 ¹H NMR 中強烈的溶劑氫訊號。中性 ³H 原子含 1 個質子、2 個中子及 1 個電子，故 I、II、III 都成立。'],
    ['氣相平衡與體積','B。在定溫增大體積，氣體分壓一起降低。式左有 2 莫耳氣體，右有 3 莫耳。壓力下降後回到平衡的方向是產生較多莫耳氣體的一側，故向右移。'],
    ['d 軌域的平面取向','D。dₓᵧ 的四瓣在 xy 平面的四個象限，朝向 x 與 y 軸之間，軸上是節線。B 四瓣沿軸方向，符合 dₓ²₋ᵧ² 的表觀取向。A 和 C 畫的是兩瓣的 p 型軌域。'],
    ['Lewis 結構的氮形式電荷','A。形式電荷 = 價電子數 − 非鍵結電子數 − 鍵級總和。I 的氮形成兩個單鍵與一個雙鍵，無孤對，故 5 − 0 − 4 = +1。II 有兩個單鍵及兩對孤對，為 −1。III、IV、V 各有三個單鍵和一對孤對，為 0。'],
    ['由加速度求速度的位置函數','B。用鏈式法則 a = dv/dt = v(dv/dx)。代入 −kv² 並約去 v，得 dv/dx = −kv。積分並用 v(0) = v₀ 得 ln(v/v₀) = −kx，因此 v(x) = v₀e⁻ᵏˣ。'],
    ['平行軸定理與角動量','E。官方選項對應圓盤與質心一起繞支點共轉，角速度 ω = v/R。關於支點的轉動慣量由平行軸定理得 I = MR² + Mr²/2，所以 L = Iω = M(R² + r²/2)v/R。若圖示僅代表質心繞行且圓盤可獨立自轉，還須知道自轉角速度。'],
    ['碰撞的動量與上升高度','E。短暫碰撞時近似守恆鉛直動量。彈丸轉移 0.020(1000 − 400) = 12 kg·m/s，木塊初速為 12/4.0 = 3.0 m/s。其後上升到最高點，h = v²/(2g) = 9/20 m = 45 cm。'],
    ['伯努力方程與壓差','A。大槽液面速度近似為零。由液面到出口寫 3p₀ + ρgh = p₀ + ρv²/2，整理得 v = √(4p₀/ρ + 2gh)。壓差 2p₀ 和高度差 h 都會增加出口速度。'],
    ['阿基米德浮力與密度','D。用同一重力加速度時，水中視質量比實質量少 75.0 − 3.0 = 72.0 kg，等於排開的水質量。取 ρ水 = 1000 kg/m³，人體積為 0.0720 m³，密度為 75.0/0.0720 ≈ 1042 kg/m³。'],
    ['表壓與理想氣體等容變化','B。須先用絕對壓力和絕對溫度。起始絕對壓力為 220 + 100 = 320 kPa，溫度由約 300 K 變 320 K。等容時 Pₐᵦₛ/T 恆定，故末態絕對壓力為 341 kPa。減去 100 kPa 後得表壓約 241 kPa。'],
    ['超音波軸向解析度','C。波長 λ = v/f = 1540/(5.0 × 10⁶) m = 0.308 mm。三個週期的空間脈衝長度 SPL = 3λ = 0.924 mm。依題給的軸向最小可分辨距離 SPL/2，結果為 0.462 mm，最接近 0.46 mm。'],
    ['弦波波速與線密度','E。以未伸長長度 L₀ 為基準，兩狀態的伸長量為 L₀ 與 3L₀，依虎克定律張力變成 3 倍。弦長從 2L₀ 增至 4L₀，線密度減半。用波速 √(張力/線密度)，新舊波速比為 √(3 ÷ 0.5) = √6。'],
    ['馬赫錐與音爆','B。馬赫錐半角滿足 sin μ = 1/M = 0.8，因此 tan μ = 4/3。錐面剛觸及地面觀察者時，飛機已向前飛過水平距離 3400/(4/3) = 2550 m。機速為 1.25 × 340 = 425 m/s，因此經過 6.00 s。'],
    ['P–V 圖與熱力學第一定律','A。兩端的 PV 相同，理想氣體初末溫度相同，所以 ΔU = 0。直線路徑下氣體作功等於梯形面積，為 [(P₀ + P₀/2)/2] × (2V₀−V₀) = 0.75P₀V₀，所以吸熱量也相同。'],
    ['溫度依賴的熱傳導','D。穩態熱流沿棒各處相同。由 Fourier 定律，對溫度積分得到熱流大小與 ∫ αT dT 成正比。積分結果為 α(T₁² − T₂²)/2，固定的截面和棒長併入比例常數。'],
    ['熱循環與作功正負號','A。整圈內能變化為 0。d→a 為等容，邊界不作功，故 ΔUda = 200 J。已知 ΔUabc = −500 J，所以 ΔUcd = +300 J。採 ΔU = Q + W_on，c→d 吸熱 400 J，故外界對氣體的功是 300 − 400 = −100 J。'],
    ['卡諾效率上限','B。實際熱效率為 500/1000 = 50%，但在 500 K 與 300 K 間的卡諾上限為 1 − 300/500 = 40%。效率超過上限違反第二定律。若把另外 500 J 排至冷庫，仍可符合能量守恆。'],
    ['理想氣體方均根速率','D。相同分子質量時 v_rms = √(3k_BT/m)，與絕對溫度的平方根成正比。速率要成為兩倍，溫度須成為四倍，由 200 K 升為 800 K。'],
    ['安培定律與同軸纜線','C。在 a < r < b 取同軸圓形安培路徑，只包住內導體的電流 I，回流在路徑外。依對稱性 B 沿圓周且大小固定，故 B(2πr) = μ₀I，得 B = μ₀I/(2πr)。'],
    ['交流發電機峰值電壓','B。旋轉線圈電動勢峰值為 NBAω，角頻率 ω = 2π × 60.0。把題目的 373 V 視為峰值，N = 373/[0.60 × 0.15 × (2π × 60.0)] ≈ 11 匝。如果 373 V 指有效值，須先乘 √2 轉成峰值。'],
    ['並聯負載的總電流','B。三個負載都承受 120 V。照題目給的功率相加得到 3840 W，再除以 120 V，總電流為 32.0 A。相同電壓下，這也等於分別算出各支路電流再相加。'],
    ['靜電力抵銷與距離平方','D。粒子 3 位在兩固定電荷的同一側。令 L₂₃ = d，則粒子 1 到粒子 3 的距離為 3d。用庫侖定律列淨電場 q₁/(3d)² + q₂/d² = 0，可得 q₁/q₂ = −9。負號表示兩固定電荷異號。'],
    ['定電荷電容的介電質插入','B。半厚介質和總厚度為半個間距的空氣層，可當作串聯，等效介電間距為 d/2 + d/(2κ) = 2d/3，故 C 變 9 μF。斷電後 Q 固定，初始 U = C₀V²/2 = 30 mJ，末態 U = Q²/(2C) = 20 mJ。準靜態外力功等於位能改變 −10 mJ。'],
    ['串聯 LRC 的共振頻率','E。f₀ = 1/(2π√(LC))。第二組的 L 與 C 均為第一組兩倍，故 L₂C₂ = 4L₁C₁，f₂ = f₁/2。電阻影響共振時電流大小，這裡的共振頻率由感抗與容抗相等決定。'],
    ['互感與有效磁通面積','A。理想長螺線管的磁場 B ≈ μ₀nI，主要在管內，所以外線圈每匝只用螺線管截面積 2.0 × 10⁻⁴ m²。感應電動勢大小為 Nμ₀nA|ΔI/Δt|。代入 500 匝及 40 A/s，再除以 2π Ω，得 4.0 mA。'],
    ['均勻磁場中的彎曲導線','E。在均勻 B 中，積分 I dℓ × B 得 I(端點位移) × B。三分之四圓弧的端點連成跨 90° 的弦，長度為 √2R 且垂直於磁場，因此合磁力大小是 √2RIB。'],
    ['線圈磁矩與力矩方向','B。由右手定則，俯視逆時針電流的磁矩沿 +Z。磁矩大小 NIA = 50 × 8.0 × π(0.05)² = π A·m²。力矩 μ × B 沿 +Z × +Y = −X，大小為 1.50π N·m。'],
    ['光柵最高可見級次','C。500 條/mm 對應間距 d = 1/500 mm = 2000 nm。由 d sin θ = mλ，m ≤ 2000/600 ≈ 3.33，所以最高整數級次是 3。題目只數中央亮紋一側。'],
    ['布拉格繞射','C。角度相對於晶面，tan θ = 3/4，所以 sin θ = 3/5。第一個極大取 n = 1，用 2d sin θ = nλ，得 d = 0.12/(2 × 0.6) = 0.10 nm。'],
    ['磁通變化與感應電流','D。長直導線右側磁場大小 B(x) = μ₀i/(2πx)。線圈以速度 v 遠離，靠近邊與遠離邊掃過的磁通變化量相減，故電流大小為 μ₀ivL/(2πR) × [1/a − 1/(a+w)]，化簡等於 D。按圖磁通向紙內且在減少，感應電流為順時針。'],
    ['雙反相薄膜干涉','D。光從空氣到油、從油到玻璃的反射各有一次相位反轉，因此這兩次反轉互相抵消。反射的建設性條件為 2nt = m(600 nm)，破壞性條件為 2nt = (m + ½)(400 nm)。聯立得 m = 1，t = 600/(2 × 1.5) = 200 nm。'],
    ['電子的德布羅意波長','C。電子經 50.0 V 加速後，動能為 eV，遠小於電子靜能，可以使用非相對論 p = √(2mₑeV)。以 λ = h/p 代入得到約 1.74 × 10⁻¹⁰ m，也就是 0.174 nm。'],
    ['半衰期與放射活度','B。4000 年經過兩個半衰期，核數剩 8.0 × 10¹⁵/4 = 2.0 × 10¹⁵。衰變常數為 ln 2/(2.0 × 10³ × 3.15 × 10⁷) s⁻¹。活度 λN 約 2.2 × 10⁴ 次/s，除以 3.7 × 10¹⁰ 得 5.9 × 10⁻⁷ Ci。'],
    ['Bohr 圓軌道能量關係','A。庫侖力提供向心力，從 mv²/r = kₑe²/r² 得 K = ½kₑe²/r。以無限遠為零位能，庫侖位能 U = −kₑe²/r = −2K，故總能 E = K + U = −K。'],
    ['電阻率與超導臨界溫度','B。B 的電阻率隨溫度上升而增加，符合題圖中的金屬趨勢。C 在臨界溫度以下降為零，是超導特徵。A 隨溫度上升而降低，與半導體常見趨勢相符。僅憑 A 的斜率無法斷言它是絕緣體，故選 II 與 III。'],
    ['聯苯的軸手性','C。兩圖的連接方式相同，差別在繞兩芳環間連接軸的取代基方向，構成不可重疊的鏡像。本題按鄰位取代基使芳環旋轉受阻的模型判讀，這類對映關係可由軸手性產生，分子不必有四面體手性中心。'],
    ['含硫親核體的相對強弱','C。題目以同類硫親核體比較，帶負電且有可用孤對電子的 CH₃S⁻、HS⁻ 排在前面。按甲基供電子的趨勢，CH₃S⁻ > HS⁻，CH₃SH > H₂S。帶正電、已質子化的 CH₃SH₂⁺ 最弱。這是題設的定性排序，實際親核速率也受溶劑和受質影響。'],
    ['SN2 速率定律','D。在題設的 SN2 機構中，受質與親核體都參與決速步驟，速率 = k[鹵烷][CN⁻]。兩個濃度在其他條件相同時同時加倍，初速乘上 2 × 2 = 4。'],
    ['沉澱分離順序','A。依題設的定性分析，先用硫酸根使 Pb²⁺ 以 PbSO₄ 沉澱，移去後用氯離子使 Ag⁺ 成為 AgCl，最後用硫化物沉澱 Ni²⁺。若先加硫化物，數種陽離子可能同時形成難溶鹽。實際分離是否完全仍取決於濃度及各鹽的溶度積。'],
    ['官能基與羰基辨識','E。圖中可辨認 OH（醇）、C(=O)–N（醯胺）、芳香環與胺。所有畫出的羰基都直接與氮相連，屬醯胺一部分。酮的羰基碳兩側都接碳，圖中沒有。'],
    ['FCC 四面體空隙數','C。面心立方傳統晶胞含 8 × ⅛ + 6 × ½ = 4 個原子。四面體空隙在晶胞內共有 8 個，由每個八分體各一個可數出。空隙比原子為 8:4 = 2:1。'],
    ['鋁氫化物還原醯胺','D。醯胺 –C(=O)N(CH₃)₂ 還原為 –CH₂N(CH₃)₂。原羰基碳仍保留，氮上的兩個甲基也保留。因此丙醯側生成三碳的丙基，產物為 CH₃CH₂CH₂N(CH₃)₂。'],
    ['銀鹵化物的水溶解度','A。Ag⁺ 屬較軟酸，向下族的鹵離子變得較軟，Ag⁺ 與 I⁻ 的結合相對有利。F⁻ 也能被水強烈水合，AgF 明顯較易溶。室溫水中的比較結果是 AgF > AgCl > AgBr > AgI。'],
    ['酯化、沉澱與氧化還原','E。I 是羧酸與醇生成酯，涉及舊鍵斷開與新鍵形成。II 有 K⁺、NO₃⁻ 等旁觀離子，故所示未簡化為淨離子式。III 是銅被 Fe³⁺ 氧化，Cu → Cu²⁺ + 2e⁻ 是氧化半反應。僅憑三條反應式無法比較速率。'],
    ['胺基酸的酸鹼型態','B。圖中羧基為 COO⁻，而胺基為去質子化後的中性 NH₂，整體淨電荷為 −1。這是 pH 高於胺基 pKₐ 時較占優勢的形態，等電點附近則主要是 NH₃⁺/COO⁻ 兩性離子。'],
    ['官能基的相對酸性','D。排除時看解離後的共軛鹼。III 的質子化醚失去 H⁺ 即回到中性醚，最酸。I 的羧酸共軛鹼有兩個氧分攤電荷，較 V 的酚強。II 是烯基 C–H、IV 是飽和碳上的 C–H，兩者都很弱，依本題依序為 II、IV。故 III > I > V > II > IV。'],
    ['環己烷 E2 的雙軸選擇','B。反式 1,2 取代體的活性構形需要讓 Br 在軸位，此時相鄰甲基也在軸位。在帶甲基的那一側找不到與 Br 反式共平面的軸向氫，因此從 Br 的另一側消去，得到圖中 II。'],
    ['反式 1,3 取代環己烷','B。反式 1,3 取代在任一椅式中必須一軸向、一平伏向。翻椅會互換兩者的位置。異丙基較大，放平伏位可少受 1,3-雙軸排斥，因此最大比例的椅式為異丙基平伏向，甲基軸向。'],
    ['醇轉成烷烴的反應路徑','E。A 先把 OH 變成較易離去的磺酸酯，再以氫化物取代，整體相當於用 H 置換 OH。D 先脫水生成環戊烯，再把雙鍵氫化。兩條路徑都能得到環戊烷。'],
    ['卡賓二聚','B。典型卡賓二聚時，兩個卡賓碳形成一條 C=C。用兩個 :CR₂ 來表示，二聚產物是 R₂C=CR₂，屬烯烴。'],
    ['丁二烯最高能量 π 軌域','A。四個相鄰 p 軌域可組成四個 π 分子軌域，節面越多能量越高。最高的 π₄* 在每一對相鄰碳間都反相，共三個節面。按同一側的瓣讀相位，只有 A 每相鄰一格都換相。'],
    ['錯合物的電子配對','A。Zn²⁺ 為 d¹⁰，無未成對電子。平面四方的 [Ni(CN)₄]²⁻ 為低自旋 d⁸，所占軌域均配對。[Co(NH₃)₆]³⁺ 依題給強場為低自旋 d⁶，t₂g 六個電子也全部配對。合計 0。'],
    ['Dieckmann 縮合','C。二酯的一端形成烯醇負離子，對另一端的酯羰基作分子內醯基取代。由形成烯醇負離子的 α 碳沿鏈數到被進攻的羰基碳，共六個環原子。環上同時有酮及保留下來的酯，對應 β-酮酯 III。'],
    ['BF₃ 的分子點群','D。平面三角形 BF₃ 有一條垂直於分子面的 C₃ 軸、三條位於分子面的 C₂ 軸，以及分子面本身的水平鏡面 σₕ。這組元素對應 D₃ₕ。'],
    ['烯烴氧化裂解的碳數','C。在題設強氧化裂解中，每個末端 =CH₂ 的碳都可進一步氧化為一分子 CO₂。原圖有三處末端亞甲基雙鍵，分別在左端、中段支鏈和右端，所以每莫耳受質給 3 mol CO₂。環內雙鍵的碳仍連著碳骨架，不另計 CO₂。'],
    ['共振結構與電子離域','B。框內負電碳鄰接兩側的 π 系統。孤對朝上方烯鍵移動，可把負電分散到上方環的另一端，得到 I。朝 C=N 移動則可將 π 電子推到 N 上，得到 III。II 把負電移到不相連的飽和位置，IV 則多畫 N 的鍵，與原式的有效電子帳不符。'],
    ['兩立體中心的組合與對映','D。兩個中心各有兩種組態。Cl、Br 不同，分子沒有可產生內消旋體的內部對稱性，所以有 2² = 4 個立體異構物，分成兩對對映異構物。原文的問法是 enantiomer(s)，官方 D 對應四個各自有鏡像夥伴的異構物。'],
    ['放熱氣相平衡的位移','C。降溫偏向放熱的生成 NH₃ 方向（II）。減小體積偏向氣體莫耳數較少的右側（IV）。移去 NH₃（V）或加入反應物 N₂（VIII）也使反應商降低，促進向右調整。'],
    ['橋環烯烴的同面氫化','A。催化氫化時，兩個新加的 H 自同一面加到原雙鍵的兩個碳。依原圖，從遠離橋基的較開放面判讀，兩個新 H 在同側，且保留原有兩個 D，符合 A 的立體畫法。'],
    ['烯胺的共軛加成與水解','C。烯胺可視為羰基 α 碳的親核等效體，進攻丙烯腈的 β 碳形成 C–C 鍵。加成接上 –CH₂CH₂CN，後續水解恢復環己酮的羰基，腈基留在鏈末端。'],
    ['高自旋 Mn(II) 的電子排布','D。[Mn(H₂O)₆]²⁺ 的水是中性，故錳為 +2，電子組態為 d⁵。題目指定高自旋，八面體的 t₂g、e_g 五個 d 軌域各先填一個，得到 5 個未成對電子。'],
    ['金屬茂的 18 電子計數','A。二茂鐵中每個 η⁵-C₅H₅⁻ 提供 6 個電子。兩配體共帶 −2，Fe 為 Fe(II)、d⁶，合計 6 + 6 + 6 = 18。中性鈷茂、鎳茂分別為 19、20 電子，所列鎳茂及鐵茂陽離子則各少一個電子。'],
    ['燃燒焓與赫斯定律','B。把 C₄H₄ 和 2 mol H₂ 的燃燒相加，總焓 −2341 + 2(−286)。再加上 C₄H₈ 燃燒反應的逆反應，焓加 +2755，可消去共同的燃燒產物。最後 ΔH° = −158 kJ，對應題寫反應。'],
    ['鐵置換銅的氧化還原','B。鐵表面失電子形成 Fe²⁺，溶液中的 Cu²⁺ 接收電子變成 Cu(s)，附著在鐵上呈紅棕色。反應可寫成 Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)。']
  ];
  rows.forEach(([topic,explanation],i)=>Object.assign(notes[id(i+1)] ??= {},{topic,explanation}));
  const choices = values => Object.fromEntries(values.map((value,i)=>['ABCDE'[i],value]));
  notes[id(1)].options = choices([...'²³⁴⁵⁶'].map(power=>`1.088 × 10${power} Pa`));
  notes[id(2)].stem = 'A ball is kicked from the ground with an initial speed of 50.0 m/s at an angle θ₀ = 37° above the horizontal. It lands on a roof (point A) exactly 6.0 seconds after being kicked. Determine its speed just before it hits the roof. (Given: sin θ₀ ≈ 0.6, cos θ₀ ≈ 0.8, and g = 10.0 m/s².)';
  notes[id(3)].options = choices(['√(6gR/5)','√(10gR)','√(20gR)','√(50gR/11)','√(100gR/11)']);
  notes[id(6)].stem = 'Incompressible oil with density ρ is pumped through a cylindrical pipe at a constant mass flow rate. The first section has diameter d₁ and flow speed v₁. The second section has twice the diameter of the first section. What is the flow speed in the second section?';
  notes[id(6)].options = choices(['v₁/4','v₁/2','v₁','2v₁','4v₁']);
  notes[id(7)].stem = 'The reference sound intensity I₀ is approximately the threshold of human hearing at 1000 Hz. If the intensity of a sound wave equals 10 I₀, what is the sound intensity level in dB?';
  notes[id(9)].answerNote = '原卷按 C 計分。得到 2.8 A 需假設上方導線的重力由磁力平衡。';
  notes[id(10)].stem = 'An electric dipole with dipole moment magnitude p = 5.0 × 10⁻⁶ C·m is placed in a uniform electric field E = 2.0 × 10⁵ N/C. The initial angle between the dipole moment and the field is 60°. How much work must an external agent do to turn the dipole 180° from its initial position?';
  notes[id(11)].stem = 'Large aperture telescopes are used primarily to _____.';
  const repair = (n,stem,values) => {
    if (stem) notes[id(n)].stem = stem;
    if (values) notes[id(n)].options = choices(values);
  };
  repair(14,'What is the energy of each photon produced by positron–electron annihilation? (c is the speed of light and m₀ is the electron rest mass.)',['12 m₀c²','6 m₀c²','2 m₀c²','m₀c²','½ m₀c²']);
  repair(15,'The nuclear reaction is α + ⁹₄Be → ¹²₆C + X. What is X?',['¹₁n','¹₀n','¹₁p','¹₀p','γ-ray']);
  repair(16,'All of the following compounds are soluble in water except _____.',['NaCl','CaCl₂','FeCl₃','NH₄Cl','PbCl₂']);
  repair(19,'In triethylamine [(CH₃CH₂)₃N], the nitrogen atom is _____ hybridized and the C–N–C bond angle is _____.',['sp², >109.5°','sp², <109.5°','sp³, >109.5°','sp³, <109.5°','sp, 109.5°']);
  repair(21,'Which of the following ions is paramagnetic?',['Cu⁺','Zn²⁺','O₂²⁻','Cr³⁺','Na⁺']);
  repair(23,'What is the coefficient of H₂O when this reaction is balanced?\nMnO₄⁻(aq) + Fe(s) + H⁺(aq) → Fe²⁺(aq) + Mn²⁺(aq) + H₂O(l)');
  repair(24,'Under standard conditions, which metal, Cu or Ni, can reduce Zn²⁺(aq) to Zn(s)?\nZn²⁺ + 2e⁻ → Zn, E° = −0.76 V\nCu²⁺ + 2e⁻ → Cu, E° = +0.34 V\nNi²⁺ + 2e⁻ → Ni, E° = −0.23 V');
  repair(25,'Which of the following reactions is expected to have ΔS° > 0?',['H₂O(l) → H₂O(s)','2O₂(g) + 2SO(g) → 2SO₃(g)','CaCO₃(s) → CaO(s) + CO₂(g)','I₂(g) → I₂(s)','none of the above']);
  repair(26,'Which of the following species is a weak electrolyte when dissolved in H₂O at ambient temperature?',['C₁₂H₂₂O₁₁(s) (sucrose)','NH₃(g)','KI(s)','H₂SO₄(l)','NaCl(g)']);
  repair(27,'Which statements about hydrogen isotopes are correct?\nI. Both ¹H and ²H have stable nuclei, and ³H undergoes β decay.\nII. ²H solvents are used for NMR spectroscopy.\nIII. ³H has 1 proton, 2 neutrons, and 1 electron.');
  repair(28,'For 2N₂O(g) ⇌ O₂(g) + 2N₂(g), what happens to the equilibrium position if the volume increases?');
  repair(29,'Which of the following orbitals represents 3dₓᵧ?',['見上方原卷圖','見上方原卷圖','見上方原卷圖','見上方原卷圖','none of the above']);
  repair(30,null,['I','II and IV','III and V','I and V','V']);
  repair(31,'A particle moves along the x-axis with acceleration a(t) = −kv², where v is its instantaneous velocity and k is a positive constant. If its initial velocity is v₀ at x = 0, what is v(x)?',['v(x) = v₀ − kx','v(x) = v₀e⁻ᵏˣ','v(x) = √(v₀² − 2kx)','v(x) = v₀/(1 + kx)','v(x) = v₀ − kx²']);
  repair(32,'A uniform circular disk of mass M and radius r is connected by a light cord to a fixed pivot on a smooth horizontal table. Its center moves at a constant distance R from the pivot in uniform circular motion with tangential speed v. What is the magnitude of its angular momentum about the pivot?',['MRv','M√(R² + r²)v','M√(R² + r²/2)v','M(R² + r²)v/R','M(R² + r²/2)v/R']);
  repair(34,'A water storage tank of cross-sectional area A₁ is filled to height h. The pressure above the water is 3p₀. Water flows out through a short bottom pipe of area A₂, with A₁ much larger than A₂. The pressure at the exit is p₀. Treat the water, of density ρ, as an ideal fluid and find its flow speed in the pipe. (Gravitational acceleration g.)',['√(4p₀/ρ + 2gh)','√(3p₀/ρ + 2gh)','√(2p₀/ρ + 2gh)','√(p₀/ρ + 2gh)','√(2gh)']);
  repair(35,null,['0.960 kg/m³','1.042 kg/m³','960 kg/m³','1042 kg/m³','1120 kg/m³']);
  repair(38,null,['v','√2 v','√3 v','2v','√6 v']);
  repair(40,'An ideal monatomic gas expands from volume V₀ to 2V₀ along a straight line in a pressure–volume diagram from (P₀, V₀) to (P₀/2, 2V₀). What heat Q is absorbed?',['0.75P₀V₀','P₀V₀','1.25P₀V₀','1.5P₀V₀','2P₀V₀']);
  repair(41,'A cylindrical rod of length L and radius R is insulated along its surface. Its thermal conductivity k(T) = αT. If its ends are kept at temperatures T₁ and T₂, the heat current dQ/dt is proportional to _____.',['ln(T₁/T₂)','√T₁ − √T₂','T₁ − T₂','T₁² − T₂²','T₁³ − T₂³']);
  repair(45,'A long coaxial cable has an inner conductor of radius a carrying current I and an outer shell of radius b carrying return current I. What is the magnetic field at radius r, with a < r < b?',['0','μ₀I/(2πa)','μ₀I/(2πr)','μ₀Ir/(2πab)','μ₀I/(2πb)']);
  repair(48,'Three charges lie on the x-axis as shown. The electrostatic forces from fixed particles 1 and 2 cancel on particle 3. If the distances are L₁₂ = 2L₂₃, what is the ratio q₁/q₂?');
  repair(50,'In two LRC series AC circuits, R₁ = 60 Ω, C₁ = 300 μF, L₁ = 0.80 H and R₂ = 120 Ω, C₂ = 600 μF, L₂ = 1.60 H. What is the ratio f₁/f₂ of their resonance frequencies?',['1/2','1/√2','1','√2','2']);
  repair(51,'A long solenoid has 5000 turns per meter and cross-sectional area 2.0 × 10⁻⁴ m². A coaxial external coil of 500 turns, area 5.0 × 10⁻⁴ m², and total resistance 2π Ω surrounds its central part. The solenoid current drops uniformly from 4.0 A to 0 A in 0.1 s. What is the magnitude of the induced current? (μ₀ = 4π × 10⁻⁷ T·m/A.)');
  repair(55,'A beam of 0.12 nm X-rays strikes planes in a silicon crystal. The first interference maximum is at θ = tan⁻¹(3/4) to the planes. What is the plane spacing?');
  const prefactor = 'μ₀ivwL/(2πR)';
  repair(56,'A rectangular conducting loop of resistance R lies in the same plane as a wire carrying steady current i. Its nearest edge is at distance a from the wire, its width is w, and its length is L. It is pulled away at constant speed v. What is the magnitude of the induced current as the motion begins?',[
    `${prefactor} × 1/a²`,`${prefactor} × 1/(aw)`,`${prefactor} × 1/(a+w)²`,`${prefactor} × 1/[a(a+w)]`,`${prefactor} × 1/[w(a+w)]`
  ]);
  repair(59,'A radioactive tracer with half-life T₁/₂ = 2.0 × 10³ years initially contains N₀ = 8.0 × 10¹⁵ nuclei. What is the activity after 4.0 × 10³ years? (1 year = 3.15 × 10⁷ s, 1 Ci = 3.7 × 10¹⁰ decays/s, ln 2 = 0.693.)');
  repair(61,'The graph shows how the resistivity of materials A, B, and C varies with temperature. Which statements are correct?\nI. A represents an insulator.\nII. B is a metal.\nIII. C represents a superconductor.');
  repair(63,'Rank the following in terms of nucleophilic strength:\nI. CH₃S⁻   II. CH₃SH   III. H₂S   IV. HS⁻   V. CH₃SH₂⁺.',
    ['I > II > III > IV > V','V > IV > III > II > I','I > IV > II > III > V','V > I > IV > II > III','I > II > IV > V > III']);
  repair(64,'Consider the SN2 reaction of 1-chloro-5-methylhexane with CN⁻. Assuming no other changes, what effect on the rate would result from doubling the concentrations of both 1-chloro-5-methylhexane and NaCN?');
  repair(65,'A solution contains Ag⁺, Pb²⁺, and Ni²⁺. Dilute solutions of NaCl, Na₂SO₄, and Na₂S are available to separate the ions. In which order should these solutions be added?',
    ['Na₂SO₄, NaCl, Na₂S','Na₂SO₄, Na₂S, NaCl','Na₂S, NaCl, Na₂SO₄','NaCl, Na₂S, Na₂SO₄','NaCl, Na₂SO₄, Na₂S']);
  repair(68,'Which is the major product when N,N-dimethylpropanamide is treated with LiAlH₄?',
    ['CH₃CH₂CONH₂','CH₃CH₂CH₂NH₂','CH₃CH₂CH₂OH','CH₃CH₂CH₂N(CH₃)₂','CH₃CH₂N(CH₃)₂']);
  repair(69,null,['AgF > AgCl > AgBr > AgI','AgI > AgBr > AgCl > AgF','AgF > AgI > AgBr > AgCl','AgI > AgCl > AgBr > AgF','none of the above']);
  repair(70,null,['At 25 °C (1 atm), the reaction rate for type I is the fastest.','The equation for type II is the net ionic equation.','Type III is a precipitation reaction.','The reduction half-reaction of type III is Cu(s) → Cu²⁺ + 2e⁻.','Type I involves bond cleavage and formation.']);
  repair(75,null,['TsCl, pyridine followed by LiAlH₄','Na₂Cr₂O₇, H₂SO₄','NaBH₄ followed by H₃O⁺','H₂SO₄, heat followed by H₂, Pt catalyst','both A and D']);
  repair(77,'In the figure, shaded areas are positive and unshaded areas are negative. Which diagram represents the highest-energy π molecular orbital in butadiene?',
    ['見上方原卷圖','見上方原卷圖','見上方原卷圖','見上方原卷圖','none of the above']);
  repair(78,'Calculate the total number of unpaired electrons in [Zn(H₂O)₆]²⁺, [Ni(CN)₄]²⁻ (square planar), and [Co(NH₃)₆]³⁺ (strong field).');
  repair(80,'What is the point-group symmetry of BF₃?',['C₃','C₃ᵥ','C₆','D₃ₕ','D₆']);
  repair(81,'How many moles of carbon dioxide are generated when one mole of the compound shown is treated with warm, concentrated KMnO₄?');
  repair(83,'How many enantiomer(s) can be drawn from CH₃CHClCHBrCH₃?');
  repair(84,'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) + 92.94 kJ, which changes shift the equilibrium to the right?\nI. Increase temperature.  II. Decrease temperature.\nIII. Increase volume.  IV. Decrease volume.\nV. Remove some NH₃.  VI. Add some NH₃.\nVII. Remove some N₂.  VIII. Add some N₂.');
  for (const n of [85,86]) repair(n,null,Array(5).fill('見上方原卷圖'));
  repair(87,'How many unpaired electrons are in high-spin [Mn(H₂O)₆]²⁺?');
  repair(88,null,['(η⁵-C₅H₅)₂Fe','(η⁵-C₅H₅)₂Co','(η⁵-C₅H₅)₂Ni','[(η⁵-C₅H₅)₂Ni]⁺','[(η⁵-C₅H₅)₂Fe]⁺']);
  repair(89,'Calculate ΔH° for C₄H₄(g) + 2H₂(g) → C₄H₈(g). The standard combustion enthalpies are −2341 kJ/mol for C₄H₄(g), −286 kJ/mol for H₂(g), and −2755 kJ/mol for C₄H₈(g).');
  notes[id(17)].reference = ['PubChem，Lovastatin 結構及立體中心數','https://pubchem.ncbi.nlm.nih.gov/compound/53232'];
  notes[id(19)].reference = ['Takeuchi 等，三乙胺的氣相結構研究','https://pubs.acs.org/doi/10.1021/j100190a050'];
  notes[id(32)].answerNote = '原卷按 E 計分，採用圓盤與其質心軌道共轉的假設。';
  notes[id(62)].reference = ['IUPAC Gold Book，阻轉異構物','https://goldbook.iupac.org/terms/view/A00511'];
  for (const [number,other] of [
    [18,'114-慈濟-化學-002'],[21,'114-中國醫-化學-028'],[24,'115-中國醫-化學-049'],[30,'115-中國醫-化學-047'],
    [73,'115-中國醫-化學-017'],[77,'114-中國醫-化學-005'],[78,'115-中國醫-化學-044'],[89,'115-中國醫-化學-030']
  ]) {
    const here = id(number);
    notes[here].related = [{id:other}];
    notes[other].related = [...(notes[other].related ?? []),{id:here}];
  }
})();

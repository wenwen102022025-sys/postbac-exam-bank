(() => {
  const id = n => '114-高醫-化學-'+String(n).padStart(3,'0');
  const notes = window.QUESTION_NOTES;
  const rows = [
    ['運動圖與牛頓定律','C。依題意把運動視為一維，速度圖在 t＞2.5 s 為水平且速度非零，故加速度與淨力為零。0 到 0.5 s 也是等速，並未靜止。t＝1.5 s 在速度峰值，斜率接近 0；1 到 2 s 的斜率也非固定。嚴格來說，淨力為零不等於完全沒有單一外力。'],
    ['簡諧運動','D。位置 x＝2sin(15t)，微分得 v＝30cos(15t) m/s，最大速度 30 m/s。15 是角頻率，2 是位移振幅，帶時間函數的式子也不是題目要求的峰值。'],
    ['流體力學','A。小孔面積遠小於水面，自由液面與出口都在大氣壓下。Torricelli 定律 v＝√(2gh)＝√(2×9.8×0.50)≈3.1 m/s。孔深需用 m，水槽直徑不直接代入。'],
    ['圓周運動','C。設繩張力 F，豎直方向 F cosθ＝mg，水平方向 F sinθ＝mω²r 且 r＝L sinθ。消去張力得 ω²＝g/(L cosθ)，週期 T＝2π√(L cosθ/g)。'],
    ['圓周運動','D。向心加速度 a＝v²/r，所以 r＝3.7²/1.8≈7.6 m。速度方向與半徑垂直，不能把 v/a 直接當長度。'],
    ['運動圖與牛頓定律','B。淨力 m𝐚＝−16î＋12ĵ N。已知兩力總和為 18î＋24ĵ N，第三力是淨力減已知力，等於 −34î−12ĵ N。'],
    ['熱力學','官方答案 B。nRT ln(Vf/Vi) 是理想氣體可逆等溫膨脹的作功大小，也等於該過程吸收的熱。題幹描述向真空的自由膨脹；若是通常的絕熱自由膨脹，功與熱都為零，內能不變。依題面物理情境，此題缺少零的選項。'],
    ['電路與電場','D。電容儲能 U＝CV²/2。40.0 μF＝40.0×10⁻⁶ F，V＝√(2×320/(40.0×10⁻⁶))＝4000 V。若漏掉公式中的 2，容易得到約 2.8 kV。'],
    ['電路與電場','C。電場線從正電荷出發、進入負電荷。圖中 Q₁ 與 Q₃ 各自向外發散，指向 Q₂ 的箭頭顯示中央為負電，因此符號為＋、−、＋。'],
    ['功與能量','A。在一維 F(x)＝−dU/dx，所以 U(x)＝−∫₀ˣ(α−βs³)ds＝−αx＋βx⁴/4，並滿足 U(0)＝0。B 忽略負號，其餘次方或係數與積分不符。'],
    ['電路與電場','A。功率 P＝V²/R＝110²/15≈807 W。110² 是平方電壓，不是功率本身；電阻用 Ω，所得為每秒轉成熱的焦耳數。'],
    ['波動','E。波數 k＝2π/λ＝2π/1.8≈3.49 m⁻¹。110 rad/s 是角頻率 ω，不能代入 k 的定義。若用 1/λ，則得到未乘 2π 的空間頻率。'],
    ['波動','D。在張力、介質和頻率不變時，正弦行波平均功率與振幅平方成正比。功率要乘 2，振幅只需乘 √2；若振幅加倍，功率會變成 4 倍。'],
    ['波動','B。圖中有 6 個半波長，2.0 m＝6λ/2，所以 λ＝2/3 m。由 f＝v/λ 得 80/(2/3)＝120 Hz。兩端固定是節點，數的是兩節點之間的波腹數。'],
    ['折射','C。折射率 n＝c/v＝3.00×10⁸/(1.92×10⁸)≈1.56。折射率無量綱；光在介質速度下降，n 應大於 1。'],
    ['原子與電磁波','E。氫的原子放射譜是離散譜線；繞射圖樣源自建設性與破壞性干涉；物質有波粒二象性；Bohr 提出量子化的氫原子模型。依原卷的用詞，A–D 都可成立。'],
    ['原子與電磁波','A（I、III、IV、V）。電子向較低能階躍遷會放光，原子能量降低，所以 II 錯。光子 E＝hν，固定介質中 ν 與 λ 成反比。氫 n＝4→2 也是向下躍遷。'],
    ['酸鹼平衡','E。共軛酸越強，其共軛鹼越弱。酸強度 HClO₄＞HF＞HOAc＞HCN，反過來以鹼性從弱至強排列便是 ClO₄⁻＜F⁻＜OAc⁻＜CN⁻。'],
    ['分子與配位幾何','E。以題目預期的 Lewis/VSEPR 模型，X 周邊有四個單鍵與兩對孤電子，為六電子域。傳統雜化標記是 d²sp³，分子形狀則是平面正方形。現代超價鍵結理論不需要假定實際使用同等程度的 d 軌域。'],
    ['週期趨勢','D。Te²⁻ 有第五週期的外層電子，半徑遠大於第二週期的 O²⁻、F⁻。Ca²⁺、K⁺ 雖在第四週期，但失去價層電子而縮小。'],
    null,
    ['化學鍵與鍵級','官方答案 B。B 有 3 個價電子、3 個 F 各有 7 個，共 24。用三個單鍵的主要 Lewis 結構時，B 只有 6 個價層電子，因此不滿八隅體。F→B 的 π 給電子也可用次要共振貢獻描述，故原題的「does not have resonance」屬入門模型簡化。'],
    ['食品化學','官方答案 B。焦糖化是糖類受熱後的一系列反應，可產生褐色色素，適用於題目所指的糖受熱情境。麥芽烘焙也可經梅納反應（還原糖＋胺基化合物）產生褐色，因此啤酒整體的色澤成因不只一種。乙醇氧化與澱粉水解本身不是這兩類褐變。'],
    ['化學鍵與鍵級','B。比較電負度差：Al–F 最大，次為 C–F，再來 N–O。同原子 H–H 差值為 0。順序 3＞2＞4＞1。'],
    ['氣體定律','E。理想氣體 ρ＝PM/RT，所以 M＝ρRT/P。代入 2 g/L、0.08206 L·atm·mol⁻¹·K⁻¹、300 K、3 atm，得 16.4 g/mol。溫度須換絕對溫標。'],
    ['氧化數','E。CO₂ 中 C 是 +4，碳酸根中仍為 +4；Li、O、H 的氧化數也不變，屬酸鹼反應。前四式分別涉及碳或磷的氧化、Na 氧化與水還原、Mn 還原與 Cl⁻ 氧化。'],
    ['熱力學','A。元素標準態 Al(s)、Fe(s) 的生成焓定為零。反應焓＝−1676−(−826)＝−850 kJ，以題示反應係數計，負號代表放熱。D 所稱缺資料不成立。'],
    ['原子與電磁波','E。Isotopes 的質子數相同、中子數不同。I、II 都是 20 質子，III、V 都是 21 質子。IV 為 18 個質子，並未與其他選項中的核配成一組。'],
    ['原子與電磁波','C。中性 O 為 8 電子，基態 1s²2s²2p⁴；C 把一個 2p 電子升至 3s，總電子數仍 8。A 是基態，B、D、E 的電子總數與中性 O 不同。'],
    ['核反應','D。質量數由 238 到 206，需失去 32，因此有 8 次 α 衰變。原子序先變 92−16＝76，再需藉 6 次 β⁻ 衰變各加 1 才到 82。'],
    ['簡諧運動','C。最大位移時全為彈性位能，E＝kA²/2，所以 A＝√(2×6.0/133.3)＝0.30 m。質量影響週期，但本題由能量和彈簧常數已可決定振幅。'],
    ['簡諧運動','B。當外部驅動頻率接近固有頻率，可能共振而放大振幅，因此要讓重要振動模態避開主要地震頻帶。略微高一點或低一點仍可能靠近共振帶。'],
    ['簡諧運動','A。短暫碰撞用動量守恆，黏住後 v＝2×3/(2+2)＝1.5 m/s。從平衡位置開始，ω＝√(100/4)＝5 rad/s，故 A＝v/ω＝0.30 m，T＝2π/ω≈1.26 s。碰撞本身不守恆動能。'],
    ['運動圖與牛頓定律','D。m₂g−T＝m₂a，T−m₁g＝m₁a，合得 a＝(m₂−m₁)g/(m₁+m₂)≈3.59 m/s²。代回 T＝1.3(9.8+3.59)≈17.4 N，最接近 D；採 g≈10 則為 17.8 N。'],
    ['圓周運動','D。最高點向心加速度向下，mg−N＝mv²/R。仍接觸地面需 N≥0，臨界 v＝√(gR)＝50 m/s＝180 km/h。'],
    ['轉動慣量','C。圖中的棒是由兩條垂直細繩水平吊住。剪斷一條後，初瞬對剩餘支點取矩：mgℓ/2＝(mℓ²/3)α，故 α＝3g/(2ℓ)，中心切向加速度 αℓ/2＝3g/4。初速為零，當下沒有向心項。'],
    ['電路與電場','E。環上各電量到軸上測點的距離皆 r＝√(z₀²+a²)，橫向分量由對稱抵消。軸向分量乘 z₀/r，積分得 E_z＝kQz₀/(z₀²+a²)³ᐟ²。中心 z₀＝0 時總電場必為 0。'],
    ['電磁感應','E。磁場垂直手環，|ε|＝A|ΔB|/Δt＝0.005×5.5/0.020＝1.375 V。P＝ε²/R≈94.5 W。計算假設磁場近似均勻且變化近似線性。'],
    ['波動','B。均勻向各方向傳播，I＝P/(4πr²)。代入 63×10⁻⁶ W 和 r＝200 m，得約 1.25×10⁻¹⁰ W/m²，除以 I₀＝10⁻¹²，比例約為 125。'],
    ['電路與電場','A。斷電後自由電荷 ±Q₀ 不變，E＝E₀/κ。介電質表面束縛電荷抵消比例 1−1/κ，量值為 Q₀(κ−1)/κ，符號與接觸側金屬板相反。κ＝1 時應為 0。'],
    ['波動','B。耳道近似一端開、一端閉的管，基頻為 v/(4L)＝343/0.10＝3430 Hz。理想模型上的高階模態為 3、5 等奇數倍；選項只列出基頻這個符合條件的頻率。'],
    ['電路與電場','D。中央 Q 使右端 q₂ 受向左的電場，左端 q₁ 要產生向右電場，所以 q₁ 為正。q₁ 到 q₂ 是 Q 到 q₂ 距離的 2 倍，庫侖場按距離平方反比，需 +3.0×2²＝+12 nC。'],
    ['電磁感應','E。線圈向下移出磁場，重疊面積每秒變化 av，其中 a 是平行邊界的寬。ε＝NBav，電流 |I|＝NBav/R。需除以電阻，且不再乘固定長度 b。'],
    ['熱力學','A。Carnot 上限 η＝1−Tc/Th，溫度要用 K。1−277.15/298.15≈0.0704，即約 7%。直接用 4 與 25 的攝氏讀值會得錯誤結果。'],
    ['熱力學','D。體積 10³＝1000 cm³，質量 3000 g。ΔT＝Q/(mc)＝9000/(3000×0.2)＝15 °C。不可直接以邊長 10 cm 當體積。'],
    ['波動','C。要從 110 降到 80 dB 共差 30 dB，每加倍距離降 6 dB，需加倍 5 次。從 1 m 乘 2⁵＝32 m；用 20log₁₀(r/1 m) 也得約 31.6 m。'],
    ['氣體定律','C。同溫時 v_rms＝√(3RT/M)。O₂ 的分子量是 32 而非氧原子的 16，速率比 v_He/v_O₂＝√(32/4)≈2.83。個別氣體的莫耳數與容器體積在比值中不需要。'],
    ['轉動慣量','B。每邊質量 m/3。通過頂點的兩條邊各貢獻 (m/3)b²/3；對邊質心距軸 √3b/2，以平行軸定理加上 (m/3)(b²/12+3b²/4)。總和為 mb²/2。'],
    ['電磁感應','A。血流與磁場垂直時，電壓 V＝Bvd，所以 v＝V/(Bd)。乘截面積 πd²/4 得體積流率 πdV/(4B)。容易混淆的是直徑 d 同時出現在感應跨距與截面積。'],
    ['熱力學','C。熵是狀態函數；理想氣體自由膨脹前後同溫，可用同端點的可逆等溫路徑計算 ΔS＝nR ln(Vf/Vi)＝R ln3。實際自由膨脹不需有熱流，熵仍可增加。'],
    ['電磁感應','E。速度垂直磁場，Lorentz 力 |q|vB 是向心力 mv²/r，解得 v＝|q|Br/m。質子 q 正，所以直接寫 qBr/m。'],
    ['流體力學','D。近似每搏外功為 PΔV，平均輸出功率為 PΔV×心率。100 mmHg≈1.33×10⁴ Pa，70 cm³＝7×10⁻⁵ m³，72/min＝1.2/s，乘得約 1.12 W。'],
    ['電磁感應','A。磁矩 μ＝NIA＝10×2×0.50²＝5 A·m²，沿 z。位能 −μ·B 只取 Bz＝0.4 T，得 −2 J。Bx 與磁矩垂直，不貢獻內積。'],
    ['狹義相對論','E。以 A 的 +0.50c 為座標系速度，B 在地球系為 −0.40c。u′＝(u−v)/(1−uv/c²)＝−0.90c/(1+0.20)＝−0.75c。分母加號來自 u、v 反向。'],
    ['波動','C。同一亮紋位置的 mλ 相等，5λ_unknown＝4×570 nm，所以 λ_unknown＝456 nm。不要把亮紋階數比倒過來。'],
    ['核反應','B。題內模型以 6.0 h 為半衰期，90 min 是 0.25 個半衰期。初始題設量需 10×2⁰·²⁵≈11.9，選 12 mg。此處只用題設數字練習衰變運算。'],
    ['原子與電磁波','A。Einstein 光電公式 K_max＝hc/λ−φ，400 nm 的光子能量約 1240/400＝3.10 eV，減去 1.70 eV 得約 1.40 eV，最接近 1.41 eV。'],
    ['原子與電磁波','E。可見光最高能量對應最短 380 nm，約 3.26 eV。只有 Na 的功函數 2.36 eV 在可用範圍內；其臨界波長約 525 nm，因此較短的可見光可引發。'],
    ['原子與電磁波','C。光子能量為 K、L 殼層束縛能差，約 69.525−11.544＝57.98 keV。不同 L 次殼給約 57–59 keV，選 58 keV；不是直接讀任何一個束縛能。'],
    ['波動','B。已線偏振光通過偏振片遵循 Malus 定律 I＝I₀cos²θ。θ＝60°，因而 I＝40×(1/2)²＝10 W/m²。若只乘一次 cosθ，算到的是和振幅相關的比例。'],
    ['溶液依數性','A。完全解離成一個 M⁴⁺ 與兩個 SO₄²⁻，理想 i＝3。用 π＝iMRT，i實測＝6.4/(0.1×0.08206×300)≈2.60。離子作用使實效粒子數低於理想值。'],
    ['分子與配位幾何','B。乙烯、CO₂、BeCl₂ 的全部原子可共平面。丙二烯的兩端 CH₂ 分別位於垂直平面；丙酮兩個甲基有四面體的 H；NH₃ 是三角錐。'],
    ['溶液依數性','B。以 i＝2、T＝310 K 代入 M＝7.7/(2×0.08206×310)≈0.151 M，乘 58.5 g/mol 約 8.85 g/L。密度 1 g/mL 下 1 L 約 1000 g，故約 0.885% w/w，最接近 0.90%。'],
    ['熱力學','C。水放熱約 (500/18)×75.4×25≈52.4 kJ。每塊冰升到 0°C 再融化可吸熱約 20×2.05×5＋(20/18)×6020≈6.89 kJ。需 7.6 塊的容量，最少取 8 塊。'],
    ['熱力學','D。溶解使周圍水降溫，溶解過程吸熱（ΔH＞0），周圍 ΔS＜0。在題示自發溶解前提下 ΔS_univ＞0，因此 ΔS_sys 必為正且超過周圍的下降量。正號共三項。'],
    ['熱力學','官方答案 C。按原題數據及方程式 2CH₃OH＋3O₂→2CO₂＋4H₂O，ΔG°＝2(−394)＋4(−299)−2(−163)＝−1658 kJ。若以每莫耳甲醇燃燒計，應除以 2 為 −829 kJ/mol；選項單位措辭有歧義，數值也應採題內給定值。'],
    ['分子與配位幾何','E。Co²⁺ 是 d⁷，八面體高自旋為 t₂g⁵e_g²，有 3 個未成對；低自旋 t₂g⁶e_g¹ 只有 1 個。Mn²⁺ 是 d⁵，高低差 4；V²⁺ 與 Cr³⁺ 是 d³，Cu²⁺ 是 d⁹，均不符合差 2。'],
    ['原子與電磁波','E。A 同軌域兩電子須自旋相反；B 密度與 |ψ|² 成正比；C mℓ 是 −ℓ 到 +ℓ 的整數，±½ 是 m_s；D 2s 較 2p 穿透性強。選 E 表示前四項都錯。'],
    ['溶解度平衡','D。莫耳溶解度 s＝3.60×10⁻⁷/288＝1.25×10⁻⁹ M。M₂X₃ 解離後濃度為 2s、3s，Ksp＝(2s)²(3s)³＝108s⁵≈3.30×10⁻⁴³。'],
    ['酸鹼平衡','D。A⁻ 是弱酸 HA 的共軛鹼，Kb＝Kw/Ka＝10⁻¹⁰。忽略水自身解離時 [OH⁻]≈√(10⁻¹⁰×0.01)＝10⁻⁶ M，pOH≈6，pH≈8。'],
    ['酸鹼平衡','C。第一步解離給近似等量 [H⁺]、[H₂A⁻]。第二步 Ka₂＝[H⁺][HA²⁻]/[H₂A⁻]，故 [HA²⁻]≈Ka₂＝6.2×10⁻⁸ M。在題目條件下更後一步極小。'],
    ['化學動力學','D。二級式 1/[D]−1/[D]₀＝kt。30 min 從 20 降到 10，使倒數增加 0.05；到 5 時倒數從 0.05 到 0.20，增加 0.15，需原時間 3 倍即起始後 90 min。'],
    ['化學動力學','D。第一步被指定為慢的基本反應，其碰撞反應物是一個 NO₂ 與一個 F₂，因此 rate＝k₁[NO₂][F₂]。B 的濃度依賴相同，但 D 明確指向機構第一步的 k₁。不能由總反應係數推定平方項，也不能用第二步的中介物 F。'],
    ['化學平衡','A。三者分壓皆為 1 atm，在題目的標準化近似下 Qp＝1，ΔG＝ΔG°+RT lnQ＝−31.3 kJ/mol，正向生成 NH₃ 有利。判斷升溫方向則需要額外資訊。'],
    ['溶解度平衡','B。CaF₂(s) ⇌ Ca²⁺＋2F⁻。NaF 先供 0.10 M F⁻，使 2s 可忽略，s≈Ksp/(0.10)²＝4×10⁻⁹ M。純水中則不能把 F⁻ 固定成 0.10。'],
    ['氣體定律','C。a(n/V)² 是壓力修正，反映分子彼此吸引讓量到的壁面壓力低於理想值。b 修正的是粒子占有體積，對應 B 的另一項理想氣體假設。'],
    ['氧化數','A。串聯通過同一電量。Cr³⁺ 每莫耳需 3 電子，n(e⁻)＝3×1.15/52.0≈0.06635 mol。沉積 Os＝6.31/192.2≈0.03283 mol，每個 Os 約需 2 電子，所以是 osmium(II) nitrate。'],
    ['溶液依數性','D。將 ppm 視作 mg/kg，0.5 L isopropanol 質量約 0.395 kg，480/0.395≈1215 ppm。若納入 6 g 粉末質量約為 1197 ppm，仍最接近 D。960 是 mg/L，非本題重量 ppm。'],
    ['化學鍵與鍵級','E（I、III、IV）。O₂、NO 各有未成對電子，皆順磁；NO 為異核雙原子。簡化鍵級比較 NO≈2.5、O₂＝2，II 方向錯。把已帶正電的 NO⁺ 再游離通常比游離中性 NO 更費能。'],
    ['不飽和度','C。直接依題圖計算：一個環、兩個 C=O、一個 C=N，共 4 個不飽和單位。單鍵 O、N 取代基不另加單位；結構題應以原卷圖為準。'],
    ['烯烴立體化學','D（I、III）。II 的雙鍵落在小型橋環的橋頭，會迫使 sp² 構形嚴重變形（Bredt 規則）。I 的雙鍵不在橋頭，III 是兩個六員環的稠合雙鍵，不是同一種小橋環限制。'],
    ['立體化學','E。兩圖的連接順序相同。按 Newman 投影先分前後碳，再由水平鍵朝前的 Fischer 規則比較構型；一個為同配對（R,R 或 S,S），另一個為 meso（R,S），所以是非對映異構物。'],
    ['分子與配位幾何','B。en 通常比 NH₃ 是較強場配體，Δ 較大，吸收光子的能量較高、波長較短。看到的顏色與吸收色是互補關係，常見八面體 Ni²⁺ d⁸ 有兩個未成對電子。'],
    ['酸鹼平衡','E。羧酸與酚可被 NaOH 去質子化，形成帶電而較易溶於水的鹽，所以 B、C 都對。胺通常是加酸後形成銨鹽，烷烴沒有相近酸性的官能基。'],
    ['酸鹼平衡','官方答案 A。比較去質子化後共軛鹼的穩定性。1 位的 C–H 解離可讓負電荷經鄰近雙鍵延伸離域；3、4、5 位是烯碳上的氫，去除後的負電荷較難得到同樣穩定。解題時要畫負電荷可到哪裡，不能只數離雙鍵的距離。'],
    ['烯烴立體化學','C。1,3-二烯的交替雙鍵可共軛，通常較累積的 1,2／2,3-二烯及隔離的 1,4-二烯穩定。以本題的立體異構物比較，E 型（選項 C）使大基團相距較遠，比 Z 型擁擠程度低。'],
    ['晶體結構','B。若密堆積中有 N 個 F⁻，八面體洞共有 N 個。金屬只佔一半，M:F＝(N/2):N＝1:2，故 MF₂。四面體洞數不是本題指定的洞。'],
    ['化學鍵與鍵級','A。NO 和 NO₂ 都有奇數總價電子，不能讓每個原子各有完整八隅體的 Lewis 結構。N₂O₄ 是 NO₂ 的偶電子二聚物，CO 和 CH₃NC 可用合適形式電荷畫八隅體。'],
    ['消去與取代反應','C。體積大的 tert-butoxide 易取較少受阻的 β-H，題圖外側甲基消去得到較少取代的環外雙鍵。相鄰碳上的原有甲基仍是原來的虛楔方向，因而選 C 而非 E。'],
    ['化學平衡','A。CaCO₃(s) ⇌ CaO(s)＋CO₂(g)，若固體共存需 P_CO₂＝Kp＝1.16 atm。20.0 g 約 0.200 mol，完全分解的最高壓力約 nRT/V＝0.88 atm，仍達不到 1.16 atm，故在題設下全數反應。']
  ];
  for (const q of window.QUESTION_DATA.filter(q=>q.id.startsWith('114-高醫-化學-'))) {
    const row = rows[q.number-1];
    if (!row) continue;
    const [topic,explanation] = row;
    const related = rows.flatMap((r,i) => r?.[0]===topic && i+1!==q.number ? [{id:id(i+1)}] : []).slice(0,3);
    notes[q.id] = {topic,explanation,related,imageChecked:true};
    const footer = /\s+(?:114\s*學年度學士後醫學系招生考試|【單選題】每題).*$/;
    notes[q.id].options = Object.fromEntries(Object.entries(q.options).map(([k,v])=>[k,v.replace(footer,'')]));
  }
  const patch = (n, stem, options) => {
    if (stem) notes[id(n)].stem = stem;
    if (options) Object.assign(notes[id(n)].options,options);
  };
  patch(4,'A small object of mass m is suspended from a string of length L. The gravitational acceleration is g. The object revolves in a horizontal circle of radius r with constant speed. Find the period T of revolution.',
    {A:'π√(g tanθ/L)',B:'π√(L sinθ/g)',C:'2π√(L cosθ/g)',D:'2π√(g secθ/L)',E:'π√(2g cosθ/L)'});
  patch(7,'n moles of gas in a container of volume Vᵢ at temperature T expands rapidly into an evacuated region after a membrane is broken. The final volume of the gas-occupied space is V𝒻. What is the change in thermal energy? (The universal gas constant is R.)',
    {A:'2nRT(V𝒻−Vᵢ)/Vᵢ',B:'nRT ln(V𝒻/Vᵢ)',C:'2nRT(V𝒻/Vᵢ)',D:'2nRT ln(2V𝒻/Vᵢ)',E:'nRT(Vᵢ+V𝒻)/V𝒻'});
  patch(9,'The figure shows three electric charges labeled Q₁, Q₂, Q₃, and some electric field lines in the region surrounding the charges. What are the signs of the three charges?',
    {A:'Q₁ is negative, Q₂ is positive, Q₃ is negative.',B:'Q₁ is positive, Q₂ is positive, Q₃ is negative.',C:'Q₁ is positive, Q₂ is negative, Q₃ is positive.',D:'Q₁ is positive, Q₂ is negative, Q₃ is negative.',E:'Q₁ is negative, Q₂ is negative, Q₃ is negative.'});
  patch(10,'A particle experiences a force given by F(x) = α − βx³. Find the potential energy U(x) of the particle. (Assume that the zero of potential energy is located at x = 0.)',
    {A:'U(x) = −αx + βx⁴/4',B:'U(x) = αx − βx⁴/4',C:'U(x) = 3βx²',D:'U(x) = −3βx²',E:'U(x) = −6βx'});
  patch(12,null,{A:'1.6 m⁻¹',B:'1.7 m⁻¹',C:'2.5 m⁻¹',D:'2.9 m⁻¹',E:'3.5 m⁻¹'});
  patch(17,'Which of the following statements is correct?\nI. An excited atom can return to its ground state by emitting electromagnetic radiation.\nII. The energy of an atom is increased when electromagnetic radiation is emitted from it.\nIII. The energy of electromagnetic radiation increases as its frequency increases.\nIV. An electron in the n=4 state in the hydrogen atom can go to the n=2 state by emitting electromagnetic radiation at the appropriate frequency.\nV. The frequency and wavelength of electromagnetic radiation are inversely proportional to each other.',
    {A:'I, III, IV, V',B:'III, V',C:'I, II, III',D:'III, IV, V',E:'I, II, IV'});
  patch(18,'Given Kₐ values of the following acids:\nHClO₄  1×10⁷\nHOAc  1.76×10⁻⁵\nHCN  4.93×10⁻¹⁰\nHF  3.53×10⁻⁴\nWhat is the order of increasing base strength?',
    {A:'CN⁻ < F⁻ < OAc⁻ < ClO₄⁻',B:'CN⁻ < OAc⁻ < F⁻ < ClO₄⁻',C:'CN⁻ < ClO₄⁻ < F⁻ < OAc⁻',D:'ClO₄⁻ < OAc⁻ < CN⁻ < F⁻',E:'ClO₄⁻ < F⁻ < OAc⁻ < CN⁻'});
  patch(19,'The molecular formula of the ion is XF₃S³⁻, where X is an element from Group 6A. What is the hybridization of X atom?');
  patch(26,null,{A:'CH₄ + 3O₂ → 2H₂O + CO₂',B:'PCl₃ + Cl₂ → PCl₅',C:'2Na + 2H₂O → 2NaOH + H₂',D:'MnO₂ + 4HCl → Cl₂ + 2H₂O + MnCl₂',E:'CO₂ + 2LiOH → Li₂CO₃ + H₂O'});
  patch(27,'Calculate the standard change in enthalpy for the reaction and select the correct answer:\n2Al(s) + Fe₂O₃(s) → Al₂O₃(s) + 2Fe(s)\nΔH°f for Fe₂O₃(s) = −826 kJ/mol; ΔH°f for Al₂O₃(s) = −1676 kJ/mol.',
    {D:'Lack of ΔH°f for Al(s) and Fe(s) makes calculation impossible.'});
  patch(28,'Which of the following can be identified as a set of isotopes? Atomic nuclei contain\nI. 20 protons and 20 neutrons.\nII. 20 protons and 22 neutrons.\nIII. 21 protons and 19 neutrons.\nIV. 20 neutrons and 18 protons.\nV. 21 protons and 20 neutrons.',
    {A:'I, IV and II, V',B:'I, II and III, IV',C:'I, III and II, V',D:'II, IV and III, V',E:'I, II and III, V'});
  patch(29,null,{A:'1s²2s²2p⁴',B:'1s²2s²2p⁵',C:'1s²2s²2p³3s¹',D:'1s²2s²2p⁶',E:'1s²2s²2p³'});
  patch(30,'The ²³⁸₉₂U nucleus decays to form ²⁰⁶₈₂Pb by producing α and β particles. What is the number of β particles produced?');
  patch(37,'A uniformly charged ring with a radius of a is placed on the xy plane with its central axis aligned with the z-axis. If the total charge on the ring is Q, what is the electric field at z = z₀? (k = 1/4πε₀, F₁₂ = kq₁q₂/r₁₂²)',
    {A:'kQ/(z₀² + a²)¹ᐟ²',B:'kQz₀²/(z₀² + a²)⁵ᐟ²',C:'kQa/(z₀² − a²)³ᐟ²',D:'kQ/(z₀² + a²)',E:'kQz₀/(z₀² + a²)³ᐟ²'});
  patch(40,null,{A:'Q₀(κ−1)/κ',B:'(κ−1)Q₀',C:'(2−κ)Q₀',D:'κQ₀/(κ−1)',E:'Q₀/(κ+1)'});
  patch(42,'The charge Q is −3.0 nC. How much charge q₁ is needed to bring charge q₂ into static equilibrium?');
  patch(48,'A piece of thin uniform wire of mass m and length 3b is bent into an equilateral triangle. Find the moment of inertia of the wire triangle about an axis perpendicular to the plane of the triangle and passing through one of its vertices.',
    {A:'⅓mb²',B:'½mb²',C:'7mb²/12',D:'⅔mb²',E:'7mb²/4'});
  patch(54,'An observer on the Earth measures the speed of spacecraft A to be 0.50c and the speed of spacecraft B to be −0.40c. What is the velocity of spacecraft B as observed by the crew on spacecraft A? (Here c is the speed of light. The Lorentz velocity transformation is u′ₓ = (uₓ−v)/(1−vuₓ/c²).)');
  patch(59,'X-rays are produced by bombarding a tungsten target with high-energy electrons. The K-shell electron is ejected, and then an L-shell electron jumps to the K-shell and releases an X-ray photon. The binding energies of shell and orbital are listed in the table. Estimate the energy of this X-ray photon.');
  patch(60,'A beam of light with intensity 40 W/m² is polarized along the y-axis as shown. This beam passes through a polarizing filter with a polarization direction that makes an angle θ = 60° with the y-axis. What is the intensity of the light transmitted through the filter?',
    {A:'5 W/m²',B:'10 W/m²',C:'20 W/m²',D:'30 W/m²',E:'35 W/m²'});
  patch(61,'The observed osmotic pressure for a 0.10 M solution of M(SO₄)₂ at 27°C is 6.4 atm. Which of the following statements is correct regarding the expected and experimental values for i?',
    {A:'i_expected = 3, i_experimental = 2.6',B:'i_expected = 4, i_experimental = 3.6',C:'i_expected = 3, i_experimental = 3.6',D:'i_expected = 4, i_experimental = 2.6',E:'i_expected = 2, i_experimental = 2.6'});
  patch(62,'How many of the following given molecules have all their atoms lying in the same plane? H₂C=CH₂, H₂C=C=CH₂, CH₃COCH₃, NH₃, CO₂, BeCl₂');
  patch(67,'In a high-spin octahedral complex, the metal ion has two more unpaired electrons than in a low-spin octahedral complex. What is the potential metal ion?',{A:'V²⁺',B:'Cu²⁺',C:'Mn²⁺',D:'Cr³⁺',E:'Co²⁺'});
  patch(71,'What is the equilibrium concentration of HA²⁻ in a 1 M H₃A solution with the following dissociation constants? Kₐ₁: 1.0×10⁻⁴; Kₐ₂: 6.2×10⁻⁸; Kₐ₃: 4.8×10⁻¹³',
    {A:'1.0×10⁻²',B:'1.0×10⁻⁴',C:'6.2×10⁻⁸',D:'4.8×10⁻¹³',E:'2.0×10⁻¹⁵'});
  patch(73,'The balanced equation for the reaction of the gases nitrogen dioxide and fluorine is 2NO₂(g) + F₂(g) → 2NO₂F(g) (rate constant: k).\nA suggested mechanism for this reaction is:\nNO₂(g) + F₂(g) → NO₂F(g) + F(g) (k₁)\nF(g) + NO₂(g) → NO₂F(g) (k₂)\nIf the first step is the rate-determining step, which of the following expressions correctly represents the rate law?',
    {A:'Rate = k[NO₂]²[F₂]',B:'Rate = k[NO₂][F₂]',C:'Rate = k₂[NO₂][F]',D:'Rate = k₁[NO₂][F₂]',E:'None of the above.'});
  patch(81,null,{A:'I and II',B:'II and III',C:'II',D:'I and III',E:'All are stable.'});
  patch(86,null,{A:'2-methyl-1,2-pentadiene',B:'(Z)-2-methyl-1,3-pentadiene',C:'(E)-2-methyl-1,3-pentadiene',D:'2-methyl-2,3-pentadiene',E:'2-methyl-1,4-pentadiene'});
  patch(87,null,{A:'MF',B:'MF₂',C:'MF₃',D:'M₂F',E:'M₂F₃'});
  patch(88,'As indicated by Lewis structures, which of the following species could not comply with the octet rule? I. NO; II. NO₂; III. N₂O₄; IV. CO; V. CH₃NC',
    {A:'I and II',B:'II, III, and V',C:'I, III, and V',D:'I, II, III, and V',E:'I, II, and V'});
  patch(89,'Identify the major product of the reaction below.',{A:'見原題圖 A',B:'見原題圖 B',C:'見原題圖 C',D:'見原題圖 D',E:'見原題圖 E'});
  patch(90,'If a 20.0 g sample of CaCO₃ is put into a 20.0 L container and heated to 800°C, what the mass percentage of the CaCO₃ will react to reach equilibrium? (Ca = 40.08 g/mol), Kₚ = 1.16 at 800°C.\nCaCO₃(s) ⇌ CaO(s) + CO₂(g)');
  for (const n of [1,4,9,14,34,35,36,37,41,42,43,54,59,60,80,81,82,85,89]) notes[id(n)].image = `assets/kmu114-chem-${n}.png`;
  notes[id(20)].related.unshift({id:id(29)});
  const note115 = n=>notes['115-中興-化學-'+String(n).padStart(3,'0')];
  for (const [old,newer] of [[19,42],[24,40],[26,10],[27,41],[72,48],[80,23],[82,50],[89,3]]) {
    notes[id(old)].related.unshift({id:'115-中興-化學-'+String(newer).padStart(3,'0')});
    (note115(newer).related ??= []).unshift({id:id(old)});
  }
})();

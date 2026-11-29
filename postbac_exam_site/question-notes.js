(() => {
  const notes = {};
  const add = (number, topic, explanation, extra = {}) => {
    notes[`115-中興-化學-${String(number).padStart(3,'0')}`] = {topic, explanation, imageChecked:true, ...extra};
  };
  const related = (...numbers) => numbers.map(n => ({id:`115-中興-化學-${String(n).padStart(3,'0')}`}));
  add(1,'化學鍵與鍵級','B。苯的兩個等價 Kekulé 共振式交替排列單鍵與雙鍵，實際六條 C–C 鍵等價。入門模型將每條表示為一條 σ 鍵加半條 π 鍵，形式平均鍵級為 1.5。A、E 分別把所有鍵都當雙鍵、單鍵，C 與 D 則分別把鍵級估成 3 與 0.5。',{related:[{id:'114-高醫-化學-021'},...related(43)]});
  add(2,'醇類分類','C。直接由帶 OH 的碳數它相連的碳：環上兩個鄰碳加一個甲基，共三個，因此是三級醇。B、E 分別要連兩個、一個碳。A 的 enol 需要 OH 直接連到烯碳，D 的 phenol 需要 OH 直接連到芳環碳。');
  add(3,'消去與取代反應','B。Hofmann 消去中，鹼移走 β-H，C=C 形成與季銨基離去在同一步發生，屬 E2。常見產物是較少取代的烯烴。A 的 E1 先生成碳正離子。C、D 分別是雙分子與單分子取代，並非消去。E 因 B 成立而排除。',{options:{C:'Sₙ2',D:'Sₙ1'},related:related(31)});
  add(4,'羰基還原','D。醛 R–CHO 還原後是 R–CH₂OH，OH 所在的碳只有一個碳取代基。A 酮還原通常給二級醇。B 烯烴氫化給烷烴。C、E 胺與醚沒有這個可直接還原成一級醇的醛基。',{related:related(16)});
  add(5,'化學計量','A。2.51 kg Fe ÷ 55.85 g/mol ≈ 44.94 mol Fe。每 2 mol Fe 消耗 3 mol CO，每 2 mol CO 要 1 mol O₂，故每 1 mol Fe 需 ¾ mol O₂，得 33.7 mol。44.9 是 Fe 的莫耳數，仍須乘化學計量係數。',{stem:'The following two reactions are important in the blast furnace production of iron metal from iron ore (Fe₂O₃): 2C(s) + O₂(g) → 2CO(g); Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g). Using these balanced reactions, how many moles of O₂ are required for the production of 2.51 kg of Fe? (Molecular weight of Fe = 55.85 g/mol)',related:related(8,45)});
  add(6,'醯基衍生物','A。醯氯的羰碳容易受親核進攻，Cl⁻ 也是相對好的離去基，因此可與醇或胺反應，分別形成酯或醯胺。C 酸酐也會反應，但活性通常低於醯氯。B 羧酸與胺容易先成鹽，D 羧酸根的親電性更低，E 醇沒有醯基。',{related:related(26,30)});
  add(7,'有機命名','C。以酚的 OH 為第 1 位，NO₂ 在第 3 位，屬 meta（間位）。D 是 1,4，E 是 1,2。A 是甲基酚，B 是對苯二酚，取代基均不相同。',{related:related(15,28)});
  add(8,'化學計量','A。1.00 mol 葡萄糖理論上產生 2.00 mol 乙醇，即 92.14 g。實得 48.6 g，產率是 48.6 ÷ 92.14 × 100% ≈ 52.7%。B 相當於將理論產量多算一倍，C 假設反應完全，D 把克數當百分比。酵母質量不進入理論計量。',{related:related(5,45)});
  add(9,'溶劑與氫鍵','B。乙醇有極性的 C–O／O–H 鍵，且 O–H 可提供氫鍵，故屬極性質子溶劑。A 的冠醚、C 的丙酮、D 的 DMF 與 E 的乙腈都有可接受氫鍵的部位，但沒有可供給氫鍵的 O–H 或 N–H。');
  add(10,'氧化數','D。NO₃⁻ 中令 N 為 x，則 x + 3(−2) = −1，得 +5。NH₃ 的 N 為 −3，N₂O 的平均 N 為 +1，N₂ 為 0，HN₃ 的平均 N 為 −⅓。比較時記得單質的氧化數為 0。',{options:{A:'NH₃',B:'N₂O',C:'N₂',D:'NaNO₃',E:'HN₃'},related:related(38)});
  add(11,'核酸骨架','A。磷酸分別與上游核糖的 3′-OH、下游核糖的 5′-OH 形成酯鍵，整體稱 3′–5′ 磷酸二酯鍵。B 醯胺鍵是肽鍵的類型。C 氫鍵有助於鹼基配對，D、E 為非共價作用，不能構成 RNA 的共價骨架。');
  add(12,'NMR 與光譜','B。依圖中的相對立體配置，可配成三對等效碳：兩顆甲基、兩顆帶甲基的環上 CH，以及兩顆鄰氧的 CH₂。一般非手性溶劑下，¹³C 質子去耦譜各給一個訊號，共三個。去耦去除 C–H 偶合造成的裂分，但不會把不同化學環境合併。',{stem:'How many peaks appear in the proton spin decoupled ¹³C NMR spectrum of the compound below?',related:related(19,20)});
  add(13,'NMR 與光譜','D。有機分子常見的最低能量電子躍遷是由最高占據分子軌域（HOMO）到最低未占據分子軌域（LUMO）。A、B 從最低占據軌域出發，C 選最高未占據軌域，都不是本題所指的前線軌域躍遷。實際光譜還取決於躍遷選擇規則。');
  add(14,'烯烴加成','D。甲醇作為親核體，從較多取代的 C2 開啟汞鎓離子。去汞後淨結果是 CH₃O 加在 C2，得到 2-methoxypentane。A、C、E 是乙氧基類，與溶劑甲醇不符，B 則把甲氧基放在 C1。');
  add(15,'有機命名','D。圖中為 Ph–CH₂–O–CH₂–Ph，氧兩側各為苄基，所以是 dibenzyl ether。C 的 diphenyl ether 是 Ph–O–Ph，少了兩個 CH₂。B 不代表兩側都是苄基，A 的母鏈和連接方式不合，E 的縮醛需要同一個碳連著兩個含氧基團。',{stem:'Provide an acceptable name for the compound below.',related:related(7,28)});
  add(16,'羰基還原','D。圖中乙酯變成醛。酯經 DIBAL-H 選擇性部分還原後水解可得到醛。A 的 LiAlH₄ 通常還原到底成一級醇。B 是把羧酸衍生物走醯氯還原的選項，此處起物是酯。C 的 NaBH₄ 一般不足以還原普通酯。E 的強氧化條件不適合把反應停在醛。',{stem:'How would you perform the following transformation?',related:related(4,26)});
  add(17,'碳鏈延長','原卷答案 A。苄溴的 C–Br 位置被 CN⁻ 取代，腈的碳成為水解後的羧基碳，產物是 Ph–CH₂–COOH，較起物多一個碳。C 不能達成此碳鏈延長。D 取代成疊氮化物不會提供羧基碳。若 B 按教科書反應改寫為先形成 Grignard 試劑、再加 CO₂ 與酸化，原理上也可得同一產物。原卷 B 印的是 CO，按原卷文字及答案 A 計分。',{stem:'What is the best way to perform the transformation shown below?'});
  add(18,'NMR 與光譜','E。末端炔具有 ≡C–H 鍵，sp C–H 伸縮通常在 3300 cm⁻¹ 附近，訊號較尖。A 酯主要辨認羰基，B 是無 N–H 的三級胺，C 是烷烴，D 的烯烴 =C–H 通常略高於 3000 cm⁻¹，均缺末端炔氫。',{options:{A:'(CH₃)₂CHCO₂CH₃',B:'(CH₃)₂CHCH₂N(CH₃)₂',C:'(CH₃)₃CH',D:'(CH₃)₂CHCH=CH₂',E:'(CH₃)₂CHC≡CH'}});
  add(19,'NMR 與光譜','D。DEPT-90 只顯示 CH。DEPT-135 中 CH 與 CH₃ 為正峰，CH₂ 為負峰。無直接相連氫的碳在這兩種 DEPT 都消失。兩條件交集是甲基 CH₃。',{stem:'What type of carbon environment does not generate a signal in the DEPT-90 spectrum and gives a positive peak in the DEPT-135 spectrum?',related:related(12,20)});
  add(20,'NMR 與光譜','D。同一磁場下，共振頻率與核種的旋磁比成正比。¹H 的旋磁比約為 ¹³C 的四倍，所以 60 MHz 的 ¹³C 約對應 240 MHz 的 ¹H。60 MHz 假設兩者相同，15 MHz 把比例倒過來，120 和 30 MHz 則使用了錯誤倍率。',{related:related(12,19)});
  add(21,'立體化學','D。對映體過量（ee）是主要對映體百分比減次要對映體百分比，75% − 25% = 50%。75% 是主要對映體比例，25% 是次要對映體比例，3 是比例 75:25 化簡後的前項，100% 代表純單一對映體。');
  add(22,'烯烴加成','B。催化氫化只把雙鍵變成單鍵，不改變三者共同的碳骨架，因此都得到 2-methylbutane。相同產物也就不會彼此構成結構異構物、對映異構物、非對映異構物或順反異構物。',{related:related(35)});
  add(23,'不飽和度','E。DBE = (2C + 2 + N − H − X)/2。C₈H₁₁N 得 (16+2+1−11)/2 = 4。每個環或雙鍵各算 1，三鍵算 2。氮的存在要加 1 後再除以 2。');
  add(24,'立體化學','A。把右側 Fischer 投影在平面內旋轉 180°，讓 CH₃ 與 C₂H₅ 位置與左圖一致。靠 CH₃ 的中心，左圖 Br 在左、旋轉後的右圖 Br 在右；靠 C₂H₅ 的中心，兩圖的 Cl 都在右。只有一個中心反轉，所以是非對映異構物。');
  add(25,'環己烷椅式構形','C。圖上 Br 是軸向朝上；乙基在該碳為赤道向朝下。把椅式改畫成平面六角形時，保留 Br 朝上（實楔）及乙基朝下（虛楔），對應 C。A、D 同側，B 雖為異側但上下配置相反。',{options:{A:'見原題圖 A',B:'見原題圖 B',C:'見原題圖 C',D:'見原題圖 D'}});
  add(26,'醯基衍生物','A。圖中的一級醯胺先還原成一級胺，胺再進攻乙醯氯，形成 N 上有一個烷基取代的二級醯胺。產物保留 C(O)–N 結構，故排除酯、羧酸、腈與醛。',{related:related(6,16,30)});
  add(27,'烯烴氧化','D。還原性臭氧分解切開環內雙鍵。帶甲基且無烯氫的一端變成酮，有烯氫的一端變成醛，符合圖示。B 與冷鹼性 KMnO₄（C）通常轉成鄰二醇；A 先成環氧化物，E 單獨不符合題示的切鍵與還原後處理。');
  add(28,'有機命名','C。醇優先作為字尾，從帶 OH 的碳編為 1，再沿給雙鍵較小定位數的方向編號。雙鍵在 3 位、甲基在 4 位、methylamino 在 5 位。A、B 把胺放到主字尾，D 的定位數不同，E 畫成了酮。',{related:related(7,15)});
  add(29,'芳香性','A。tropylium 陽離子為七員環，三個雙鍵供 6 個 π 電子，帶正電的碳有空 p 軌域可接上環狀共軛，滿足 4n+2。B 的環缺完整連續共軛，C 的環辛四烯以非平面構形避開 8π 反芳香性。D 有 8π，E 有 4π，都不是 4n+2。',{options:{A:'見原題圖 A',B:'見原題圖 B',C:'見原題圖 C',D:'見原題圖 D',E:'見原題圖 E'},related:related(1,43)});
  add(30,'醯基衍生物','D。(COCl)₂（草醯氯）與 SOCl₂（氯化亞碸）都可用於將羧酸轉成對應醯氯。KCl 本身不能活化羧酸 OH，故 C 錯，也排除含 C 的 E。',{related:related(6,26)});
  add(31,'消去與取代反應','B。硫酸先質子化環己醇的 OH，使水成為離去基。水離去生成碳正離子，接著失去 β-H 形成環己烯，題目預期 E1。A、C、E 的甲氧基產物沒有引入甲氧基的來源，D 雖選對產物，卻選成 E2。',{related:related(3)});
  add(32,'週期表與電子組態','C。銅屬 d 區，能形成 d 次殼層未填滿的 Cu²⁺，屬過渡元素。鈉、鉀是第 1 族鹼金屬，矽是 p 區類金屬。',{related:related(39,44)});
  add(33,'炔烴加成','A。在普通離子型 HBr 加成的前提下，1-heptyne 兩次依 Markovnikov 方向加成，兩個 Br 最終都位於第 2 碳，得到 2,2-dibromoheptane。B 將 Br 分在相鄰碳，C、D 仍有雙鍵，E 將兩個 Br 放到端碳。');
  add(34,'烯烴氧化','D。原圖兩個 OH 均以虛楔表示，在環的同一面。OsO₄ 經循環中間體提供同面雙羥化，得到 cis-1,2-二醇。A 先成環氧化物再以酸水開環，通常提供反面二醇。B、E 是水合條件，主要添加一個 OH。C 單獨主要停在環氧化物。',{related:related(27,35)});
  add(35,'烯烴加成','E。金屬表面氫化使氫由同面加入，硼氫化的 H 與 B 同面加成，OsO₄ 也形成同面的鄰二醇，故 A、B、C 都成立。HCl 典型經碳正離子，通常沒有這種固定的同面立體專一性。',{related:related(22,34)});
  add(36,'分子與配位幾何','B。常見六配位為八面體，四個配位位置在同一平面、兩個位於軸向。四面體和平面正方形都常見於四配位，直線型通常是二配位。題目問的是六配位的典型幾何。',{related:related(42)});
  add(37,'分子間作用力','C。LiF 是由 Li⁺ 和 F⁻ 組成的離子晶格，分離晶格需較高能量。H₂O 固態主要靠氫鍵，CO₂ 和 C₆₀ 固態主要靠分子間作用力。在這四個選項中 LiF 熔點最高。');
  add(38,'氧化數','A。四個 K⁺ 使錯離子整體帶 −4；六個 CN⁻ 共 −6，所以 x−6=−4，Mn 為 +2。先由反離子求錯離子總電荷，再將配體電荷逐一列入。',{stem:'What is the oxidation number of manganese in K₄[Mn(CN)₆]?',related:related(10,39)});
  add(39,'週期表與電子組態','A。Ni²⁺ 先移走兩個 4s 電子而成 3d⁸。Zn²⁺ 是 3d¹⁰，Cr³⁺ 是 3d³，Cu⁺ 是 3d¹⁰。寫過渡金屬陽離子時，優先移走較外層的 ns 電子。',{related:related(32,44)});
  add(40,'分子與配位幾何','D。H₂O 為彎曲形，兩個 O–H 鍵偶極不會相消。H₂ 為同核雙原子，He 是單原子，線形 CO₂ 的兩個 C=O 鍵偶極相反並相消。',{related:related(42)});
  add(41,'鍵能與熱化學','C。以平均鍵能估算，ΔH = 斷鍵 − 成鍵。斷 H–H、Br–Br 要 432+193 kJ，生成兩條 H–Br 放出 2D，所以 −103 = 625 − 2D，D = 364 kJ/mol。728 kJ 是兩條 H–Br 的總量。');
  add(42,'分子與配位幾何','C。XeOF₂ 的 Xe 周圍有三個成鍵區（Xe=O 算一區）與兩對孤電子，電子域為三角雙錐。兩對孤電子優先占赤道，剩兩個軸向鍵和一個赤道鍵，分子為 T 形。彎曲形只剩兩個成鍵方向。',{related:related(36,40)});
  add(43,'芳香性','D。苯環的六顆 sp² 碳各提供一顆 p 電子，共 6 個離域 π 電子。3 是 Kekulé 式的 π 鍵數，不是 π 電子數。σ 鍵電子也不計入。',{related:related(1,29)});
  add(44,'週期表與電子組態','A。[Xe]6s²4f¹⁴5d⁷ 的辨識重點是 5d 次殼層未滿，屬 d 區過渡元素。4f¹⁴ 已填滿；鹵素通常以 np⁵ 辨識，鹼土金屬雖有 ns²，卻不具題示的未填滿 d 次殼層。',{related:related(32,39)});
  add(45,'化學計量','D。7.26×10²¹ ÷ 6.022×10²³ = 0.01206 mol O₂。由係數比 4:3，需 0.01608 mol FeCl₂，再除以 0.620 mol/L 得 0.0259 L，即 25.9 mL。先把分子數換成莫耳，最後才把 L 換成 mL。',{related:related(5,8)});
  add(46,'溫標換算','E。先轉攝氏：(80.1−32)×5/9 ≈26.72 °C。Réaumur 溫標的冰點為 0，沸點 80，所以讀值為攝氏的 0.8 倍，約 21.4 °Ré。26.7 是攝氏中間值。');
  add(47,'質譜','D。質譜儀分辨的是離子質量與電荷數之比 m/z。單電荷時數值常接近該離子的質量，但多電荷離子不能直接用橫軸讀成分子量。頻率與沸點都不是此圖的橫軸。');
  add(48,'化學動力學','C。B、C 起始各為 1.00 M，遠大於 A 的 10⁻⁴ M，反應期間近似不變，所以對 A 視為擬二級。用 1/[A]ₜ−1/[A]₀ = k[B][C]t，將 3.00 min 轉為 180 s，得 (3.067×10⁴−1.00×10⁴)/180 ≈ 1.15×10² L³·mol⁻³·s⁻¹。原速率式總反應級數為 4，因此 k 的單位由原式決定。');
  add(49,'立體化學','D。兩圖都具有 HOCH₂–CHOH–CHOH–CH₂OH 的連接順序。沿中央 C–C 鍵看 Newman 投影，再把楔線圖轉成相同視角，兩圖的相對構型有一個中心不同，因此是非對映異構物。只旋轉單鍵會改變構象，不能反轉單一立體中心。',{related:related(24,50)});
  add(50,'立體化學','C。先在 Fischer 投影分清水平鍵朝向觀察者、垂直鍵背向觀察者，再對照 Newman 投影的前後碳。兩者的碳骨架相同，但立體中心的相對構型不同，屬非對映異構物。判斷時應比較各中心的構型，不能只比較 OH 在紙面上的左右。',{related:related(24,49)});
  for (const n of [12,15,16,17,24,25,26,27,28,29,34,48,49,50]) {
    notes[`115-中興-化學-${String(n).padStart(3,'0')}`].image = `assets/nchu115-chem-${n}.png`;
  }
  const restore = (n, stem, options) => Object.assign(
    notes[`115-中興-化學-${String(n).padStart(3,'0')}`], {stem, options}
  );
  restore(8,'Consider the fermentation reaction of glucose: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. A 1.00-mole sample of C₆H₁₂O₆ was placed in a vat with 100 g of yeast. If 48.6 grams of C₂H₅OH was obtained, what was the percent yield of C₂H₅OH?');
  restore(14,'When pent-1-ene is treated with mercury(II) acetate in methanol and the resulting product is reacted with NaBH₄, what is the primary organic compound which results?');
  restore(17,'What is the best way to perform the transformation shown below?',{A:'1. NaCN / 2. H₃O⁺',B:'1. Mg / 2. CO / 3. H₃O⁺',C:'concentrated KMnO₄',D:'1. NaN₃ / 2. H₃O⁺'});
  restore(23,'How many elements of unsaturation are implied by the molecular formula C₈H₁₁N?');
  restore(24,'Which of the following terms best describes the stereochemical relationship of the two compounds shown below in Fischer notation?');
  restore(25,'Which line-angle formula corresponds to the chair conformation shown below?',{A:'見原題圖 A',B:'見原題圖 B',C:'見原題圖 C',D:'見原題圖 D'});
  restore(28,'Identify the correct name for the following structure.');
  restore(41,'Using the following data reactions:\nH₂(g) + Br₂(g) → 2HBr(g)     ΔH° = −103 kJ\nH₂(g) → 2H(g)                     ΔH° = 432 kJ\nBr₂(g) → 2Br(g)                   ΔH° = 193 kJ\ncalculate the energy of an H–Br bond.');
  restore(44,'An element with the electron configuration [Xe] 6s²4f¹⁴5d⁷ would belong to which class on the periodic table?');
  restore(45,'For the reaction 4FeCl₂(aq) + 3O₂(g) → 2Fe₂O₃(s) + 4Cl₂(g), what volume of a 0.620 M solution of FeCl₂ is required to react completely with 7.26 × 10²¹ molecules of O₂?');
  restore(48,'Consider the reaction 3A + B + C → D + E where the rate law is defined as shown. An experiment is carried out where [B]₀ = [C]₀ = 1.00 M and [A]₀ = 1.00 × 10⁻⁴ M. After 3.00 minutes, [A] = 3.26 × 10⁻⁵ M and 1/[A] = 3.067 × 10⁴. The value of k is:',{A:'6.23 × 10⁻³ L³/mol³·s',B:'3.26 × 10⁻⁵ L³/mol³·s',C:'1.15 × 10² L³/mol³·s',D:'1.00 × 10⁸ L³/mol³·s'});
  restore(49,'The relationship between 1 and 2 is: ________.');
  restore(50,'The relationship between 1 and 2 is: ________.');
  notes['114-高醫-化學-021'] = {
    topic:'化學鍵與鍵級',
    stem:'Compare the following molecules, what is the order of decreasing bond order? 1. N₂⁺  2. N₂  3. N₂⁻',
    explanation:'D。分子軌域鍵級為（成鍵電子數−反鍵電子數）÷2。N₂ 鍵級為 3。N₂⁺ 從最高占據的成鍵軌域移去一個電子，降至 2.5。N₂⁻ 則在反鍵軌域增加一個電子，也降至 2.5。因此 2 > 1 = 3。',
    related:related(1)
  };
  window.QUESTION_NOTES = notes;
})();

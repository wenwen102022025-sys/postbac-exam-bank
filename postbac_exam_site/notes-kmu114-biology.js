(() => {
  const kmu = n => '114-高醫-生物-'+String(n).padStart(3,'0');
  const nchu = n => '115-中興-生物-'+String(n).padStart(3,'0');
  const rows = [
    ['植物陸生適應','B。陸生植物親代組織保護並供養胚，降低脫水風險，是胚胎植物的共同特徵。光合作用在藻類已有，維管組織、傳粉及授粉動物在後來才演化，也非所有陸生植物共有。'],
    ['演化與族群遺傳','D。自然選擇直接作用於表型不同的個體；若表型差異可遺傳，個體生存與繁殖差異會改變下一代的等位基因頻率。位點與等位基因不是獨立繁殖的單位。'],
    ['生態能量流','官方答案 A。淨次級生產量為 100−50−30＝20 J。以攝食量作分母為 20%，即原卷答案。生態學教材若將 production efficiency 定義成「淨次級生產量÷同化量」，同化量為 50 J，效率應為 40%，原卷無此選項。'],
    ['動物呼吸','C。昆蟲以氣門連通氣管和微氣管，O₂ 多直接送到組織，血淋巴通常不負責主要的載氧工作。肺、經皮擴散與鰓是其他動物常見的交換方式。'],
    ['植物維管組織','D。心材是內側較老、通常不再導水的次生木質部；邊材是外側仍參與導水的次生木質部。形成層向內產木質部、向外產韌皮部，本身不是心材。'],
    ['植物激素','B。Auxin 在向光反應中可偏向背光側，引發該側細胞伸長，使莖朝向光源。ABA 更典型地抑制萌發、促使氣孔關閉並減少蒸散，植物防禦另常涉及茉莉酸與水楊酸。'],
    ['被子植物繁殖','A。花粉管送來兩個精細胞，一個與卵形成二倍體合子，另一個與中央細胞的兩個極核融合，通常形成三倍體胚乳。兩個精細胞的融合對象不同，只需一次授粉。'],
    ['真菌分類','C。子囊菌形成囊狀 ascus，內含有性子囊孢子。擔子果是擔子菌的結構，具鞭毛的游走孢子常見於壺菌；孢子囊、接合孢子囊也不能作為此類定義。'],
    ['神經突觸','E。典型海馬長期增益涉及 glutamate、AMPA 與 NMDA。去極化解除 NMDA 通道的 Mg²⁺ 阻塞，Ca²⁺ 訊號再促進 AMPA 受體功能。P granules 屬線蟲生殖系相關細胞質顆粒。'],
    ['基因突變','A。GAC 編碼 Asp，UAC 編碼 Tyr。單鹼基改變使胺基酸不同，屬錯義突變。它既未變成終止密碼、未保留同一胺基酸，也未改變讀框；不能單靠密碼子判定對蛋白功能的影響。'],
    ['動物繁殖','C。雌雄同體指單一個體可產出兩種性別的配子，可能同時或先後發生。D 只描述其中順序性的一種情況；A、B 只產一類，E 是無性生殖。'],
    ['胚胎發育','E。Blastomeres 是配子融合後卵裂所產生的分裂球，早於原腸形成。原腸形成期間建立胚層，包括外胚層；在典型模型中也形成原口與原腸。'],
    ['藥理與植物來源','B。Atropine 是 muscarinic 受體拮抗劑，容易減少唾液分泌，並非原選項的潤喉劑。Digitalin 是強心配醣體類，vinblastine 與 taxol 用於癌症，quinine 是抗瘧藥；D 的 prevention 是較籠統的歷史用語。'],
    ['減數分裂','D。前期 I 的聯會複合體把同源染色體配對、穩定排列，與非姊妹染色單體的互換密切相關。C 把功能說反；動粒附著、cohesin 切割與染色體凝縮是可區分的作用。'],
    ['基因突變','官方答案 E。易位可生成融合基因或改變調控，基因擴增提高劑量，點突變可使訊號蛋白長期活化，表觀遺傳改變也可能提高表現。一般原癌基因活化分類不列出 transduction；若特指病毒捕獲宿主原癌基因，仍是病毒致癌史上的一種機制，需看術語脈絡。'],
    ['一碳與核苷酸代謝','B。Serine hydroxymethyltransferase 將 serine 轉為 glycine，讓 THF 接收一碳而成 5,10-methylene-THF。A 是逆方向；組胺酸分解也可供其他型態的一碳，但非本題問的主要來源。C 涉及甲基循環，E 是另一條代謝路徑。'],
    ['胺基酸氮代謝','E。PLP 暫收胺基成 PMP，再將胺基交給另一酮酸。PLP 來自 B₆，不是 B₁₂；與酵素 Lys 殘基通常形成 Schiff base，不是肽鍵，也不限於醣代謝。'],
    ['胺基酸性質','官方答案 C（①④⑤）。Phe 在約 257 nm 有弱吸收，260 nm 附近仍可吸收。Ile 與 Leu 為同分異構物，兩個 cysteine 可氧化成 cystine。Ser 的 OH 在一般生理 pH 不解離，但極端及酵素環境不可一概而論。Gly 在低於等電點（約 6）時淨電荷為正，因此 ② 也可成立，原卷選項有歧義。'],
    ['脂肪酸代謝','E。Propionyl-CoA carboxylase 先用 ATP 將 HCO₃⁻ 的羧基轉到 biotin，形成 carboxybiotin，再轉至 propionyl-CoA。Succinyl-CoA 是較後面的產物，其餘列出的代謝物不在這個酵素的中間反應中。'],
    ['糖解與糖質新生','C。肝細胞 glucagon 經 cAMP–PKA 改變雙功能酵素 PFK-2/FBPase-2，F2,6BP 下降，PFK-1 活性下降而糖質新生有利。Insulin 在進食後通常朝相反方向調控。D 的 F2,6BP 方向正確，但對糖解的結論錯誤。'],
    ['脂肪酸代謝','D。Acetyl-CoA 起始，malonyl-CoA 提供延長所需的二碳單位，NADPH 提供還原力，因此是 ②③⑤。NADH 與 FADH₂ 不取代該脂肪酸合成反應的 NADPH。'],
    ['糖解與糖質新生','C。不可逆的三個糖解步驟分別由 glucose-6-phosphatase、pyruvate carboxylase 與 PEPCK，以及 fructose-1,6-bisphosphatase 繞道。Aldolase、phosphoglycerate kinase 可逆，糖質新生可反向使用。'],
    ['糖解與糖質新生','E。ATP 的磷酸基有多個負電，Mg²⁺ 形成 Mg–ATP，協助多個 kinase 的磷酸轉移。Zn²⁺ 在其他酵素作用重要；B₁₂、TPP、PLP 分別是不同反應類型的輔因子。'],
    ['粒線體與氧化磷酸化','A。Rotenone 作用於 complex I 的 ubiquinone 還原區，使來自 NADH 的電子難以傳給 Q。Complex II 由琥珀酸另行供電子，III、IV 接力傳遞，V 利用質子梯度合成 ATP。'],
    ['糖解與糖質新生','B。Xylulose 5-phosphate 是 PPP 中間物，在經典教學模型可促進 PP2A 調節肝臟 PFK-2/FBPase-2，並連結醣感知與脂質生成。Citrate、NADPH 也參與代謝調節，但不符合題目指向的 PPP 糖磷酸訊號。'],
    ['核酸骨架','E。RNA 的 2′-OH 在鹼性下可成為親核體，進攻相鄰磷酸而切斷骨架。DNA 的 2′ 位缺此 OH。雙股 RNA 仍可能存在；U 與 T 的差異也無法解釋這個切鍵機轉。'],
    ['染色體結構','D（②③⑤）。Lys、Arg 可甲基化；核心八聚體由各兩個 H2A、H2B、H3、H4 組成；H1 結合 linker DNA。Histone 富含鹼性殘基，帶正電，且去乙醯化確實參與表觀調控。'],
    ['轉錄與轉譯','B。反轉錄酶以 RNA 為模板製造 DNA，並協助形成雙股 DNA。A 是一般轉錄的方向，單純移除 RNA 只是過程的一部分；端粒酶另有其專門功能。'],
    ['細胞訊息傳導','C。MEK 是 dual-specificity kinase，在 ERK 的活化環上磷酸化 Thr 和 Tyr。Raf 位於 MEK 上游，ERK 是下游；IRS1 與 Grb2 主要是受體訊號的接合與傳遞元件。'],
    ['酵素動力學','B。Michaelis–Menten 方程 v＝Vmax[S]/(Km+[S])。代入 30×25/(50+25) 得 10 μM/min，即 Vmax 的三分之一。當 [S]＝Km 才會達到 15 μM/min。'],
    ['病毒分類','D。麻疹病毒屬 Paramyxoviridae 的 Morbillivirus，非 Parvoviridae。Zika 是黃病毒類、Ebola 為絲狀病毒類、EBV 為疱疹病毒類、HAV 為小 RNA 病毒類。'],
    ['植物陸生適應','E。菌根真菌的菌絲延伸到根毛未及的土壤，增加吸收水和養分（尤其磷）的面積。大型葉增加蒸散；導管細胞成熟後多為死細胞，不會主動吸收。'],
    ['被子植物繁殖','C。被子植物胚珠位於心皮所形成的子房內，成熟子房可形成果實。裸子植物也可有種子、花粉、胚珠和維管組織，其胚珠不包在子房內。'],
    ['植物維管組織','A。壓力流模型中，糖裝載讓水進入韌皮部，使源端的膨壓高於庫端，溶液往庫端移動。整株可在不同篩管同時朝不同方向運送；同一篩管在同一時間不需反方向送兩股汁液。'],
    ['被子植物繁殖','官方答案 B。部分 S-RNase 型系統涉及泛素依賴性降解，但例如 Petunia 中，是相容花粉解毒非自身 S-RNase；不相容花粉的 S-RNase 可保留並阻止花粉管生長。因此 B 是題目指向的機制，並非對所有植物或降解對象的精確描述。'],
    ['光合作用','A。三類最後都使用 Calvin cycle；C₄ 藉細胞間空間分工濃縮 CO₂，CAM 先在夜間儲存碳、白天釋放。B 對調開氣孔的時段；C 把初期固定等同直接產糖，D、E 也未反映兩類的額外固定步驟。'],
    ['光合作用','C。基質是 Calvin cycle 所在，直接受損的是 CO₂ 固定與糖前驅物生成。光吸收、氧釋放、電子鏈及光磷酸化跨膜機制主要位於類囊體。'],
    ['演化與族群遺傳','E。重複可讓一份基因保留原功能、另一份累積變異；重排可改變調控與基因位置；突變提供新等位基因。多數不會保證有利、等量表現或永遠穩定，但能提供選擇的材料。'],
    ['演化與族群遺傳','B。Genotype 是基因組成，phenotype 是基因與環境共同形成的可觀察特徵。同基因型在不同環境可不同，且表型不會反向決定原有基因型。'],
    ['RNA 調控','E。許多非編碼 RNA 可藉配對引導調控，例如 miRNA 促進 mRNA 不穩定或抑制轉譯。A 是 mRNA；C、D 分別是已知 rRNA、tRNA 功能，也不能推論所有偵測到的轉錄物都有功能。'],
    ['生命演化史','C。Ediacaran 生物群是寒武紀大爆發之前的大型複雜生物紀錄，其中部分與早期動物相關。多細胞生命早已存在；並非全部是動物祖先，也不是寒武紀的優勢群。'],
    ['胚胎發育','E。以脊椎動物經典 organizer 為例，可藉細胞間訊號調節神經誘導與體軸形成。A 不限直接接觸；不同脊椎動物不都形成 primitive streak，且這也不是胎盤或只決定肢芽的構造。'],
    ['減數分裂','B。相距近的 SNP 同時被一次交換事件分隔的機會較低，因而常以 haplotype 遺傳。重組並非均勻隨機，存在熱點，且族群史也影響 LD；但 B 是最符合連鎖概念的選項。'],
    ['演化與族群遺傳','D。滅絕漩渦中，能實際傳遞基因的有效族群較小，近親交配與漂變降低多樣性，進一步削弱族群適存。Ne 小於普查數也可見於其他族群；零碎棲地、掠食地位並非必備條件。'],
    ['演化與族群遺傳','官方答案 C。題目用遷徙解釋抗性等位基因的地理散布，屬 gene flow。殺蟲劑是篩選壓力，不會定向誘發有利突變。真實世界也可在多地獨立演化抗性，單靠題幹不能證明全球抗性皆來自單一地點。'],
    ['細胞週期','A。未通過 G1 檢查點的細胞可停在 G1 或進入 G0，避免開始複製 DNA。若題目只說無法通過，不代表當下必然凋亡；B、C、D 都與檢查點限制不符。'],
    ['病毒與宿主','B。宿主細胞一般不具可複製 RNA 病毒基因組的 RNA-dependent RNA polymerase。宿主可用核糖體翻譯 RNA，但翻譯不會合成 DNA 或複製基因組。'],
    ['植物陸生適應','官方答案 A。共生狀態高度上調支持這群基因與共生相關；要判定「必要」仍需功能喪失及救援試驗。題幹亦不足以指定其為初級代謝、無性生殖、分解，或只在未接觸植物時表現。'],
    ['循環生理','E。閉鎖循環把血液維持在血管內，通常可產生較高壓並依組織需求分配流量。C 描述開放式的血淋巴浴；兩種循環都需動力，也可運送氧以外的物質。'],
    ['自律神經','D。以整體作用看，交感偏向應付壓力，副交感偏向休息、消化；兩者並非隨意運動系統。多數交感節後用 NE、副交感用 ACh（有例外），副交感神經節通常較靠近靶器官。'],
    ['蛋白質修飾','B。高基氏體修改醣鏈並依標記分流、包裝蛋白。核糖體合成多肽，粗面 ER 是多數分泌蛋白初始摺疊處；溶小體偏降解，ATP 也不是高基氏體主要產物。'],
    ['動物呼吸','A。鰓內水流與血流反向，使兩側在交換段大部分仍保持水的氧分壓較高，氧可持續擴散入血。它不是主動逆梯度運送，也不是把氧留待後用。'],
    ['減數分裂','C。黏合蛋白把姊妹染色單體維持在一起，臂部黏合維持交叉點與第一減數分裂的雙價體；著絲點黏合要保留到第二次分裂。減數 I 分同源染色體，II 才分姊妹。'],
    ['呼吸力學','B。吸氣肌收縮擴大胸腔，降低胸膜腔壓，使肺泡壓短暫低於大氣而進氣。肺彈性回縮主要促進呼氣，沒有靠肺自己收縮擴張，也非先提高肺泡壓。'],
    ['轉錄與轉譯','A。細菌起始 tRNA 攜 N-formylmethionine。細菌常以 Shine–Dalgarno 區配對 16S rRNA 來定位，核糖體為 70S，終止因子是細菌 RF；5′ cap、Kozak 與 eRF 是真核典型考點。'],
    ['受精與著床','D。排卵時次級卵母細胞通常停在減數 II 中期，受精後才完成。初級卵母細胞在胎兒期形成，停減數 I 前期，仍為二倍體。嚴格來說，卵原細胞有絲分裂增殖後，部分進入減數分裂而成初級卵母細胞。'],
    ['藥理作用','原卷答案 E。鴉片類透過 μ 受體抑制腦幹呼吸網路，也會降低缺氧及高 CO₂ 的通氣反應；E 所稱「直接降低周邊化學受器對 O₂ 的敏感性」並非標準表述。A、C 是標準考點，B、D 措辭簡化，題目機轉表述有侷限。'],
    ['抗生素作用','C。Tetracycline 主要阻礙 aminoacyl-tRNA 進入細菌 30S 核糖體 A 位，不是普遍把真核細胞質核糖體失活。青黴素阻斷轉肽交聯，erythromycin 抑制細菌 50S；抗藥基因可在 R plasmid 上。'],
    ['微生物鑑別','D。B. burgdorferi 導致 Lyme disease，梅毒病原是 Treponema pallidum。A 的 Taq 與 C 炭疽菌芽胞為標準配對。E 還存在定位錯誤：霍亂毒素主要作用在小腸，故原卷除 D 外也有瑕疵。'],
    ['免疫與補體','B。抗原表面聚集的特定 IgG 亞型可讓 C1q 接觸 Fc，啟動 classical pathway。TLR3、CD4、胸腺負選擇與細胞毒性顆粒屬其他免疫程序。'],
    ['脂肪酸代謝','E。脂肪大量供應呼吸代謝，最終由電子傳遞鏈把 O₂ 還原成水，這就是代謝水。精確說，β 氧化本身有水合步驟，水並非由該循環直接大量釋放。糖質新生、尿素循環及肝醣分解不是此情境首要來源。'],
    ['一碳與核苷酸代謝','D（②④①③）。GMP 先由 nucleotidase 去磷酸成 guanosine，再由 nucleoside phosphorylase 去核糖成 guanine；deaminase 產生 xanthine，最後氧化成尿酸。'],
    ['一碳與核苷酸代謝','A（①④）。Thymidylate synthase 用 5,10-methylene-THF 還原甲基化 dUMP 成 dTMP，葉酸成 DHF。5-FU 需活化成 FdUMP 才與酵素及葉酸共因子形成穩定抑制複合物。②用錯核苷酸，③用錯葉酸產物，⑤誤把 5-FU 本身當可逆直接抑制劑。'],
    ['一碳與核苷酸代謝','A（①②④）。Thymine 分解產生 β-aminoisobutyrate、CO₂、NH₃/NH₄⁺。Uracil 對應產物是 β-alanine；尿酸來自嘌呤代謝。'],
    ['蛋白質純化','E（③②①）。先用 DNA 親和性排除不結合的 C，再以 ion exchange 分開 pI 6.8 的 B，最後利用 X（22 kDa）和 A（35 kDa）的尺寸差。X 與 B 的分子量太接近，優先用尺寸不易分開。實際次序仍受樣本與回收率影響。'],
    ['胺基酸性質','A。依傳統以強酸水解蛋白後分析的前提，Gln 的側鏈去醯胺化成 Glu，失去可獨立辨認的 Gln 峰。若直接分析游離胺基酸，HPLC 可以量到 Gln。'],
    ['DNA 複製與修復','C。II 型 topoisomerase 暫切雙股、讓另一 DNA 雙股穿過，多需 ATP，linking number 每次改 2，可鬆弛或解開 catenane。引入負超螺旋是細菌 gyrase 的能力，不代表所有 II 型酵素都有這項功能。'],
    ['脂肪酸代謝','D（②③⑤）。HMG-CoA reductase 是主要調控點，用 NADPH 還原；mevalonate 形成 IPP 消耗 3 ATP；GPP 與 IPP 頭尾連接生成 FPP。①、④錯在 NADPH 角色或把它寫成 NADH。'],
    ['脂肪酸代謝','E（②④⑤）。典型 ER 系統由 NADH 經 cytochrome b₅ reductase 與 cytochrome b₅ 將電子送至去飽和酶，還需要 O₂。這裡不是走粒線體 cytochrome c 鏈。'],
    ['DNA 複製與修復','官方答案 C（①②⑤）。Pol I 參與修復與去除引子後補 DNA，Pol III 是快速的染色體複製主酵素，Pol II 無典型 5′→3′ 外切校對。③若指 3′→5′ 校對，Pol III holoenzyme 的 ε 次單元確有此活性，因此原題的寫法不夠精確。'],
    ['酵素作用','B（①③）。HIV protease 與 pepsin 是 aspartic proteases，利用 Asp 酸鹼作用活化水分解肽鍵。Chymotrypsin、subtilisin、elastase 都屬常見絲胺酸蛋白酶。'],
    ['脂肪酸代謝','D。Acetyl-CoA 供合成的碳；acetyl-CoA carboxylase 用 ATP 將其轉成 malonyl-CoA，是關鍵調控與承諾步驟。Malonyl-CoA 已是延長底物，NADPH 是還原力，ATP-citrate lyase 則在上游供 acetyl-CoA。'],
    ['脂肪酸代謝','B（②③）。Propionyl-CoA 先羧化為 D-methylmalonyl-CoA，再經 epimerase 轉 L 型。B₁₂ 依賴的 methylmalonyl-CoA mutase 重排為 succinyl-CoA。其他為不同脂肪酸處理步驟。'],
    ['膜脂質','E（④⑤）。PE、PC 有負電磷酸與正電頭基，典型淨電荷為零；PI、PG、cardiolipin 在生理 pH 通常為陰離子脂質。'],
    ['脂肪酸代謝','A。亞麻油酸是 18:2 cis-Δ9、cis-Δ12。雙鍵在 β 氧化中需要額外酵素處理，並非先變成油酸才進入，也不是一個水合酶直接切成所有 acetyl-CoA。'],
    ['膜脂質','C。Sphingomyelin 常含磷膽鹼，頭基的正負電荷相抵，並非淨正電。它是含磷鞘脂，存在動物細胞膜且富集於髓鞘；其骨架是 ceramide，與甘油磷脂不同。'],
    ['糖解與糖質新生','D。Fructose-1,6-bisphosphatase 水解成 F6P，繞過糖解的 PFK-1。Pyruvate kinase、hexokinase 是糖解不可逆步驟，其他兩個可在兩條路徑使用。'],
    ['細胞訊息傳導','B（①②④）。Gs 是 αβγ 蛋白，αs 結合並水解 GTP，活化 adenylyl cyclase。GTP 位不在 β；霍亂毒素的典型效果是使 Gs 路徑持續活化，非抑制 AC。'],
    ['胺基酸氮代謝','C。典型 PKU 多為 phenylalanine hydroxylase 缺損；MSUD 是 branched-chain α-ketoacid dehydrogenase 缺損，阻礙支鏈胺基酸轉胺後的氧化脫羧。兩者不是腸道吸收問題，也不是同一條反應。'],
    ['跨膜運輸','官方答案 E。P 型 ATPase 存在於細菌與真核，可形成磷酸化中間物，部分受 vanadate 抑制。C 也錯：Na⁺/K⁺-ATPase 逆向送 3 Na⁺ 出、2 K⁺ 入，不能稱同向 symporter，所以此題有兩個錯項。'],
    ['脂蛋白','A。Chylomicron 核心含大量三酸甘油酯，重量中蛋白質百分比最低。由 VLDL、IDL、LDL 至 HDL，整體趨勢是蛋白質比例升高、密度增大。'],
    ['脂肪酸代謝','D（①⑤②⑥④③）。Acetyl-CoA 經 HMG-CoA 到 mevalonate，變成活化五碳 isoprene 單位，再縮合成 squalene、環化成 lanosterol，最後改造為 cholesterol。'],
    ['RNA 調控','A。成熟 miRNA 作為 RISC 的導引，部分互補時可抑制轉譯與促進去腺苷化後的降解。它通常認的是特定序列而非 poly-A 本身；Drosha 在核內處理 pri-miRNA，Dicer 在後續切 pre-miRNA。原選項 A 只寫到抑制轉譯。'],
    ['糖解與丙酮酸代謝','B。PDH 製造可進 TCA 的 acetyl-CoA，是連接糖解和 TCA 的步驟，並非循環本身的一個酵素。其他配對分別對應尿素循環、pyrimidine 合成、PPP 與去氧核苷酸生成。'],
    ['醣類結構','A（①②③）。Amylose 是澱粉的一部分，以 α(1→4) 葡萄糖形成螺旋；cellulose 用 β(1→4) 葡萄糖形成可互相氫鍵的直鏈，作為結構成分。④⑤把兩種鍵型對調。'],
    ['粒線體與氧化磷酸化','D。ATP synthase 讓 H⁺ 沿梯度移動以合成 ATP，既非電子脫氫酶也不還原 Q。其餘列出的粒線體酵素可經各自路徑將電子交給 Q pool。'],
    ['磷酸戊糖途徑','B（①③④）。PPP 又稱 hexose monophosphate shunt，有氧化與非氧化兩部分。由 G6P 起始，氧化階段每個 G6P 可產生兩個 NADPH，不是由 G1P 起始，也不只產一個 NADPH。'],
    ['糖解與糖質新生','C（①②⑤）。Epinephrine 促肌肉肝醣分解，glucagon 作用於肝。Glycogen phosphorylase 切 α(1→4) 鍵主要釋 G1P；分支點少量游離 glucose 由 debranching enzyme 產生。Insulin 通常抑制肝醣分解。'],
    ['血紅素與氣體運輸','D。CO 佔據部分 heme 後提高其餘位點對 O₂ 的親和力，使氧解離曲線左移、組織釋氧減少。離開暴露環境後 COHb 會逐漸下降，給氧可加快 CO 離開血紅素。胎兒 CO 清除較慢；題目的高壓氧敘述是機轉考點，臨床使用依情況評估。'],
    ['酵素動力學','B（②③④）。競爭抑制常見於底物或過渡態類似物；反競爭只結合 ES；在典型可逆抑制模型，固定抑制劑加底物仍可提高初速至飽和。①須用表觀 Km 描述競爭抑制，⑤純非競爭可結合游離 E 及 ES，底物不能排除它。']
  ];
  const notes = window.QUESTION_NOTES;
  rows.forEach(([topic,explanation],i) => {
    notes[kmu(i+1)] = {topic,explanation,
      related: rows.flatMap(([t],j)=>t===topic && j!==i ? [{id:kmu(j+1)}] : []).slice(0,3)};
  });
  const addPair = (high, central) => {
    const a = notes[kmu(high)], b = notes[nchu(central)];
    a.related.unshift({id:nchu(central)});
    b.related.unshift({id:kmu(high)});
  };
  for (const pair of [[13,59],[17,72],[24,48],[42,64],[50,59],[51,40],[54,16],[56,19],
    [63,49],[67,36],[72,52],[78,32],[80,4],[84,42],[86,48],[87,74],[89,11],[90,41]]) addPair(...pair);
  for (const q of window.QUESTION_DATA.filter(q=>q.id.startsWith('114-高醫-生物-'))) {
    const footer = /\s+(?:114\s*學年度學士後醫學系招生考試|【單選題】每題).*$/;
    notes[q.id].options = Object.fromEntries(Object.entries(q.options).map(([k,v])=>[k,v.replace(footer,'')]));
  }
  notes[kmu(18)].reference = ['Phe 的近紫外吸收光譜','https://pmc.ncbi.nlm.nih.gov/articles/PMC5609530/'];
  notes[kmu(35)].reference = ['Petunia S-RNase 原始研究','https://pmc.ncbi.nlm.nih.gov/articles/PMC4106197/'];
  notes[kmu(89)].reference = ['CDC · 一氧化碳中毒臨床資料','https://www.cdc.gov/carbon-monoxide/hcp/clinical-guidance/'];
  for (const n of [29,81]) notes[kmu(n)].imageChecked = true;
})();

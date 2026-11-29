(() => {
  const notes = window.QUESTION_NOTES;
  const add = (id, topic, explanation, fields={}) => Object.assign(notes[id] ??= {},{topic,explanation,...fields});
  const transport = (id,page,stem,options,topic,explanation,fields={}) =>
    add(id,topic,explanation,{stem,options,sourcePage:page,transcriptionChecked:true,imageChecked:true,...fields});
  const options = values => Object.fromEntries(values.map((text,i)=>['ABCDE'[i],text]));
  transport('114-慈濟-化學-002',2,'已知數種離子如下：Al³⁺、Mg²⁺、Na⁺、O²⁻。如依離子半徑排序，請問下列敘述何者正確？',
    options(['Al³⁺ > Mg²⁺ > O²⁻ > Na⁺','Al³⁺ > Mg²⁺ > Na⁺ > O²⁻','Na⁺ > Mg²⁺ > Al³⁺ > O²⁻','O²⁻ > Na⁺ > Mg²⁺ > Al³⁺']),
    '週期趨勢','D。四者皆有 10 個電子。等電子系列中，質子數越多，電子受到的吸引越強，半徑越小。質子數從 8 增至 13，所以 O²⁻ > Na⁺ > Mg²⁺ > Al³⁺。');
  transport('114-義守-化學-002',1,'下列何者是膠體？',options(['NaCl 溶液','C₆H₁₂O₆ 溶液','牛奶','乙醇溶液']),
    '分散系統','C。牛奶的脂肪滴與蛋白膠粒懸在水相中，屬膠體分散。NaCl、葡萄糖和乙醇通常以離子或分子的尺度均勻溶於水，是一般真溶液。');
  const imageChoices = options(Array(4).fill('見上方原卷圖'));
  transport('114-義守-化學-009',2,'下列哪一化學合成反應可以用 Williamson 醚合成進行？',imageChoices,
    'Williamson 醚合成','B。可讓圖中的醇生成烷氧負離子，再經 SN2 接上可進行背面進攻的一級碳，得到帶末端 OH 的醚。A 若以三級丁基鹵化物為底物，易競爭消去。C、D 所需置換的位置分別是烯基碳及炔基碳，均不適合典型的 SN2。',
    {image:'assets/isu114-chem-9.png'});
  transport('114-義守-化學-010',2,'預測下列反應的主要產物。',imageChoices,
    '丙二酸酯水解與脫羧','C。先把兩個乙酯基水解，酸化後得到異丙基取代的丙二酸。加熱後脫去一個羧基所對應的 CO₂，留下 (CH₃)₂CHCH₂CO₂H，即 3-甲基丁酸。D 是酸化後、脫羧前的結構。',
    {image:'assets/isu114-chem-10.png'});
  transport('114-義守-化學-011',2,'下列哪個反應速率描述是正確的？',
    options(['順式反應較快','反式反應會更快','順式和反式將以相同的速率反應','在這些條件下預期不會發生反應']),
    '環己烷 E2 構型','A。環己烷上的 E2 需要離去基和鄰碳氫呈反式共平面，在椅式上對應反式雙軸。順式 1,4 異構物可讓體積大的三級丁基處於赤道位，同時讓 Br 處於軸位。反式異構物較穩定的是雙赤道構型，必須翻椅成能量較高的雙軸構型才易反應。',
    {image:'assets/isu114-chem-11.png',related:[{id:'114-中國醫-化學-007'}]});
  transport('114-義守-化學-038',6,'凍乾技術常應用於藥材保存，凍乾過程通常運行於水的相圖中的哪個區域？',
    options(['臨界點以上','三相點以下的低壓區域','高壓高溫區域','液態區域']),
    '相變化','B。先讓水結冰，再在低於水三相點壓力的條件下使冰直接昇華。這樣能去除水分而避開液態路徑。臨界點以上是氣液界線消失的區域，並非此原理。');
  transport('114-義守-化學-050',8,'碳-14 的半衰期約為 5730 年，如果某古代中藥標本中的 ¹⁴C 含量變為原來的 1/4，則其年齡約為？',
    options(['2865 年','5730 年','11460 年','17190 年']),'核反應',
    'C。含量依序由 1 到 1/2，再到 1/4，經過兩個半衰期，所以是 2×5730＝11460 年。17190 年是第三個半衰期，剩 1/8。');
  transport('115-義守-化學-009',1,'將 HCl 加入 3-甲基-1-戊烯會產生兩種產物，其中一個是 2-氯-3-甲基戊烷，另一個產物為何？',
    options(['1-氯-3-甲基戊烷','3-氯-3-甲基戊烷','3-氯-2-甲基戊烷','2-氯-2-甲基戊烷']),
    '烯烴加成','B。雙鍵質子化先形成 C2 的二級碳正離子，直接受 Cl⁻ 進攻可得已給的產物。若 C3 的氫發生 1,2-氫負離子移位，正電轉至較穩定的三級 C3，Cl⁻ 再進攻，得到 3-氯-3-甲基戊烷。');
  for (const [n,page,stem,topic,explanation] of [
    [35,6,'以下反應的產物是？','消去與芳香性','C。原圖是帶兩個 OH 及一個雙鍵的六員環，酸與加熱促進脫水，引入另外兩個雙鍵，形成穩定芳香苯（III）。I、IV 仍留 OH，II 則是含羰基的結構。'],
    [45,8,'二苯胺 (diphenylamine) 的正確結構是？','有機命名','B。Di-phenyl-amine 指兩個 phenyl 直接接到同一個 N，結構為 Ph–NH–Ph（II）。若 NH₂ 接在芳環上而非位於兩個苯基之間，或含橋連 CH₂，就不是二苯胺。'],
    [48,8,'環戊胺 (cyclopentylamine) 與苯甲醛 (benzaldehyde) 反應後，再經鎳和氫氣處理，主要產物是？','還原胺化','C。初級胺與苯甲醛縮合成亞胺，還原後得到 cyclopentyl–NH–CH₂–Ph（III）。醛原羰基碳成為苄基 CH₂，因此不是 N 直接連苯環，也不會在環戊基與 N 之間多出一個 CH₂。']
  ]) transport('114-義守-化學-'+String(n).padStart(3,'0'),page,stem,options(['I','II','III','IV']),topic,explanation,{image:`assets/isu114-chem-${n}.png`});
  const cmu = [
    'D。前句在定義 PCC 及其症狀，D 繼續補上應無其他解釋、且症狀可影響日常活動。其他三句談 CBT 或復健，比較適合下一段。',
    'C。前句講嘗試不同因應方式，C 用各系統互相影響說明為何改變行為可能有用，也銜接後面談行為與思考。',
    'B。前句已把 CBT 和復健作連結，後句再用 In addition 引進免疫功能。B 在兩者之間補上用於身體症狀的既有證據，語意從臨床效果擴展到機轉。',
    'C。先說音韻覺識和早期閱讀表現有關，C 用 Additionally 補上缺陷與閱讀障礙的關係，再接後文談評量的意義。',
    'A。前面連列兩項研究，Numerous other studies 將例子推廣到更廣的研究證據。後面才用 however 轉到已開始閱讀後的不同情況。',
    'D。This possibility 回指已識字後閱讀本身可能是較好的預測指標，因而引出是否仍需音韻覺識評量的問題。',
    'C。前句介紹俗稱的刻板印象，This pejorative designation 接著界定它描述什麼人與行為。其餘各句適合後面談來源、視覺化或爭議。',
    'A。接下來 For example 列舉影視和廣告等來源。A 先說詞源未定、流行文化有數種可能來源，可自然引出那些例子。',
    'D。前句已列出刻板行為，D 補充網路迷因的視覺符號。若放在前面談詞源或後面談社會批評，銜接較弱。',
    'B。This tension 回指前句的兩面看法，一方視為社會批評，另一方視為偏見。B 把爭議拉回網路如何定型和散布標籤。',
    'C。首段交代調查的是成人癌症存活者服務的種類及可取得性，與 C 對應。全文未以治療成效、病人滿意度或總成本為主要測量。',
    'D。文中指出多數計畫認同益處，但只有少部分病人實際收到服務。D 將名義上的可用性與病人的實際取得混為一談。',
    'B。文章直接列出腫瘤醫師轉介率低及病人知曉度不足。經費與部分服務不足也被提到，但並非這句所列的參與障礙。',
    'C。原文說成人服務多整合在癌症治療團隊，只有約三分之一有專門門診。小兒腫瘤晚期影響門診則是標準作法，不能據此推論成人用同一模式。',
    'A。首段提全國基準可追蹤改善，末段也提成果追蹤和標準。文章說最適模式仍需研究，招募專科醫師優先度較低；電子病歷雖有部分使用，治療摘要功能仍未充分利用。'
  ];
  cmu.forEach((explanation,i)=>add('114-中國醫-英文-'+String(i+26).padStart(3,'0'),
    i<10?'克漏字 · 文章結構':'閱讀 · 癌症存活照護',explanation));
  const tzu = {
    '114': [
      'A。Increase in + 被改變的量，是「在……方面增加」。後接 the number of people，故用 in。',
      'C。Together with 表示「連同」，把女孩、有障礙的兒童與其他少數群體並列。其餘選項分別表示起因或區別。',
      'B。Over half of whom 指前面的 100 million people，用人稱受格的關係代名詞。Them 會造成兩個獨立句只用逗點連接。',
      'A。With + 名詞 + 過去分詞構成附帶情況，描述學校遭攻擊時學生與教育工作者的遭遇。',
      'D。Where 引出在前述處境或學校關閉的地方，教育受到威脅，功能相當於 in which。其餘詞不表情境。',
      'A。Undocumented 是未有合法居留文件，能包括合法入境後逾期居留者。其他選項是價值判斷或期待狀態，並非身分類別。',
      'D。Policy overhaul 是政策的大幅調整，符合國會改革脈絡。Overestimate 是高估，overabundance 是過剩，overwhelm 通常為動詞。',
      'D。Omnibus legislation 指一次涵蓋多項議題的綜合法案，呼應 comprehensive 與後面列出的問題。',
      'B。Grant amnesty 是授予特赦／豁免；此處談未具合法居留身分者。Integrity 正直，community 社群，amenity 設施。',
      'C。Reach a compromise on a bill 是就法案達成妥協。後文未取得參院支持，顯示妥協與正式通過是兩回事。',
      'D。Crude oil 固定指未精煉的原油。Coarse 指粗糙，rugged 指崎嶇，uncultured 指缺乏教養。',
      'A。Rest on 表示支撐在某物上，管線靠鋼架支撐。Of、down、to 不表支撐關係。',
      'C。上下起伏的 up-and-down route 呼應上方 high above、drop out of sight 和 return to the surface。',
      'B。Undertake a project 表示承作工程，過去分詞 undertaken 由 by private industry 明示被動。',
      'A。Particular shares 所指的是各公司分別掌控的特定份額。Peculiar 是異常，circular 是圓形／循環，spectacular 是壯觀。'
    ],
    '115': [
      'D。Archetypal 是典型的；作者接著質疑把加工零食視為典型美國飲食。Anomalous、archaic 分別是不尋常、古舊；archipelagic 指群島。',
      'B。Pose as 指以某種形式出現／佯裝，a work of reporting posing as a cookbook 表面是食譜，實際融合人類學紀錄。',
      'A。Centenarians 指百歲人瑞，跟前面的 live long 及後面的 long life expectancy 一致。',
      'C。What most people … eat 是名詞子句，what 同時當 eat 的受詞，整個子句作 represent 的受詞。',
      'D。Ate as this book recommends 表示按照書中推薦的方式吃。By、with 不接此完整子句，which 缺先行詞。',
      'A。Align A with B 表示使 A 與 B 相符；此處是讓 SEL 目標和學校使命一致。',
      'B。下一句列舉文學討論、科學實驗等教學活動，For example 直接引出例子。',
      'D。Regulate emotions 表調節情緒，呼應自我管理。Ignore、pretend、provoke 與反思活動的目的不符。',
      'B。Enhances academic performance 和 improves classroom climate 並列，都是推行一致後的正向結果。',
      'B。Make thoughtful and ethical decisions 是做經過考量且合乎倫理的決定。Actions 通常搭 take，不搭 make。',
      'D。Has evolved 是主要時態，逗點後用現在分詞 transforming 補充發展造成的結果。',
      'B。Not only 置於分句前時倒裝為 does + 主詞 it + 原形 improve。後面的 but it also sparks 承接第二件事。',
      'C。若缺乏嚴格規範，造假與錯誤資訊的風險可能變高，unless 引出「除非有規範」的條件。',
      'C。Rather than 並列維持人類監督與完全由機器取代這兩個對照情況。',
      'A。It is essential that 可用原形動詞表必要，配主詞 we 為 remain。過去式、進行式與 would 在此不適合。'
    ]
  };
  for (const [year,details] of Object.entries(tzu)) details.forEach((explanation,i)=>add(
    `${year}-慈濟-英文-${String(i+16).padStart(3,'0')}`,'英文克漏字',explanation));
})();

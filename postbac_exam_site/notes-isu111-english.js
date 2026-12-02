(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `111-義守-英文-${String(number).padStart(3, '0')}`;
  const rows = [
    ['字彙｜容易受到感染','B。Susceptible to 指易受某種影響，眼睛乾燥使感染風險升高即 be more susceptible to infection。Intangible 是無形的，attainable 是可達成的，subservient 是過度順從的。'],
    ['字彙｜腹部膨脹','B。Distend 可表示身體部位因內部擴張而膨起。Contend 是競爭或主張，repudiate 是否認或拒絕，scribble 是潦草寫字。'],
    ['字彙｜隱喻的肇因','B。Culprit 原指犯事者，也可指造成問題的原因。砍伐森林與污染是物種瀕危的肇因。Stigma 是污名，exploitation 是剝削或利用，entailment 是必然伴隨的結果。'],
    ['字彙｜令人反感的態度','A。客人抱怨到讓服務生遭解僱，obnoxious 表令人討厭或冒犯。Obscure 是不清楚的，commodious 指地方寬敞，courteous 是有禮貌的。'],
    ['搭配｜把結果歸因於原因','C。Attribute X to Y 把 X 歸因於 Y。此題把快餐消費當主詞，使用被動 has been attributed to。Contribute to 表促成某事，但主詞應是原因或有作用的一方。'],
    ['搭配｜發起集體離席','A。Stage a walkout 指發起集體退席、罷工或離場抗議。後文 in protest of 點明目的。Stage 在此當動詞，表示策劃並舉行。'],
    ['字彙｜種群遭到重創','D。Decimate 在現代用法可指使群體數量大量減少，適合此題的 bovine population。Capitulate 是投降，instigate 是煽動或引發，castigate 是嚴詞斥責。'],
    ['字彙｜輪流照顧','D。Alternately 表輪流，兩人可以交替留在家照顧孩子。Allegedly 表據稱，almightily 表極度或威力十足。原卷的 they children 應理解為 their children。'],
    ['字彙｜範圍有限與全面涵蓋','D。Exhaustive account 指詳盡而全面的敘述，後句「只談海平面的風險」說明本文達不到這種範圍。Incomplete 表不完整，放在 cannot 後會反轉意思。'],
    ['字彙｜正式任用前的試用期','D。Probationary period 是試用期，與之後合約轉為正式相對。Unconditional 是無條件，heuristic 表探索式或經驗法則，empirical 指以觀察、實驗為依據。'],
    ['文法｜not only 置首倒裝','C。Not only 移到分句最前面，有限動詞須改成 does 放在單數主詞之前，再接原形 generate。But it also … 接第二分句，維持一般語序。'],
    ['文法｜request that 加原形動詞','D。Requested that 引出要求時，可用祈使虛擬語氣，that 子句以 study 原形表示要求的動作。主句 requested 雖是過去式，子句仍不改成 studied。'],
    ['文法｜must have 表過去的推論','B。Must have completed 表由現在的行為推知工作先前必已完成。Otherwise 提供反面線索，如果沒有完成，他就不會在海邊享受。Should have 偏向應然，can’t have 表否定推論。'],
    ['文法｜第三類條件句','C。If he had worked hard enough 設想過去未發生的條件，主句為 would have passed。句尾 but he didn’t 明確指出現實中沒有符合條件。'],
    ['文法｜過去完成式加被動','D。有人告訴「我」這件事，所以用被動。這些轉述發生在 met Simon 之前，故用過去完成被動 had been told。'],
    ['文法｜if only 引進唯一條件','D。在圖書館員的承諾語境，if only she could remember 表能取到書的前提是她還記得最後借書的人，也帶有巴不得想起來的語氣。Even if 是即使，會說成記不得也仍能取書。'],
    ['文法｜each 加分詞構成獨立片語','D。Each 指兩篇報導各自，making 形成補充主句的獨立分詞結構。若用 makes 則逗號後出現另一個有限動詞的子句，需要連接語或另行標點。'],
    ['文法｜比較時用 that 替代單數名詞','D。比較的兩邊都是參加人數。That 代替單數 the number，而 last year’s 省去重複的 marathon。A 在上下文清楚時也可省略比較對象，官方採明示替代詞的 D。'],
    ['文法｜非限定關係子句的所有格','B。Whose parents 是「那些孩子的父母」，中間的逗號限定整段為補充說明。把 their 放在原位會留下未加連接詞的子句。'],
    ['文法｜tell 和 say 的受詞結構','C。Tell 常用 tell someone that …，直接帶聽者 me。Say 可直接帶 that 子句；若要明示聽者，典型形式是 say to someone。'],
    ['克漏字｜縮減關係子句','D。Those 回指溫度變化，predicted by models 等於 that were predicted by models。後面的 by 表模型是預測來源。Contemplated 只表考慮，和比較觀察與模型結果的語境較不合。'],
    ['克漏字｜深入探究歸因問題','C。Probe the question 表深入探究問題。文段正在比較人為與太陽因素，接下來說需要更有力的方法，正支持「探究」。Seize 是抓住，reciprocate 是回報，perturb 是使擾亂。'],
    ['克漏字｜方法的應用','A。Require the application of … methods 指需要運用某些方法。Deviation 是偏離，retribution 是報應或懲罰，solicitation 是徵求。'],
    ['克漏字｜置於名詞後的 alone','B。Global averages alone 意思是「單靠全球平均值」，呼應前面 beyond，指出還需要空間分布或型態等資料。Along、aloof、apart 無法在此表「僅僅」。'],
    ['克漏字｜觀測與模型並列','D。研究比較實際觀測和模型中的溫度變化圖。Observations 與 models 是兩組來源，oblivion、oligopolies、obligations 都不能代表量測資料。'],
    ['克漏字｜災損的完整程度','A。The full extent of the devastation 是「災害破壞的完整規模」，放入後是間接問句 what the full extent of the devastation would be。B 多了一個 is，破壞句構。'],
    ['搭配｜weeks on end','B。For weeks on end 指連續數週都如此，回應前句問停電會多久。At the end 指在結尾，from end to end 通常指從一端到另一端。'],
    ['搭配｜wreak havoc on','C。Wreak havoc on 表對某事物造成嚴重破壞，下一句信用卡無法使用就是具體後果。Wreck 可單獨當破壞某物的動詞，和 havoc 構成此搭配時用 wreak。'],
    ['搭配｜come to a halt','D。Come to a halt 表停止，和前文交易中斷及信用卡無法使用相符。Anchor 是錨，interval 是間隔，culmination 是發展的頂點或終局。'],
    ['文法｜現在反事實的 were','D。敘事者假想眼下的處境是科幻故事，主句用 might，條件子句用 were 表反事實。Had been 則通常把未成立的條件放到更早的過去。'],
    ['閱讀｜分辨首次描述與首次發生','C 是原卷答案，但原文明言 19 世紀初「first described」，只能證明首次描述，無法證明疾病那時才出現。A 比較接近首段的預測，但文中把它與其他神經退化疾病合稱，也未明列 A 的精確說法。此題沒有完全吻合的選項。'],
    ['閱讀｜將研究展望改述成治療方向','C。第二段最後的 fresh angles of attack 指可能開出的新研究及治療途徑。原文尚未聲稱已有預防方法或已能消除病因。'],
    ['閱讀｜辨認文章所說的機轉','B。末段說黑質多巴胺神經元逐漸死亡，影響基底核及其他運動迴路的協調。B 是對文中症狀機轉最貼近的選項。這段在解釋運動症狀如何出現，未交代全部致病原因。'],
    ['閱讀｜人物例證的用途','D。文章稱兩人是 prominent Parkinson’s sufferers，用知名患者幫助引介後文的運動症狀，並未把他們當作研究專家，或宣稱他們已克服疾病。'],
    ['閱讀｜以全文內容判主旨','D。文章整理疾病分布、目前治療、研究進展、症狀和神經迴路。D 最能把新研究與整體介紹連起來。A 只涵蓋機轉，B、C 把重心誤放到預防或警告年輕人。'],
    ['閱讀｜理解距離隱喻','C。太平洋彷彿變寬，描述的是訂單交貨愈發不易，而非實際距離改變。A 是既存的地理背景，後文擔心貨物不能趕在耶誕節前抵達，支持 C。'],
    ['閱讀｜辨認明示的比喻','A。原文把訂到貨櫃比成 trying to catch a unicorn。獨角獸是傳說生物，因此 Capturing a legendary creature 是其改述。'],
    ['閱讀｜人物性格形成反襯','B。作者先寫沃克平時冷靜、並能承擔風險，再引他的 I was scared，讓讀者理解物流困難嚴重到連他也慌張。單純描寫個性只是表層功能。'],
    ['閱讀｜以文中的時間推算','B。文中說他在 2020 年 12 月是 28 歲，題目指定推到 2022 年，最可能是約 30 歲。生日未列，依年份差選最接近者。'],
    ['閱讀｜反向辨認因果和方向','D。文中說塑膠原料成本 soaring（暴漲），D 卻寫 plummeting（驟降）。戰爭、封控及貨櫃難訂均在文中作為供應鏈壓力。']
  ];
  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });
  notes[id(8)].answerNote = '原卷保留 they children，文意應作 their children。';
  notes[id(18)].answerNote = '官方 D 明示 that 代替 the number。在有足夠語境時，A 的省略句式亦可使用。';
  notes[id(31)].answerNote = '官方 C 仍作計分。原文明寫 19 世紀初為首次描述，未說疾病當時才出現。';
  notes[id(41)] = {
    topic:'英文作文｜以難民面臨的阻礙發展論點',
    explanation:`自評指引
開頭先表明立場，例如安全離開戰區只是第一步，接收地也要幫助難民重建日常生活。正文可用一段談眼前的住處、醫療與語言，一段談日後上學、工作和取得文件。每段寫清楚具體的阻礙、對當事人的影響，並提出對應做法。最後回扣立場，說明為什麼短期救援與長期支持都重要。全文至少 250 個英文字。題幹的數字是考試提供的時點資料，寫作重心在分析問題。

練習範文
Crossing a border may bring a family to safety, but it does not immediately give that family a place to live, a way to earn money, or a sense of belonging. In my view, assistance should help refugees meet their immediate needs and give them a practical path toward independence.

The first difficulty is finding reliable help in an unfamiliar place. A parent who cannot read a rental agreement or explain a child's medical needs may depend on strangers even for everyday decisions. Temporary housing is important, but families also need interpreters and a clear place to ask for help. A local advice center could explain how to enroll children in school, arrange a medical appointment, and report exploitation. Providing this information early would give families more control over their choices.

Longer term, refugees may struggle to replace documents or prove qualifications they earned at home. Someone who was a trained electrician may still have to take a low-paid job if employers cannot verify a certificate. Language lessons and an accessible process for assessing skills can make it easier for people to find work suited to their abilities. Schools can also help children recover a daily routine by combining language support with opportunities to join ordinary classes and activities.

These measures are most useful when refugees can help shape them. A host community may assume that every family has the same needs, even though some people expect to return home and others must plan for a longer stay. Asking families what they need, and allowing them to make informed decisions, gives emergency aid a better chance of leading to lasting stability.`
  };
  for (const [number, other] of [
    [11,'115-慈濟-英文-027'], [12,'114-私醫-英文-014'], [14,'114-高醫-英文-027'],
    [19,'111-私醫-英文-017']
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item=>item.id===to)) notes[from].related = [...related,{id:to}];
    }
  }
})();

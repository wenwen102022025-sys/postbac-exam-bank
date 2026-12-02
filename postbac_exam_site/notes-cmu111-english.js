(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `111-中國醫-英文-${String(number).padStart(3, '0')}`;
  const rows = [
    ['字彙｜引發緊急狀態','A。Trigger 作動詞表示引發某事，與後面的 brought disaster 都在描述疫情造成的後果。Pacify 是安撫，administer 可指管理或施用，persuade 是說服。'],
    ['字彙｜探究成效','B。Explore 可指深入研究某個問題，explore the effectiveness 就是探究效果。Reside 是居住，pamper 是溺愛或使某人備受呵護，grieve 是哀悼。'],
    ['字彙｜電影觸及的主題','D。Touch on 是談及，電影可觸及原本視為禁忌的主題 themes。Symptoms 是症狀，splashes 是濺起的水花或少量顏色，patches 是補丁或小塊區域。'],
    ['字彙｜暴雪重創地區','A。Pummel 原指連續重擊，也可形容暴風雪猛烈侵襲某地。Duplicated 是複製，contracted 可指收縮或感染，deployed 是部署。'],
    ['字彙｜傳染病群聚暴發','C。Outbreak of the virus 指病毒引起的疾病在群體中暴發。題句說事件在船上發生，outbreak 可當 occurred 的主詞。Factor 是因素，pulse 是脈搏，gourmet 可指美食家。'],
    ['字彙｜面對逆境的勇氣','A。Fortitude 表堅毅，尤其指面對痛苦或危險時的勇氣。Multitude 是眾多，platitude 是陳腔濫調，turpitude 是道德敗壞。'],
    ['字彙｜對問題漠然自滿','B。Be complacent about 表對問題過度安心而缺乏警覺。Unfortunately 和校園種族偏見提供負面語境。Complimentary 是稱讚或免費提供，complementary 是互補，compressed 是壓縮的。'],
    ['字彙｜綜觀天氣形勢','C。Synoptic 在氣象語境指綜觀一大片區域的天氣形勢，和後面的 general weather patterns 呼應。Semantic 是語意的，syntactic 是句法的，dogmatic 是武斷教條的。'],
    ['字彙｜保持戒備地盯著','C。Keep a wary eye on 指警戒地留意某人。後面的 in case he decided to try anything 表明監視的理由。Dairy 是乳製品相關，bulky 指體積大，progressive 指漸進或進步。'],
    ['字彙｜令人厭煩','D。Irksome 是令人厭煩或惱怒的，跟 annoying 並列呼應。Retiring 可形容害羞而不愛引人注意，potential 是潛在的，divine 可指神聖。'],
    ['搭配｜不論研究者是誰','A。Regardless of 表不受某因素影響，後接 who produced it，意思是只要研究扎實，作者是誰都不影響其發表價值。In lieu of 和 in place of 都指代替，in progress 表進行中。'],
    ['搭配｜事件發生之後','A。In the wake of 表在事件之後，也常帶出事件留下的影響。空格後已有 of，填 in the wake 即成完整片語。On a par with 是與……相當，on behalf of 是代表。'],
    ['搭配｜成為焦點','C。Take center stage 字面是站上舞台中央，引申為成為主要焦點。Level crossing 是平交道，tenor clef 是次中音譜號，en route 表在途中。'],
    ['搭配｜登上報紙頭版','C。Make the front page 表登上頭版，說明此發現被報紙當作重要新聞。Cautious 是謹慎，predictable 是可預測，transparent 是透明。'],
    ['搭配｜抽象概念轉成具體行動','D。Translate into 在此指具體表現為，少吃落實成縮小份量及減少點心。Scrub off 是刷除，stand against 是反對，put off 是延後。'],
    ['文法｜while 加現在分詞','B。While working as a porter 可展開成 while she was working as a porter，前後動作的主詞都是 Janice。A 的職稱前缺 as，C 缺可搭配 worked 的主詞，D 將工作者寫成不自然的被動式。'],
    ['文法｜用連接副詞引出結果','D。前句已陳述違法，後句是因此受罰。Therefore 是表示結果的連接副詞，可放在兩個完整分句之間的分號之後。Since 和 because 引出原因子句，amidst 是介系詞。'],
    ['文法｜the reason why','B。Why 在此引出修飾 the reason 的子句，說明沒有如期交作業的原因，可理解為 for which。How 問方式，what 問事物，who 問人物。'],
    ['文法｜allow 加受詞與不定詞','C。Allow someone to do something 是允許某人做某事，people 後需接 to smoke。省略人物時才可直接用動名詞，例如 allow smoking。'],
    ['文法｜感到無聊與令人無聊','B。Bored 描寫感受者的狀態，主詞 I 聽不懂內容而感到無聊。Boring 描寫事物帶來的感受，例如 the talk is boring。'],
    ['克漏字｜知識被分門別類','A。Compartmentalize 是把事物分隔成不同區塊。後句說我們知道一條河的情況時，心中不會依科目分割知識。Revoke 是撤銷，stabilize 是使穩定，schedule 是排程。'],
    ['克漏字｜整體地理解','A。Holistically 是從整體來看，直接呼應下一句不把河流知識依科目分割。Conspicuously 是顯眼地，persistently 是持續地，curiously 可指好奇地。'],
    ['克漏字｜雙重否定與教學安排','B。Organizing our teaching or learning by subjects 是空格動詞的主詞。This is not to say … should not occur at all 表仍可分科教學，且可同時加入跨科活動。Delineate 是勾勒，collapse 是崩塌，allude 通常接 to。'],
    ['克漏字｜不同學科的知識','D。Disciplines 在教育語境指學科，和前文的 subjects、後文的 different domains 相呼應。Packs 是包或群，gestures 是手勢，penalties 是處罰。'],
    ['克漏字｜以專案作為學習途徑','B。Through interdisciplinary projects 說明學生是透過跨科專案把知識整合並應用。此處需要表手段的介系詞，at、off、around 各自的方位或離開語意皆不合。'],
    ['克漏字｜承接前文原則','A。In this vein 表以同樣的思路。上一段說明跨科專案的用途，本段接著提出實施方案。Coincidentally 是碰巧，rather 常引出修正或替代，notwithstanding 表讓步。'],
    ['克漏字｜描述主題涵蓋的內容','C。Deal with 在此表示探討或處理，主題涵蓋被拋出或下落物體的運動。Put off 是延後，fire away 可指開火或開始發問，veer off 指偏離。'],
    ['克漏字｜與學生的日常經驗有關','D。Everyday experience 是日常生活經驗，符合學生可觀察到物體掉落及拋射。Eccentricity 是古怪或離心率，investment 是投資，bliss 是極大的幸福。'],
    ['克漏字｜正在運動的物體','D。Moving perpendicular to it 修飾 object，it 指前文力的方向。此處談的是力對垂直方向運動分量的影響，帶入 imparting、shining 或 trimming 都無法表達此關係。'],
    ['克漏字｜以 inform 接 that 子句','A。Be informed that 表被告知某事，後面完整交代分組製作機器的要求。Ridicule 是嘲笑，mark 是標記，distinguish 是區分，皆不適合引出課程通知。'],
    ['克漏字｜設計並建造機器','C。Design and construct 並列設計與實際建造，後文又提到 constructing a machine。Penetrate 是穿透，roast 是烘烤，sweep 是清掃。'],
    ['克漏字｜prepare someone for','B。Prepare students for this final project 表使學生為期末專案做準備。Be devoted to 在此以 to 作介系詞，帶入 preparing 較符合課文語意與句型，原題四個選項均給原形。'],
    ['克漏字｜取得知識與技能','B。Acquire knowledge and skills 是習得知識和技能。Bide 多見於 bide one’s time，compel 是強迫，misplace 是把東西放錯地方。'],
    ['克漏字｜由理論轉到實作','A。Practically 在這裡是就實作而言，與前句的理論知識及技能相呼應。下文談團隊製作機器，沒有遺憾、諷刺或出人意料的語意。'],
    ['克漏字｜把知識融入作品','D。Incorporate 指整合、納入。句尾要學生說明如何在機器中用到物體下落和拋射的知識。Endure 是忍受，furnish 是提供或布置，suggest 是建議。'],
    ['克漏字｜since 加起始時間','A。Since his diagnosis 表自確診以來，把尋找治療持續的時間連向後文的參照點。Because 和 when 不能在這裡直接接 his diagnosis，because of 才能接名詞表示原因。'],
    ['克漏字｜進入陌生領域','B。Venture into 指冒險進入尚不熟悉的領域，此處接 the world of experimental therapies。Although 是連接詞，during 表某段期間，backwards 表向後。'],
    ['克漏字｜where 引出網路上的資訊來源','D。Where 在逗號後補充她在網路何處查得免疫治療的資訊，可理解為在那個查找資訊的地方。How 問方式，why 問原因，whose 表所有關係。'],
    ['克漏字｜細胞發生變異','D。Mutate 是發生突變。空格的主詞是 cells，後文說這些細胞逃過防禦，突變最符合這篇文章的描述。Loose 作動詞是放開，dignify 是使莊重，indent 是縮排。'],
    ['克漏字｜外部介入與體內免疫','C。手術刀和放射線是引文所舉的 external forces。後半句以 body’s own natural immune reaction 與之對照。Spooky 是可怕的，acoustic 是聲學的，prophetic 是預言性的。'],
    ['閱讀｜以全文範圍選標題','C。文章先解釋反覆讀同文的理據，再討論閱讀同主題多篇文章的做法，最後評估優點與待驗證之處。A 只涵蓋第一種方法的一項理論，B、D 未抓到兩種方法的比較。'],
    ['閱讀｜從情態詞辨認過度斷言','A。第二段明寫反覆接觸同一文本可能削弱學習動機。A 說對興趣完全沒有影響，和 may dampen learners’ motivation 相反。第一段說熟悉文章意思後可把注意力轉到詞彙與文法，也列出 VanPatten 的理論。'],
    ['閱讀｜stipulate 的近義詞','C。Stipulate 在此引出 VanPatten 明確提出的一項原則，specify 的「明確指出」最接近。Perpetuate 是使延續，staple 作動詞是釘合，manipulate 是操弄。'],
    ['閱讀｜區分研究假說與已證實結論','D。末段說這種做法是否在所有情況都明確有效，仍需要實證驗證。D 把待驗證的可能性寫成已普遍證實。A、B、C 分別對應深讀同主題、回應重複閱讀的限制及可能提高動機。'],
    ['閱讀｜從限度與措辭判斷態度','D。作者明言 optimistically believe，預期窄式閱讀有正面效果，同時承認仍須驗證。Hopeful 能保留這份期待。Cynical 是懷疑他人動機，obsessive 是過度執著，sarcastic 是諷刺。'],
    ['閱讀｜嗅覺受器和訊號傳遞','C。題文先講多種受器使氣味組合得以區分，再說嗅覺神經元的訊號傳至前腦底部的嗅球並轉送其他區域。A 否定有研究支持嗅覺的表現，與末段相牴觸。B 把約半數改成所有人，還顛倒了取捨。D 也顛倒比喻，原文以受器作鎖、氣味分子作鑰匙。'],
    ['閱讀｜intricate 的語境近義詞','B。許多氣味分子與多種受器組合出 intricate neural code，指具有多個彼此交織的部分，近於 complex。Uniform 是一致，straightforward 是簡單直接，modest 是適度或謙虛。'],
    ['閱讀｜區分實驗估計與其他感官數字','D。作者根據氣味混合物辨別實驗，估計一般人至少能辨識一兆種氣味，並引述研究者認為這可能低估。末段的約五十萬與數百萬分別描述音調及顏色。'],
    ['閱讀｜標題涵蓋感官機制和辨識能力','A。從鼻腔受器的組合、訊號進入大腦，到最後的氣味辨識實驗，全文都在解釋人如何感受與辨識氣味。飲食與感官比較只占其中一部分，也沒有以分子角色的爭論為主軸。'],
    ['閱讀｜結句呼應開頭','D。開頭說嗅覺向來受到低估，全文提供機制與能力的線索，結尾呼籲重視嗅覺可回扣首段。其餘選項引入犬隻、傳統醫學或潛意識，沒有延續文章的總論點。'],
  ];
  rows.forEach(([topic, explanation], i) => {
    notes[id(i + 1)] = {topic, explanation};
  });
  notes[id(32)].answerNote = '依官方答案 B 計分。原卷用 be devoted to 接空格，文法上宜用 preparing students，或寫成 time will be set aside to prepare students。';
  notes[id(48)].answerNote = '原文的數字是 at least one trillion，題幹寫 more than。依官方答案 D 計分，數字依本文所述實驗估計。';
  for (const [number, other] of [
    [19, '115-私醫-英文-021'],
    [41, '114-私醫-英文-050'],
    [45, '115-高醫-英文-049'],
    [46, '111-義守-英文-037'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item => item.id === to)) notes[from].related = [...related, {id:to}];
    }
  }
})();

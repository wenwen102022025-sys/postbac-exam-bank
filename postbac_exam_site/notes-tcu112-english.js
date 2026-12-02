(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '112-慈濟-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['用法｜grateful for 接感謝的事','B。Grateful for 接感到感激的原因或事情，句中是 their disease。若要表達感謝某個人，可用 grateful to someone。Above、in 都無法引出這裡的原因。'],
    ['片語｜upon request','A。Upon request 指應要求辦理，說明材質、顏色和設計可依客人的需求訂製。Resilience 是韌性，oblivion 是被遺忘的狀態，oblation 是供品或獻祭。'],
    ['字彙｜human rights abuses','C。Investigate reported human rights abuses 指調查據報的侵害人權事件。Aids 和 support 指援助或支持，approval 指批准，都不符合人權團體及媒體欲進入調查的內容。'],
    ['字彙｜infiltrate 表滲透','A。Infiltrated 指滲透或秘密進入，符合句中未經授權進入硬碟的語境。Inflamed 是引發發炎或加劇，inflated 是膨脹或誇大，infuriated 是激怒。'],
    ['字彙｜a growing consensus','D。Consensus 表共識，可接 that 子句說明大家逐漸同意的內容。Apex 是頂點，stallion 指成年公馬，miniature 指縮小版。'],
    ['字彙｜denigrate 表貶損','B。死者無法自我辯護這個理由，呼應 denigrate the dead（貶損死者）。Consecrate 是使成為神聖，elongate 是拉長，gratify 是使滿足。'],
    ['片語｜fade away 逐漸消逝','D。Slowly 與童年記憶變淡相呼應，fade away 可不帶受詞，表示逐漸消失。Turn on 是開啟，bring about 是造成，abide by 是遵守。'],
    ['字彙｜indispensable 不可或缺','C。Indispensable part 表不可或缺的一部分，呼應手機已深刻改變生活。Underrated 或 underestimated 表被低估，語意重點不同。Uniform 指一致的，starch 是澱粉。'],
    ['用法｜worth + 動名詞','C。Worth visiting 表值得去看看，worth 後可接動名詞。前半句的 worthy of 則需要 of，兩種搭配不能直接把 worth 與 worthy 互換。'],
    ['字彙｜affordable 可負擔','A。搬到新北市是因為臺北租金上升，表示新北租金相對負擔得起。Diabolical 指惡劣或邪惡，directed 表受指引，approximate 表大約的。'],
    ['字彙｜cautiously 表謹慎','C。企業預測景氣回升，但還顧慮美元強勢與油價上升，因此語氣會謹慎。Accidentally 指意外地，disgracefully 指可恥地，maliciously 指蓄意惡毒地。'],
    ['字彙｜ongoing 持續中的','A。股價近年下滑，句子把原因歸為合約中的持續問題，因此用 ongoing。Dissolved 表已溶解或已解散，restrained 是受限制，considerate 形容體貼。'],
    ['字彙｜placate 平息怒氣','D。Placate 指安撫，使生氣者的敵意降低。Disparage 指貶低，irritate 是刺激或激怒，militate 常配 against，表示不利於某事。'],
    ['片語｜discriminate against','A。Discriminate against someone 表歧視某人，符合後句 everyone must be treated equally。Skeptical about 前需 be，take advantage 若表占便宜還需要 of。'],
    ['字彙｜chemical emissions','B。Emissions 是排放物，符合煙霧、塵埃及污染物的語境。Mangroves 是紅樹，infractions 是違規，embroideries 是刺繡。'],
    ['克漏字｜allow someone to do','A。Allowed the Moken to stay safe 表既有的海嘯知識讓莫肯族得以避險，選項 A 符合 allow + 受詞 + to 不定詞。Pinpoint 表精確定位，emanate 指發出或源於。'],
    ['克漏字｜by doing 表手段','B。By observing 表透過觀察樹木開花和動物行為來預測降雨。Albeit 表讓步，regardless 通常要有 of 承接受詞，whereby 通常引出含動詞的子句。'],
    ['克漏字｜static 表固定不變','C。下一句說這套知識會因新現象而增補，正好反襯 static（靜止不變）。Fallacious 是錯誤的，lackluster 是乏味的，virulent 指劇烈或有高度毒性的。'],
    ['克漏字｜dissect 在地景中的延伸義','B。道路與管線把森林切割成區塊，dissect 在此借用「剖開」的意象。Abdicate 指放棄職位，monopolize 指獨占，subordinate 指使居次。'],
    ['克漏字｜be tied in 表互相連結','A。此處將人、動物等放進互惠的親屬關係網，tied in 表彼此有所連結。也可理解為 bound together in reciprocal relationships。Tired 表疲倦，against 則帶出對立方向。'],
    ['克漏字｜mutation 表突變過程','A。逗號後以「改變遺傳物質的自然過程」解釋空格，mutation 對應突變。Variation 多指觀察到的差異或變異，addition 是添加，complication 是複雜化或併發情況。'],
    ['克漏字｜identified 與被動語態','D。Once these genes are identified 指相關基因一經辨識，就能發展相應檢測。Repent 表悔改，reproach 表責備，cajole 指哄勸，與找出基因的語境不同。'],
    ['克漏字｜inherit 與親代傳遞','C。語句同時談從上一代獲得特定變異和可能傳給下一代，應選 inherited。Detested 和 deplored 表厭惡或強烈反對，desecrated 表褻瀆。'],
    ['克漏字｜milestone 里程碑','D。文章先肯定檢測提供重要資訊，將它視為遺傳研究的里程碑，再用 however 轉到倫理問題。Disaster 自帶負面評價，和本句給的理由不合。'],
    ['克漏字｜likelihood 表發生機率','B。The likelihood that 表某結果發生的可能性，下文以帶有有害 BRCA1 或 BRCA2 變異者風險增加作例。風險升高仍是機率的敘述，不能用帶有變異直接預言個人一定發病。'],
    ['克漏字｜被動語態及動作先後','C。空格和 packaged for sale 並列，應填適合家禽加工語境的 slaughtered。Collapsed 表崩塌，corrupted 表損壞或腐化，deprecated 指不贊成或已不建議使用。'],
    ['克漏字｜複數主詞與現在完成式','B。核心主詞 efforts 是複數，用 have，完成式再接過去分詞 yielded。Yield a measure of success 意思是取得一定程度的成效。'],
    ['克漏字｜raise 的及物用法','D。雞由飼養者養大，因此用 are raised，被動句也可接 in cramped conditions 說明環境。Rise 表自行上升，是不及物動詞。主動 raise 則需要受詞。'],
    ['克漏字｜susceptible to 易受影響','B。Susceptible to diseases 意思是較容易生病，和下半句的較高死亡率共同呈現健康問題。Opposite to 表相反，drown out 是掩蓋聲音，句法與語意均不合。'],
    ['克漏字｜mortality rates','A。文段比較快速及慢速生長品種的動物健康，mortality rates 表死亡率。Matriculation 表註冊入學，multitask 表同時處理多項工作，marshmallow 是棉花糖。'],
    ['閱讀｜由舉例判斷說服目的','D。文章先界定都市傳說，再舉例說明可信的細節如何使傳說流傳，最後肯定查證有助於保持判斷。B 只涵蓋拆解個別說法，D 更能概括希望讀者謹慎相信的目的。'],
    ['閱讀｜區分描述恐怖與作者害怕','D。官方選 D，但第一段說「有些」故事是為了嚇人，指故事的設計及效果，並未說作者自己感到害怕。段中提到虛構故事常被當真，且真事可被誇大，依文意 C 的 generally skeptical 較有根據。'],
    ['閱讀｜由段落篇幅辨認例證','C。第二段開頭提詞語曾出現的年代及網路的作用，接著用電子郵件稅和 Craig Shergold 兩件事說明。段落以具體例子為主，沒有主張改用郵局。'],
    ['閱讀｜needless to say 的語用','A。Needless to say 相當於「不言而喻」，用來引出作者預期讀者容易接受的敘述。作者仍把後面的事實說了出來，並非拒絕告知或認為整段多餘。'],
    ['閱讀｜辨認讓步後的語氣','B。末段前半承認傳說會持續流傳，Nevertheless 後轉而提出人仍可透過查證保持清醒。May help 留有保留，但整體收在對求真工作的希望。'],
    ['閱讀｜主題涵蓋地形與演變','D。全文從高原、地勢與海岸講到河湖，再談大陸的地質歷史與未來。D 的非洲地理能涵蓋這些段落。B 只抓到尼羅河，C 寫成「非洲內的大陸形成」也不符合作者的範圍。'],
    ['閱讀｜用例子歸納古陸連接','C。第三段用非洲和南美海岸的形狀，以及多組陸地曾經連接的證據，說明非洲曾與其他大陸相連。侏羅紀只是敘事中的時間點。'],
    ['閱讀｜湖泊大小的比較尺度','A。第二段稱維多利亞湖為世界第二大的淡水湖。常見的這項排名採湖面面積，與湖水體積不同。B 的魚量未在文章比較，C、D 分別改了名次與水體類別。'],
    ['閱讀｜用地質時間理解極短','D。末段用 a blink of an eye 形容 7600 萬年在地質尺度上的相對短暫。作者也說人常把非洲視作古老土地，題目要抓的是地質尺度下的相對觀點。'],
    ['閱讀｜用相近概念理解未來預測','B。末段說一億年後不太可能還存在形貌相似的非洲大陸，B 的 gone 是四個選項中最接近的說法。句意指大陸會因地質作用重組，未預測特定斷裂地點或物質憑空消失。'],
    ['閱讀｜定位作者反駁的主張','B。首段先引「人類無能為力」的看法，再以科學已使疫情成為可處理的挑戰反駁。文中用辨識病原和疫苗等例子支撐觀點。'],
    ['閱讀｜NOT mentioned 逐項定位','D。考卷內文提到黑死病、1918 年流感及 Covid-19，沒有提 Ebola。B 雖加上「14 世紀」，考卷段落沒有明寫這個年份，但 Black Death 確實出現在文中。'],
    ['閱讀｜擷取作者的直接歸因','B。第二段先問何以有這麼多死亡與苦難，緊接著將原因歸於不良政治決策，對應 bad politics。C、D 是後續討論的技術因素。'],
    ['閱讀｜區別摘錄與出處的範圍','C。官方選 C，與 Harari 原文章節討論的全球合作及治理方向相符。考卷所印的是前段摘錄，末段明談延長封控可行及隔離更有效，B、D 都有題面支持。因此不能只從摘錄推出唯一的 C。'],
    ['閱讀字彙｜viable 表切實可行','A。前文說封控的經濟代價曾非常高，後文說自動化與網路使長期封控得以施行，故 viable 等於 feasible。Improbable 表不太可能，和轉折方向相反。'],
    ['閱讀｜由 carry into adulthood 定位','B。第二段明說男女會把作者所描述的語言使用方式帶入成年期。A 將延續改成改變，C 和文章描述的差異相反。文章的性別概括按題文作答，研究結果會隨樣本與情境而變。'],
    ['閱讀｜NOT true 核對主詞','A。第一段把「總想堅持自己的論點」這項描述用在男人身上，A 換成女人。B 可在第三段找到，C 在第二段，D 則對應第一段的 less forgiving。'],
    ['閱讀｜辨認跨情境延續','C。第二段末句說文章所述差異延伸到電郵與聊天室，第三段再舉線上例子，因此 still exist 最符合。Vanish 和 cease to exist 都意味這些差異消失。'],
    ['閱讀字彙｜adversarial 的語境義','D。Adversarial 表對抗性的，文章以挖苦與壓過對方的語言行為舉例，又在末段使用 competitive，因此 D 最接近。Self-assured 只有有自信的意思，未表對抗。'],
    ['閱讀字彙｜sarcasm 表挖苦','B。文中的反話是在嘲弄或挖苦，最接近 ridicule or insult。重點在話語的嘲諷態度，meaninglessness、misery 和 reasonableness 均未表達。'],
  ];
  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });
  for (const [number, answerNote] of [
    [32,'官方採 D。第一段把「嚇人」用於部分傳說，作者對傳說的態度用 C 較有題文依據。'],
    [39,'官方採 D。文末用 7600 萬年的例子描述地質尺度下的相對短暫。'],
    [40,'官方採 B。原文說一億年後難有形貌相似的非洲，保留「形貌改變」的語意。'],
    [44,'官方採 C。考卷摘錄內 B 的長期封控與 D 的有效隔離均有明文，全球合作及治理是全文層次的議題。'],
    [46,'第 46–50 題依考卷文意作答。文章對性別與用語的描述不必然適用於所有年齡與情境。'],
  ]) notes[id(number)].answerNote = answerNote;
  for (const [number, label, url] of [
    [25,'美國國家癌症研究所 BRCA 變異與癌症風險','https://www.cancer.gov/about-cancer/causes-prevention/genetics/brca-fact-sheet'],
    [38,'NASA 維多利亞湖面積與衛星資料','https://modis.gsfc.nasa.gov/gallery/individual.php?db_date=2019-02-18'],
    [44,'Yuval Noah Harari 在《金融時報》的全文（訂閱頁）','https://www.ft.com/content/f1b30f2c-84aa-4595-84f2-7816796d6841'],
    [46,'2025 年自然情境每日用詞數量研究','https://pmc.ncbi.nlm.nih.gov/articles/PMC11825285/'],
  ]) notes[id(number)].reference = [label, url];
  for (const [number, other] of [
    [25,'115-義守-英文-025'],
    [29,'111-義守-英文-001'],
    [30,'112-義守-英文-003'],
    [31,'111-私醫-英文-045'],
    [43,'111-慈濟-英文-048'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item => item.id === to)) notes[from].related = [...related, {id:to}];
    }
  }
})();

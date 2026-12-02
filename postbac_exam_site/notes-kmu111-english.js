(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '111-高醫-英文-' + String(number).padStart(3,'0');
  const rows = [
    ['字彙｜subsidize 與 endow','C。subsidized goods 是價格或供應成本受到補貼的商品。endow 有提供資金之意，五項中最接近，但常指向機構或基金捐贈資金。enact 是制定或演出，enable 是使能夠，enlarge 是擴大，engage 是使參與。'],
    ['字彙｜sabotage 與 obstruct','D。sabotage the talks 是蓄意破壞談判，obstruct 指阻礙，語意最接近。object 通常搭配 to，表示反對，未必採取阻撓行動。offend 是冒犯，ordain 可指任命神職或下令。'],
    ['字彙｜debris 與 rubble','E。debris 泛指散落的碎片，地震語境下指瓦礫；rubble 尤指破碎的磚瓦或石塊。racket 可指喧鬧，revel 是狂歡，ritual 是儀式，roulette 是輪盤賭。'],
    ['字彙｜incongruous 與 incompatible','B。工作方式不同，兩人難以配合，最接近 incompatible（不相容）。incoherent 偏向言語或思路不連貫，incomparable 是無法相比，inconceivable 是難以想像，inconclusive 是沒有定論。'],
    ['字彙｜vitriolic 與 caustic','A。vitriolic 形容評論語氣尖酸且充滿敵意，caustic 用於言論時也有刻薄之意。flattering 是奉承的，insightful 是有洞見的；nonsensical 與 unprofessional 各評內容合理性及專業性。'],
    ['字彙｜inadvertence 與 oversight','D。by inadvertence 表示由於疏忽、不慎。這裡的 oversight 是沒留意而出錯，也可以在其他語境表示監督。overlap 是重疊，overture 是序曲或試探性的示好，overhaul 是徹底整修。'],
    ['字彙｜nuances 與 niceties','B。nuances 指語氣或意義上的細微差別。niceties 在此取「微妙之處」的意思。mixtures 指混合物，priorities 是優先事項，segments 是區段。'],
    ['字彙｜convoluted 與 tortuous','C。路線形容為 convoluted，指曲折難行；tortuous 也可形容蜿蜒的路。nefarious 是邪惡的，decorous 是得體的，humongous 是極大的，notorious 是聲名狼藉的。'],
    ['字彙｜haphazard 與 desultory','E。haphazard 指欠缺計畫、雜亂無章。desultory 可形容活動漫無方向、缺乏連貫。deprecatory 是表示否定或貶抑，declamatory 是慷慨陳詞的，depilatory 則與脫毛有關。'],
    ['字彙｜rock-bottom 與 nadir','D。事業遇挫、很久才復原，rock-bottom 是最低點，nadir 也指谷底。zenith、pinnacle 和 summit 都偏向高峰，tyro 表示新手。'],
    ['搭配｜power outage','A。電網故障導致供電中斷，power outage 就是停電。outrage 指憤怒或暴行，outburst 是情緒等的突然爆發，outlook 是前景或看法，outbreak 常指疫情或衝突爆發。'],
    ['字彙｜nebulous 提案','C。題目用 clear and organized 與空格相對，nebulous 表示模糊、沒有明確輪廓。chronic 是長期的，intrinsic 是內在的，proficient 是熟練的，receptive 是願意接受的。'],
    ['字彙｜morass of regulations','D。morass 原指泥沼，這裡比喻錯綜難解的法規，使專案無法展開。morale 是士氣，morality 是道德，morpheme 是語素，mortgage 是抵押貸款。'],
    ['動詞搭配｜destabilize the economy','E。avoid 後面接 V-ing。句意是當局避免封城，以免經濟失去穩定，因此選 destabilizing。depict 是描繪，revise 是修訂，satirize 是諷刺。'],
    ['搭配｜be slanted against','B。題末的 unfair and unjust 提示媒體報導偏向不利被告的一方。be slanted against 指對某人有偏見。parachute 是空降，evacuate 是撤離，prank 是惡作劇。'],
    ['搭配｜cursory check','A。at least 指先查最低要求，cursory check 是快速、不深入的初步檢查。elegiac 是哀悼的，fallacious 是基於謬誤的，oblivious 是沒有察覺的，susceptible 是易受影響的。'],
    ['字彙｜flamboyant 服裝','B。一萬顆珍珠及醒目的配件暗示衣著華麗張揚，符合 flamboyant。anonymous 是匿名的，mandatory 是強制的，respiratory 是呼吸相關，volatile 是易變或易揮發的。'],
    ['字彙｜peripatetic','D。travels from place to place 提示 peripatetic（經常到處走動的）。pejorative 是帶貶意的，penurious 是貧困或吝嗇的，perilous 是危險的，petrifying 是令人極度害怕的。'],
    ['字彙｜eponymous 同名命名','B。店主姓 Molly，餐廳也叫 Molly，eponymous 表示以相關人物等的名字命名。vertiginous 是令人暈眩的，presumptuous 是冒昧自大的，spurious 是假的，unscrupulous 是不擇手段的。'],
    ['字彙｜prodigal 與 frugal','D。題目擔心公司資金被花過頭，prodigal 指揮霍的，frugal 指節儉的。mouldy 是發霉，racy 是刺激或略帶情色的，savoury 常指鹹香食物。'],
    ['文法｜despite 加名詞片語','A。its initial devastation 是名詞片語，前面用 despite 表示讓步。though 通常接子句，owing to 表原因，except for 表例外，so as to 後要接原形動詞表示目的。'],
    ['文法｜非限定關係子句 most of whom','C。先行詞是 teachers，逗號後用 most of whom 補充「其中多數是語言學專家」。B 的 most of them 另起獨立子句，單靠逗號接合有問題。D 的 much 不搭配可數複數的人，E 的 and 多了一個連接詞。A 在其他語境下也可成立，意思是每位老師都是專家。'],
    ['篇章銜接｜rather 修正前文','D。前句排除反問是在索求資訊或答案，後句轉而說明其真正目的是達到修辭效果，所以用 rather。likewise 表同樣，moreover 表補充，accordingly 表因果。'],
    ['文法與搭配｜date back to','D。date back to 表示某物起源可追溯至某個時期，題目複數主詞 petroglyphs 採現在式 date。which dated 會把唯一謂語變成從屬子句。若另用被動結構，可說已被定年到某時期，例如 have been dated to。'],
    ['文法｜that 子句作主詞','A。That Billy Milligan was released from the psychiatry 是一整個主詞子句，raised 才是主句謂語。E 拿掉 that，會把 was released 和 raised 兩個謂語都留在同一層。原卷的地點用語生硬，題目要辨認的是主詞子句。'],
    ['訂正｜債務被免除的被動語態','E。學生承擔的是債務，期待被免除的是這些債務。可將 forgive 改成 be forgiven，並寫成 hoping those debts will also be forgiven，讓 they 的指涉明確。'],
    ['訂正｜過去分詞 known as','D。knew as 不能在這裡直接後置修飾 structures。原意是這些構造「被稱為」基底核，應寫 known as，等於 which are known as。若另把 B 理解為與 crossing 並列，可改成 and damaging；原句也可把 damages 與 is capable 並列。'],
    ['訂正｜impact 的主動與被動','E。主詞是受檢出修飾的 the virus，250,000 birds 是病毒所影響的對象，因此使用 impacted（或依時態寫 has impacted）。was impacted 的被動結構無法保留後面的直接賓語作這個意思。'],
    ['訂正｜call into question','A。call something into question 是對某事提出質疑；受詞長時也可說 call into question the legality of ...。固定搭配中 question 前省去 a。if approved 是 if the project were approved 的省略。'],
    ['訂正｜defense spending 與名詞 spend','E。官方選 defense spend，按常見正式措辭可改成 defense spending 或 defense expenditure。spend 本身也能當名詞指支出額，因此原片語並非必然不合文法。'],
    ['閱讀｜辨認主旨與背景材料','C。首段介紹湯淺是日本醬油發源地，第二段寫醬油如何從味噌發酵液發展，末段講當地歷史街區。僧人、味噌配方與寺院都是支撐地方敘事的細節。'],
    ['閱讀｜推論目標讀者','E。歷史街區、朝聖路線、傳統建築及可造訪的景點都適合旅行規劃。文章對旅遊業者有直接用途；烘焙、花藝和零售各只與個別細節略有關聯。'],
    ['閱讀｜way station 與前後對照','E。原文用 transformed from ... into ...，對照湯淺早期是朝聖路線上的中途停靠點，後來才成為重要釀造中心。way station 指中途站，factory 和 warehouse 缺乏前文支持。'],
    ['閱讀｜核對身分、配方與副產品','C。首段稱 Kakushin 是 Kokoku-ji Temple 的 abbot（住持），選項以 priest 概括。文中說他帶回的是配方，原料包括黃豆、其他穀物與蔬菜，且醬油源自味噌的副產物。'],
    ['閱讀｜以全篇地點作標題','A。全篇介紹位於湯淺的醬油起源、釀造史及歷史街區。寺院、味噌及僧人只各占部分內容，無法涵蓋全文。'],
    ['閱讀｜兩場葬禮的比較','B。開頭明說兩則葬禮報導存在顯著差異，末段也並列對來世的平靜與不安、追念方式與殯葬支出。其餘選項只摘取單方或擴大成比較兩種宗教。'],
    ['閱讀｜人物反應定位','B。訃聞將 Nichols 的死亡描寫為平靜地回到上帝懷抱，葬禮邀請親友追念她的一生。燒紙品是另一則報導的情節，成立基金會的是 Nichols。'],
    ['閱讀｜區分原因與衍生結果','C。第二則報導以殯葬花費高、被看作家族地位的象徵，解釋為何這行業有利可圖。黑道涉入是利益吸引的後續。題文也未指出業者成本很低。'],
    ['閱讀｜反向題與比較軸線','E。兩場葬禮都有哀傷，也都涉及來世信念或尋求安慰。作者對照的是第一場對來世的信心與第二場的不安，因此「對來世態度相似」違反文意。'],
    ['片語｜death and taxes','C。two facts of life 在此指兩件難以避免的事，重點是必然性。A 的 may happen 只表示可能，語氣太弱。作者以此開場，隨即轉入葬禮各有不同的主題。'],
    ['閱讀｜依全篇範圍選標題','A。整篇先談個人化短影音，再談獎賞反應、注意力與兒童使用，A 能涵蓋這些。疫情是背景，文章也沒有訪問平台創辦人。'],
    ['字彙｜gratification 與 satisfaction','C。instant gratification 指立刻得到的滿足，第三段用它對照需要較長時間投入才能獲得回報的活動。hostility 是敵意，estimation 是估計，discernment 是辨識力。'],
    ['閱讀｜推薦演算法的功能','E。第二段說演算法推斷使用者偏好，為「For You」頁面提供個人化內容。文章未把流行歸因於同儕壓力，也沒有說社群程式會延長注意力。'],
    ['閱讀｜作者態度 cautious','B。作者指出過度使用的可能問題，末段保留長期研究尚未得出結論的限定，並轉向使用管理。因此整體是審慎與擔憂，而非樂觀。'],
    ['閱讀｜推論家庭使用管理','D。原文建議家長與孩子協調固定時段，或為年幼孩子設定時間上限，符合共同管理。C 的全面禁止超出原文，A、E 與文內方向相反，B 的眼睛傷害沒有證據。'],
    ['閱讀｜標題涵蓋 AI 和人性','C。兩段合讀，一方面介紹 AI 伴侶 Klara，另一方面藉她的視角探索同理心與人性。D 只涵蓋失控風險，A、B、E 的複製人世界、人類消失或理想國都不符合文章。'],
    ['字彙｜deity','B。deity 指神明。Klara 對太陽懷有深深敬畏，並相信它能幫 Josie 康復。reverence 和這種信念都是上下文線索。'],
    ['閱讀｜以行為推論性格','E。她熱衷觀察學習，對所見事物的理解也特別細緻，因此 perceptive（觀察敏銳）最合適。crude、biased、ferocious 與 dominant 分別偏粗魯、偏見、凶猛與支配。'],
    ['閱讀｜辨認有條件的支持','E。書評寫到 AI 可帶來忠實陪伴，也討論 unchecked technological advances 的風險與倫理界線，因此選應有使用限制。全盤否定、無條件接受或期待它解決全部問題都讀得過頭。'],
    ['閱讀｜辨認反覆出現的主題','A。第二段開頭說 loss、regret 等是石黑一雄先前作品反覆出現的主題，本書也延續它們。B 的「只寫科幻」、C 的「居高臨下」、D 的「AI 終將統治世界」都缺少支持。'],
  ];
  rows.forEach(([topic,explanation],index) => { notes[id(index+1)] = {topic,explanation}; });
  for (const [number,answerNote] of [
    [1,'官方 C 是五個選項中最接近者。subsidize 通常指補貼，endow 常指捐贈基金或資產，兩者用法有差別。'],
    [22,'官方以 C 計分。A 和 C 在句法上均可成立，分別表示每位及多數老師。原句未交代足以排除 A 的人數資訊。'],
    [27,'官方選 D。B 若讀作與 is capable 並列可以成立；若與 crossing 並列就應用 damaging。'],
    [30,'官方以 E 計分。Cambridge 收錄 spend 作名詞，defense spend 可指國防支出，defense spending 在正式書寫較常見。'],
  ]) notes[id(number)].answerNote = answerNote;
  notes[id(1)].reference = ['Cambridge Dictionary：endow','https://dictionary.cambridge.org/dictionary/english/endow'];
  notes[id(30)].reference = ['Cambridge Dictionary：spend 的名詞用法','https://dictionary.cambridge.org/dictionary/english/spend'];
  notes[id(51)] = {
    topic:'英文作文｜透過臨床情境說明醫學倫理',
    reference:['世界醫師會《國際醫學倫理規範》','https://www.wma.net/policies-post/wma-international-code-of-medical-ethics/'],
    explanation:`自評指引
全文至少 200 個英文字。先用自己的話定義 medical ethics，再分別說明它如何影響醫師的判斷與病人的權益。用具體例子說清楚當事人的處境、醫師的行動，以及對病人與醫療關係的影響。原卷作文 20 分，題庫的作答欄供練習和自評。

練習範文
Medical ethics is the set of principles that guides how health professionals make decisions and care for patients. It matters when reasonable people value different outcomes, when a patient is unsure what to do, and when something goes wrong. For doctors, ethical principles guide what they should explain and what responsibilities they must accept. For patients, these principles protect their ability to make decisions about their own bodies and to speak honestly about sensitive concerns.

Consider a patient deciding whether to have an operation that could relieve pain but would require a long recovery. The surgeon should explain the possible benefits, important risks, and alternatives in language the patient understands. The patient may decide that being able to care for a family member during the next few months matters more than having immediate surgery. Taking that preference seriously helps the surgeon and patient choose a plan that fits the patient's circumstances. A signature on a form cannot substitute for that conversation.

Confidentiality is equally important. For example, a patient may tell a doctor about a mental health concern and say that they are worried about their employer finding out. The doctor can listen, explain how health information is protected, and discuss any necessary limits on confidentiality. That conversation can make it easier for the patient to seek help and return for follow-up care.

These examples show why medical ethics belongs in routine care. It gives doctors a way to justify difficult decisions and gives patients good reasons to trust the people caring for them.`,
  };
  for (const [number,other] of [
    [22,'111-義守-英文-019'],
    [25,'114-中國醫-英文-015'],
    [27,'115-高醫-英文-026'],
    [27,'115-私醫-英文-014'],
    [49,'115-高醫-英文-039'],
  ]) {
    for (const [from,to] of [[id(number),other],[other,id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item=>item.id===to)) notes[from].related = [...related,{id:to}];
    }
  }
})();

(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `115-中國醫-英文-${String(number).padStart(3,'0')}`;
  const rows = [
    ['字彙｜無法成立的主張','D。Untenable 形容某個主張站不住腳。計畫聲稱能同時減稅、改善服務與減債，卻沒有面對取捨，這正是社論質疑之處。Indelible 是不可磨滅，inexorable 是無法阻擋，irrevocable 是不可撤回。'],
    ['搭配｜轉移責任','B。Deflect responsibility 指轉移責任或把責任推開。後面說主管曾忽視警告，支持公司試圖撇清的解讀。Deprecate 指表示不贊成，delude 是使人受騙，deride 是嘲弄。'],
    ['字彙｜看似矛盾','C。改革同時改善公共衛生、擴張監控，兩方面並存使評價看似矛盾，符合 paradoxical。Categorical 是斷然的或按類別的，cylindrical 是圓柱形，sabbatical 與休假或學術休假有關。'],
    ['搭配｜權衡風險','A。Weigh competing risks 指評估彼此衝突的風險，例如同時考量手術併發症與延後手術的風險。Freight 涉及貨運，inflate 和 deflate 是膨脹與縮減。'],
    ['字彙｜對道歉誠意的評價','C 是官方答案。Insidious 通常指危害在不易察覺中逐漸發生。若把道歉理解成暗中迴避責任的手段，C 最接近出題方向。原句直接提示的是敷衍或缺乏誠意，perfunctory、insincere 都更自然，但未列為選項。'],
    ['搭配｜硬套理論','B。Shoehorn X into Y 指把 X 硬塞進不合適的 Y。新理論與原框架出自不同歷史情境，正好構成這個搭配的語意。Interfere 和 meddle 常接 with 或 in，reprimand 指斥責。'],
    ['字彙｜挪用概念','A。Appropriate 可作動詞，表示將某物取來為己所用。文中指把生物學概念挪為社會或經濟論述的理由。Accumulate 是累積，coagulate 是凝結，corrugate 是形成波紋。'],
    ['字彙｜摘要與簡述','D。A rundown of past events 指簡短回顧或摘要，作用是讓聽者掌握近況。Runoff 可指逕流或第二輪選舉，runaway 可指逃離的人，running 通常指跑步或運作。'],
    ['慣用語｜從線索推論','B。Put two and two together 意為把現有線索拼湊起來而推知真相。此處史密斯太太由車子不在推知丈夫出門。其餘選項是機率、第三者多餘或十三個的慣用說法。'],
    ['字彙｜可替代性','A。Fungible 指可由同類的其他單位互換。把客戶與員工視為 fungible commodities，意即公司把個體視為可以互相替代。Filtered 是經過篩選的，empirical 是以觀察或實證為基礎的，verbose 指話多冗長。'],
    ['克漏字｜平行條件','A。句子先說「若把復原力當固定能力」會有何結果，分號後用 if 再提出「若視為一種過程」的結果。Unless 會改成「除非」，wherever 表地點或情境，because 引出原因。'],
    ['克漏字｜損害認知功能','D。Impair 表示削弱功能，可以同時支配注意力、記憶與情緒調節。Impose 是施加，implicate 是牽涉，implement 是落實計畫。'],
    ['克漏字｜讓步子句','B。Even though 引出自評量表的限制。研究仍請受試者自評，儘管他們的答案可能受到文化對「顯得堅強」的期待影響。So that 表目的，provided that 表條件，as if 表彷彿。'],
    ['克漏字｜按情境調整','C。Tailor X to Y 指依 Y 量身調整 X。文章強調策略要配合特定壓力源及資源。Dismiss 是不予理會，erode 是削弱，subordinate X to Y 指使 X 居於 Y 之下。'],
    ['克漏字｜兩種定義的取捨','A。Rather than 連結兩種復原力觀點，作者採取個人與環境交互影響的解釋。As well as 會使兩種描述都成立，insofar as 表「就……而言」，because of 表原因。'],
    ['克漏字｜表面呈現','C。Ostensibly 指表面看來或按公開說法。句中先說穀片標榜補充維生素，後面用 but 提醒整體營養還受糖、纖維及飲食取代效應影響。Arbitrarily 是任意地，perilously 是危險地，reluctantly 是不情願地。'],
    ['克漏字｜對照觀點','D。Whereas 引出單品營養標籤與長期飲食型態的對照。Because 會把兩者寫成因果，unless 提供例外條件，as well as 在這裡無法引導完整對照子句。'],
    ['克漏字｜引發反應','A。Elicit a response 是「引發反應」。纖維結構改變細菌接觸纖維的方式，因而可能引發不同反應。Extract 是萃取，exempt 是豁免，execrate 是強烈咒罵。'],
    ['克漏字｜兩種政策用途','D。Instead of 對照食品強化的兩種用途。作者支持針對缺乏問題使用，並反對將其當成替營養不均衡產品背書的理由。兩個 as 片語也維持平行。'],
    ['克漏字｜加速不良趨勢','B。原句警告忽視兩種用途的區別可能使原本有害的飲食轉變加速。Attenuate 是減弱，authenticate 是驗證真偽，abrogate 是廢除法規或協議。'],
    ['克漏字｜digital natives','C。Digital natives 指熟悉、長於數位環境的人，和文中以社群平台建立影響力的描述相符。Foreigner 也有單複數不合，humanists 與 outlanders 的意思不符。'],
    ['克漏字｜be rooted in','B。Be rooted in 表示源於或植基於。主詞是單數 influence，需用 is rooted。Rooted 單獨缺少有限動詞，root 與單數主詞不一致，has rooted 不是本句所需搭配。'],
    ['克漏字｜介系詞引出對照','D。Unlike influencers 引出對照對象，主句接 KOLs 的做法。Unless 要引導條件子句，similar 常接 to，in addition 若接名詞通常需要 to。'],
    ['克漏字｜複合形容詞','A。Time-intensive 指需要花費許多時間。經營社群品牌需持續製作內容，能解釋為何已有本業的人減少投入。Light、sound、space 都無法描述本文指出的負擔。'],
    ['克漏字｜優先順序','D。Prioritize X over Y 指優先考慮 X。此處比較個人推薦與傳統廣告，over 才能明確標出較不優先的項目。'],
    ['克漏字｜主詞與動詞一致','A。句子的中心主詞是複數 accounts，動詞用 offer。Based on extensive interviews 是修飾語，其中的職稱也只是同位說明。Offer 的主動語態符合「報導提供觀察角度」。'],
    ['克漏字｜反覆易變','D。Volatility 表示不穩定、變動大，承接上句的 changeable 並解釋工作人員何以常需介入。Stability 是穩定，credibility 是可信度，durability 是耐久性。'],
    ['克漏字｜兩類之間的區分','B。A dichotomy between X and Y 表示兩類之間的分立或對比。文中將意識形態色彩濃厚的人與策略導向的人分為兩類。Frequency 是頻率，paradigm 是典範，validation 是驗證。'],
    ['克漏字｜從一個議題延伸','C。Beyond interpersonal conflicts 意為「除了人際衝突之外」，後文接論述的證據標準。Therefore 和 moreover 是句子連接副詞，在此無法直接帶出 interpersonal conflicts 作受詞。'],
    ['克漏字｜改變方向','B。A shift toward X 指轉向 X，此處的 X 是文中所描述的一類策略。Toward 具方向意義，with、off、on 都無法以同一結構表出所需方向。'],
    ['閱讀｜神話與現代科技的類比','B 最接近第 2 段的對應。段落把雕刻家對作品優越性的信念，類比成現代人以為演算法能提供完美且可控制的答案。作者稱這種信念危險，B 的寫法容易被誤讀為作者也認為人造物更優越。其餘選項所述的博物館、古代程式框架與 AI 愛上創造者均無文據。'],
    ['閱讀｜Leto 與流離失所','D。第 3 段說現代小說家用 Leto 被迫四處流浪的故事，探討難民的流亡與無家可歸。A、B、C 分別添加了法律用途、現代動盪的肇因及唯一例外等原文未提出的主張。'],
    ['閱讀｜人物形象的重解','C。文章把 Medusa 的現代重解描述為性暴力倖存者的象徵，扭轉從前只把她當作怪物的視角。C 的 heroic 比原文更強，但抓到觀點轉變。文章未說必須去除蛇髮，也未把此神話連到社群媒體。'],
    ['閱讀｜排除未提及的例子','A。文章用 Narcissus 連結社群自我行銷，以 Pygmalion 連結自主技術的不可控後果，以 Leto 連結流離失所。文中提到生態危機，沒有討論發現新物種。'],
    ['閱讀｜統整全文主旨','C。全文以神話可重解為主軸，舉科技、性別、難民及氣候等現代問題說明。A、D 只抓到個別例子或主題。B 認為作品已失去當代意義，與全文立意相反。'],
    ['閱讀｜隱喻對責任歸屬的影響','D。第 2 段說把 AI 比作工具時，容易把後果全歸給使用者，忽略系統本身如何塑造判斷。A 與「工具的道德中立」相反，B、C 則轉向原段落未談的勞動或硬體問題。'],
    ['閱讀｜研究例子的論證功能','A。作者引用犯罪隱喻研究，說明同一問題用不同意象描述時，人們偏好的解決方式可能改變，即使自認是依統計做決策。文章以此作為討論 AI 隱喻的類比。原研究的詞是 virus，題文改寫為 plague。'],
    ['閱讀｜第二層隱性課程','B。第 3 段所說的隱性課程，是 AI 透過組織說明與展示思考路徑，間接影響學習者如何理解問題。文中沒有描述公司秘密課綱、正式專門課程或學生之間的非正式互動。'],
    ['閱讀｜辨識未提出的後果','C。第 3 段討論把 AI 擬人化後，責任可能被推給「失控」的系統，制度與公司選擇也較易被忽略。A、B、D 對應這些現象。「善用 AI 是成功關鍵」沒有出現在這段論述。'],
    ['閱讀｜術語與驗證','B。第 4 段指出以 predictive text failure 描述錯誤，有助把結果驗證視為必要步驟。讀者需主動判讀與核實輸出。A 強調人格化，C、D 則取消原文所要求的語言或技術辨識。'],
    ['閱讀｜可歸因癌症負擔的主旨','D。本文說明如何估計不同地區、性別及癌別可歸因於可改變風險的新增癌症，再據此找出預防優先事項。化療成效、診斷影像與遺傳因素都不是這篇文章的主軸。'],
    ['閱讀｜人口可歸因分率','A 最接近。人口可歸因分率（PAF）是依暴露比例及相對風險，估算在因果假設成立、且移除該暴露的情境下可避免的病例比例。若要估病例數，才把分率乘上對應的病例總數。'],
    ['閱讀｜指示詞與前文範圍','C。Such contrasts 指前面列出的地區差異，例如男性可歸因比例從拉丁美洲及加勒比地區約 28.1%，到東亞約 57.2%。這些是地區的負擔差異，沒有比較不同年代或統計模型。'],
    ['閱讀｜文章資訊與原研究的差別','C 是官方答案。文章用約 2012 年暴露估計 2022 年病例，用意是反映癌症形成的時間落差，並未比較不同年代的 PAF。A 所述女性在多數國家以感染居首，題文也未明說。B 的因果假設及 D 的全球吸菸比例都有文本支持。'],
    ['閱讀｜由研究支持的政策','B。文章把吸菸和感染列為主要可改變負擔，結論支持菸害防制及感染預防。職業安全、篩檢及酒精減害也有意義，但原文沒有把它們指定為唯一主軸、替代減少暴露的工具或限定在高收入地區。'],
    ['閱讀｜比較兩種運動方案','A。題文的 HIIT 用四輪高強度與低強度恢復交替，MICT 則維持穩定的中等強度。文中列出的總時間分別為 28 及 35 分鐘。B 把長短顛倒，C 加入了正式飲食管控，D 把 HIIT 的操作放進 MICT。'],
    ['閱讀｜血脂異常的定義','B。第三段將 dyslipidemia 解釋為血脂組合異常，並列出總膽固醇、三酸甘油脂、LDL-C 與 HDL-C。其餘選項分別涉及主觀用力程度、肌力及運動後耗氧。'],
    ['閱讀｜體脂與亞組結果','C。題文指出 HIIT 組體脂百分比降幅較大，其中女性 HIIT 亞組的相對降幅最大。A、D 所稱的正式飲食回顧及無運動對照組剛好屬研究缺少的設計。B 的體脂結果方向顛倒。'],
    ['閱讀｜區分已測與未測結果','D。血液指標一段列出血脂、ALT 及尿酸，未列空腹血糖及胰島素敏感性。A 的估計耗氧、B 的前後兩段成效差異、C 的心率和自覺用力程度都有相應敘述。'],
    ['閱讀｜改善後與正常範圍','C。原文說腰臀比雖改善，八週後仍高於所引用的亞洲參考值。A 的訓練頻率和時段、B 的能量支出估計、D 的對照組與飲食紀錄限制都能在文章中定位。']
  ];
  for (const [index,[topic,explanation]] of rows.entries()) {
    Object.assign(notes[id(index+1)] ??= {},{topic,explanation});
  }
  notes[id(5)].answerNote = '官方按 C 計分。依句意，perfunctory 或 insincere 更自然，兩者均未列於原卷。';
  notes[id(31)].answerNote = '官方按 B 計分。本文把優越性與可控性描述為人物或社會的信念，並指出這種信念可能帶來風險。';
  notes[id(44)].answerNote = '官方按 C 計分。以題文限定的範圍判讀，A 的「多數國家的女性」也未明說。';
  notes[id(5)].reference = ['Cambridge Dictionary 的 insidious 詞條','https://dictionary.cambridge.org/dictionary/english/insidious'];
  notes[id(37)].reference = ['Thibodeau 與 Boroditsky 的隱喻實驗','https://doi.org/10.1371/journal.pone.0016782'];
  for (let number=41; number<=45; number++) notes[id(number)].reference =
    ['2022 年全球癌症可歸因負擔研究','https://pubmed.ncbi.nlm.nih.gov/41634393/'];
  for (let number=46; number<=50; number++) notes[id(number)].reference =
    ['大學生 HIIT 與 MICT 比較研究','https://pubmed.ncbi.nlm.nih.gov/39019997/'];
  for (const [number,other] of [
    [13,'114-中興-英文-013'],[17,'114-中興-英文-016'],[19,id(15)],
    [36,'114-中興-英文-040'],[42,'114-中國醫-英文-041'],[47,'115-中興-英文-007'],
    [49,id(50)],[50,'114-中國醫-英文-046']
  ]) {
    const here = id(number);
    (notes[here].related ??= []).push({id:other});
    ((notes[other] ??= {}).related ??= []).push({id:here});
  }
})();

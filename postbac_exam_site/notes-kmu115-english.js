(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `115-高醫-英文-${String(number).padStart(3,'0')}`;
  const rows = [
    ['字彙｜撤銷法院判決','C。Quash a conviction 指由有權機關撤銷定罪，原句的 was freed 是結果線索。Overturned 最接近。Postponed 是延期，reaffirmed 是重申或維持，cosseted 是過度呵護。'],
    ['字彙｜全面而徹底','A。Exhaustive 形容涵蓋全面、力求無遺漏，comprehensive 最接近。Fragmented 指零碎，partial 指局部，selective 指有所取捨，tentative 指暫定。'],
    ['字彙｜悼念聚會','C。Vigil 在此是為亡者守夜或舉行悼念活動，observance 可指有儀式性質的紀念活動。Reverence 是敬重的感情，並未具體指這場儀式。'],
    ['字彙｜減輕衝擊','B。Mitigate 和 alleviate 都可表示降低衝擊或嚴重程度。Aggravate 和 exacerbate 都表示使情況更嚴重，perpetuate 則是讓問題延續。'],
    ['字彙｜持續追求','E。Persistent 與 tenacious 都可形容不輕易放棄的追求。Capricious 是反覆無常，congenial 是合得來或令人愉快，ephemeral 是短暫，superficial 是表面的。'],
    ['字彙｜不利與反對','C 最接近。Adverse 在 adverse opinions 指不利或持反對立場的評價。Harmful 偏向「會造成傷害」，與 adverse 的不利語意有交集，但在此若有 unfavorable 或 critical 會更精準。Unequivocal 只說態度明確。'],
    ['字彙｜國際制裁','C。Sanctions against a country 指針對一國的制裁，常以貿易、金融等限制施行。Resolution 是決議，可能提出制裁，但與制裁措施不同。Sanitations 和 syndromes 分別涉及衛生與症候群。'],
    ['字彙｜逐步侵占','D。Encroachment upon 指逐漸侵入別人的空間或權益，infringement 是侵害。工廠逐步進入住宅區就是此處語境。Deployment 指部署，resentment 指怨恨。'],
    ['字彙｜頑強不合作','D。Recalcitrant 所指的是頑抗、難以使其合作，intractable 表難以勸服或處理。其餘選項則有順從、迎合、恭敬或屈從的語意。談判因此停滯也支持 D。'],
    ['字彙｜失去活力','C 是官方答案。若著眼於瀕臨衰敗的處境，precarious 有不穩、危險的含意。不過 moribund 在經濟語境主要指停滯或缺乏活力，與 D 的 torpid 更接近，breathe life into 也直接提示重振活力。'],
    ['字彙｜手部靈巧','C。Dexterous 指動作靈巧、操作精準，符合心臟外科手術。Clumsy 是笨拙，lethargic 是倦怠，cavalier 與 negligent 分別帶有輕率、不盡責之意。'],
    ['字彙｜過度自我關注','D。Narcissistic 可形容過度以自我為中心，解釋後半句為何難以理解別人的觀點。Benevolent 是仁慈，conscientious 是認真盡責，interfering 是愛干涉。'],
    ['搭配｜對前景樂觀','C。Sanguine about 表示對某種前景抱持樂觀。Despite 提示即使他沒有做出值得得獎的事，仍看好機會。Tenuous 可形容關係或理由薄弱，ubiquitous 是無所不在。'],
    ['字彙｜鎮靜藥物','D。Sedative 意為鎮靜劑，和後文 able to calm down 呼應。Analgesic 主要指止痛藥，antibiotic 是抗生素，antidepressant 是抗憂鬱藥，stimulant 是興奮劑。本題依用字情境選答。'],
    ['字彙｜為景觀增色','B。Grace 作動詞可指以出現增添美感，gracing the sky 描寫滿月點綴天空。Gauge 是估量，grasp 是抓住或理解，gratify 是使滿足，grieve 是悲傷。'],
    ['搭配｜使樂趣減弱','A。Dampen enjoyment 指降低樂趣，可用於煙霧破壞體驗的情境。Dazzle 表使目眩或驚豔，decelerate 是減速，defile 是玷污，delegate 是委派。'],
    ['字彙｜診斷與預後','D。Prognosis 指未來可能的病程或結果，也可延伸指事情的前景。Diagnosis 辨認現有病況或問題。Intervention 是介入，prescription 是處方，symptom 是症狀。'],
    ['字彙｜拮据','B。Impecunious 表示手頭沒錢，與難以支付基本生活開銷相符。Egregious 是極糟的，meticulous 是細心，ostentatious 是炫耀，superfluous 是多餘。'],
    ['字彙｜浮誇的承諾','C。Grandiose 形容規模或口氣浮誇，常暗示不切實際。句中選民已懷疑且幻滅，最符合此負面評價。Compelling 是有說服力，judicious 是審慎，pragmatic 是務實。'],
    ['字彙｜老生常談','A。Hackneyed 指因過度使用而陳腐，與議題反覆討論相呼應。Interdicted 是被禁止，laminated 是分層貼合，proclaimed 是公開宣布，scorched 是燒焦。'],
    ['文法｜分詞修飾與複數述語','B。Surrounding 修飾 circumstances and unanswered questions，等同 that surround。主句真正的動詞是 have inspired，因 A and B 組合構成複數主詞，不能用 has。'],
    ['文法｜進行中的被動','B。邊聽姑媽說話，邊覺得自己像正在被校長責備的男孩。Being told off 表進行中的被動。E 的 having been told off 表較早已完成的責備，與此同時情境較不合。'],
    ['文法｜否定副詞置首倒裝','A。Rarely before 放在句首時，助動詞 has 移到主詞 such a sharp decline 前，再接 been observed。主詞中心詞 decline 是單數，故用 has。'],
    ['文法｜介系詞加關係代名詞','D。片語 be awarded the Nobel Prize for X 中的 X 是 discovery。改作非限定關係子句時用 for which。介系詞前置後不能接 that，what 也不接有明示先行詞的關係子句。'],
    ['文法｜命令假設語氣','B。It is imperative that 引出強烈要求。從屬子句用動詞原形 submit，即使主詞 every applicant 為單數。D、E 沒有能擔任從屬子句述語的有限動詞。'],
    ['文法｜縮減被動關係子句','E。句中要說「被調查的國家和地區」，survey 應改成過去分詞 surveyed，等同 that were surveyed。London-based 作前置修飾語，visa-free 則描述旅行不需簽證。'],
    ['文法｜時間子句需完整的被動述語','D。After 接完整時間子句時，主詞是 a 37-year-old woman，中間的人名是同位語。應接 was shot 補足被動語態的述語。只放 shot，若讀成主動，會與 by an … agent 的施事者衝突。'],
    ['文法｜insist 的命令用法','C。此處 insisted 指醫師要求立即轉入加護病房，that 子句宜用 be transferred。若 insisted 表示堅稱某事曾發生，才可用 was transferred。本句的病情惡化與不得延遲支持命令語意。'],
    ['文法｜as if 引出假想情況','B。應改為 act as if she was Picasso（也可用 were），表示假裝情況如同她是畢卡索。Act as 本身可接角色名詞，例如 act as a guide，但此處後接 she was Picasso 這個完整子句。'],
    ['文法｜all 作先行詞','D。正式考題常用 all that was left 或 everything that was left，表示「所有剩下的錢」。原句 D 中的 which 改為 that 符合這項用法。A、B 均提供合理的關係子句，C 是 pay 的受詞。'],
    ['閱讀｜解剖圖背後的倫理','A。首段從圖譜的科學和藝術價值轉向遺體取得中的剝削及權力落差。後面的展覽、名畫、收藏者與盜墓都是這個倫理問題的例子。'],
    ['閱讀｜繪畫例子的用途','E。Rembrandt 的畫在第二段用來具體說明，被處決者的遺體曾被用於解剖和描繪。段落重點在遺體的來源與其缺乏決定權，沒有分析畫技或評論寫實程度。'],
    ['閱讀｜收藏者和被描繪者的階層','D。第三段說豪華圖譜由富有收藏者擁有，在社會地位上與被描繪者相距甚遠。精緻印刷使書籍也能被陳列，故「僅當成科學工具」並不合段意。'],
    ['閱讀｜遺體供應與黑市','C。末段建立因果順序，處決減少使可供解剖的遺體變少，於是盜墓者偷取遺體賣給醫學院。印刷進步是前一段談書籍外觀的背景。'],
    ['閱讀｜末句所含的倫理追問','E。末句問有哪些人的遺體促成醫學知識，以及誰付出代價，延續前文的階層差異與缺乏同意的問題。文章未主張全面禁止展示，也未說醫學成就可正當化所有行為。'],
    ['閱讀｜景點多但遊客少','B。首段列出森林、茶園與海灘，接著以 yet 及較低的訪客數形成對照。文中沒有提供十年遊客趨勢，也未說商務旅客或豪華度假村占主流。'],
    ['語境字義｜boasts','C。主詞 It 指孟加拉，後面列出它擁有的景致。Boasts 在此意為「擁有值得一提的特色」，最接近 features。Fantasizes 是幻想，formulates 是形成或制訂。'],
    ['閱讀｜整體主題與細節','E。文章說明孟加拉雖有吸引力，仍因既有印象及安全等因素迎來較少旅客。A 的 declining 暗示已證明訪客數隨時間下降，原文只交代相對鄰國較少。其餘選項只談局部或加入未提的主題。'],
    ['閱讀｜正向但審慎的語氣','A。文中展望觀光可帶來工作與新機會，同時承認安全及政治不穩定。Nevertheless 後仍描寫對冒險旅客的吸引力，兩種訊息合成 optimistic yet cautious。'],
    ['閱讀｜受眾與旅遊風格','A。Off-the-beaten-track experiences 及結尾離開傳統路線的探險者，直接指向想探索自然和文化的冒險旅客。城市街區、美食或工藝可以吸引部分讀者，但範圍較原文定位窄。'],
    ['閱讀｜飲食指引的修訂與爭議','A。全文依序交代改版、專家回應、程序爭議與建議內容的矛盾，A 可涵蓋四段。食品金字塔、兒童飲食和信任都只是個別主題。'],
    ['閱讀｜倒置飲食金字塔','E。首段明說由餐盤改為倒置金字塔，蛋白質、乳品和健康脂肪的位置較醒目，穀類位於窄端。其餘選項與題文所述的層級不符。'],
    ['語境字義｜逐漸侵蝕','E。Erode public confidence 指使公眾信心逐步減弱，與專家擔心過度宣稱創新的語境相符。D 說逐漸強化，方向恰好相反。'],
    ['閱讀｜帶保留的整體評價','A。第二段承認部分核心建議延續既有方向，末段指出內容有矛盾及證據不足之處。B、C、E 是超出本文的絕對判斷，D 把圖像形式當成作者最重視的科學成就。'],
    ['閱讀｜從專家批評推論建議','C。文章批評缺少公開評論、部分建議缺乏足夠證據，以及與既有標準有張力。透明程序及證據導向可同時回應這些問題。A、B、D 的做法反而偏離專家憂慮，E 則將批評過度延伸。'],
    ['語境字義｜調整既有架構','B。Recalibrate 在此是調整既有制度的參數，例如免稅額與扣除額。第一段也明說保留底層結構，故可排除廢除、另立稅源或把制度改為單一稅率。'],
    ['閱讀｜合計門檻的作用','B。第二段說多項免稅額與扣除額加總後，開始負擔稅款的門檻提高。因此在文章的例子中，部分家庭可能不用繳稅。這段重點是合計效果。'],
    ['閱讀｜區分抵減與申報','E。第三段區分可能用已付稅額抵減與仍有所得申報義務。題目問作者對兩者關係的論點，作答須保留文中這項區別。A 至 D 都沒有保留這層關係。'],
    ['閱讀｜對數位查詢的態度','A。作者承認數位平台方便，又特別提醒資料涵蓋不完整。這是認可其用途但保留限制的態度，和全面信賴或全面否定都不符。'],
    ['閱讀｜由末段對比作推論','D。末段最後一句並列政策較寬鬆與仍須完整揭露，支援「減輕稅負並未改變依法申報的責任」的推論。文章未表示罰則減輕，也未說可以完全依賴平台。']
  ];
  for (const [index,[topic,explanation]] of rows.entries()) {
    Object.assign(notes[id(index+1)] ??= {},{topic,explanation});
  }
  notes[id(6)].answerNote = '官方按 C 計分。此處 adverse opinions 更直接指不利或反對的意見，harmful 為選項中最接近者。';
  notes[id(10)].answerNote = '官方按 C 計分。依句中的經濟語境和字典釋義，D（torpid）也成立，且更直接對應失去活力。';
  notes[id(10)].reference = ['Cambridge Dictionary 的 moribund 詞條','https://dictionary.cambridge.org/dictionary/english/moribund'];
  notes[id(28)].answerNote = '官方按 C 計分。依醫師要求立即轉入加護病房的語境，was 應改為 be。若 insisted 用於堅稱既成事實，過去式可成立。';
  notes[id(31)].reference = ['Thackray 醫學博物館展覽檔案','https://thackraymuseum.co.uk/news-article/exhibition-archive-beneath-the-sheets/'];
  notes[id(42)].reference = ['美國 2025–2030 飲食指引原文','https://www.realfood.gov/documents/DGA.pdf'];
  notes[id(25)].related = [{id:id(28)},{id:'114-中興-英文-011'}];
  notes[id(28)].related = [{id:id(25)},{id:'114-中興-英文-011'}];
})();

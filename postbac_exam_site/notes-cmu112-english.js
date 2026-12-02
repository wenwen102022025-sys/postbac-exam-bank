(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '112-中國醫-英文-' + String(number).padStart(3,'0');
  const rows = [
    ['片語｜crack down on','C。警方因暴力犯罪增加而採取更嚴格的執法措施，符合 crack down on（嚴加打擊、取締）。touch down 指著陸，turn down 指拒絕或調低，run down 可指撞倒、貶低或耗盡。'],
    ['字彙｜herculean task','D。Emily 忍著噁心、勉力走向浴室，情境需要形容任務極為艱難。herculean 源自赫拉克勒斯，指需要極大努力的。harmonious 是和諧的，hieratic 與祭司或僧侶書體有關，heterogeneous 是異質的。'],
    ['字彙｜delinquent 帳款','B。delinquent 用於帳款表示逾期，用於客戶可指未按期繳費。停電處分跟欠費相符。declarative 是陳述性的，decorous 是得體的，derivative 是衍生的。'],
    ['慣用語｜hear on the grapevine','A。on the grapevine 指透過非正式的消息管道得知。兩家公司洽談合併的消息是聽來的；skyline 是天際線，trophy 是獎盃，kernel 是核心或穀粒。'],
    ['字彙｜chicanery 詭計','B。題幹以 mischievous、變形和干預其他神祇計畫來描述洛基，符合 chicanery（以詭計欺瞞）。avarice 是貪婪，apathy 是冷漠，diffidence 是缺乏自信。'],
    ['字彙｜congenial to','C。congenial to us 指與我們的價值或需求相合，符合希望促成某種世界的語意。regnant 指在位或盛行，eligible 指符合資格，nongermane 指不相關。'],
    ['字彙｜disillusioning 與理想幻滅','A。下文的 sympathetic 對應 humanizing，wary of their motives 則說明看見缺點後對其動機更警惕、原有好印象被打破，故選 disillusioning。humbling 側重使人謙卑，emboldening 是鼓舞，disdaining 是鄙視。'],
    ['商務字彙｜leverage 技術或資源','C。句子想藉科技放大工作的成效，leverage 可指善用資源以發揮更大作用。regulate 是管制，gulp 是吞嚥，retrocede 是退還或割回。'],
    ['字彙｜swallow 的商業比喻','D。描述公司先併購另一家，swallow 可比喻整個吸收對方。denigrate 是貶低，inhale 是吸氣，engrail 指在邊緣做出凹齒。'],
    ['字彙｜patronizing 的語氣','A。商務信可以簡明，但不宜簡化過度或帶居高臨下的語氣。patronizing 指態度上把對方當成較不懂的人。palpable 是可感知的，panoptic 是一覽無遺的，panoramic 是全景的。'],
    ['文法｜過去反事實條件句','D。條件 if Napoleon had not invaded 是與過去事實相反的假設，主句以 would have＋過去分詞說明假設的過去結果。would conquer 通常表示條件成立後的非過去結果，和時間不合。'],
    ['文法｜not only … but also 的平行結構','D。not only to diagnose 與 but also to determine 各接一個不定詞。A、B 換成 V-ing 會破壞平行，C 的 but determine 和前面已有的 to diagnose 不如 D 對稱。這題考句法，百分比是原卷給的背景。'],
    ['文法｜條件句與並列動詞','A。if 子句用現在式被動 is heated，主句可用 will＋原形表示結果。單一 will 同時管 boil 和 escape。C 的 it boils 後應並列 escapes 才合主詞一致；題目的沸點採一般大氣壓情境。'],
    ['文法｜間接問句的陳述語序','B。嵌在 know 後的問句保持主詞在動詞前：what＋the cause＋is。A 是獨立問句 What is the cause? 的倒裝語序。D 的 that 子句結尾少了補語。'],
    ['文法｜there are 與關係子句','C。In a suspension bridge 是句首介系詞片語，主句用 there are two towers；緊接的 that carry 修飾複數 towers。A 的 on it 隔在 towers 和關係子句之間，也沒有理由用過去式。'],
    ['片語｜speed up','C。speed up 表「加快」。could be speeded up 是情態動詞加被動，說程序可早點完成。along 偏向沿某方向推動，through 偏向迅速通過某一流程。'],
    ['慣用語｜take someone by storm','D。take an audience by storm 指迅速贏得觀眾的熱烈歡迎。比較、魅力、解剖不與 take someone by 組成有此意義的成語。'],
    ['商務字彙｜brick-and-mortar','A。brick-and-mortar 指有實體店面或實際據點，和開網站的 dotcom 業務相對。plaster of Paris 是熟石膏，set in stone 指難以修改，rock-solid 是牢靠的。'],
    ['片語｜pass up a chance','C。後文答應參加旅行，意思是不願錯過這個機會。pass up 指放棄可把握的機會，draw up 可指起草，take up 可指開始從事，set up 指設立。'],
    ['片語與語態｜be held up','B。hold up 在這裡指耽擱，申請受郵政罷工耽擱應寫 was held up by the postal strike。原卷的 holding 照錄，依官方選 B。hold on 是等候，hold off 常指先推遲行動。'],
    ['克漏字｜ubiquitous','B。文意說彈性制度普遍、數位通訊隨處可用，ubiquitous 指無所不在的。horrendous 是駭人的，filterable 是可過濾的，retrospective 是回顧性的。'],
    ['克漏字｜however 插入語','A。前段談新工作型態的優勢，後段改談對初入職場者的隱憂。however 可在兩逗號之間當轉折副詞。although 和 since 引介從屬子句，不能直接替換。'],
    ['克漏字｜workplace intangibles','D。冒號後舉非正式觀察及聊天為例，這些對工作文化有影響但難以量化，所以是 intangibles。其餘選項的詞根分別關於難以忍受、不易受影響、難以滿足。'],
    ['克漏字｜miss out on','C。miss out on＋名詞或 V-ing 表錯失機會、未能享有。此處是遠端新人錯過理解職場線索的機會，on 後接 picking up。'],
    ['克漏字｜face-to-face settings','C。到同事桌邊或在辦公室廚房隨口交談，都屬面對面的互動。door-to-door 指逐戶，hand-to-hand 常指近身或直接交接，back-to-back 指連續或背靠背。'],
    ['克漏字｜distinguish A from B','A。distinguish A from B 是區分 A 和 B。前後是 reality 與 a simulation of reality，對應無法把現實與模擬分開。'],
    ['克漏字｜condition in which','A。which 指前面的 condition。in which what is real and what is fiction are blended 可改寫為兩者在該情況內混合。of、to、from 跟此處的情境關係不符。'],
    ['克漏字｜physical 與 virtual','C。physical reality 對應虛擬現實 virtual reality，接著又以人類智慧與人工智慧形成另一組對照。normal、factual、intellectual 都未表模擬空間。'],
    ['克漏字｜go further than','B。後文說還涉及創造沒有真實指涉的符號，意義超出單純混淆現實與符號。go further than＋V-ing 表超出某事的範圍。on top of 雖可表添加，但不與此處 go 組成同義結構。'],
    ['克漏字｜signifier 能指','D。前面的 symbol 配合後面的 represent，指向能代表某種意義的符號或形式，即 signifier。sojourn 是暫住，setback 是挫折，signature 是簽名或鮮明標誌，符號學術語以 signifier 最準確。'],
    ['克漏字｜shortage of','D。後文說望遠鏡設備有限、書籍少，前面的圖表與星表也欠缺。shortage of 指短缺，shortlist 指入選名單，shorthand 是速記，shortstop 是棒球游擊手。'],
    ['克漏字｜facilitate 分析','A。主詞是計算器與電腦，前面用 have revolutionized，and 後可省略重複的 have，接 facilitated，意為也讓分析與發表更容易。minimized 指縮到最小，embellished 是修飾，upheld 是維護。'],
    ['克漏字｜golden age','B。golden age 是興盛時期。前句先說觀測工具進步，本句說看似到了業餘天文的黃金時代，接著才轉折談到觀測環境的損失。'],
    ['克漏字｜be plagued by','B。飛機凝結尾跡妨礙日間與夜間觀測，所以天空飽受其困擾。be plagued by 指持續受某事困擾，flattered 是受奉承，confiscated 是遭沒收，extrapolated 是由已知資料外推。'],
    ['克漏字｜persist for hours','D。尾跡能存留數小時再散布成雲，persist 是持續存在。proceed 指繼續進行某事，pursue 指追求或追趕，peculate 指侵吞委託保管的資金。'],
    ['克漏字｜division of labor','A。division of labor 是分工，和專業管理、規則及協作並列，說明官僚制度如何組織不同專長。distinction 是區別，divergence 是分歧，detachment 是分離或超然。'],
    ['克漏字｜toward a common end','A。end 這裡是目的，toward a common end 指朝向共同目標。finish、culmination、termination 主要指結束、頂點或終止，與專家協作的目的不合。'],
    ['克漏字｜spread to','B。官僚體制原用於政府，之後擴展到大型企業及組織。spread 的過去分詞仍是 spread，has spread to 正好表示這種擴散。carried 在此缺受詞或被動助動詞。'],
    ['克漏字｜launch a study','D。launch the systematic study 指開啟系統性研究。sprang 不能以研究作這個意思的直接受詞，fired 多為開火或解僱，opened 較常搭配 inquiry、investigation 等，在本句 launched 最自然。'],
    ['克漏字｜hold something dear','B。hold the basic liberties dear 指珍視基本自由，held 是配合 saw 的過去式。lured 是引誘，knew 是知道，fell 不能在此接人的自由作直接受詞。'],
    ['閱讀字彙｜zeitgeist 時代精神','D。第一段把 zeitgeist 和 the times 並列，指一個時代的普遍情緒、價值與氛圍，最接近 spirit。premise 是前提，temperance 是節制，sequel 是續集或後續。'],
    ['閱讀｜年度代表詞與出處','B。牛津在 2022 年選出 goblin mode，約 93% 的票投給它。文章末段把 gaslighting 歸於 Merriam-Webster，故 B 誤將另一部字典的選詞歸給牛津。'],
    ['閱讀｜反向核對詞義','B。原文定義明言 rejects social norms or expectations，B 的 accepting 顛倒原意。A 合於詞義，C 合於文章描述的疲憊感，D 合於最早可追溯至 2009 年的敘述。'],
    ['閱讀｜假標題與真實澄清','A。文章指出推文引用的是一則捏造的標題，假借 Julia Fox 談戀情來使用這個詞。她之後澄清自己從未使用該詞。A 應限於假標題的說法，不能據此否定兩人曾有短暫戀情。'],
    ['閱讀｜辨認入選與得獎','C。Collins 選了 permacrisis，描述長時間的不安定。metaverse 和 #IStandWith 是牛津同年的其他候選，cottage-core 只用來作審美風格對照。'],
    ['研究閱讀｜有盲法與缺盲法的差別','C。題文列出的疑慮是 lack of blinding，C 卻說兩組治療有做盲法而造成偏差，正好把方向顛倒。樣本異質、療程不一、長期經濟效果仍待研究，都是文章指出的限制或未決問題。'],
    ['研究閱讀｜組合介入與支出','D。文章直接說明合併介入組使用較少非標準治療及藥物。原文提到直接非醫療成本和自付費用，但未在題文證實間接成本或治療時間隨之減少。C 也將 non-standard 反讀成 standard。'],
    ['研究閱讀｜測量工具、分組與追蹤','A。文章說使用不同評估方式，包含自陳問卷。203 人分兩組且各組均做語言治療，只有介入組加頭皮針。四週是介入期，原研究還在基線、療程結束和 12 週追蹤時收集結果。'],
    ['閱讀｜找出作者提出的改善措施','C。末段說需要為民眾、社區醫師及政府機構提供標準化教育和訓練，提升對效益和成本效益的認識。服務與人力不足則是前一句指出的推行障礙。'],
    ['研究閱讀｜成本效益與可近性','D。官方選 D，因為只有這個選項保留文中的成本效益敘述。研究比較的是頭皮針加語言治療與單做語言治療，並非單做頭皮針。題文還指出人力與服務不足會限制實際推行，沒有證明可近性較高。'],
  ];
  rows.forEach(([topic,explanation],i)=>{ notes[id(i+1)] = {topic,explanation}; });
  for (const [number,answerNote] of [
    [20,'第 3 頁原卷確實印成 was holding。官方 B 對應片語 hold up，完整被動句應用 was held up。'],
    [44,'官方選 A，依文意是指關於戀情的推文標題造假。'],
    [46,'官方選 C。題文說缺乏盲法，選項反而寫有盲法。D 指長期經濟效果仍待研究。'],
    [48,'題文稱 Liu 等人研究來自臺灣。原始論文列出福建中醫藥大學的作者機構，這項差異不影響官方選 A。'],
    [50,'官方選 D。原研究比較合併治療與單做語言治療的成本效益，「more accessible」並未獲得證實。'],
  ]) notes[id(number)].answerNote = answerNote;
  for (const [number,label,url] of [
    [20,'Cambridge Dictionary：hold up 表耽擱','https://dictionary.cambridge.org/dictionary/english/hold-up'],
    [42,'Oxford University Press：年度代表詞','https://corp.oup.com/word-of-the-year/'],
    [45,'Collins Dictionary：2022 年代表詞 permacrisis','https://blog.collinsdictionary.com/language-lovers/a-year-of-permacrisis/'],
    ...[46,47,48,50].map(number=>[number,'Liu 等人原始研究（BMJ Open）','https://bmjopen.bmj.com/content/11/9/e046609']),
  ]) notes[id(number)].reference = [label,url];
  for (const [number,other] of [
    [11,'114-中國醫-英文-011'],
    [11,'115-私醫-英文-016'],
    [14,'114-中國醫-英文-010'],
    [14,'114-私醫-英文-019'],
    [20,'111-高醫-英文-026'],
    [50,'111-中國醫-英文-044'],
  ]) {
    for (const [from,to] of [[id(number),other],[other,id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item=>item.id===to)) notes[from].related = [...related,{id:to}];
    }
  }
})();

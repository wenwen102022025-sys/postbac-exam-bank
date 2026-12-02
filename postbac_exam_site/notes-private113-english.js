(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '113-私醫-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['字彙｜detrimental impact','A。detrimental 指有害，與後文嚴重問題的語境相符。beneficial 是有益的，constructive 是有建設性的，regenerative 是能再生或修復的。'],
    ['字彙｜improvise','C。沒有準備講稿，只能即興發言。renovate 是翻修，speculate 是推測，replicate 是複製。'],
    ['字彙｜accumulate','D。直到達到有毒濃度，提示鉛在體內逐步累積。cultivate 是培養，deviate 是偏離，accelerate 是加速。'],
    ['搭配｜appeal to someone for aid','B。appeal to＋對象＋for＋所求之物表示向某人請求援助。repel 是擊退，dismiss 是駁回或解職，disregard 是不理會。'],
    ['字彙｜adjacent','B。火容易從一戶蔓延到鄰近住戶，adjacent 指緊鄰的。fiesta 是慶典，centrifugal 指離心，demographic 和人口特徵有關。'],
    ['搭配｜activate a card','A。activate 表示啟用補發的卡片。dedicate 是奉獻，implicate 是牽連，equivocate 是含糊其辭。'],
    ['字彙｜monetary incentive','C。incentive 是鼓勵某種行為的誘因，金錢獎勵可鼓勵業務提高銷售。inventory 是庫存，incident 是事件，inventive 是有創意的形容詞。'],
    ['字彙｜illustrious','D。家族有兩位前內閣部長，illustrious 指有聲望的。illustrated 常指附插圖，illustrating 指正在說明或畫圖，illustrative 是可作例證的。'],
    ['典故字彙｜Sisyphean','D。薛西弗斯一次次推石上山，石頭卻再滾落。Sisyphean 形容反覆費力而難以完成的工作，對應 futile。另三個選項分別與 Circe、Dionysus、Pan 的典故相連。'],
    ['字彙｜grooming victims','B。此處 grooming 指花時間培養信任，使受害者放下戒心。attributing 表歸因，resuming 表恢復，rusticating 可指在鄉間生活。'],
    ['文法｜find it difficult to do','D。if 子句需要限定動詞 find，it 是形式受詞，to stop drinking 說明哪件事困難。stop drinking 是停止喝酒，stop to drink 則是停下原本的活動去喝。'],
    ['文法｜現在完成式的被動','A。男子是被逮捕者，由 has＋been＋過去分詞組成。B 是主動且缺逮捕對象。C、D 的助動詞或分詞次序不成立。'],
    ['文法｜同位語','B。兩個逗號夾住同位語 a renowned linguist and political activist，補充 Chomsky 的身分。句子已有主要動詞 is returning。linguist 指語言學者，linguistics 指語言學。'],
    ['文法｜不規則比較級','A。這裡比較兩位主管，bad 的比較級是 worse，常用 even 加強。worser 是不合此處標準用法的比較級，worst 和 the worst 是最高級。'],
    ['文法｜副詞的比較級','D。than 標示比較，而空格修飾 used，需用副詞 frequently 的比較級 more frequently。frequent 及 more frequent 是形容詞。'],
    ['文法｜resulting from 修飾名詞','A。已有主要動詞 has reported。resulting from 是修飾 direct costs 的分詞片語，相當於 costs that result from the grounding。名詞片語 as a result 後要加 of 才能接原因。'],
    ['文法｜完成分詞 Having smoked','B。having＋過去分詞交代較早累積的吸菸經歷，邏輯主詞與主句的 my father 一致。After smoked 缺少完整子句或合適的動名詞，Being smoked 表被動。'],
    ['文法｜lay 與 lie','D。句中有受詞 the book，表示把書放在床邊，要用及物 lay 的過去式 laid。表示躺下的不及物 lie，其過去式是 lay，過去分詞是 lain。'],
    ['文法｜過去反事實條件句','C。主句 would not have been carried out 表示與過去事實相反，if 子句用過去完成式。捐款是被捐出，因此空格是 had not been，與 made 構成被動。'],
    ['文法｜獨立分詞構句','C。the only shortfall being… 有自己的主詞，補充唯一不足是熱量攝取偏低。A 用逗號硬接兩個獨立句，B 的 with 後誤接有限動詞 is，D 加 and 卻把動詞寫成非限定的 being。'],
    ['克漏字｜However 標示今昔對比','A。前句談早年大量捕獵，後句談現今少有鳥因此被殺，語意轉折。Accordingly 表因果，Likewise 表相似，Subsequently 表先後。'],
    ['克漏字｜leaving 表伴隨結果','B。獵人多捕較老的雄鳥，結果留下年輕雄鳥繼續繁殖。逗號後的 leaving 補充結果。A 缺連詞，C 通常強調目的，D 不是標準的 leave 過去式。'],
    ['克漏字｜threats to','A。there are more serious 後接複數名詞 threats，和 to the birds’ welfare 搭配。threatens 是動詞，threatened 為分詞，D 也無法填入名詞的位置。'],
    ['克漏字｜so does 的肯定倒裝','C。前句描述農場耗用森林，後句說大規模伐木也是。肯定附和用 so＋助動詞＋主詞。logging 是單數概念，與現在式用 does。前半的主詞 farms 是複數，並不決定後半的 does 或 do。'],
    ['克漏字｜Meanwhile 引介同時進行的事','D。探勘和採礦威脅森林，與此同時人口還在增加。文中並未說前者使人口增加，因此不用 Hence。Whereas 用來引介對比子句，原句標點和語意不符。'],
    ['克漏字｜fabricated stories','B。假消息把捏造的故事包裝成正規新聞。gnawed 是啃咬過的，blockade 是封鎖，herring 是鯡魚，皆不合。'],
    ['克漏字｜Even as 帶讓步語氣','D。後面是一個完整子句 Americans recognize…，Even as 表示即使明白問題，仍繼續轉傳。Owing to 和 In spite of 通常接名詞或動名詞片語，Such that 表結果或條件。'],
    ['克漏字｜news satire','D。下文的仿新聞節目和 parodies 指向諷刺性新聞模仿。legend 是傳說，ballad 是敘事歌謠，epic 是史詩。'],
    ['克漏字｜不可數名詞 news','A。news 是不可數名詞，Much of the fake news 是其中很大一部分。Many、Few 修飾可數複數，Lot 要寫成 a lot 才能接 of。'],
    ['克漏字｜hoaxes','C。hoaxes 是刻意捏造的騙局或假消息，和 fake news、misinformation 並列。hostlers 是照料馬匹的人，hermits 是隱士，heirlooms 是傳家物。'],
    ['克漏字｜sensitive topics','C。死亡、性與生理功能是談話中較敏感的事，會使用委婉語。addictive 指令人上癮，crucial 是關鍵，courageous 是勇敢。'],
    ['慣用語｜kick the bucket','A。kick the bucket 是口語的「死掉」，句型 for＋動名詞也與 dying 相合。surviving 剛好意思相反，gardening、bargaining 分別是園藝和議價。'],
    ['克漏字｜severity 與 harshness','B。severity 指嚴重或嚴厲程度，和 harshness 並列。serenity 是平靜，security 是安全，seniority 是資歷或年資。'],
    ['慣用語｜let someone go','B。放在雇用關係中，let someone go 是解僱的委婉說法。其他選項是責罵、聘用或調往別處。'],
    ['克漏字｜rather than 表取代','D。用像人名的說法取代技術名詞，rather than 表示選前者而非後者。compared to 用在比較，in contrast 通常要另加 to 或 with，better than 表優劣。'],
    ['閱讀｜移民家庭與美國規範','C。第一段說許多家庭在原文化中行之有效的價值、信念及做法與美國規範不同。A、B 淡化或否定差異，D 忽略第一段的直接敘述。'],
    ['閱讀｜家庭系統的整體觀','A。家庭系統理論著重成員與次系統間的互動，家庭中的改變由整體處理。文中也說壓力可促成改變，並未把調適的成敗只歸於單一成員或家長。'],
    ['閱讀｜文化適應的反向題','D。末段指出 integration 會融合原文化與新文化，因此「完全沒有融合」與文意矛盾。分離、快速同化與成員進度不同都有明文。'],
    ['閱讀｜integration、assimilation、separation','B。文中最常見的是 integration，也就是融合兩種文化的部分做法。assimilation 指採納新社會的價值，separation 則保留原文化並排斥主流文化。'],
    ['閱讀｜移民後重新分配家務','A。Jaime 先移居美國時自己做飯、洗衣，承擔過去由妻子負責的家務。家人重聚後還需再協商分工。維持原角色、依賴妻子或依靠孩子都不是敘事重點。'],
    ['閱讀｜舉 PageRank 的目的','A。前文說早期引擎多依關鍵字次數，後文提到 Google 額外考慮頁面之間的連結，例子用來凸顯搜尋方式的差異。D 把早期方式當成作者提出的差異。'],
    ['閱讀字彙｜sophisticated','C。sophisticated 在此形容搜尋準則精細、較複雜，與 intricate 最接近。flexible 是有彈性，handy 是好用，sociable 是善交際。'],
    ['閱讀｜搜尋條件與廣告相關性','C。第二段說商品和廣告會依搜尋需求呈現，讓較可能感興趣的使用者看到。A、B 分別說興趣低和無關，D 說隨機投放，均偏離段落。'],
    ['閱讀推論｜個人專案帶來公司利益','B。第三段說工程師的自主專案產生了一些廣為人知的產品與服務，因此可推知這種做法對公司有益。其他選項將自主時間解讀為壓力或生產力較低，沒有文據。'],
    ['閱讀｜員工設施的反向題','D。文章列出洗衣與烘衣設備、按摩室、運動器材和遊戲系統，沒有列托兒服務。題目問的是文章描述的設施。'],
    ['閱讀｜clothing graveyard','C。文章以智利阿塔卡馬沙漠的堆置處為例，clothing graveyard 指被丟棄衣物堆積的地點。翻新、製造或衣物消失均與脈絡不同。'],
    ['閱讀｜快時尚環境影響的反向題','C。第二段提到染料及化學物質污染、大量用水，以及廢衣長期進入掩埋場。文中沒有把生物多樣性喪失列入，因此依題意選 C。'],
    ['閱讀｜製衣勞工遭剝削','D。第三段先提出勞工遭剝削，接著用長工時、低工資、不安全環境和大樓倒塌作例證。供應鏈只用來解釋零售商何以不了解處境。'],
    ['閱讀｜捐贈中心面對的衣物量','B。末段指出捐贈量多到中心難以跟上，低品質也使轉售困難。A、D 談捐贈或回收可能的去處，C 談消費習慣，都沒有直接指出中心遇到的挑戰。'],
    ['閱讀字彙｜mitigating','A。mitigate 是減輕或緩和。段落舉少買且買耐用衣物等方式來減輕快時尚影響。exhibit 是展示，discard 是丟棄，transform 是改變形式。'],
  ];
  for (const [index,[topic,explanation]] of rows.entries()) {
    notes[id(index+1)]={topic,explanation,reviewed:true};
  }
  for (const [number,answerNote] of [
    [23,'D 保留原卷 threathing。若要寫 threaten 的現在分詞，拼法是 threatening。'],
    [24,'依官方 C。若將兩個可獨立成句的分句寫得更清楚，可在 so does 前加 and 或以分號連接。'],
    [27,'文章的 23% 指 Pew 於 2016 年調查的美國成年人自陳曾轉傳虛構政治新聞，包含知情及不知情的情形。'],
    [41,'依文章選 A。原始論文將 PageRank 用於分析網頁連結的重要程度，排序系統還另結合文字比對等訊號。'],
    [49,'A 保留原卷 form landfills。按原文搭配是 from landfills，不影響官方 B。'],
  ]) notes[id(number)].answerNote=answerNote;
  for (const [number,title,url] of [
    [27,'Pew Research Center 2016 年假新聞調查','https://www.pewresearch.org/journalism/2016/12/15/many-americans-believe-fake-news-is-sowing-confusion/'],
    [41,'Brin 與 Page 的搜尋引擎原始論文','https://research.google/pubs/the-anatomy-of-a-large-scale-hypertextual-web-search-engine/'],
    [48,'國際勞工組織的 Rana Plaza 紀錄','https://webapps.ilo.org/infostories/en-GB/Stories/Country-Focus/rana-plaza.html'],
  ]) notes[id(number)].reference=[title,url];
  for (const [number,other] of [
    [13,'114-義守-英文-024'],
    [13,'115-義守-英文-023'],
    [15,'115-義守-英文-025'],
    [17,'111-私醫-英文-012'],
    [17,'114-高醫-英文-022'],
    [19,'115-私醫-英文-016'],
    [19,'114-中國醫-英文-011'],
    [19,'112-中國醫-英文-011'],
    [27,'111-私醫-英文-044'],
  ]) {
    for (const [from,to] of [[id(number),other],[other,id(number)]]) {
      const related=notes[from].related ?? [];
      if (!related.some(item=>item.id===to)) notes[from].related=[...related,{id:to}];
    }
  }
})();

(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `114-私醫-英文-${String(number).padStart(3,'0')}`;
  const rows = [
    ['字彙｜仔細研究對象','D。Scrutinize 指仔細檢視，適合研究採用相近技術、但看似處於不同產業的公司。Overlook 是忽略，replicate 是複製，disembark 是下船或離開交通工具。'],
    ['字彙｜冷淡和熱切的對照','D。Despite 提示平常態度與當下熱切捍衛想法形成對比。Apathetic 表冷漠、缺乏興趣。Meticulous 指細心，belligerent 指好鬥，gregarious 指合群。'],
    ['字彙｜回去取物','D。Retrieve 指找回、取回先前遺落或放置的東西。忘了錢包而跑回車上是取回。Return 可以表示把東西還回去，replace 是換新，repair 是修理。'],
    ['搭配｜檢驗理論','A。Test a theory 指用觀察或實驗檢驗一項理論。題中研究者尚不確定自己的語言學習理論是否成立。Scale 是量尺，answer 是答案，reason 是理由。'],
    ['字彙｜遺傳與環境','C。Heredity 指可跨代傳遞的遺傳特徵，常與 environment 對照討論。Intuition 是直覺，obligation 是義務，essence 是本質。'],
    ['字彙｜主動因應','A。Proactive 指提前採取行動、積極預防問題，適合描述處理日益增加的保險詐欺。Sedative 表鎮靜的，excessive 是過度的，erosive 是侵蝕性的。'],
    ['字彙｜飛航產業','D。Aviation 指航空及飛行活動，空難屬於這一領域。Infrastructure 是基礎設施，agriculture 是農業，radiation 是輻射。'],
    ['搭配｜公開表示異議','C。Voice dissent 指說出不同意見。Though 提示少數反對與多數通過之間的轉折。Assent 和 consent 都偏向同意，resent 雖表反感，在此需要的是名詞。'],
    ['搭配｜預測走勢','C。Be projected to 表根據資料推估將會如何，和 based on current trends 呼應。Rationalize 指合理化，simulate 指模擬，dominate 指支配。'],
    ['搭配｜職務輪調','A。Job rotation 指讓員工定期交換工作，後句 switch roles 是直接解釋。Vocation 指職業或志業，interaction 為互動，resignation 是辭職。'],
    ['文法｜人際行為的複合名詞','A。People-pleasing 是習慣性取悅他人的行為，可作 lead to 的受詞。Making it hard to set boundaries 交代這種行為的影響。其餘排列不是此慣用名詞。'],
    ['文法｜程度補語置首倒裝','B。So determined 放句首並引出 that 結果子句，採倒裝。主句原本的 became 在倒裝後用 did 加主詞，再接 become 原形。A 仍是一般語序，D 的助動詞、主詞及本動詞排列不合。'],
    ['文法｜主詞中心詞','B。主詞是單數 the company，that offers a bonus to its employees 是修飾語。後面的 do not 說明一般比較，主句宜用現在式 is。不能依靠近空格的 employees 選複數動詞。'],
    ['文法｜recommend 的要求句型','D。Recommend that 表建議時，從屬子句可用原形 take，主詞 Mary 是單數仍用原形。可改寫為 recommended that Mary should take …，意思相同。'],
    ['文法｜動名詞片語當主詞','C。Visualizing an uncomfortable situation 整組是句子主詞，後面接單數動詞 is。D 是被動，無法表達主體主動想像情境。A 的動詞原形通常用於命令句，無法在這裡當名詞性主詞。'],
    ['文法｜過去分詞作補充修飾','D。Located at … 修飾 Cape Town，可改寫成 Cape Town, which is located at …。主句已有 is known，無須再添一個有時態的動詞。Locating 則容易讀成開普敦主動尋找某處。'],
    ['文法｜引出兩種可能情況','A 是官方答案。Regardless of whether 表不論是否為真，有完整的介系詞搭配。D 的 no matter whether 在同一位置也可引出讓步子句，兩種寫法都可理解。'],
    ['文法｜引出原因','C。科學家因威脅升高而加緊開發保護方法，故用 due to 引出原因。Despite 改成讓步，thanks of 應改為 thanks to，once 在此不能直接接這個名詞片語。'],
    ['文法｜間接問句維持陳述語序','B。Do you know 後接 how many flights to Tokyo there are。後段是嵌入式疑問，there 放在 are 前。A 是直接問句的語序，放在完整的 do you know 後會重複倒裝。'],
    ['文法｜wish 表過去遺憾','B。現在正在下雨，而是否帶傘已是過去的事情。Wish 子句用過去完成式 had brought，表達希望自己先前有帶傘。Brought 通常對應與現在不同的情況，would bring 可指未來意願。'],
    ['克漏字｜一生之中某個階段','B。At some stage during their lifetime 指一生中某個階段。At risk 表處於風險，與句中描述已經歷某狀況的時間不合。Over some time 著重經過一段期間。'],
    ['克漏字｜過去起始並影響現在','D。Has intensified 連接一段時間累積的意識提升與當前照護需求。後面比較 2025 年及 2019 年的職缺，有助辨認時間脈絡。A 若用來陳述一般關係也合文法，D 更貼近此段描述趨勢的功能。'],
    ['克漏字｜分詞補充策略重點','C。Emphasizing a collaborative approach 補充前面所述策略著重什麼，strategy 是理解其動作的主體。A、B 使用不合結構的被動，D 的 to emphasize 會把重點轉為前述行動的目的。'],
    ['克漏字｜勞動需求降溫','B。Cooling 在經濟語境指成長放緩或需求降溫。後文以單月職缺減少和各地降幅佐證。Fluctuation 只表示變動，不指定走勢，destruction 過強。'],
    ['克漏字｜遍及各行政區','A。Across all states and territories 指各州及領地均有同樣趨勢。Adjacent 需要 to，adhered 是黏附或遵從，about 無法表達遍及範圍。'],
    ['克漏字｜想出答案','A。Come up with an answer 表想出答案。Had 後接過去分詞 come。Come down on 指斥責，come along 指跟隨或逐漸進展，come through 指挺過或履行。'],
    ['克漏字｜文化知識傳遞','B。Transmission 是從一人、一群人或一代傳遞給另一方，符合文章提到的模仿和社會學習。Fabrication 可能指製造或捏造，circulation 偏向廣為流通。'],
    ['克漏字｜過度炒作','D。Scientific hype 指在證據未跟上時，過度宣傳研究成果或其解釋力。Unfounded claims 是直接線索。Hedge 指保留或對沖，hack 與 hue 都不符合批評重點。'],
    ['克漏字｜承認限制後肯定價值','B。While 在此表「雖然」。句子先承認這些神經元並非文化與學習的唯一原因，接著用 still 肯定其研究價值。Since 會把限制當成原因，unless 與 provided 偏向條件。'],
    ['克漏字｜重要一步','D。Crucial step 表理解人類互動的重要一步，呼應樂觀立場。Tentative 表暫定，controversial 表有爭議，misleading 表誤導，都缺少此句 still 所保留的正面評價。'],
    ['克漏字｜高等教育','D。Tertiary institutions 指中等教育之後的高等教育機構，承接前句 higher education。Elementary 是初等，prefatorial 涉及序言，volitional 涉及意志。'],
    ['克漏字｜私人捐助挹注','B。Endowed 可表示獲捐資成立或受基金支持，privately endowed 描述經費來源。Detained 是拘留，retained 是保留，endorsed 是支持或背書。'],
    ['克漏字｜與另一因素共同作用','D。In concert with 表與……共同作用。學費上漲與在職成人需求增加，共同推動線上學習。In relation to 只表關聯，so as to 用於帶出目的並接原形動詞。'],
    ['克漏字｜利用商機的創業者','A。Entrepreneurs 指創業者，符合 seized upon 及後文以營利業者為主的市場。Officials、authorities 指官員或主管機關，celebrities 是名人。'],
    ['克漏字｜擴展取得高等教育的機會','C。Democratization of higher education 指讓原先較難進入高等教育的群體得到參與機會，呼應文中的在職成人。末句衡量擴大受教機會與把教育交給營利公司的代價。Popularization 著重變得普及，也有語意重疊，但較少凸顯受教門檻。'],
    ['閱讀｜降低走失風險與協尋','C。文章介紹寵物標籤及 App，以即時提醒、最後已知位置及社群協尋提高安全和尋回機會。C 的「防止走失」要理解為降低風險及減輕後果，產品無法阻止動物離開。'],
    ['閱讀｜範圍內的社群通知','A。寵物失蹤時，App 會通知一定距離內的社群使用者，其他人偵測到寵物也能通知主人。B、C 的收容所及緊急服務，和 D 的醫療活動都不是本文機制。'],
    ['閱讀｜戶外活動的益處與風險','B。開頭先說戶外活動給寵物自由與運動機會，接著用走失統計顯示這些好處伴隨具體風險。A 說風險微不足道，C、D 談的是文章後段的 App 設計。'],
    ['閱讀｜科技與社群協力','B。追蹤標籤可提供位置線索，社群使用者可在收到通知後協助尋回，兩者互相補足，符合 synergistic。A、C、D 都忽略社群是解法的一部分。'],
    ['閱讀｜從語氣推測出處','C。文章具體介紹產品名稱、使用功能、距離及社群優點，且以較宣傳性的語氣總結，最像寵物用品創新網頁。沒有呈現研究方法、法律條文或學術論證。'],
    ['閱讀｜止痛策略與轉介時機','B。文章先介紹非手術方式，再說何種疼痛和功能障礙可能促成手術評估，亦列舉日常措施。A 的手術細節、C 的延誤併發症和 D 的致病生物學均非重點。'],
    ['閱讀｜辨認未列出的建議','D。文章提到遠距步行穿有緩衝的鞋、分散關節負荷及以屈膝方式搬重物，沒有提到進行活動時使用護具。此題只核對列舉內容。'],
    ['語境字義｜有害的負荷','A。Detrimental 在此形容對關節不利的負荷，最接近 damaging。Irritating 偏向造成刺激或不快，alleviating、relieving 則指緩解，方向不同。'],
    ['閱讀｜日常活動受到嚴重影響','C。文中手術評估重點是疼痛嚴重到影響走路、行動和日常生活。相較無法參加特定運動或握物困難，C 最直接對應敘述。實際轉介還需依患部、功能和非手術處置等因素評估。'],
    ['閱讀｜緩解症狀與改變病程','D。文章把關節內注射列為較早期的保守止痛方式，接著說病情進展後可能不敷所需。可推論注射能暫時減輕疼痛，沒有文本支持其逆轉關節損害或優於置換手術。'],
    ['閱讀｜限制使用科技的理由','C。文章在家庭例子後，把限制使用連到裝置的黏著性設計和過度依賴。A 的教育無效、B 的多做運動、D 的智力下降都不是作者提出的理由。'],
    ['閱讀｜以可近性解釋行為','C。文章在提出無螢幕時段後，直接以 propinquity 解釋做法，透過調整裝置的可近性影響使用。A 更著重 Jobs 家的限制，B 處理停頓線索，D 涉及使用內容的品質。'],
    ['閱讀｜同時考量使用時間及品質','C。作者主張在時長之外也比較使用內容，例如在裝置上閱讀和被動滑社群的影響可能不同。結論支持有目的、設有界線的使用，未要求全面禁止或只准教育用途。'],
    ['閱讀｜用家庭選擇引出複雜性','B。Jobs 對外推崇 iPad，家中卻限制孩子使用，這組反差帶出管理螢幕時間時的多面考量。文章接著比較不同策略，未要求所有家庭採用 Jobs 的做法。'],
    ['閱讀｜為全文選標題','B。全文著重裝置如何透過移除停止線索抓住注意力，以及孩童如何在這種設計下管理時間。A 只談教育利益，C 將主張推成全面拒絕科技，D 過度集中在開場人物。']
  ];
  for (const [index,[topic,explanation]] of rows.entries()) {
    Object.assign(notes[id(index+1)] ??= {},{topic,explanation});
  }
  notes[id(17)].answerNote = '官方按 A 計分。D 的 no matter whether 在這個位置也能引出讓步條件。';
  notes[id(45)].reference = ['NICE 退化性關節炎指引的關節內注射與轉介段落','https://www.nice.org.uk/guidance/ng226/chapter/Recommendations'];
  for (const [number,other] of [
    [12,'114-高醫-英文-024'],[14,'115-高醫-英文-025'],[19,'114-中國醫-英文-010'],
    [20,'114-高醫-英文-027'],[29,'115-中國醫-英文-013']
  ]) {
    const here = id(number);
    (notes[here].related ??= []).push({id:other});
    ((notes[other] ??= {}).related ??= []).push({id:here});
  }
})();

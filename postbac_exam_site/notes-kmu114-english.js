(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `114-高醫-英文-${String(number).padStart(3,'0')}`;
  const rows = [
    ['字彙｜繁殖力與產量','E。Prolific 指繁殖或產出很多，描述樹種時可指繁殖力旺盛，與 productive 最接近。題中生長快且善於利用干擾後的機會，也支持其擴展能力。Aggressive 偏向競爭強勢，beneficial 只表示有益。'],
    ['字彙｜過渡期間的任命','E。Interim CEO 是永久人選就位前的暫任執行長。Provisional 表臨時、暫定。Enduring 和 perpetual 強調長久，irrevocable 是無法撤銷，conclusive 是決定性的。'],
    ['字彙｜嚴格的規定','E。Stringent policy 指要求嚴格、不易放寬的規定，和 rigorous 最接近。Lenient 是寬鬆，orthodox 指遵循正統，cynical 是憤世或懷疑動機，adhesive 表黏著。'],
    ['字彙｜初步研究','D。劃線字 initial 指首先進行的，preliminary 可表示在正式確認前的初步研究。題幹接著說還需更多研究確認長期療效。Cardinal 指主要或重要，manifest 指明顯，warranted 指有正當理由。'],
    ['字彙｜退出公眾生活','E。Withdrew from public life 描述退出公眾活動並避開媒體，secluded 最接近「與外界隔開」的意思。若直接代進全句，常見用法是 secluded himself from public life。Extracted 通常用於取出物品或取得資訊。'],
    ['字彙｜推論或假設有誤','B。Fallacious assumption 是有推理缺陷或不正確的假設，erroneous 表有錯誤。Deceptive 只強調造成誤導，inconclusive 表證據尚不能定論，與假設本身有誤不同。'],
    ['字彙｜不明說而暗示','C。Insinuate 是間接暗示，常暗指不利於他人的事。原句用 vague statements 對照直接指控。Assert 和 proclaim 都是明確表態，elucidate 是闡明，substantiate 是證實。'],
    ['字彙｜審慎用藥','D。Judiciously 意為有判斷地、審慎地，與 prudently 相近。句中抗藥性是要求審慎的理由。Arbitrarily、haphazardly、indiscriminately 和 recklessly 分別指任意、草率無計畫、不加區分及魯莽。'],
    ['字彙｜敏銳精明','D。Astute 形容善於看清局勢並妥善判斷，與 shrewd 相近。談判緊張卻仍達成有利協議是線索。Astounding 指令人驚訝，oblivious 是未察覺。'],
    ['字彙｜使功能受損','A。官方用 deteriorates 對應病情使功能變差的概念。Impair 可直接接受詞，指「損害」。Deteriorate 通常是不及物的「變差」，較自然的改寫是 cognitive function deteriorates 或 causes it to deteriorate。'],
    ['搭配｜傷亡數字','A。Casualty figures 指傷亡人數，對應前句受傷或死亡的人。Inventory 指庫存，chemical、geological、textile 分別關於化學、地質、紡織。'],
    ['搭配｜同意接受處置','B。Consent to X 表同意接受 X。Before 後以 consenting to the experimental treatment 作時間片語，交代病人在同意之前先了解風險。Ascend 和 descend 表上升、下降。'],
    ['字彙｜危及準確性','B。Jeopardize 表使某事面臨風險。污染可能危及結果準確性。Contextualize 是置於脈絡理解，legitimize 是使具正當性，prioritize 是排序優先，scrutinize 是詳細檢查。'],
    ['字彙｜細心準備','B。Meticulously 表做事細緻、仔細，正好呼應逐項準備儀器和檢查程序以降低錯誤。Maliciously 是惡意地，precariously 是不穩地，presumptuously 是冒失自負地。'],
    ['搭配｜多樣性的範圍','E。A wide spectrum of styles 表廣泛的風格範圍，後面的 ranging from … to … 補出兩端。Anomaly 是異常，fragment 是片段，monotony 是單調，rigidity 是僵化。'],
    ['字彙｜遍布或滲透','D。Permeate 可指遍布某處，句中描述分枝的血管網穿布於組織。Accelerate 是加速，elicit 是引出反應，ignite 是點燃，repent 是悔悟。'],
    ['字彙｜尚未成熟的階段','C。Embryonic 可比喻仍處於初始、尚未成形的階段。後面說問題可能發展到危險程度，表示目前仍在萌芽。Arthritic 是與關節炎有關，divergent 是分歧，obscene 是猥褻或令人反感。'],
    ['搭配｜媒體大亨','C。Media mogul 指在媒體業掌握大量資源和影響力的人，收購電視台與報紙正支持這個身份。Apprentice 和 novice 指學徒與新手，bureaucrat 是官僚，philanthropist 是慈善家。'],
    ['字彙｜宏偉建築','C。Edifice 可指大型或宏偉的建築物，和市中心及數百年建築史的線索吻合。Caprice 是突發奇想，erudition 是博學，machismo 是強調陽剛的態度。'],
    ['字彙｜維持原始風貌','D。Pristine 形容未受破壞、保有原始狀態，與 has been preserved 及保留歷史樣貌相呼應。Untrammeled 可指不受人為限制，也能描寫荒野，但較少強調保存原貌。'],
    ['文法｜指代特定群體','D。Those in critical condition 意為「那些病況危急的人」，those 代指 patients，in critical condition 限定此群體。Whom 單獨放在這裡無法建立完整關係子句。'],
    ['文法｜完成分詞先於主句','E。Having worked 是完成分詞片語，帶出先前在非洲志願服務的經驗。其隱含主詞和主句的 she 相同。C、D 是有時態的動詞片語，逗點前沒有可搭配的主詞和連接詞。'],
    ['文法｜介系詞後的並列','C。Promoting、aiding、regulating 保持平行，三項都把動作寫成 -ing 形式。From … to … 中的 to 在此是介系詞，後接名詞性成分，並非不定詞標記。'],
    ['文法｜程度片語置首倒裝','A。So difficult 置首強調難度，隨後倒裝成 was it，並接 that 結果子句。改回一般語序即 It was so difficult to get into college that …。'],
    ['文法｜never before 觸發倒裝','B。Never before 是置首的否定性副詞片語，後接 has 加主詞 a 20-year-old player，再接過去分詞 captained。一般語序為 A 20-year-old player has never before captained …。'],
    ['文法｜avert one’s eyes from','E。Avert one’s eyes from X 表移開視線、避開不看 X，應將 to 改為 from。Placing limits on 是正確搭配，placing、drinking、averting 三者形式平行。'],
    ['文法｜與過去事實相反','A。此句假設昨晚去看比賽，與過去事實相反，if 子句用 had gone，結果子句用 would have enjoyed。Enjoy 後接 seeing，see a team win 使用受詞加原形動詞。'],
    ['文法｜介系詞後的名詞平行','E。Against 後的 oppression and __ 需要兩個平行名詞。Restrain 是動詞，應用名詞 restraint。前面的 has 可由 struggled 與 fought 共用。'],
    ['文法｜unprecedented 的字形','A。形容史無前例的情況用 unprecedented。Where 可引出修飾 situation 的關係子句，not only leads … but also teaches … 中，leads 和 teaches 共用主詞。'],
    ['文法｜動名詞的邏輯主詞','C 是官方答案。正式書面寫法可用 their being demeaning，使動名詞的主語採所有格。現代英語也常出現 them being，是否自然會受到語體和句法解讀影響。'],
    ['閱讀｜碳權計畫與在地社群','E。文章主線是碳權掮客以環保為名牟利，卻盡可能少告知在地社群，甚至使社群失去土地控制權。最後提出監督與參與以降低問題。A 涵蓋人物，卻沒有指出剝削這一中心。'],
    ['閱讀｜插句與指涉','C。第三段末先說這些公司把利益置於環境與社群權利之前。插句用 This 承接這種做法，說明其對整個碳權制度公信力的影響。下一段接著提出監督，順序是先交代問題後果，再談解法。'],
    ['閱讀｜代名詞回指環境','D 是官方答案。最後一句的 people who depend on it 和前面的 the environment 呼應，因此 it 直接指「環境」。選項中以本文討論的亞馬遜雨林最接近，B 的 environmental preservation 已把所指改為「保護行動」。'],
    ['語境字義｜不守規矩的業者','A。Carbon cowboys 在本文以不透明協議和欺瞞牟利。Cowboy 在此是負面的比喻，指營業手段不誠實或不守規矩，不能只依獲利或經驗程度判斷。'],
    ['閱讀｜推論的強弱','A 是官方答案。文中說協議含糊、缺乏諮詢、承諾未兌現，因此可推論計畫的評估或執行欠周全。文章沒有直接交代業者的評估流程。D 和文末「更強監管」方向相反，B、C、E 也欠缺支持。'],
    ['閱讀｜過敏疾病的全球負擔','A。首段講過敏疾病負擔增加與照護能力未同步，下一段擴及發展中國家、移民及人員訓練。都市化降低疾病、遺傳機制與治癒進展都不是文章主旨。'],
    ['閱讀｜this disconnect 的所指','D。先找 this 前的對比。過敏疾病負擔上升，醫療服務與訓練卻沒有相應增加。D 以病例增加與訓練落差重述這個意思，並非兩個國際組織意見不一致。'],
    ['閱讀｜較長期的環境暴露','C。文章以長期處於改變後、可能誘發過敏的環境，解釋第二代移民風險較高。這是題文提出的推論，無法單靠段落證明某個單一過敏原或因果機制。'],
    ['語境字義｜富裕國家','B。Affluent 的核心意義是富裕。文章將 affluent countries 與某些醫療資源受限的發展中國家對照。B 最接近，雖然就字義來說，有錢並不自動保證每個人的醫療可近性。'],
    ['閱讀｜以訓練改善過敏照護','C。結尾提出改善醫學教育及訓練，增加接觸具專長人員的機會，以減少誤診和低估嚴重度。題文目的是改善照護結果，這段未主張教育本身能直接降低疾病發生率。'],
    ['閱讀｜因果結構','B。全文從巴西與越南天候、供給不足和庫存減少談到漲價，再談烘焙業者及消費者受到的影響。兩國比較及 1977 年事件都是用來解釋因果的局部材料。'],
    ['閱讀｜辨認產地和品種','E。文章指出巴西是 arabica 的主要產地，越南則大量生產 robusta。越南遇到乾旱與過多降雨，巴西總作物減幅是預測值。A、B、C、D 均未忠實反映原文。'],
    ['閱讀｜名目價格與實質負擔','D。考點是通膨調整後的價格。1977 年每磅 3.36 美元依文中換算，相當於現時 17.68 美元，所以影響較大。E 解釋當年產量何以受損，但沒有解釋兩次漲價何以有不同程度的負擔。'],
    ['慣用語｜feel the pinch','E。Feel the pinch 表感受到錢不夠用或開支上升的壓力。文章說原豆只占一杯咖啡售價的小部分，因此在外喝咖啡的消費者感受到的漲價壓力相對較輕。'],
    ['閱讀｜區分產量與品種','D。原文預測巴西 arabica 產量下降，robusta 產量回升可抵銷一部分。即溶咖啡多使用 robusta。業者採購有時間差，文章也未說 Starbucks 必須降價。'],
    ['閱讀｜以家庭故事開場','B。文章先描寫女兒的困難、就醫及確診，並寫母親從中察覺熟悉的經歷。下一段才帶入整體統計，因此開頭的方式是家庭個案敘事。'],
    ['閱讀｜確診與察覺','B。第二段說成人診斷增加，且不少人在成年後才得知自己有 ADHD。B 的「更多成人察覺」是最合理的推論，仍不是這段直接測得的數據。D 把確診時間與症狀起始時間混淆。'],
    ['閱讀｜引語的證據作用','A。受訪者說自己診所近兩年的評估請求增加到兩倍，這是求助和檢測需求上升的個別例子。這句引語沒有證明藥物短缺的原因，也沒有提供新診斷的成人兒童比例。'],
    ['閱讀｜疫情前的診斷改變','C。末段明確把早於疫情的診斷增加，部分歸因於 2013 年診斷標準涵蓋範圍擴大、所需症狀數降低。遠距工作與停課是下一階段的情境。'],
    ['閱讀｜遠距工作與分心','B。文章具體寫出停課、成人在家工作，以及同時照顧孩子時難以專注。E 所說的日常結構減弱可能是相關推論，但段落直接描述的是家庭工作環境中的干擾。']
  ];
  for (const [index,[topic,explanation]] of rows.entries()) {
    Object.assign(notes[id(index+1)] ??= {},{topic,explanation});
  }
  for (const [number,answerNote] of [
    [10,'官方按 A 計分。兩字意義相近，但 deteriorate 通常不直接接受詞。'],
    [30,'官方按 C 計分，採 their being 的正式書面寫法。Them being 在當代英語也常用。'],
    [33,'官方按 D 計分。it 直接回指 the environment，D 是最接近的具體所指。'],
    [35,'官方按 A 計分。原文證據是協議不透明與承諾落空，沒有直接描述業者的評估流程。']
  ]) notes[id(number)].answerNote = answerNote;
  notes[id(10)].reference = ['Cambridge Dictionary 的 deteriorate 詞條','https://dictionary.cambridge.org/dictionary/english/deteriorate'];
  notes[id(47)].reference = ['CDC 成人 ADHD 調查的原始報告','https://www.cdc.gov/mmwr/volumes/73/wr/mm7340a1.htm'];
  for (const [number,other] of [
    [23,'115-中國醫-英文-019'],[24,'114-中興-英文-020'],[25,'115-高醫-英文-023'],
    [27,'114-中興-英文-012'],[31,'115-高醫-英文-031'],[47,'115-中國醫-英文-048']
  ]) {
    const here = id(number);
    (notes[here].related ??= []).push({id:other});
    ((notes[other] ??= {}).related ??= []).push({id:here});
  }
})();

(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `115-私醫-英文-${String(number).padStart(3,'0')}`;
  const rows = [
    ['字彙｜事件後的影響','D。In the aftermath of 指重大事件發生後、仍受到其後果影響的期間。題中政府因疫情後的經濟困難提供援助。Assessment 是評估，calculation 是計算，resurrection 是復活或復甦。'],
    ['字彙｜價格上下波動','A。Fluctuate 指時升時降，可接 constantly 描述價格多次變動。Futile 是形容詞「徒勞的」，flourish 指興盛，formulate 指制定計畫或形成思想。'],
    ['字彙｜難以對付的對手','B。Formidable 形容實力強而令人難以應付，八成市場占有率是直接線索。Favorable 指有利，frail 與 fragile 都有脆弱之意。'],
    ['字彙｜登上山峰','D。Ascend the mountain 指向上攀登。Plummet 表急遽下墜，soar 多指飛升或暴增，detour 指繞道。'],
    ['字彙｜仍有爭議的長期影響','A。Contentious 表容易引發爭論。Although 將清楚的政策目標和仍有爭議的長期結果放在一起。Negligible 表結果小到可以忽略，promising 表有前景，但原句沒有資料支持這兩種評價。'],
    ['字彙｜對平民的暴行','D。Atrocity 指極殘暴的行為，與 prosecute、committed against civilians 搭配。Inclination 是傾向，expenditure 是開支，exertion 是用力或努力。'],
    ['字彙｜細微差別','D。Nuance 是語意、語氣或表達上的細微差異，subtle nuance 適合描述詩的語言和意象。Norm 是規範，proclamation 是公告，verdict 是裁決。'],
    ['證據用語｜以觀察或實驗為依據','B。Empirical evidence 源自可觀察資料或實驗，與 assumptions 形成對照。Anecdotal 指個別故事或零散經驗，arbitrary 指任意，emotional 指基於情緒。'],
    ['字彙｜為行為提出理由','D。A justification for one’s behavior 是替某行為提出正當理由。Jurisdiction 是管轄權，jargon 是行業術語，jeopardy 是危險。'],
    ['字彙｜提供協助而不直接命令','A。Facilitation 指促成過程順利進行，與提供建議、協助團隊自己決定相符。Collision 是碰撞，illusion 是幻象，manipulation 常指操控。'],
    ['文法｜形容詞修飾名詞','C。Cumulative 修飾後面的名詞 effect，表示許多活動的效果逐步加總。Cumulate 是動詞，cumulatively 是副詞，being cumulated 不合這個固定名詞片語。'],
    ['文法｜過去未做到的義務與被動','A。Should have been turned in 表示「本應已交」。主詞 paper 是被繳交的，故用被動。By yesterday 與 missed the deadline 顯示期限已過，C、D 的現在式結構難以表達這個時間關係。'],
    ['文法｜動名詞片語當主詞','B。Holding elections 整組作主句主詞，表示舉辦選舉這件事，would require 是主要動詞。Held 放在 elections 前會改變結構和意思，hold 在此無法直接作主詞。'],
    ['文法｜以過去分詞縮減關係子句','C。Released in April 修飾 Gallup polling，可改寫成 that was released in April。主句已有 found，B 若再加入 was released，兩個有限動詞之間便沒有連接。'],
    ['文法｜where 修飾地點','B。Where 指 Nile delta 這個地點，等於 in which，補出採石場稀少發生在何處。From which 會變成來源的關係，that 通常不用於逗號後的非限定關係子句。'],
    ['文法｜過去反事實條件句','C。Yesterday 和 would have attended 指向與過去相反的假設。If 子句用 had 加過去分詞，have 的過去分詞恰也是 had，故為 had had。'],
    ['文法｜並列同類詞性','D。Clarity、precision、objectivity 都是抽象名詞，共同作 emphasized 的受詞。Objective 是形容詞，或意為目標的名詞，語意和「客觀性」不同。'],
    ['文法｜過去兩事件的先後','B。醫師抵達是過去的參照點，病人失去意識在此前已發生，故用過去完成式 had become。現在完成式 has become 通常以現在為參照。'],
    ['文法｜neither … nor 的鄰近一致','B。Neither … nor 連接不同數量的主詞時，本題依就近一致用與 caregivers 搭配的複數 were。Were informed 也是被動，表示照顧者和病人都未獲告知。'],
    ['文法｜事件的先後關係','B。Followed by heavy rain 是過去分詞片語，表示先出現乾旱、接著有大雨，相當於 and the drought was followed by heavy rain。Following by 混合了主動分詞和被動用的 by。'],
    ['克漏字｜synthesize 的基本語義','B。Synthesize 表合成，能與 strands of DNA 搭配，且 allow someone to 後接動詞原形。Circumcise 是割包皮，alleviate 是緩解，falsify 是偽造。'],
    ['克漏字｜兩項因素共同作用','A。Coupled with 表加上另一項因素。句中的主語是 this breakthrough，補充片語說明費用下降也是助因。Comply with 表遵守，contrast with 表對照，意思都不同。'],
    ['克漏字｜利用管理上的漏洞','A。Be exploited by 表被利用。前句說實驗室擁有高度自主，後句討論缺乏監管時可能被不受規範者利用。Hypothesize 是提出假設，stipulate 是明文規定，forsake 是拋棄。'],
    ['克漏字｜商品化','C。Commodification 指把事物當成商品來生產及交易，與前句企業創投和後句監管權衡連在一起。Stagnation 是停滯，deterioration 是惡化，forfeiture 是喪失或沒收。'],
    ['克漏字｜納入既有系統','A。Integrated into 表納入並成為某系統的一部分，符合句中的自然生態系。Segregated 和 alienated 側重隔離，convened 是召集會議或人員。'],
    ['克漏字｜引發爭議','A。Precipitate 可作動詞指促成某事件迅速發生，precipitated the furor 即引起爭議。Mitigate 表緩和，overlook 是忽視，diversify 是使多樣化。'],
    ['克漏字｜教學法','C。Pedagogy 指教學方法及其理念，能涵蓋教師設計教學和評量時的做法。Parody 是仿諷，auxiliary 指輔助成分，autocracy 是獨裁。'],
    ['克漏字｜調整以適應新情況','B。Accommodate 可指調整作法以容納新的情況。段落說大學不能忽略未來職場所用的技術。Obliterate 是徹底消除，propitiate 是安撫，equivocate 指含糊其詞。'],
    ['克漏字｜整體課程','D。Curricula 是 curriculum 的複數，指一套或多套課程安排。將新工具融入教學，範圍比評分規準 rubrics、標準 criteria 或文本資料庫 corpora 更廣。'],
    ['克漏字｜責任適用的範圍','C。This responsibility applies to … 表前述責任也適用於取得學士學位或進修證書的學習者。Refers to 用來說明指稱對象，不能完整表達適用範圍。'],
    ['克漏字｜社會對疾病的誤解','A。Misconceptions 指誤解，媒體把少數症狀當成典型表現正是文中例子。Inclinations 是傾向，discernments 是辨識力，muniments 常指用以證明權利的文件。'],
    ['克漏字｜相處時的友善態度','B。Amiable 指友善、容易相處，not amiable 符合作者要指出的負面刻板印象。Sinister、malignant 表險惡或惡性，indiscreet 是不謹慎。段落隨後糾正這種印象，不能據此描述患者的人格。'],
    ['克漏字｜引發動作或症狀','C。Trigger tics 表引發抽動。What exactly triggers these tics 是疑問形式的名詞子句，作 remains unknown 的主語。Trace 是追查，tackle 是處理，trample 是踐踏。'],
    ['克漏字｜部分患者感到痛苦','D。Traumatic 描述造成身心壓力或創傷性的經歷，與 others are not particularly concerned 形成對比。Surreal 是超現實，nostalgic 是懷舊，quiescent 是靜止或休眠。'],
    ['克漏字｜長期受症狀所苦','B。Be plagued by X 表屢受某狀況困擾，符合嚴重抽動的語境。Extradited 是引渡，applauded 是獲掌聲，contented 表滿足。題文泛稱心理治療，針對抽動可另參考有實證的行為介入。'],
    ['語境字義｜減輕發炎與壓力','C。Mitigate 在句中指降低程度，與 alleviate 最相近。Aggravate 表加重，evaluate 是評估，validate 是確認有效或合理。'],
    ['閱讀｜橄欖油的角色','C。第一段指出橄欖油是主要的單元不飽和脂肪來源，並取代高度加工油品或高飽和脂肪來源。文中仍允許適量魚和家禽，並要求限制紅肉和精製糖。'],
    ['閱讀｜飲食以外的生活習慣','B。第二段明列活動量、用餐專注及共同進餐等生活面向。C 的特定補充品沒有被提出，D 把降低壓力改成完全避免壓力。'],
    ['閱讀｜飲食西化的功能','C。第三段用 Westernization 稱呼便利的超加工食品普及後，地中海地區本身的飲食轉變。目的是交代傳統受到的威脅，未主張加工食品更有益。'],
    ['閱讀｜改述末句的主旨','D。末句把健康和長壽連到均衡、可維持的整體生活方式。D 在四項中最接近，但 proves 的語氣較原文強，單篇文章無法據此證明所有人都得到同樣效果。'],
    ['閱讀｜既有作為與後續改善','C。文章先談大型超市受到批評，再列回應及限制，最後用小型業者作範例。A 和 D 把仍在進行的改善說成已完成，B 則把政府規範寫成唯一解方。'],
    ['閱讀｜資訊不透明阻礙解方','D。第三段說零售商不願揭露精確浪費量，使回收、減廢和重新分配更難規劃。B 與文章已提業者簽署協議的內容衝突，其他選項也不是該段提出的理由。'],
    ['閱讀｜判斷與原文相反的敘述','B。批評者認為捐出的剩食比例太低，單靠捐贈遠遠不夠。A 所述為某業者的計畫，C、D 都呼應末段。'],
    ['閱讀｜由消費者反應推論','B。文中大型超市因包裝浪費引起消費者不滿而採取行動，可推知這種壓力仍可能促進改變。A 預言全面取代，C 和 D 忽略文章指出不同種類的浪費須各自處理。'],
    ['閱讀｜找出能總結全文的結語','C。文章肯定部分進展，仍要求資訊透明和更廣泛採用減廢作法。A、B 分別加入全面抵制或立即強制規定，D 過早假定回收目標能消除所有問題。'],
    ['閱讀｜夢的三種功能假說','B。全文安排記憶整合、情緒調節、威脅演練三種面向。B 涵蓋三者。其餘選項將某段簡化成唯一原因，或把文章所述的假說說成普遍接受的定論。'],
    ['閱讀｜REM 不足與學習作業','C。第三段說在原文引用的研究中，REM 受剝奪時，複雜學習作業的表現下降。C 用 may 保留推論強度。文章未說會完全無法做夢，也沒有提供 A、B、D 所述的其他現象。'],
    ['閱讀｜腦區活動並非一起下降','D。原卷 D 只寫 Decreased activity in the brain region。依第二段，所指是與執行功能及邏輯推理相關的前額葉區域。文中提到區域活動有差異，杏仁核等某些區域並非一起降低。'],
    ['閱讀｜威脅模擬理論','C。末段用低風險的練習環境解釋理論。夢裡可演練辨識和迴避危險，假說因此推測有助生存。文章未說夢境能察覺進入睡眠區域的掠食者或讓人少睡。'],
    ['閱讀｜夜間處理情緒的假說','B。第四段將 nocturnal therapy 用來比喻睡眠中處理情緒負荷較重的記憶，而非擦除記憶或治癒身體疾病。此為文章介紹的假說，相關研究的結果不等於做夢本身已被證實可治療心理創傷。']
  ];
  for (const [index,[topic,explanation]] of rows.entries()) {
    Object.assign(notes[id(index+1)] ??= {},{topic,explanation});
  }
  notes[id(48)].answerNote = '官方按 D 計分。原卷 D 本身只寫「該腦區的活動降低」，依第二段可知是指前額葉的相關區域。';
  for (const [number,title,url] of [
    [31,'美國 CDC 對妥瑞氏症和抽動的說明','https://www.cdc.gov/tourette-syndrome/about/'],
    [35,'美國 CDC 對抽動行為治療的說明','https://www.cdc.gov/tourette-syndrome/articles/behavioral-treatment-for-tics-that-works.html'],
    [37,'PREDIMED 地中海飲食研究','https://pubmed.ncbi.nlm.nih.gov/29897866/'],
    [50,'REM 睡眠與先前情緒經驗的研究','https://pubmed.ncbi.nlm.nih.gov/22119526/']
  ]) notes[id(number)].reference = [title,url];
  for (const [number,other] of [
    [2,'114-慈濟-英文-013'],[8,'115-慈濟-英文-009'],[16,'114-高醫-英文-027'],
    [20,'114-高醫-英文-042'],[27,'115-中國醫-英文-038'],[36,'114-高醫-英文-004']
  ]) {
    const here = id(number);
    (notes[here].related ??= []).push({id:other});
    ((notes[other] ??= {}).related ??= []).push({id:here});
  }
})();

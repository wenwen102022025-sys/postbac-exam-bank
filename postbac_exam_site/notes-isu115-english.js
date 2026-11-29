(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `115-義守-英文-${String(number).padStart(3,'0')}`;
  const rows = [
    ['字彙｜前所未有','A。Unprecedented 指前所未有，能作形容詞修飾 technology。Inebriated 指酒醉，introspective 指自省，retrospect 常用於 in retrospect，意為回過頭看。'],
    ['字彙｜有害的影響','A。Pernicious 表有害，尤其可形容不易察覺而長期累積的危害。Obscure 表晦澀或不知名，commodious 指寬敞，lucrative 指有利可圖。'],
    ['字彙｜徹底摧毀','C。Obliterated 表摧毀到原貌幾乎不復存在，搭配威力強大的爆炸。Alleged 指聲稱，circumvented 是規避，amassed 是累積。'],
    ['字彙｜無法反駁的證據','B。Incontrovertible evidence 指無可辯駁的證據，能支持主張被接受。Inconclusive 恰好表示尚無定論。Inconsolable 指無法安慰，considerate 指體貼。'],
    ['字彙｜引人注目','B。亮麗衣著讓她在人群中格外醒目，所以選 conspicuous。Conscientious 是盡責，reversible 是可逆，persistent 是持續或堅持。'],
    ['字彙｜貌似可信的虛假主張','A。Spurious 可形容表面可信、其實不真實的主張。題句以一直沒有看到具體證據說明說話者的推測。Furious 表憤怒，fortunate 表幸運，emergent 表新出現。'],
    ['片語｜抵擋或預防','C。Ward off X 表避免或抵禦 X，這裡的受詞是感冒。Count out 表排除，hand over 表移交，round down 表向下取整。題句用 is said to 轉述說法。'],
    ['字彙｜抵抗打擊並恢復的能力','D。Resilient 表有韌性，與題句的 cognitive reserve 呼應。Vulnerable 表易受傷害，方向相反。Revokable 表可撤銷，auspicious 表吉利。'],
    ['字彙｜根除','A。Eradicate diseases 指徹底消除疾病，符合本句預期達到的目標。Modify 是修改，gridlock 是使陷入僵局，proliferate 是大量增加。'],
    ['片語｜與價值觀衝突','D。At odds with X 表與 X 牴觸，對應題句中的個人價值或身分認同。In essence 是本質上，over the moon 是欣喜若狂，under the weather 是身體不適。'],
    ['字彙｜反覆盤問','C。Grill 除了指烤，也可指密集盤問某人，符合警方詢問嫌疑人的上下文。Dilute 是稀釋，dissolve 是溶解，consort 多搭配 with，指交往。'],
    ['搭配｜遭受困擾','B。Be afflicted with 可接疾病或使人痛苦的困境，搭配 crisis of confidence。Contaminated 表遭污染，intoxicated 表醉酒或中毒，bedraggled 形容外觀狼狽。'],
    ['搭配｜青少年偏差行為','D。Juvenile delinquency 是慣用語，指少年違法或偏差行為。Infestation 常指蟲害，empathy 是同理，detrainment 指下車或卸離列車。'],
    ['字彙｜希望驟降','A。Plummet 指急墜，銷售開始下降時，對生意成功的希望隨之驟降。Soar 指飆升，方向相反。Whiz 指快速掠過，scamper 是奔跑。'],
    ['搭配｜急切想得到工作','B。Be desperate for a job 表非常急著找工作，因此接到第一個機會就接受。Discarded 指被丟棄，defiant 是反抗的，dexterous 是靈巧的。'],
    ['文法｜there are 存在句','C。When 後須接完整從屬子句。There are 提供限定動詞，simultaneous bursts of impulses 是複數名詞片語。A 缺限定動詞及 of，B 缺主詞，D 只有分詞。'],
    ['文法｜現在分詞作方法狀語','B。Using 的邏輯主詞是主句的 scientists，開頭片語交代提高作物產量所用的方法。A 形式不對，C 無法獨立修飾，D 是完整句，單用逗號會形成逗號拼接。'],
    ['文法｜讓步從屬子句','A。Although 引出讓步子句，some varieties have 接完整主句。B 無故重啟主詞，應用 are classified according to。C 可改成 Patients who suffer from encephalitis have inflammation。D 可用 which has 連接。'],
    ['文法｜分詞並列與一致','C。Creating 與 raising 平行，交代攔水帶來的兩項結果。A 應改用 unlike 或 like 等能接比較對象的形式。B 的先行詞 molecules 為複數，應用 break。D 可在 covers 前加 that，讓 helps 成為主句動詞。'],
    ['文法｜過去反事實條件句','B。Had there been no improvements 等於 If there had been no improvements。倒裝省 if，搭配主句 would not have adopted 表過去的反事實。C 的 were 句型偏現在或一般假設，D 的存在句多了一個 had。'],
    ['文法｜過去分詞省略結構','D。Confronted with 可展開為 As they are confronted with…。主句主詞 western chemists 是面對藥價上漲的人。A、B 無法依現有標點接主句，C 的名詞片語缺少合適的句法連結。'],
    ['文法｜Not until 置首倒裝','C。Not until 開頭的限制性時間片語觸發主句部分倒裝，形式是 did + 主詞 + 原形動詞 begin。B 仍採一般直述語序。A 缺預期的倒裝結構，D 沒有限定動詞。'],
    ['文法｜名詞同位語','A。逗號後需要名詞片語對 bioluminescence 補充定義，given off by… 修飾 light。B 會接成逗號拼接的獨立句，C 的 that 子句不符合此處的定義結構，D 讓現有句子多出一個未連接的限定動詞。'],
    ['文法｜要求語氣的原形動詞','B。It is imperative that 後可用 mandative subjunctive，動詞保持原形 be，與 verified 組成被動語態。這是題目要測的「資料必須經查核」，不是敘述資料目前的狀態。'],
    ['文法｜比較級連動','A。The more…, the less… 表兩種變化連動，前段越仔細界定變數，後段所指的風險越低。B 的 lesser 不合此句法，C 少了 the，D 是最高級。'],
    ['克漏字｜prove fatal to','A。Prove fatal to 表結果證實足以造成致命打擊，在此比喻鐵路業可能撐不住。Abrupt 是突然，stealthy 是偷偷摸摸，wily 是狡猾。'],
    ['克漏字｜a rash of','D。A rash of strikes 指短期內接連爆發一系列罷工。Lapse 是疏失或中斷，flyer 是傳單，portfolio 指投資組合或作品集。'],
    ['克漏字｜擴散的比喻','C。Contagious 原指具傳染性，文中把一場罷工帶出下一場的情形比喻為蔓延。Incidental 表附帶，intermittent 表間歇，placid 表平靜。'],
    ['克漏字｜reach fever pitch','A。Reach fever pitch 是固定搭配，指緊張或激動程度升到極點。四個選項都有醫學聯想，但只有 fever 能和 pitch 組成此片語。'],
    ['克漏字｜貫穿文段的比喻','B。引號裡的 disease 延續前文 contagious 和 fever pitch 的比喻，把接連罷工形容成正在蔓延的疾病。Prognosis 是預後，prospect 是前景，deprivation 是匱乏。'],
    ['克漏字｜堵塞管道','B。Clog 指堵塞管道，後文 interruption of blood flow 重述了結果。Clone 是複製，cling 通常用 cling to 表緊附，console 指安慰。'],
    ['克漏字｜過去分詞表狀態','D。Blocked 修飾 blood vessel，表示血管被阻塞，與段落中的血流中斷相呼應。Terminated 是終止，veiled 是遮蔽，repulsed 是被擊退或感到厭惡。'],
    ['克漏字｜be banished from','A。Be banished from the diet 表被從飲食中剔除。作者先用 Some say 帶出有人主張全面禁食，再用 but 轉向自己的論述。Integrated 通常配 into，clarified 是釐清，dissented 是持異議。'],
    ['克漏字｜in moderation','C。In moderation 是固定搭配，指適量、有節制。原文在全面排除和節制攝取之間對照。In excess 是過量，harmony 和 inequality 不表示攝取份量。'],
    ['克漏字｜come into contact with','D。Be brought into contact with = 被帶到能接觸某物的狀態。此處的 with blood vessels 是搭配線索，detachment 反指分離，field 與 tolerance 均不合。'],
    ['文法｜地點關係副詞','C。Casa Italia 是用餐地點，where we ate last week 相當於 at which we ate last week。只填 which 缺少表示地點的介系詞，in that 是表示原因或範圍的連接形式。'],
    ['克漏字｜服務慢吞吞','A。Whereas 連接兩家店的差別，另一家 impeccable and quick，故這家的服務是 sluggish（遲緩）。Thriving 是興旺，savory 和 pungent 指味道或氣味。'],
    ['克漏字｜服務態度有禮','D。Courteous 是有禮的，與 friendly 同方向，也吻合 without being overbearing。Flourishing 是繁榮，momentary 是短暫，divergent 是分歧。'],
    ['克漏字｜陰沉不悅','B。Sullen 指陰沉、冷淡不悅，用來描述另一家服務員並與 rude 呼應。Potent 是強效，nostalgic 是懷舊，plausible 是看似合理。'],
    ['文法｜which 指涉前述情況','B。逗號後的 which 在 I find very off-putting 中作受詞，可指前一句描述的粗魯服務。That 不用於這種非限定關係子句，where 缺地點先行詞對應，while 無法補出 find 的受詞。'],
    ['閱讀｜引用歷史文本的用途','C。第一段先交代早期印度已有臉部手術，再說技術記載於早期文本，引用的作用是提供歷史記錄。這段沒有從文本推論宗教動機，也沒有把古今手術畫上等號。'],
    ['閱讀｜例子反駁過度概括','D。文章提到年輕男性的飲食疾患，再明說男女都關注美容手術，用男性的例子擴大討論對象。沒有證明美容手術會造成飲食疾患，亦未比較誰受到較大傷害。'],
    ['閱讀｜還原引文的否定與轉折','C。原段是 no longer judged on their abilities alone but on their appearance，外貌成為評價標準。題幹省去 no longer 和後半句，須回文確認完整語意。D 將這層轉變誇大為能力完全不受重視。'],
    ['閱讀｜以極端標準凸顯問題','D。作者援引偏低體重被視為理想，接著以 anorexic 及 unattainable 強調審美標準會鼓勵不健康的極端做法。C 將作者批評的媒體標準誤解成健康建議。'],
    ['閱讀｜不可及的理想維持需求','C。末段的因果是媒體維持難以達成的理想，消費者持續不滿意並購買產品，於是需求不減。A 假設理想很快達成，B、D 提出的獲利原因未見於文章。'],
    ['閱讀｜變化波及多個生活層面','C。Her feelings about herself 指自我感受，other aspects of her life 則把影響延伸到日常生活。A 與 B 各抹去一部分，D 把心理層面的影響誤當成生理變化的起因。'],
    ['閱讀｜區分功能改變與疾病','C。句中的 but 表轉折，生育能力的明顯變化仍可屬自然的生理階段。A 把自然變化誤推成不會困擾任何人，B、D 另添用藥和年齡的絕對結論。'],
    ['閱讀｜辨認轉換期的早期階段','B。First signs 表示進程的早期表現，transition toward menopause 則交代發展方向。A 把兩個時點混為一談，C 只取症狀例子，D 把文中的年齡敘述改成硬性界線。'],
    ['閱讀｜條件語限定適用範圍','B。Without any obvious … cause 限定何種停經情況可依文中定義判斷。若另有疾病或生理因素可解釋，單靠未來經的時間長度無法套用該句。文中並未設置症狀嚴重度門檻。'],
    ['閱讀｜定義與經驗差異的主旨','C。首段將更年期放在自然老化脈絡下，次段說明過渡期、定義條件及症狀差異，末句也強調個人與社會文化因素。其餘三項把部分內容誇大成可忽略更年期、純社會建構或必然重病。']
  ];
  for (const [index,[topic,explanation]] of rows.entries()) {
    Object.assign(notes[id(index+1)] ??= {},{topic,explanation});
  }
  notes[id(23)].answerNote = '官方答案 A 考的是同位語。原卷四選項皆使用 heartless，形容發光時應為 heatless（不伴隨明顯熱量）。';
  notes[id(43)].answerNote = '官方答案 C。題幹引文省去了原文的 no longer。';
  for (const [number,other] of [
    [20,'114-義守-英文-021'],[20,'115-私醫-英文-016'],[24,'115-高醫-英文-028']
  ]) {
    const here = id(number);
    (notes[here].related ??= []).push({id:other});
    ((notes[other] ??= {}).related ??= []).push({id:here});
  }
})();

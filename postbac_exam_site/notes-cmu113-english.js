(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '113-中國醫-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['字彙｜inundate 淹沒','D。Was inundated by the tsunami 表村莊被海嘯淹沒。Infatuated 是迷戀的，indulged 是被縱容或享受，indisposed 可表示不適。'],
    ['字彙｜implacable 無法平息的','A。敵人持續迫害他，implacable 表難以安撫、沒有妥協餘地。Impercipient 表缺乏察覺，impaired 指受損，impermeable 指不可滲透。'],
    ['片語｜desist from doing','A。Desist from + V-ing 表停止做某事，符合命令停止威脅的語境。Swindle 是詐騙，canonize 是封聖，grudge 作動詞可指吝於給予。'],
    ['片語｜keep one’s eyes peeled','B。Keep one’s eyes peeled 表張大眼睛留意，以免錯過相約的人。Peeved 指不悅，perched 指棲坐，piled 指堆起。原卷的 Just kept their eyes 措辭不完整，若寫成直接叮嚀可用 Just keep your eyes peeled。'],
    ['外來語｜en masse 表集體行動','C。En masse 表全體一起，符合鈴響後一群人朝餐廳門移動。En croute 指外包酥皮等做法，en clair 指明文，en brosse 與短刷狀髮型相關。'],
    ['字彙｜didactic 教誨性的','D。後文說這些對話保存了思想、啟發求知者，didactic 指帶教學或教誨性質。Prosaic 是平淡的，grating 是刺耳的，mercurial 是善變的。'],
    ['字彙｜divergent opinions 意見分歧','C。Although 把外表相同與看法分歧對照，widely divergent 是差距很大。Disconsolate 指極度沮喪，distinguished 指卓越或受敬重。'],
    ['字彙｜prowess 高超技巧','B。教師的技巧高超和同僚的 maladroit（不熟練）相對。Excess 指過量，profligacy 指揮霍，orthodoxies 指傳統信念或正統見解。'],
    ['片語｜feel an affinity with','C。Affinity with 表對某人或某事有親近感或相似感，對應 a great deal in common。Apathy 是冷淡，adherence 是遵循或附著，acknowledgement 是致謝或承認。'],
    ['字彙｜soporific 使人想睡的','A。末尾 induce … sleep 點出催眠語意，soporific effect 指讓人想睡的效果。Coruscating 指閃耀，debilitating 指使人衰弱，sedulous 是勤勉的。'],
    ['文法｜because 引出原因','D。騎車通勤的原因是買不起車，Because 最符合因果。Though 表讓步，whereas 表對照，unless 表除非。'],
    ['文法｜as soon as 引出接續事件','A。As soon as I get your call 表一接到電話就離開。時間副詞子句用現在簡單式表未來即可。No sooner 常須搭 than，並配合句型倒裝。'],
    ['文法｜when 子句與 encounter 的受詞','B。When they encounter … 是完整的時間副詞子句。Encounter 可直接接受詞 favorable conditions，不須 of。一般情況以現在式敘述，無需 will。'],
    ['文法｜not only … but also …','C。Not only for A but also for B 把兩個介系詞片語並列。只填 also、in addition 或 moreover 都缺少和 not only 配合的 but。'],
    ['片語｜damage to + 受損物','C。Retard 在題中表示延緩，後面直接接 damage。Damage 表損害通常不可數，以 to the passenger cabin 說明受損的對象。原卷 modem aircraft 依上下文應是 modern aircraft。'],
    ['用法｜practicing lawyer 執業律師','B。Practicing 強調除了是學者也實際執業。Practiced 偏經驗老到，practical 是務實的，practicum 為實習課程。'],
    ['用法｜vendor 作名詞修飾 exhibitions','C。Vendor 指供應商，作名詞定語表示供應商參加或主辦的展覽。Vended 是賣出的，vending 常指販賣活動或自動販賣。'],
    ['片語｜make a down payment','A。購屋融資語境中的 down payment 是頭期款，先付一部分價款，其餘另行融資。Low 或 high 只描述金額高低，不能替代固定名稱。'],
    ['用法｜leave something at home','B。I’ve left my wallet at home 表錢包留在家裡。Forget 的過去分詞是 forgotten，A 的 forgot 形式不對。Abandon 有刻意拋下之意，quit 不用於遺忘物品。'],
    ['片語｜be in the business of doing','A。In the business of doing 某事可指以某事為工作或慣常事務。說不做指點別人的事，用 not in the business of telling others what to do。'],
    ['克漏字｜rely on 依賴','B。Rely on 是固定搭配，接所依靠的人或資源。這裡的說法出自報導，後一句緊接企業的否認，閱讀時要保留兩者的歸屬。'],
    ['克漏字｜dubbed 作被動分詞','D。A practice dubbed “AI washing” 等於 a practice that is dubbed “AI washing”。Dub 作動詞是給某物起稱號，過去分詞修飾 practice。'],
    ['克漏字｜extensive training 大量訓練','A。Extensive 指廣泛、大量的，可修飾 training。Intransitive 指不及物，adoptive 是收養相關的，vindictive 表報復心強。'],
    ['克漏字｜pitch 是向投資人推介','C。新創為爭取資金向投資人簡報、推介的說辭叫 pitches。下一句提到 Competition for funding，正好呼應募資語境。'],
    ['克漏字｜ambiguity 定義含混','B。This 回指前句缺少一致定義，因而有 ambiguity。Rigorism 偏嚴格主義，dogmatism 是武斷教條，heterodoxy 指異端或非主流觀點。'],
    ['克漏字｜inasmuch as 表原因','D。題文在空格後已有 as，因此選 inasmuch，合成 inasmuch as，表示由於影像選擇性呈現真相。Since、because 可引出原因，但不能再與這裡的 as 串接。'],
    ['克漏字｜what 包含先行詞','B。What they portray 等於 the things that they portray，整個片語是 distorting 的受詞。Which 沒有前置名詞可承接，that 也不能在這個位置兼任所缺的受詞。'],
    ['克漏字｜progressive 逐步前進','A。From opinion to truth 說明推理從意見逐步走向真理，progressive movement 最相符。Transgressive 表踰越規範，repressive 是壓制性的，reflexive 多指反身或反射。'],
    ['克漏字｜tears well up 淚水湧出','C。Well up 指液體或情緒湧上，as tears in the eyes 是直接線索。Clear up 是澄清或轉晴，match up 表相符，sign up 是報名。'],
    ['克漏字｜overturn 推翻既有規範','A。影像在段落中被描寫成挑戰既有的思想約束，所以用 overturn。Overdo 是做得過頭，overlap 是重疊，overcrowd 是使過度擁擠。'],
    ['克漏字｜hitch a ride 搭便車','C。Hitch a ride 是固定用法，文中比喻剛毛蟲附著在珊瑚上隨之進入水族箱。Attaching、tethering 可以描寫連結，不能自然接成這個慣用語。'],
    ['克漏字｜retract 表縮回','A。句中說通常看不到牠完整伸展的長度，說明身體往內縮，are retracted 最符合。Reconciled 是和解，revolted 是反抗或厭惡，refrained 是克制。'],
    ['克漏字｜contend that 提出主張','C。Literature has contended that … 表過去文獻主張某事。後接 asserting 進一步展開此主張。Preclude 表排除，revoke 指撤銷，agitate 主要指煽動或擾動。'],
    ['克漏字｜pose no threat','B。Pose a threat 表構成威脅，因此 pose no threat 即不構成威脅。後句把小型個體描述為清除殘屑的食腐者，語意一致。'],
    ['克漏字｜voracious 表貪吃的','D。Voracious eaters 指食量大、貪吃者，與可能造成水族箱損害的敘述相接。Mendacious 表不誠實，capricious 是反覆無常，auspicious 是吉利的。'],
    ['克漏字｜elitism 與平等機會相對','D。作者問機會是否均等，或制度是否偏重少數較有資源的人，故用 elitism。Egoism 指利己，altruism 是利他，aphorism 是格言。'],
    ['克漏字｜inherent in 固有於','B。Inherent in the system 指制度內建或固有的特質。Inextricable 常搭 from 說無法分離，irrevocable 表不可撤回，irresistible to 指令人無法抗拒。'],
    ['克漏字｜perpetuate inequalities 延續不平等','C。排行榜可能維持既有的不平等，因此用 perpetuate。Perpetrate 常接犯罪或壞事，permeate 表滲透，palliate 指緩解。'],
    ['克漏字｜perceive 表看待','A。How the public perceives it 表社會大眾如何看待雙層制度。Aggravate 意為加劇，persist 指持續，aggregate 是集合或合計。'],
    ['克漏字｜less privileged 資源較少','D。Scholarships or bursaries 幫助較缺資源的青年支付高等教育費用，因此用 less privileged。Oppressed 偏受壓迫，prejudiced 是有偏見，overthrown 是遭推翻。'],
    ['閱讀細節｜羅馬與希臘的早期形成','A。第二段明說希臘由多個分散城市成長，羅馬由單一政治實體逐步擴張。B 把以海路擴展和以陸上征服擴張的對照顛倒。'],
    ['閱讀推論｜Horace 對羅馬輕視創新的批評','D。反問假設希臘也像羅馬人輕視新事物，便不會有那麼多古代作品流傳，暗示羅馬相較希臘較看輕創新。文中引的是一種羅馬人的自我批評。'],
    ['閱讀主旨｜羅馬的凝聚與希臘遺產','C。前半談疆域和治理的凝聚機制，後半承認羅馬深受希臘影響，再談羅馬在法律等領域的成就。C 同時涵蓋各部分，並未誇大成任何一方全面優越。'],
    ['閱讀判斷｜羅馬吸收了希臘思想','B。題問哪項不為真。文章說羅馬採納希臘宗教和道德哲學、以希臘作家為模範，所以「完全排斥」和文本矛盾。A、C、D 都有正面文字線索。'],
    ['閱讀標題｜控制、凝聚與跨文明影響','C。C 涵蓋羅馬制度凝聚、控制方式以及希臘－羅馬文化遺產。A 偏向軍事，B 只看希臘文學與哲學的影響，D 把文章誤作希臘衰亡史。'],
    ['閱讀主旨｜AI 的效益和病人安全風險','D。文章同時說 AI 可改善決策、也可能因族群差異、流程或訓練而帶來錯誤，並討論如何監測。FDA 和傳統決策支援是其中的例子。'],
    ['閱讀判斷｜院方調查與廠商回報角色','D。文中說由醫院確認問題出在演算法、院內政策流程或人員訓練，並依情形向製造商等對象回報。D 把不同角色說成醫院與廠商共同執行相同調查。A 也把「建議建立機制」寫得近似既定要求，答題以官方 D 為準。'],
    ['閱讀字彙｜mandate 表要求','A。Mandate governance structures 是以規範要求設立治理架構。Commission 可表示正式交付任務，是選項中最接近者；在此用 require 或 order 會更貼切。'],
    ['閱讀推論｜事先規劃與模擬用於減害','D。作者直接把 developing plans 和 using simulation 接到 mitigate potential harms，說明目的在事先發現風險及改進準備。文章未否定模擬或支持無監管部署。'],
    ['閱讀標題｜AI 與病安的雙面性','B。標題同時點出提升照護的機會與造成病安事件的風險，符合全文結構。診斷、傳統決策支援、FDA 規範都只覆蓋部分內容。'],
  ];
  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });
  for (const [number, answerNote] of [
    [4, '原卷作 Just kept their eyes。固定用法是 keep one’s eyes peeled；原句若改成直接叮嚀，可寫 Just keep your eyes peeled。'],
    [15, '原卷作 modem aircraft，按上下文應是 modern aircraft。'],
    [47, '官方採 D。A 也將作者對非 FDA 許可技術的通報建議寫得近似既定要求。依原文語境作答。'],
    [48, '官方採 A。Commission 是選項中較近者；此處 mandate 精確義是「要求」或「規定」。'],
  ]) notes[id(number)].answerNote = answerNote;
  notes[id(25)].reference = ['美國 SEC 2024 年 AI 洗白案件公告', 'https://www.sec.gov/newsroom/press-releases/2024-36'];
  notes[id(46)].reference = ['JAMA Health Forum 原文：沿用病安架構治理院內 AI 的觀點', 'https://jamanetwork.com/journals/jama-health-forum/fullarticle/2820406'];
  for (const [number, other] of [
    [10, '112-高醫-英文-007'],
    [12, '111-私醫-英文-019'],
    [14, '112-中國醫-英文-012'],
    [22, '115-私醫-英文-014'],
    [22, '114-義守-英文-033'],
    [27, '112-私醫-英文-020'],
    [46, '114-中興-英文-036'],
    [49, '112-高醫-英文-051'],
    [50, '114-中興-英文-040'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item => item.id === to)) notes[from].related = [...related, {id: to}];
    }
  }
})();

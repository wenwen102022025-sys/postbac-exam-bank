(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '112-私醫-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['字彙｜insolvency 無力清償','B。Claim assets 指向對資產的求償，符合公司無力清償（insolvency）的語境。Assimilation 是同化，autocracy 是獨裁政體，resurgence 是復甦或再度興起。'],
    ['字彙｜cognitive dissonance 認知失調','B。信念、態度或行為之間發生衝突，並讓當事人感到不舒服，就是 cognitive dissonance。Discretion 指斟酌裁量，deviation 是偏離，deference 指敬重或順從。'],
    ['字彙｜degenerative joint disease','D。Degenerative 指組織或功能逐步退化，與 joint disease 搭配為退化性關節疾病。Meditative 是冥想的，impulsive 是衝動的，prospective 是預期或未來的。'],
    ['片語｜on the brink of','C。On the brink of extinction 指瀕臨滅絕，brink 原指邊緣。Blink 是眨眼，plank 是木板，quack 可指鴨叫或冒牌醫生。'],
    ['字彙｜a check bounces 表退票','A。帳戶沒有足夠款項時，支票無法兌付，可說 the check bounced。Rolled、slid、hopped 分別描述滾動、滑動、跳躍。'],
    ['片語｜pertain to 與某事有關','C。Pertain to the murder case 修飾 evidence and documents，意思是與該案有關。Detain 是拘留，maintain 是維持，retain 是保留。'],
    ['字彙｜inherent 內在固有','A。Without receiving additional training 暗示才能本來就具有，因此選 inherent。Indifferent 是漠不關心，inevitable 是不可避免，inclusive 是兼容或包容的。'],
    ['片語｜compatible with 相容','B。軟體能否與作業系統一起運作，用 compatible with。Amicable 表友善，adaptable 通常接 to 表能適應，amenable to 常指願意接受。'],
    ['字彙｜ecological disaster 生態災難','B。The specter of 指令人憂慮的威脅，生態系失去維持生命所需的產氧能力呼應 disaster。Cessation 是停止，element 是要素，homicide 指殺人。'],
    ['片語｜the advent of 某事的出現','B。The advent of the vaccine 指疫苗問世，句子用它標示時間分界。Access 表取得途徑時常接 to，accord 是協議，addition 指增加或附加物。'],
    ['文法｜否定副詞置首倒裝','C。Never before 置首後，助動詞 has 移到主詞 genetics 前，接 been explained 形成現在完成式被動。A 若有明確的過去參照點，才有使用 had 的理由。'],
    ['文法｜urge + 人 + not to + 動詞','C。Urge the staff not to miss 是敦促員工不要錯過。Urge + 受詞 + to 不定詞，否定詞 not 放在 to 前。A 反而是敦促員工錯過機會。'],
    ['文法｜rather than 表取捨','C。Rather than being quiet and passive 表與保持沉默被動相對，後文教師希望學生發表意見和提出建議。更清楚的改寫是 The teacher wants us to state our opinions rather than remain quiet and passive。'],
    ['文法｜建議句型與原形動詞','A。Recommend that 後的建議子句可用原形 go，否定在前加 not。入口考試將至，所以建議他別去派對。B、C、D 分別帶出過去事實、過去計畫或能力限制的語氣。'],
    ['文法｜過去分詞作定語','B。Specified 是過去分詞當形容詞，a specified amount 指已設定的金額。Specification 是名詞，specifically 是副詞，specifying 的主動語意與金額所處的角色不合。'],
    ['文法｜比較子句用 did 代替動詞','B。Did 代替前文 knew about the planets 的概念，關係子句 worshipped them 把 the ancients 定在過去。Than did the ancients 等於 than the ancients did。'],
    ['文法｜provided that 引出條件','A。Provided that 等於 on condition that，後接完整子句 we don’t neglect them。In spite of 與 owing to 後通常接名詞或動名詞。No matter what 引出的是讓步。'],
    ['文法｜even if 引出讓步','A。Even if 接完整從屬子句，意思是即使前述情況發生，後面的結果仍成立，與主句 still 呼應。Due to the fact that 會把前句變成原因。'],
    ['文法｜once every + 時段','A。Once every ten and a half years 表每十年半一次。Once 在 every 之前，ten and a half 作為完整數量修飾 years。'],
    ['文法｜what 引出名詞子句','D。May influence 提供主句謂語，what he or she finds attractive in others 整個子句作 influence 的受詞。What 同時在子句內作 finds 的受詞。'],
    ['克漏字｜known as 的分詞片語','B。Known scientifically as … 是被動含義的分詞片語，修飾逗號後的 transplants。Knowing 帶主動語意，D 的 being known 暗示正在經歷的情況，這裡直接介紹已使用的名稱。'],
    ['克漏字｜from as early as','C。From as early as the 17th century 指紀錄最早可追溯至 17 世紀。Longer than 與 further than 表比較，無法直接標出這個時間起點。'],
    ['克漏字｜a variety of + 複數名詞','A。A variety of animals 指多種動物，下一句成分再指出最常見的一種。若用 many，應寫 many varieties of，variety 也必須配合變複數。'],
    ['克漏字｜whose 表所有關係','C。Whose 修飾其後的 zest for life，意思是那些年長男性的生命熱情。Which、what、where 都無法直接在這裡表示所有關係。原文 were 的用法有瑕疵，zest 作主詞通常搭 was。'],
    ['克漏字｜who 引出補述關係子句','D。逗號前的 Carrel 是人，以 who 接 developed 作為補充說明。Which 通常指物，B 只給了 whose 加名詞片語，缺少關係子句的謂語。'],
    ['克漏字｜unprecedented 前所未有','C。Unprecedented torrent of information 指前所未有的大量資訊，呼應用工具整理 big data 的需求。其他三詞分別是未經祝聖的、教育程度不足的、不表同情的。'],
    ['克漏字｜distort 資訊扭曲','D。To twist public opinion 說明有人可能扭曲呈現方式來影響輿論，故用 be distorted。Dismantled 表拆解，disinfected 表消毒，discomfited 表使窘迫不安。'],
    ['克漏字｜get duped 受騙','D。文章解釋人較相信影像，因此可能在大量資料中受騙。Duped 表受欺騙，charged 可指被起訴或被收費，dispelled 是被驅散，cackled 是咯咯笑。'],
    ['克漏字｜prominent 顯眼','C。色彩提示可讓某些數據在視覺上更醒目，對應 prominent，後文 stand out 也呼應此意。Evanescent 是短暫易逝，insurgent 是叛亂的，truculent 是好鬥的。'],
    ['克漏字｜scale 座標軸刻度','D。X or y-axes 提示圖表座標軸。改變刻度或顯示範圍，即使原始資料一樣，也能改變斜率或差距帶來的視覺印象。Foils、laities、rallies 都指其他事物。'],
    ['克漏字｜keep someone hooked','B。Hooked 在此指持續著迷，keep us as hooked as possible 即讓使用者盡可能持續使用。Fooled 是受騙，looked 不表這種狀態，doomed 是注定失敗或遭殃。'],
    ['克漏字｜manipulate 操弄','D。聳動標題是操弄讀者注意力的手段，因此用 manipulate our attention。Alienate 是疏遠，debilitate 是削弱身體或能力，emulate 是仿效。'],
    ['克漏字｜feel stressed 壓力感受','B。Feel 此處是連綴動詞，接形容詞 stressed 說明人的心情。Stress 是名詞或動詞，stressing 多用於強調某事的動作。'],
    ['克漏字｜whose + 名詞作關係子句主詞','D。Whose dopamine activation 整組作 leads 的主詞，whose 指前面的 reward system。A、B 各已含一個限定動詞，後面直接接 leads 會衝突。C 在 whose 後直接放 activate，缺少名詞中心詞。'],
    ['克漏字｜crave 強烈渴求','C。Crave 可直接接受詞 it，語意是為了找回愉悅而很想再使用它。表達對某物上癮通常說 be addicted to it，awake、notify 與此處無關。'],
    ['閱讀主旨｜新加坡毒品問題的挑戰','C。文章依次談地理與走私問題、政府的嚴格政策、人權團體的反應及政策背景。B、D 分別只放大英國背景、人權批評，A 則把探討議題寫成提出解法。'],
    ['閱讀推論｜零容忍政策的後果','D。第三段引述人權團體的觀點，指出許多受死刑影響者是處境脆弱者，小角色遭處決，幕後主導者卻可能逃過懲罰。D 最貼近此段論點。題文的 many 並未提供可證明 mostly 的比例。'],
    ['閱讀字彙｜adamant 意志堅定','B。政府堅稱嚴刑有嚇阻作用並主張續行，這份堅持用 unshakable 最接近。Imminent 是即將發生，disputed 是有爭議，insufficient 是不足。'],
    ['閱讀字彙｜lenient 寬鬆','A。其他國家採取較寬鬆的做法，和新加坡的 harshest drug laws 對照。Not strict 最直接對應 lenient，not oppressive 涉及是否具有壓迫性。'],
    ['閱讀標題｜政策議題的範圍','D。Strict Enforcement on Drugs in Singapore 同時涵蓋管制、執法及民間批評。C 僅涵蓋死刑，B 偏向犯罪史，A 把文章縮成對人權議題的單方面批評。'],
    ['閱讀細節｜黃金成為通用貨幣','A。題文以 due to its durability and versatility 明確給出原因，即耐久且用途多。稀有、明亮、延展性和重量都未在這句被列為原因。'],
    ['閱讀指涉｜This marked the dawn','B。This 指上一句所述 1600 年代投資者資助前往新大陸的交易者與殖民者。Dawn 對應題幹的 onset。貨幣兌換較早，信用卡與加密貨幣出現得較晚。'],
    ['閱讀細節｜比特幣是數位形式','D。文章說比特幣 solely as digital constructs，並說沒有政府發行或控制。A、B、C 的實體、形狀和金屬價值都取自前文對其他支付工具的描述。'],
    ['閱讀因果｜大量硬幣處理不便','B。原文先指出大量硬幣變得不便處理，再用 Consequently 引出採用紙幣。B 把運送與儲存不便概括為直接原因，文章未指定紙張成本或金融機構興起是主要驅動力。'],
    ['閱讀定義｜fiat money 法定貨幣','D。題文用 where 子句解釋，由政府確立其貨幣地位，價值不與實體商品掛鉤。B 將它與先前可換回金銀的紙幣混淆，A 與 C 則加入題文沒有的限制。'],
    ['閱讀主旨｜個人化醫療概述','A。文章包含概念、歷史、基因研究、臨床用途與研究限制。B 的 1700 年代與文中的 19 世紀中葉不同，C 把少數質疑放大成主軸，D 的獸醫用途未出現。'],
    ['閱讀細節｜治療依個人狀況調整','C。Tailor medical treatments according to the individual’s unique genetic makeup 指利用個人資料選擇更適合的做法。A 把觀察細胞反應誤成加速反應，B、D 也偏離文中目標。'],
    ['閱讀細節｜人類基因體計畫的目標','B。題文直接說明 aim was to map all the genes within the human body，對應 B。A 為製造基因，C 為跨歷史比較，D 為開發藥物，都和這個目標不同。'],
    ['閱讀字彙｜gauge 評估','B。Gauge their predisposition to diseases 指評估罹病傾向，judge 最接近。Alter 是改變，evoke 是喚起，dictate 是指示。'],
    ['閱讀應用｜利用遺傳資訊評估風險','A。文末談醫師用資訊預判健康問題，再規劃個別化治療或預防策略。B 是方法背景，C 所稱已證實可靠和文中仍需研究不符，文章未談 D 的成本。'],
  ];
  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });
  notes[id(24)].answerNote = '官方採 C。保留原卷 were，文法上 zest 為單數時通常搭配 was。';
  notes[id(37)].answerNote = '官方採 D。題文以 many 描述受影響者，沒有提供比例來證明選項中的 mostly。';
  for (const [number, other] of [
    [11, '114-義守-英文-019'],
    [11, '115-高醫-英文-022'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const note = notes[from];
      if (!note) continue;
      const related = note.related ?? [];
      if (!related.some(item => item.id === to)) note.related = [...related, {id: to}];
    }
  }
})();

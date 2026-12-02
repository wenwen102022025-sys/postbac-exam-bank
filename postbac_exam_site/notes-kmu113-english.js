(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '113-高醫-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['字彙｜equivocation 含糊其辭', 'A。To avoid making clear commitments 說明講者刻意以含糊的措辭避免明確表態。Ambiguity 最接近，但也可指無意造成的歧義。Clarity 方向相反，brevity 只描述篇幅簡短。'],
    ['字彙｜digressive 偏離主題的', 'E。Delving into related topics not directly linked to the main subject 描述講者由正題岔到旁支。Meandering 帶有迂迴、缺乏直線進展的意思。Irrelevant 說得較重，題幹明說那些話題仍有關聯。'],
    ['字彙｜depletion 資源耗減', 'E。魚群存量減少使漁業受損，reduction 最符合。Depletion 尤其常用於資源或儲備經消耗而減少。Enlargement 與 overflow 都指向增加或超量。'],
    ['字彙｜deftly 巧妙地', 'D。電影巧妙地讓高科技前提具有人的情感或生活感。Deftly 強調熟練靈巧，ingeniously 強調巧思，最貼近。Clumsily 是笨拙地，brusquely 是唐突簡慢地。'],
    ['字彙｜spiralling violence 暴力迅速升高', 'D。See no end to 暗示局勢持續惡化，spiralling 在這裡表示愈演愈烈，近於 escalating。Ecstatic 與 euphoric 都表示極度愉快，edifying 表有教益。'],
    ['字彙｜decimate 大量消滅', 'E。Severe threat to biodiversity 提示海洋生物受到大量破壞，annihilate 是選項中最接近者。Annihilate 常有完全摧毀之意，語氣強於 decimate。Ameliorate 表改善，方向相反。'],
    ['字彙｜perilous 危險的', 'B。可能與野生動物碰撞，鄉間道路具有風險。Precarious 可表示不安全或不穩，最接近 perilous。Precautionary 指預防性質，precipitous 可指陡峭或突然。'],
    ['字彙｜unadorned 無裝飾或佐料的', 'E。後半與加醬調味對照，unadorned 指扇貝以簡單原味呈現。Austere 有樸素、少裝飾之意。Aesthetic 指美感，anterior 指位置在前。'],
    ['字彙｜pedestrian 平淡乏味的', 'E。形容演講時 pedestrian 指平庸而欠缺趣味，prosaic 同樣可指平凡、缺乏想像力。Prodigious 表驚人或極大，procedural 只說與程序有關。'],
    ['字彙｜paramount 首要的', 'B。Of paramount importance 表具有最高重要性。Preponderant 指占優勢或分量最大，是本題最接近的選項。Preparatory 是預備的，preposterous 是荒唐的。'],
    ['慣用語｜sleight of hand', 'D。Sleight of hand 原指魔術中的巧妙手法，financial sleight of hand 比喻運用帳務手法做出利潤增加的表象。Genuine growth 提供對照。Surplus 指盈餘，不能構成此慣用語。'],
    ['字彙｜candid 坦率的', 'A。While 將政客的迂迴回應與公眾期待的直接表態對比。A candid remark 是坦誠直率的言論。Evasive 表閃躲，laconic 只表示簡短。'],
    ['字彙｜breathing apparatus 呼吸裝備', 'C。潛水者上船前檢查的為呼吸器具，apparatus 可指執行特定功能的一套設備。Apparition 是幽靈或幻影，apparatchik 指政黨或官僚機構的幹部。'],
    ['字彙｜galvanize 鼓動行動', 'D。與 activate 並列，句意為團隊帶動各層級的人加入語言復振。Galvanize people to act 表激發人們採取行動。Demoralize 表打擊士氣，paralyze 表使癱瘓。'],
    ['字彙｜populism 民粹主義', 'E。逗號後的 a people’s movement 解釋前面的詞，指以人民為號召、抵抗全球化力量的政治動員。Ethnocentrism 重在以自身族群為評判中心，未必構成人民運動。'],
    ['字彙｜vindictive 懷有報復心的', 'E。除了勝訴還要加懲對手，vindictive 表出於報復。Melancholic 是憂鬱的，sagacious 是睿智的，都無法對應希望對方受到額外懲罰的動機。'],
    ['搭配｜leaven with humour', 'E。Leaven 原指發酵，在此引申為給嚴肅演講加入些許幽默，使氣氛較輕鬆。Bombarded with 是被大量訊息或攻擊轟炸，與 a little humour 的調和效果不合。'],
    ['搭配｜dereliction of duty 怠忽職責', 'B。Be found guilty of dereliction of duty 表被認定怠忽職責。Discretion 是裁量或審慎，disposition 可指性情或安排，都無法構成題意所需的失職。'],
    ['搭配｜in miniature 以微縮形式', 'C。模型鐵路的建築、橋梁和樹木都按較小尺度呈現，in miniature 為固定搭配。In vain 表徒然，at its peak 才是達到高峰。'],
    ['字彙｜disavow 否認涉入', 'A。為避免承受批評，她聲稱自己沒有參與招聘醜聞。Disavow any involvement 表否認有牽連。Displace 是取代或移位，distend 是使膨脹。'],
    ['文法｜But for 與過去反事實被動', 'E。But for the leg injury 相當於 if it had not been for the leg injury。入選是未發生的過去結果，用 would have been picked。受選者是 he，須使用被動。'],
    ['文法｜have trouble doing', 'C。Have trouble managing her time 表她很難管理時間。Trouble 後可直接接 V-ing，也可寫 have trouble with time management。To manage 在這個固定結構不合。'],
    ['文法｜that 引導主詞子句', 'C。That the electricity rate will rise … 整段作主詞，is expected 才是主句謂語。子句已有完整主謂，無需用 what 或 which 填補句內成分。題卷 by average 11% 較自然的寫法是 by an average of 11%。'],
    ['文法｜located 作被動分詞', 'D。Located halfway … 是修飾 Tuvalu 的分詞結構，可理解為 Tuvalu, which is located halfway …。Locating 會把 Tuvalu 讀成主動尋找位置，has been located 則會另立一個沒有連接詞的謂語。'],
    ['文法｜recommend that 與否定被動', 'B。建議用 recommend that + 主詞 + 原形動詞。窗戶是被打開的一方，原形被動為 be opened，否定放在 be 前。英式用法也可用 should not be opened，D 缺 be。'],
    ['挑錯｜as long as 與 unless 的條件方向', 'E。通常三天內回覆、出差時有可能例外，應寫 unless he is away，或 as long as he is not away。原句 as long as he is away 在結構上可以成立，但把出差變成通常回覆的條件。Should students have … 是 If students should have … 的倒裝。'],
    ['挑錯｜with + 名詞 + 被動分詞', 'C。各領域的進展是「被期待」的，用 with advancements expected。Expecting 會把 advancements 讀成主動期待的主體。最後 that will shape 引導關係子句，修飾 factors。'],
    ['挑錯｜when + 過去分詞', 'C。按出題意圖，色彩在深海中「被吸收」應用 when absorbed。Absorbing 會讀成色彩主動吸收某物。現象寫得更清楚時，可直接描述深處缺少紅光，使紅色外觀看起來近黑。Blending 表外觀變化帶來的結果。'],
    ['挑錯｜commit to + 名詞或動名詞', 'B。題意是州長承諾降低負擔，可寫 had committed to lowering the burden，to 在此為介系詞。原卷的 none of his promise 若指多項承諾，常寫 none of his promises was kept。Which 引導補充子句，說前面的結果令民眾失望。'],
    ['挑錯｜shocked 描述感受', 'C。公眾是感到震驚的一方，用 felt shocked and sad。Shocking 表令人震驚，可用於形容失竊事件。Exhibited in the grand museum 是後置的被動分詞，修飾 painting。'],
    ['閱讀主旨｜提出政策主張', 'A。開頭提出禁令及對小商家的衝擊，後段主張以適用於各社群平台的隱私規範回應。鑽油事件是舉例，作者也沒有把文章寫成推廣 TikTok 的廣告。'],
    ['閱讀標題｜TikTok 禁令的影響', 'C。文章由禁令對家庭、小商家與公民交流的影響出發，再談什麼規範能減少傷害。商業模式只是文章的一個側面，其他標題也缺少禁令與其衝擊。'],
    ['閱讀功能｜案例支持政策影響力', 'B。第二段將倡議信件與政策回應並列，作者用來說明平台動員可影響政府決策。答題看案例在文章中扮演的角色，無需把敘事本身視為已證實的因果結論。'],
    ['閱讀指涉｜its 指 TikTok', 'D。先說 this could only prove the influence of social media like TikTok，下一句 its real impact 延續 TikTok 的影響力。The government 是察覺影響力的一方，並非此處影響力的來源。'],
    ['閱讀細節｜規範適用於各平台', 'C。第二段末主張規範所有社群媒體公司。第三段補充制訂完整的資料隱私法可保護使用者，也讓平台繼續存在。A、E 都沒有相應的作者提案。'],
    ['閱讀反向題｜作者沒有否定 AI 作品價值', 'E。作者說人類創作來自生活體驗，但也承認 AI 能模仿風格、提供洞見。A、B、D 對應人的經驗、想像力及文字之外的意義，C 可由想像、同理與反思等心智能力概括。'],
    ['閱讀細節｜AI 可輔助人類作者', 'B。文中提出 AI 可辨識敘事與語言的模式，提供作者可能未見的新視角。C 與文中「可以模仿名家風格」直接相反，A 把輔助推成全面取代。'],
    ['閱讀主旨｜AI 如何補充文學創作', 'B。官方取 B。文章承認機器生成與人的生活經驗有差別，最終落在 AI 可拓展創作可能、文學仍倚賴人的經驗。C 也抓到科技與創造力的關係，但範圍超出段落聚焦的 AI 與文學。'],
    ['閱讀推論｜人與 AI 協作敘事', 'C。結尾以 the intersection of AI and humanity 指向協作，同時保留人類照見自身經驗的角色。A、B、E 把輔助作用放大成支配或取代。'],
    ['閱讀字彙｜complement 相互補充', 'E。AI 提供模式分析與新視角，使創作所得更完整，因此 complement 接近 combine well with。Compete against 是競爭，generate from 是源自，兩者皆沒有互補的意思。'],
    ['閱讀標題｜火山的實體與情感衝擊', 'A。前段比較火山活動造成的傷亡與破壞，後段說預警能保命，家園與社群的損失卻可能持續。A 同時涵蓋兩層；E 只抓住冰島的例子。'],
    ['閱讀插句｜預警可減災，文化損失仍在', 'D。[4] 前提出預警和疏散能降低風險，However 接著轉向技術無法避免的情感與文化代價。下一句 Even when no lives are lost 具體說明這種代價。'],
    ['閱讀改寫｜wreak havoc 造成大破壞', 'C。畫線部分只到 wreak havoc，havoc 指大範圍混亂或破壞。C 保留原意。A、B、D、E 加入地形、地點、噴出物或次生災害等原句未限定的內容。'],
    ['閱讀段旨｜冰島仍有火山風險', 'A。Still, Iceland is not immune 是段落主題句，後面以歷史災情和監測疏散後仍遷離家園為例。D 只是儀器細節，E 把火山風險移成一般地震風險。'],
    ['閱讀細節｜預警無法化解所有社群損失', 'B。作者區分能以預警降低的傷亡，以及房屋、生活方式與社群連結受損的後果。A 全盤否定預警效益，E 過度保證通知總是充分。'],
    ['閱讀主旨｜引導對話與談判', 'A。首句用 steer a conversation 點題，後文用聆聽、選擇談話重點和回應需求說明。C 的同理心很重要，但只涵蓋整個談判技巧的一部分。'],
    ['閱讀細節｜同理結合理由', 'B。案例先承認父母對海邊房子的情感，再說明湖邊房子的價值。這是用同理心理解對方，並提出實際理由。A、E 把承認對方情感誤讀為利用情感施壓。'],
    ['閱讀細節｜運用談判籌碼', 'C。文中提出用良好信用紀錄與現有車輛作為談判籌碼，並可再詢問保養等附加項目。A、D、E 轉成急於成交、施壓或忽略對方所能提供的利益。'],
    ['閱讀推論｜處理痛點促成雙贏', 'D。房屋案例用解決賣方的財務壓力示範如何讓雙方受益。D 對應解決造成僵局的底層問題。其餘選項都會破壞對方信任或以壓服對方為目標。'],
    ['閱讀字彙｜leverage 利用既有優勢', 'A。Leverage your credit history 指把信用紀錄拿來當作談判籌碼。To exert power 保留施加影響的意思，是最接近的選項。精確的語境同義詞是 make strategic use of。Gauge 是衡量，obligate 是使有義務。'],
  ];
  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });
  for (const [number, answerNote] of [
    [6, '官方採 E。Annihilate 常指徹底摧毀，decimate 在本文表示大量破壞。'],
    [23, '保留原卷 by average 11% 及 national economics。常見寫法是 by an average of 11% 及 national economy。'],
    [26, '官方採 E。此處主要是條件語意不合，as long as 本身可引介文法完整的條件子句。'],
    [29, '官方採 B。若想把後半的多項承諾說清楚，通常也會把 promise 寫成 promises。'],
    [38, '官方採 B。C 也可涵蓋部分討論，B 對 AI 與文學的指涉較具體。'],
    [50, '官方採 A。這裡的 leverage 是運用優勢來增加影響力。'],
  ]) notes[id(number)].answerNote = answerNote;

  notes[id(51)] = {
    topic: '英文作文｜基因修飾的醫療效益與倫理',
    reference: ['WHO 人類基因編輯治理建議', 'https://www.who.int/publications-detail-redirect/9789240030381'],
    explanation: `自評指引
原卷作文 20 分，至少 200 個英文字。開頭提出你的立場。用一個已獲核准的例子說明可能效益，並分析至少一項病人風險及一項倫理或社會問題。結尾提出哪些條件有助於負責任地使用這類治療。可以用體細胞治療與可能遺傳給後代的改變作比較。

練習範文
Gene modification can give some patients a treatment option when ordinary medicines do little to relieve the underlying condition. It also raises the question of how much uncertainty patients and society should accept when a treatment can have lasting consequences. The answer depends on the seriousness of the disease, the quality of the evidence, and who would bear the risks.

Sickle cell disease offers a concrete example. Repeated pain crises can force patients to miss school or work, and severe episodes may require hospital care. The United States approved a gene-editing treatment for certain patients with this condition in 2023. Reducing the frequency of crises can be a meaningful benefit. Patients still need clear information about treatment risks, alternative options, and the uncertainties that make long-term follow-up valuable.

Fair access is another concern. An expensive treatment available at only a few centers may be hard to reach for the communities most affected by a disease. Decisions about funding should account for travel, follow-up, and the support patients need to complete care. Changes that could be inherited raise additional questions because future generations cannot consent and may experience effects that are difficult to predict.

Gene modification can be justified for serious conditions when clinical evidence supports its benefits, patients freely consent, and independent oversight continues after approval. Fair access and long-term monitoring should be part of how a program is judged. These conditions allow patients to benefit while acknowledging the risks that remain.`,
  };
  for (const [number, other] of [
    [21, '113-私醫-英文-019'],
    [23, '111-高醫-英文-025'],
    [24, '115-私醫-英文-014'],
    [27, '112-高醫-英文-027'],
    [28, '111-高醫-英文-027'],
    [42, '112-高醫-英文-040'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item => item.id === to)) notes[from].related = [...related, {id: to}];
    }
  }
})();

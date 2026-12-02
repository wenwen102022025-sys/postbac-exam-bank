(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '113-慈濟-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['字彙｜aberrant','C。aberrant 表示偏離常態，符合作者的假說缺乏實證而遭批評的語境。impecunious 是貧窮的，climactic 是達到高潮的，dependable 是可靠的。'],
    ['字彙｜clandestine','D。seldom addressed 指主流電影很少觸及的心理角落，clandestine 表示隱蔽的。tertiary 表示第三層次，routine 是例行的，familiar 是熟悉的。'],
    ['字彙｜impetuous','C。impetuous 指未充分考慮便衝動行動，對應離開安穩家園、面對意外挑戰。indolent 是懶散，peripheral 是周邊或次要，rescissory 指撤銷契約等法律行為。'],
    ['搭配｜proclivity for','B。proclivity for ＋名詞或動名詞，意為「對某事的傾向」。記者熱衷於查明真相，成了最受讚許的特質。temerity 是莽撞，equivocation 是含糊其詞，torpor 是遲鈍或倦怠。'],
    ['字彙｜empower','A。良好的管理者能授權員工並維持士氣。disenfranchise 是剝奪權利，simulate 是模擬，belittle 是貶低。'],
    ['字彙｜demeanor','C。demeanor 指外在舉止、神態。聽到得獎時既慌張又可親的模樣由 flustered 修飾。relegation 是降級或移往次要位置，key 和 prosperity 分別指關鍵和繁榮。'],
    ['字彙｜devastating','A。野火造成傷亡、建物受損及數千頭牛死亡，devastating loss 表示災難性的損失。其餘三個形容詞均帶正面色彩。'],
    ['字彙｜pedestrian','B。讓步子句先提乘客保護，主句轉向道路使用者中的行人。pediatrics 是小兒科，tripods 是三腳架，pedestals 是底座。'],
    ['字彙｜feel faint','A。felt faint 意為感到快昏倒，後續失去意識提供線索。fain 表示樂意，fit 作形容詞指健康或合適，fad 是一時流行。'],
    ['字彙｜terrestrial','D。terrestrial 意為陸生或地球上的，題句用它對照水耕栽培與一般土壤栽培。水耕仍可以栽培許多陸生植物。solar 指太陽的，amorphous 指無定形的，celestial 指天體的。'],
    ['字彙｜explicable','D。即使尚未建立萬有理論，多數物理現象仍可以解釋。but 標示語意轉折。frivolous 是輕率的，palatable 是可口或可接受的，terse 是簡短的。'],
    ['字彙｜frail','A。年長後逐漸虛弱而需要照顧，frail 表示身體衰弱。fraudulent 是欺詐的，famished 是極度飢餓的，fluent 是流利的。'],
    ['字彙｜dominate accounts','B。冒號列出技術面與市場面，表示兩種觀點主導產業成長的論述。discredit 是使失去公信力，dismiss 是不予理會，discriminate 是區分或歧視。'],
    ['字彙｜accredited','C。accredited qualifications 是經認證的資格，符合公司提供在職訓練的語境。articulated 是明確表述的，assaulted 是遭攻擊，assassinated 是遭暗殺。'],
    ['字彙｜autocratic','D。決策僵化且無視異議是專斷領導的特徵。idyllic 形容田園般美好，benevolent 是仁慈，prudent 是審慎。'],
    ['克漏字｜as much as＋比例','D。as much as 75% 強調比例可高達 75%。so much so 常接 that 說明結果，much as 可用於「雖然」的讓步句型。'],
    ['克漏字｜部分與整體','C。Of the eighteen species, seven… 的前置介系詞片語表示在十八個物種中取七個。There are 會另起述語，But for 表示若非，Only if 引介必要條件。'],
    ['克漏字｜recede','D。冰川受環境變動影響而退縮可用 recede。appear 是出現，refrain 是克制而不做某事，revolt 是反抗。'],
    ['克漏字｜susceptible to','A。susceptible to small changes 表示易受微小變化影響。abstain from 是戒除，be deprived of 是遭剝奪，adjacent to 是鄰接。'],
    ['克漏字｜measure an impact','A。題文談冰層變化對企鵝的影響，後接 exact impact 時 measure 表示量度影響程度。foil 是挫敗，persuade 是說服，engage 是參與或吸引。'],
    ['克漏字｜profound and lasting','B。profound and lasting 形容影響深遠且持久，後文也舉感覺及動作方面的改變。detrimental 指有害，diffluent 指向外流散，longing 常指渴望。'],
    ['克漏字｜compensate for','C。compensate for 是「彌補」，此處指某些音樂訓練相關的能力可能彌補部分老化造成的功能下降。about、from、with 無法構成這個語意的固定搭配。'],
    ['克漏字｜coordination','D。演奏需要協調手指與呼吸動作。demonstration 是示範，representation 是表徵，contemplation 是沉思，均無法表達各動作同步配合。'],
    ['克漏字｜volume of grey matter','C。grey matter 在這裡指可量測體積的灰質，使用 volume。number 要搭配可數單位，unit 是單位，velocity 是速度。注意 than 後面的比較對象是非音樂家。'],
    ['克漏字｜plasticity','A。破折號後直接解釋腦部會適應、重組，正是可塑性。plausibility 是合理性，affordability 是可負擔程度，credibility 是可信度。'],
    ['克漏字｜expansion into','B。文章預測 AI 擴展到職場，選 expansion。collocation 是詞語搭配，exhalation 是呼氣，interception 是攔截。'],
    ['克漏字｜exemplify','C。文章用手術、人資和法律領域的例子具體展示 AI 的用途，exemplify 是「例示」。argue 指論辯，analyze 是分析，classify 是分類。'],
    ['克漏字｜synergy','B。文章接續說明 AI 與人類各自提供長處，synergy 指協同作用。duplicity 是欺騙，monotony 是單調，congestion 是壅塞。'],
    ['克漏字｜concede something to someone','A。後面接 to medical professionals，指把有些角色交由醫療專業人員負責。eradicate 是根除，supplant 是取代，disquiet 是使不安。'],
    ['克漏字｜optimization','D。段落收束在把人與 AI 的能力發揮到最好，因此用 optimization。adulteration 是摻雜，degradation 是劣化，stagnation 是停滯。'],
    ['閱讀｜背痛篇的反向題','A。題目問 NOT true。文中強調背痛可能持續，只能先忍受，因此不支持已有永久治癒方法。B 是文中的終生比例，C 是核心肌群訓練的描述，D 是作者所述病程。'],
    ['閱讀｜sedentary habits','B。sedentary habits 指以久坐、活動量低為主的生活習慣。這句轉述西方有些人把背痛歸咎於久坐，後文舉從事田間勞動者也有背痛來補充。'],
    ['閱讀｜bipedal','B。bi- 是兩個，-pedal 和 feet 有關，指以兩足行走。A 是四足行走，C、D 所談的手和膝都偏離字義。'],
    ['閱讀｜治療時間的細節','C。文章提到可能要數月的藥物及徒手處置，沒有支持半小時按摩就能解決。普遍發生、影響工作、田間工作者也會背痛，都有文句可對照。'],
    ['閱讀｜put up with','D。put up with 是忍受、容忍。結尾的 for the time being 表示暫時如此，D 所說的「在有更有效方法之前先設法應付」最貼近語意。C 把對象限縮成有固定訓練的人。'],
    ['閱讀｜照護勞動的性別落差','A。WHO 報告說，照護工作的性別不平等會影響女性、醫療體系及健康成果。文章同時指出投資不足，且無酬照護多由女性承擔，排除 B、C、D。'],
    ['閱讀｜hamper','C。hampering 指阻礙，對應 hindering。第二段說投資不足使無酬照護形成惡性循環，損害女性經濟自主，阻礙性別平等。harmonize 是協調，revitalize 是振興，enhance 是增強。'],
    ['閱讀｜政策的三項效益','D。末段依序提到推進全民健康覆蓋、重新分配無酬健康與照護工作，以及增進女性經濟自主，因此 A、B、C 皆有明文支持。'],
    ['閱讀｜UHC','A。文中用 universal health coverage，意為全民健康覆蓋。其餘選項雖保留縮寫首字母，但與文中用語不符。'],
    ['閱讀｜百分比的分母','B。67% 是女性占全球有酬健康與照護人力的比率，約三分之二，C 因此成立。無酬照護工作由女性承擔的比例為 76%，而欠缺完整基本健康服務覆蓋的人數是 45 億。'],
    ['閱讀｜適切科技的定義','C。Schumacher 強調使用者能掌控、能長期解決實際問題的技術。文中說術語相對新，概念早已存在。甘地偏好符合印度在地需要的簡單技術，文中也沒有將術語歸給他。'],
    ['閱讀｜適切科技的適用範圍','B。文中明言適切科技在已開發國家也有用途，並舉瑞典車站為例。強化自立、符合使用者能力與需要，以及考慮文化、倫理及環境，均符合文章。'],
    ['閱讀｜數字與計量單位','D。250,000 修飾每天經過斯德哥爾摩中央車站的人數。文章另外談附近建物暖氣費可降低約 20%，題目所問的數字與該百分比不同。'],
    ['閱讀｜脫粒工作與社交','A。機器的確更快，但徒手剝玉米讓村中婦女能邊做邊聊天，她們重視這段社交時間。C 把速度快慢倒置，B、D 的倫理和授權主張沒有文句支持。'],
    ['閱讀｜that 的指涉','D。that 指企業家賣省燃料木爐之後買下多輛高耗油車的事。作者以此追問整體的二氧化碳影響，段落未提供做淨排放計算所需的資料。'],
    ['閱讀｜創業壓力的來源','B。開頭把日益激烈的市場競爭與工作壓力列為壓力來源。人資方案、心理韌性是後文討論的因應面向，A、C、D 均未提供原文列出的因素組合。'],
    ['閱讀｜近似百分比','D。原文是約 65%，低於 70%，高於 60%。依題目列出的上限，D 是唯一涵蓋原文數字的選項。'],
    ['閱讀｜mental robustness','C。文章談冒險運動時強調心理韌性，意思是面對壓力和挑戰時能維持或恢復功能。A 把利益限於體能，B 和 D 則與文中的心理韌性和專注方向相反。'],
    ['閱讀｜人資方案的目的','A。文中說管理公司把冒險運動納入人資方案，以提升員工的自信。self-assurance 指自信，另外三項的降低士氣、增加壓力及懲罰均與這個目標不符。'],
    ['閱讀｜flow state','B。文章將高度專注、外界干擾退到背景的體驗稱為 flow state，可譯為「心流狀態」。extreme focus 只描述高度專注，題目問文章所使用的專門名稱。'],
  ];
  for (const [index, [topic, explanation]] of rows.entries()) {
    notes[id(index + 1)] = {topic, explanation, reviewed: true};
  }
  for (const [number, answerNote] of [
    [3, '保留原卷的 embarks her on a journey。較自然的寫法是 sets her off on a journey 或 prompts her to embark on a journey，均不影響空格選字。'],
    [24, '原始研究是在不同音樂訓練程度的群組間比較特定腦區的灰質體積，不能由此確定全腦灰質都增加，或由橫斷面比較單獨證明因果。'],
    [29, 'conceding ... roles ... to 的措辭較少見，文意近於 leaving those roles to medical professionals。'],
    [31, '本題依文章選答。文中的終生比例、長期用藥及猴麵包樹皮等敘述，只用於判斷文意。慢性原發性下背痛的處置可另參考 WHO 指引。'],
    [47, '約 65% 是文章轉述的調查早期徵象，讀題時要保留受訪者與年齡範圍。這個數字無法直接推得臨床憂鬱症的診斷比例。'],
    [48, '此題考文章如何描述冒險運動的心理效益。文章的敘述無法單獨證明運動對精神疾患的治療效果。'],
  ]) notes[id(number)].answerNote = answerNote;
  notes[id(24)].reference = ['Gaser 與 Schlaug，音樂家與非音樂家的腦部結構研究', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6740845/'];
  notes[id(31)].reference = ['WHO 慢性原發性下背痛指引（2023）', 'https://www.who.int/publications/b/71563'];
  for (const number of [36, 38, 39, 40]) {
    notes[id(number)].reference = ['WHO 全球健康與照護工作性別不平等報告摘要（2024）', 'https://www.who.int/news/item/13-03-2024-who-report-reveals-gender-inequalities-at-the-root-of-global-crisis-in-health-and-care-work'];
  }
  for (const [number, other] of [
    [19, '111-高醫-英文-016'],
    [27, '115-中興-英文-038'],
    [28, '114-中興-英文-039'],
    [29, '114-中興-英文-040'],
    [29, '113-中國醫-英文-047'],
    [30, '114-中興-英文-039'],
    [40, '113-義守-英文-047'],
    [44, '114-高醫-英文-031'],
    [45, '114-高醫-英文-032'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item => item.id === to)) notes[from].related = [...related, {id: to}];
    }
  }
})();

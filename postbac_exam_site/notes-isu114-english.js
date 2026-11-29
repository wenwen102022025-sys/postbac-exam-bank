(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `114-義守-英文-${String(number).padStart(3,'0')}`;
  const rows = [
    ['字彙｜話少而簡潔','A。Laconic 形容用字極少，後面 fewer words 直接說明這項特徵。Verbose 表冗長，obsolete 指過時，fervent 表熱切。'],
    ['字彙｜以自己為中心','D。Egoistic 描述把功勞都歸給自己的人。Cooperative 是合作，composed 表沉著，articulate 表善於表達，均不能解釋搶功勞。'],
    ['字彙｜取代舊方式','C。Supersede 意為取代既有事物。題文說遠距醫療被預期會取代許多面對面諮詢。Propagate 是傳播或繁殖，comport 常指舉止或符合，tyrannize 是暴虐支配。'],
    ['字彙｜不讓物質穿透','D。Impermeable 意為不易被流體或其他物質穿透，與阻隔外界物質的目的相符。Porous 有孔隙，flexible 表有彈性，synthetic 只指出為人工合成。'],
    ['字彙｜沒有察覺','A。Oblivious 表沒有注意到別人在嘲諷他。Unbothered 是未被影響，二者相容。Pernicious 是有害，gregarious 是合群，inept 是不稱職。題中的 nonplussed 有「困惑」和美式非正式語境中「不以為意」的不同用法，後半句確立本題語境。'],
    ['字彙｜從多個角度仔細審視','B。Scrutinize 指仔細查看，和尋求多方意見相符。Exfoliate 是去除角質，monopolize 是壟斷，besiege 是包圍或困擾。'],
    ['字彙｜驟降的幅度','A。Precipitously 表急遽，最接近題句裡銷量大幅下降的方向。副詞自然用來修飾下降的動作，例如 meat sales fell precipitously。原卷把空格放在 decline in meat sales 後，語序不自然。'],
    ['搭配｜優先於另一事物','A。Take precedence over X 表優先於 X。本句對照找出疾病與留意病人的苦痛。Subservience 是從屬，predicament 是困境，sagacity 是睿智。'],
    ['字彙｜無所不在','B。Ubiquitous 表普遍可見，呼應幾乎人人手上都有智慧型手機。Tertiary 是第三層次，meticulous 表細心，tenuous 表薄弱。'],
    ['字彙｜毒力與傳染性的區別','C 最接近。Virulent 可形容病原致病性強或疾病嚴重。若要直接描述疾病容易散播，highly contagious 更準確。其餘選項分別表輕蔑、爭議與主導，均偏離疾病語境。'],
    ['術語｜五味中的辛','A。Pungent 在中醫五味的語境對應「辛」，與酸、甜、苦、鹹並列。Succulent 是多汁，tepid 是微溫，putrid 是腐臭。'],
    ['醫學字彙｜觸診','A。Palpation 指以手觸摸的檢查，符合手指在手腕感知脈搏的動作。Palpitation 是自覺心悸，palsy 是麻痺，palmistry 是手相術。'],
    ['慣用語｜風靡一時','A。Be all the rage 表非常流行，與 increasingly prevalent 同方向。Outrage 偏盛怒或令人震怒的行為，permeation 和 infiltration 是滲透或滲入。'],
    ['字彙｜大量繁殖','B。Prolifically 表產出或繁殖很多。熱度適宜、食物充足和濕度適中是原句列出的條件。Skimpily 表少量，sporadically 表零星，ominously 表不祥。'],
    ['構詞｜anti-inflammatory','C。Anti- 表對抗，接 inflammatory 就是「抗發炎的」。Inflationary 指通貨膨脹，inflammable 則是易燃，inflectional 指詞形變化。蔓越莓的臨床研究多著眼於特定族群的感染復發預防。'],
    ['文法｜not until 的強調句','D 最符合 It was not until … that … 的強調框架。D 可把後面的完整句視為 realized 的受詞，但語意重複。若要直接表達「直到最後分析才充分辨識偏差」，原句在空格只需要 that。'],
    ['文法｜of 引出比較範圍','D。Of all X 表「在所有 X 之中」，可引出 only one 的比較範圍。原卷對總統宗教的敘述已過時，Kennedy 是首位天主教總統，Biden 後來也成為天主教總統。'],
    ['文法｜that 引出結論內容','A。A conclusion that … 後面的 that 子句說明推得何種結論。Result from 連向原因，表示疲勞源於多種因素。Result in 連向後果，會反轉因果方向。'],
    ['文法｜過去延續至現在','D。For the last two days 指從過去延伸到現在，have not been able to 表這段時間始終無法留住食物。Was 不含這個時間延續，would 則用於假設或意願等情況。'],
    ['文法｜否定副詞置首倒裝','C。Never before 放句首，助動詞 has 移到主詞 such a thing 前，再接 happened。平常語序是 Such a thing has never happened before。'],
    ['文法｜混合時間條件句','C。Last year 是過去未發生的條件，用 had bought。Now 指如果當時買了房，現在會有的結果，用 would be。兩個子句的時間不同，因此不是兩邊都用過去反事實形式。'],
    ['文法｜both … and 保持平行','B。Go to a place 中的 to 不可遺漏。Both to a big department store and to a small boutique 並列兩個介系詞片語。D 只在第二項使用 to，第一項結構不完整。'],
    ['文法｜as though 與反事實語氣','A。Impostor 表她實際沒有該資格。As though she were 以正式反事實寫法表示她舉止像有執照。Was 在非正式語境也可見，正式文法考題通常以 were 為優先。'],
    ['文法｜同位語解釋 insomnia','A。An inability to fall or stay asleep 是名詞片語，接在 insomnia 後作補充解釋。Unable 通常需要 be，disabling 與 enabling 也無法自然接本題的 to fall。原句尾端的 waking up 平行性略差。'],
    ['文法｜句首片語的邏輯主詞','C。Despite being a very competent engineer 中，能當工程師的是 Robin，主句宜以 Robin 為主詞。A 和 B 會把工程師錯接到 nervousness 或 poor performance，D 缺少完整主句。'],
    ['克漏字｜辨認主句的有限動詞','C。Mattson 是主詞，中間逗號內的 who 子句補充身分。主句以 has identified 表已辨認出某些效應，和後面的 suggests 並列。Identifying 無法單獨作主句動詞。'],
    ['克漏字｜在特定條件下','D。Under unfavorable conditions 表在不利條件下，是慣用搭配。原句列出的情況是 conditions 的例子。Over 對應空間上方或範圍，與此處語義不合。'],
    ['克漏字｜大量產出','D。Crank out 指大量或快速產出，能接 proteins 作受詞。Catch on 是理解或流行，crack down 是嚴打，rule out 是排除。題問片語如何搭配，不需由段落推導療效。'],
    ['克漏字｜形容詞接 to','A。Resistant to the stressor 指較能抵抗造成壓力的因素。Persistent 是持續或堅持，insistent on 是堅持要求，consistent 通常與 with 搭配。'],
    ['克漏字｜用介系詞說明途徑','C。Through + -ing 可表「經由某種方式」，故 through enhancing … 補充前面效應的途徑。During 通常帶出一段時間，on 和 within 在此無法表達該句的方式。'],
    ['克漏字｜as is the case with','C。As is the case with … 表「如同……的情況」，整個片語放句首以引出後面的類比。Like 若用於此結構，應改接名詞片語，例如 Like humans。'],
    ['克漏字｜傾向或易受影響','D。Prone to 指容易受到某種情況影響。Prior to 是先於，inferior to 是較差，native to 指原生於某地。這題只問形容詞搭配。'],
    ['克漏字｜過去分詞修飾前方名詞','A。Laced with 表摻有或混有，可作過去分詞片語，修飾前面的名詞。其餘三項分別涉及拔取、蜂擁進入或啃咬，無法表達「含有」的關係。'],
    ['克漏字｜總括前述觀察','A。By and large 表整體來看，適合用在列舉後歸結。By no means 是絕不，by all means 是務必或當然可以，on the one hand 通常要接另一面的對照。'],
    ['克漏字｜盛行程度','B。Prevalence of disease 指疾病在某群體中有多常見，適合接 is high。Transmittance 多指穿透率，maintenance 是維持，population 是人口或族群。'],
    ['閱讀｜嬰兒語言發展','D。全文先談出生前後的聽覺經驗，再談從背景音辨認語音及後續音素辨識，主題是早期兒童發展的一部分。A、C 把文章縮成一次醫學發現，B 把發展順序讀成研究史。'],
    ['閱讀｜相對音量與語音注意','C。第三段比較目標人聲與背景音，指出目標聲較突出時，嬰兒比較容易辨認。它談相對音量，不是聲音越大、習得越快，也未列出數據來量化學習速度。'],
    ['閱讀｜早期的韻律與音高辨識','B。第四段開頭明說出生後最初幾個月會留意節奏、聲音順序、語調與重音。後面談外語音素的辨識變化，所指能力及時間點不同。'],
    ['閱讀｜讓目標聲從背景中突出','C。第三段說嬰兒在有興趣的人聲高於背景聲時較易分辨。可依文意推知，減少背景干擾有助於自然說話聲被聽見。A、B、D 的單語、短詞或詞彙量建議都未由文章提出。'],
    ['閱讀｜用音素辨識說明發展階段','A。文章用何時可以分辨不同語言的聲音，及何時逐漸偏向熟悉語言的聲音，呈現語音學習早期的變化階段。它沒把音素用來說明詞語長度，也未主張只能學一種語言。'],
    ['閱讀｜智慧醫療的概況與挑戰','B。文章依序介紹技術、用途、現有障礙和合作方向。穿戴裝置只是一例，醫院管理也只是整體應用的一部分。'],
    ['閱讀｜臨床決策支援','C。題文把 IBM Watson 當作虛擬助手及協助診斷、治療規劃的例子，屬臨床決策支援。外科手術機器人是同段提到的另一類工具。'],
    ['語境字義｜有力的監管','B。Robust 表強而有效，regulation 指治理規範，故與 strong guidelines 最接近。原文用此指強化病人隱私保護，並未把它等同於增加科技投資。'],
    ['閱讀｜穿戴裝置的功能','C。第二段直接說穿戴裝置能持續追蹤健康資訊，因而有助即時介入及自我管理。手術或行政作業都不是該句重點。'],
    ['閱讀｜跨領域協作','C。末段說患者、醫療專業、科技開發與政策制定各方都須合作，才能把潛力轉為可普及、安全的做法。文章也明確列出技術成熟度等困難。'],
    ['閱讀｜政策措施的起因','B。首段說修法讓更多人具申請資格，預期提高家庭看護移工需求。文中所述措施旨在因應這項需求，並沒有以提高薪資、限制聘僱或推廣本國服務作主要目的。'],
    ['閱讀｜巴氏量表的用途','B。第三段說巴氏量表評估個人執行日常生活活動的能力，例如進食、移位、行走等功能。雖可在某些資格評估情境使用，量表本身衡量的是生活功能。'],
    ['閱讀｜符合文章的免評範圍','B。原文提到年滿 80 歲者可以免除以巴氏量表為依據的評估。選項 A 忽略 70–79 歲組的癌症期別條件，C 未限定病況，D 也混淆了接受照護者與看護者。'],
    ['閱讀｜立委批評的原因','C。文章說修法公布後，配套還沒推出，因此有立委質疑勞動部拖延。後段討論與來源國談判是仍待完成的工作，未說勞動部拒絕談判。'],
    ['閱讀｜不同照護工作的媒合難題','B。題文引述重症家庭的反映，認為較輕負擔的工作優先被承接，使重症照護較難媒合。提出分流和優先機制，是為回應這項顧慮。']
  ];
  for (const [index,[topic,explanation]] of rows.entries()) {
    Object.assign(notes[id(index+1)] ??= {},{topic,explanation});
  }
  notes[id(7)].answerNote = '官方按 A 計分。副詞 precipitously 的語意合適，完整句較自然的語序是 meat sales fell precipitously。';
  notes[id(16)].answerNote = '官方按 D 計分。若直接用強調句表達「直到最後分析才認出偏差」，空格填 that 即可。';
  for (const [number,title,url] of [
    [10,'美國 CDC 的 BCG 疫苗說明','https://www.cdc.gov/tb/hcp/vaccines/index.html'],
    [15,'AUA 等學會的反覆泌尿道感染指引','https://www.auanet.org/documents/Guidelines/PDF/2025%20Guidelines/rUTI%20Update/rUTI%202025%20Unabridged%20Final.pdf'],
    [17,'Notre Dame 大學關於 Biden 就職的紀錄','https://president.nd.edu/about/history-of-the-presidency/president-emeritus-rev-john-i-jenkins-csc/father-jenkins-communications-archive/a-statement-from-rev-john-i-jenkins-c-s-c-congratulating-president-biden-the-46th-president-of-the-united-states/'],
    [40,'嬰兒跨語言語音辨識的原始研究','https://www.sciencedirect.com/science/article/pii/S0163638384800223'],
    [48,'勞動部家庭看護移工申審新制','https://fw.wda.gov.tw/wda-employer/home/extra-other/index/subCategory/2c95efb39871bf01019873f617aa0ab4?locale=zh']
  ]) notes[id(number)].reference = [title,url];
  for (const [number,other] of [
    [6,'114-私醫-英文-001'],[14,'114-高醫-英文-001'],[20,'114-高醫-英文-025'],
    [21,'115-私醫-英文-016'],[25,'114-私醫-英文-016'],[45,'114-中興-英文-040']
  ]) {
    const here = id(number);
    (notes[here].related ??= []).push({id:other});
    ((notes[other] ??= {}).related ??= []).push({id:here});
  }
})();

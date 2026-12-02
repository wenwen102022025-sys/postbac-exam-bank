(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '113-義守-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['字彙｜ingenuity 巧思','D。作品展現 creativity，因此 ingenuity「創造巧思、才智」最貼切。Banality 是平庸，prolixity 是冗長，temerity 是魯莽大膽。'],
    ['字彙｜anti-inflammatory 抗發炎的','D。題幹的 inflammation 與 anti-inflammatory 直接呼應。Antibiotic 指抗生素，antiviral 指抗病毒藥，analgesic 指止痛藥。部份抗發炎藥同時能止痛，題幹的辨識線索是發炎。'],
    ['字彙｜bolster a brand image','B。Bolster 表支持、強化，符合行銷策略提升品牌形象的目標。Vitiate 表使失效或損害，dilute 是削弱或稀釋，impair 是損害。'],
    ['字彙｜rigor 研究的嚴謹性','A。Reliable and reproducible 指結果可靠且可重現，呼應方法的 rigor。Laxity 是鬆散，insouciance 與 nonchalance 表漫不經心。'],
    ['字彙｜meticulous 一絲不苟的','C。永續承諾與妥善的廢棄物管理相應，meticulous 指仔細處理細節。Negligent、careless、haphazard 分別表示疏忽、粗心和缺乏規劃。'],
    ['字彙｜profligate use 過度耗用','C。Profligate use 表過度、揮霍地使用，符合前後的因果關係。Prudent 和 judicious 表謹慎或有判斷力，parsimonious 表過於節省。'],
    ['字彙｜debiasing 減少偏差','B。Recognizing and mitigating biases 直接解釋 debiasing。Obfuscating 指故意弄得難懂，inscribing 指刻寫，occluding 指阻塞。'],
    ['字彙｜food additives 食品添加物','B。用於增添風味或延長保存期限的是食品添加物。Ingredients 泛指產品成分，fiber 和 nutrients 分別著重纖維與營養素。'],
    ['字彙｜dehydrate 脫水','A。Removing their moisture content 說明抽除水分，因此選 dehydrate。Saturate 表浸透，moisturize 表保濕，freeze 表冷凍。'],
    ['字彙｜empathy 同理心','C。Empathy 是理解並體會他人的感受。Compassion 是對他人的痛苦表示關切，常含想減輕痛苦之意；apathy 是冷漠，symphony 是交響曲。'],
    ['字彙｜hallucination 和 delusion','C。Hallucination 指在沒有相應外界刺激時出現感知，題目列出多種感官。Delusion 指妄想，屬信念。Mirage 特指由折射等造成的海市蜃樓，vision 的含義更廣。'],
    ['字彙｜jeopardize lives 危及生命','B。不遵守安全規定會使工人生命陷入危險。Jeopardize 表危及；protect 和 secure 表保護，enhance 是增強。'],
    ['字彙｜pathology 病理學','A。Pathology 著重疾病成因、發生過程及其後果。原卷 B 印成 Physiolog，通常寫作 physiology，研究生物正常功能。Pharmacology 研究藥物，epidemiology 關注人群中疾病的分布及其決定因素。'],
    ['字彙｜heterogeneous 異質的','D。Diverse in nature 是不同性質的成員或元素混在一起。Heterogeneous 表異質，homogeneous 和 uniform 表同質或一致，conservative 表保守。'],
    ['字彙｜restrain 阻止或制伏','B。To prevent them from escaping 說明警員要限制嫌疑犯行動。Release 是放開，liberate 和 emancipate 是解放。'],
    ['文法｜複數主詞的現在完成被動','A。主詞是複數的 renewable energy sources，such as 後為例子。受推廣的能源當主詞，用 have been promoted；being promoted 缺有限動詞。'],
    ['文法｜no sooner ... than','C。表示「一……就……」的固定搭配是 no sooner ... than。No sooner 放句首時，首句以 had we stepped 倒裝，再由 than 接後發事件。'],
    ['片語｜carry out transactions','B。Carry out 指執行或完成，carrying out bank transactions 即辦理銀行交易。Carry on 是繼續，carry over 是延續或結轉。介系詞 of 後接動名詞。'],
    ['文法｜較早的過去用過去完成式','A。By the time + 過去事件給出時間基準，系統在病人抵達前已提出候選診斷，因此用 had already suggested。Has suggested 的參照點在現在。'],
    ['搭配｜debate over 爭論的議題','D。Debate over + 議題，意思是對某件事的辯論。With 可接參與辯論的對象；for 可用於表支持某一立場，與此處描述議題不同。'],
    ['文法｜is strictly enforced','C。規則是被執行的對象，be + 過去分詞形成被動。Enforceable 表具有可執行性，也能接在 is 後，但原句的 strictly 和書店情境指規定被嚴格執行。'],
    ['文法｜現在分詞片語修飾同一主詞','A。Enjoying 和 listening 平行，兩者的動作者都是主句 we，表示同時進行。C 若要用完整子句，需加 when、while 等連接詞。'],
    ['文法｜take pride in + 動名詞','B。介系詞 in 後用 fulfilling，動名詞可以直接帶受詞 requests。若用名詞 fulfillment，通常需加 of。原卷保留 customer’s，完整語句可用 a customer’s 或 customers’。'],
    ['文法｜have something done','B。Have + 受詞 + 過去分詞表示安排某件事由他人處理。Tina 讓牙醫處理牙齒，take care of 保留 care of，taken 是過去分詞。'],
    ['文法｜關係子句縮為過去分詞','D。Designed to assist 修飾 AI systems，相當於 systems that are designed to assist。句子的主要動詞是 are advancing。'],
    ['克漏字｜inpatient / outpatient','A。On an inpatient or outpatient basis 對舉住院與門診兩種情境。此處的重點是病人接受照護的身分，external、internal 和 superficial 無法和 outpatient 配對。'],
    ['克漏字｜repair or removal','B。Repair 是修復，removal 是切除。後文用切除闌尾和膽囊作例證。Enhancement 和 magnification 著重增強或放大，與該組手術例子不同。'],
    ['克漏字｜benign growths 的例子','D。Lipomas 是脂肪瘤，屬良性腫塊，符合 such as 所需的例子。Scars 是疤痕，dermatitis 是皮膚炎，freckles 是雀斑。'],
    ['克漏字｜用腹腔器官定位','C。前文已列 liver、gallbladder、pancreas 等腹部器官，本空又和 pancreas 並列。四個選項中 liver 符合；heart、brain、trachea 位在其他解剖區域。'],
    ['克漏字｜range from A to B 的程度對照','A。From minor injuries to more complex diseases 由較輕傷勢過渡到複雜疾病，並呼應首段列舉的 injuries。美容、掉髮和保濕不在本段主線。'],
    ['克漏字｜Taiwanese folklore 民間傳說','A。段落從海神及沿海信仰習俗切入，in Taiwanese folklore 可理解為臺灣民間傳說裡。Religion 在文法上也能帶入，但 folklore 更貼合開頭介紹神祇與民俗的寫法。'],
    ['克漏字｜海上守護的對象','D。海洋女神、沿海地區和後文的 safe voyages、bountiful catches 都指向漁民與航海者。農民、商人、士兵缺少這組直接線索。'],
    ['克漏字｜elaborate processions 隆重的隊伍','B。Elaborate 表精心安排、規模講究，與 colorful parades、vibrant performances 平行。Dull、modest、simple 分別是乏味、低調和簡單。'],
    ['克漏字｜benevolence 仁慈','C。信眾感謝神明的守護和指引，benevolence「仁慈、恩惠」符合語氣。Malevolence、cruelty、malice 均為負面的惡意或殘酷。'],
    ['克漏字｜pilgrims and devotees','A。Devotees 是虔誠信眾，與 pilgrims「朝聖者」並列，呼應後文的尋求祝福。Cynics、sceptics 和 opponents 為懷疑或反對的一方。'],
    ['閱讀｜辨認中心觀念','B。文中以 Central to 指出 balance and harmony，接著談體內及與外在環境的平衡。A、C、D 並非文章所列的中心概念。'],
    ['閱讀｜用同位語理解 meridians','D。原句以 meridians or pathways 相接，後者在段落內用來說明前者。按文章的傳統中醫語境，是氣運行的經絡。'],
    ['閱讀｜依文章區分健康與失衡','A。段落用 on the other hand 從健康轉向 illness，並明寫 an imbalance or blockage of this qi。其餘選項皆是段落沒有提出的解釋。'],
    ['閱讀｜從列舉擷取療法名稱','C。第二句列出 acupuncture、herbal medicine、推拿、飲食療法及氣功。C 完整落在原文列舉，其他選項均不符。'],
    ['字彙｜acupuncture 針灸中的針刺','C。Acupuncture 指以細針刺入身體特定部位的針刺方式，文章也使用 acupuncture points。A 對應按摩，B 描述呼吸練習，D 是草藥。'],
    ['閱讀｜MSMEs 與永續發展','A。首段說 MSMEs 有助推動衣索比亞的 Sustainable Development Goals。文章沒有把其貢獻限於出口、科技，或只支援大型企業。'],
    ['閱讀｜被疫情衝擊最重的群體','C。首段以 especially 進一步限定 MSMEs，指出由婦女與青年經營者所受衝擊最重。題目問的是企業所有者，政府、大型跨國企業和外國投資人都不是這句列出的對象。'],
    ['閱讀｜找回經濟成長的明示策略','B。Returning ... to its high growth trajectory 後直接寫應聚焦高生產力、能創造工作機會的產業。數位化與投資機會是要擴張的面向，C、D 把方向寫反。'],
    ['閱讀｜工作坊的雙重目標','D。第二段先寫提升各級政策制定者的能力，再寫加強企業家的數位化與創業技能。D 將兩個目標都保留，其他選項沒有文章依據。'],
    ['閱讀｜同時核對人數與組成','C。後段明列 50 名學員，含政策制定者、中小微型企業輔導人員及企業家。B 雖然也合計 50，卻漏掉輔導人員，而且原文沒有各類別名額。'],
    ['閱讀｜範圍題與兩端舉例','A。首句 from ... to ... 從上呼吸道感染列到多種嚴重疾病，後一句補充呼吸道與肺組織的構造變化，與 A 相符。其餘皆把範圍縮成單一病因或疾病。'],
    ['閱讀｜疫情負擔與統計口徑','B。第一段用 2020–2021 年大量死亡說明呼吸系統疾病可帶來的全球負擔，對應 B。題文的 1,800 萬依閱讀題保留。一篇同期原始研究估計約 1,820 萬超額死亡，包含疫情直接及間接影響。'],
    ['閱讀｜區分癌症死因與整體死因','C。第二段把 lung cancer 寫作 leading in cancer-related deaths。前面的 COPD 排名屬整體死因敘述，題目限定癌症相關死亡，不可把兩句混用。'],
    ['閱讀｜否定題 NOT listed','B。原文列 smoking、air pollution、infections、obesity。High blood pressure 沒出現在此風險因子清單。第一段的 pulmonary hypertension 則是被列為疾病，角色不同。'],
    ['閱讀｜ferroptosis 的形態與生化特徵','D。第三段明列粒線體縮小以及細胞內麩胱甘肽（GSH）耗竭，並提到 GPX4 活性降低與脂質過氧化。題目考文章描述。研究上更具定義性的特徵是鐵依賴的脂質過氧化。'],
  ];
  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });
  for (const [number, answerNote] of [
    [13, '原卷 B 照錄為 Physiolog，通常拼作 physiology。'],
    [21, '官方 C。A 的 enforceable 文法成立，但意思是具有可執行性，與題目要表達的實際執行有所不同。'],
    [31, '官方 A。Taiwanese religion 也可形成語法通順的句子，本題依民俗敘述的語境選 folklore。'],
    [47, '官方 B。原文的約 1,800 萬與一篇研究的全球超額死亡估計接近。超額死亡含疫情間接影響，無法全數計入直接死於感染。'],
  ]) notes[id(number)].answerNote = answerNote;
  notes[id(47)].reference = ['《刺胳針》全球超額死亡原始研究', 'https://pubmed.ncbi.nlm.nih.gov/35279232/'];
  notes[id(50)].reference = ['Dixon 等人，鐵死亡的原始研究', 'https://pubmed.ncbi.nlm.nih.gov/22632970/'];
  for (const [number, other] of [
    [6, '114-高醫-英文-008'],
    [7, '115-中興-英文-043'],
    [16, '112-私醫-英文-011'],
    [17, '113-中國醫-英文-012'],
    [17, '115-義守-英文-022'],
    [19, '111-義守-英文-015'],
    [20, '113-中國醫-英文-047'],
    [22, '115-義守-英文-013'],
    [25, '115-私醫-英文-014'],
    [37, '114-義守-英文-024'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item => item.id === to)) notes[from].related = [...related, {id: to}];
    }
  }
})();

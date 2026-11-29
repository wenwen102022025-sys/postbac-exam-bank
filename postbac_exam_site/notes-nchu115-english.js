(() => {
  const id = n => '115-中興-英文-'+String(n).padStart(3,'0');
  const bank = new Map(window.QUESTION_DATA.filter(q=>q.id.startsWith('115-中興-英文-')).map(q=>[q.number,q]));
  const notes = window.QUESTION_NOTES;
  const rows = [
    ['一般字彙','A。Emerge from 表示「從……出現」，符合太陽從烏雲後露出。Conceal 是藏起，vanish 是消失，sweep 是掃過。'],
    ['一般字彙','A。Drastic change 是劇烈轉變，移居他國和 eventually 的語意都支持。Trivial 是微不足道，nonchalant 常形容人漫不經心，brittle 是易碎。'],
    ['一般字彙','B。Demolish 指拆除，符合拆舊樓並以公園取代。Envision 是想像，preserve 是保留，inhabit 是居住於。'],
    ['醫學字彙','A。Restore X to its normal state 是恢復到原本狀態。Improve 只表改善程度，不保證回到正常；replace 是置換，prevent 是阻止。'],
    ['醫學字彙','D。樣本處理不當會受到 contamination（污染），使結果不準。Purified、isolated、sterilized 分別指純化、分離、滅菌。'],
    ['醫學字彙','C。Compliance with 指遵從處方或建議；持續遵從不足會削弱療效。Potency 是藥效強度，regulation 是調節或規管，composition 是組成。'],
    ['醫學字彙','C。逗點後 known as 等同直接定義長期高血壓，英文是 hypertension。Obesity、diabetes、inflammation 分別是肥胖、糖尿病與發炎。'],
    ['實驗字彙','D。Apparatus 表整套設備，可作集合或不可數用法，和 was 相容；實驗前會消毒的是設備。Modules、protocols、formulas 是複數的模組、程序或公式。'],
    ['醫學字彙','B。Diffuse 在 diffuse rash 中指散布廣；across the torso 是線索。Localized 是局限，recurrent 是復發，discolored 是變色。'],
    ['一般字彙','A。In sequence 表示依序，successive 是相繼的。Simultaneous 同時，sporadic 零星，isolated 孤立，均不強調相繼。'],
    ['醫學字彙','B。題幹的 covalently attached 已提示以化學鍵接到另一分子。A 是碎裂，C 是減毒，D 是純化。'],
    ['學術動詞','B。Confer resistance 是賦予抗性，符合 new ability。Boost、increase、enhance 常意指提高既有程度。辨識 confer X on Y 也有助於閱讀研究文獻。'],
    ['醫學字彙','B。Secrete hormones 是細胞分泌激素；內分泌直接進血，外分泌常經導管。Inject、implant、administer 分別為注射、植入、給藥，可描述人為介入。'],
    ['實驗字彙','B。在一般室溫題目的情境，pH 7 為中性 neutral。Basic 與 acidic 分別偏鹼、偏酸；reactive 描述反應性，不是 pH 分類。'],
    ['醫學字彙','D。Abdominal 是腹部的，下面的 below the ribs 是部位線索。D 的 stomach area 是口語泛稱腹部，不限胃器官。消化功能、腰背或所有內臟範圍都不夠精準。'],
    ['醫學字彙','C。Spinal 指脊柱相關，spinal cord 為脊髓。它不是特指肌肉、大腦的高階功能或遍布全身的周邊神經。'],
    ['醫學字彙','A。Renal 直接修飾腎臟；creatinine 上升及尿量下降是句中給的線索。Urinary 涵蓋更廣的尿路，bladder 是膀胱，hepatic 才是肝。'],
    ['醫學字彙','B。Arteries and veins 界定 vascular（血管的）。Endothelium 雖是特化上皮，但本句以血管部位作限定；neural 與 muscular 分別是神經的、肌肉的。'],
    ['醫學字彙','D。Free from any microorganisms 定義 sterile。Clean 可只是清潔，isolated 是隔離，sealed 是密封，三者都不保證無微生物。'],
    ['學術動詞','B。Depict 表示以圖描繪。Hides、obscures 是隱藏或使模糊，ignores 是略過，與 helps students understand 相反。'],
    ['醫學字彙','A。Enzyme defect 可指酵素功能缺陷，符合 prevented normal processing。Duplication 是複製、enhancement 是增強、overproduction 是過量製造，均沒有這個語意。'],
    ['醫學字彙','A。Thyroid gland 是約定的解剖名稱。血管、組織及胞器都不是這句指稱甲狀腺的搭配。'],
    ['醫學字彙','D。Peripheral circulation 即末梢循環，血流降低可使傷口癒合受影響。Texture 是質地，transfer 是轉移，polarity 是極性。'],
    ['學術動詞','B。Analyze the data 指仔細分析資料，符合確保結果準確的目的。Mimic 是模仿，abandon 是放棄，invent 是發明或捏造。'],
    ['一般字彙','A。A time span of ten years 指連續十年的期間。Gap 是間隔，pause 是暫停，rupture 是破裂；tracking 顯示持續追蹤。'],
    ['醫學字彙','A。Biopsy specimen 是活組織檢體，cellular level 指向病理檢查（慣用語也寫 pathological examination）。B、C 太廣泛，D 指化學測定，與細胞形態的線索較不吻合。'],
    ['醫學字彙','A。Respiratory tract 為呼吸道，符合咳嗽、呼吸急促。Circulatory 通常搭 system，digestive tract 是消化道，immune 指免疫。'],
    ['實驗字彙','A。Diluted with saline 表示加生理食鹽水以降低濃度。Scattered 是散開，dispersed 是分散，weakened 泛指變弱，均不精準表達稀釋濃度。'],
    ['醫學字彙','官方答案 B。Early pregnancy 提示胚胎期，出題者應是用 embryo 指胚胎發育。慣用英文會寫 embryonic development；embryo 作名詞前置修飾有例可循，但此處不如形容詞自然。A 的 fetal development 搭配自然，惟嚴格分期的胎兒期接在胚胎期之後。C、D 都是出生後。'],
    ['學術動詞','C。Postulate that 表示提出假定，和 preliminary hypothesis 呼應。Observe 是觀察到現象，ignore 是不理會，dismiss 是否定或不予考慮。'],
    ['實驗字彙','C。Reagent 是加入來引發或檢測反應的試劑。Solvent 負責溶解，enzyme 是生物催化劑，catalyst 加快反應速率；題意未限定它具有催化性。'],
    ['實驗字彙','C。Single-base mutation 表示 DNA 單鹼基發生改變，可能使編碼的胺基酸改變。Enzyme、protein 與 chromosome 是物件或分子種類，並非此改變的名稱。'],
    ['實驗字彙','D。Transcription 將 DNA 訊息轉成 RNA。Replication 複製 DNA；translation 用 RNA 訊息製造蛋白；alteration 只是泛稱變化。'],
    ['一般字彙','B。Phenomenal 為驚人的，讀一次就記得細節支持此正向程度。Frantic 焦急，drowsy 昏昏欲睡，shallow 淺薄。'],
    ['一般字彙','D。Discrete 指彼此分開，和 rather than a continuous area 形成對比。Vague 是模糊，overlapping 是重疊，continuous 則直接與線索相反。'],
    ['克漏字 · AI 醫療','B。One of the most prominent applications 指最突出的應用之一，下文以影像早期檢出為例。Stagnant 停滯、trivial 無足輕重、obsolete 過時，不符介紹語氣。'],
    ['克漏字 · AI 醫療','C。Imperceptible to the human eye 表示肉眼幾乎無法察覺，說明 AI 的早期偵測價值。Visible 恰好相反，vulnerable 是易受傷害，impractical 是不可行。'],
    ['克漏字 · AI 醫療','A。Revolutionizing 表根本改變，後文描述 AI 加速製藥研究。Diminishing 是使縮小，mimicking 是模仿，pardoning 是赦免。'],
    ['克漏字 · AI 醫療','C。Arduous endeavor 意為艱鉅的工作，耗時十年以上與高花費是線索。Immediate 與耗時矛盾，explicit 和 offensive 則分別指明確及冒犯。'],
    ['克漏字 · AI 醫療','B。Streamlining 是簡化流程、提高效率，下一句 This efficiency 呼應。Obstructing、complicating 為阻礙、使複雜，exhausting 可指用盡或令人疲乏。'],
    ['克漏字 · AI 醫療','A。Significant 表顯著，at record speed 提供具體證據。Obscure 不明顯，indifferent 漠不關心，redundant 多餘。'],
    ['克漏字 · AI 醫療','C。Not without its demerits 是「也有缺點」，However 及後文隱私與偏差為提示。Breakthroughs、incentives 偏正向，tragedies 則遠重於文意。'],
    ['克漏字 · AI 醫療','B。Skewed outcomes 表某群體的結果有偏差，呼應 algorithmic bias 及訓練資料不夠多元。Consistent、universal、objective 都不表達偏差。'],
    ['克漏字 · AI 醫療','C。It is imperative that … 表示「務必要……」，承接偏差問題。Optional、peripheral、superficial 分別是可選、周邊、表面的，不能傳達必要性。'],
    ['克漏字 · AI 醫療','A。Equitable 公平，對應前文特定群體的偏差，與透明度並列。Arbitrary 任意、hostile 敵對、volatile 不穩定，都不是預期改善。'],
    ['閱讀 · 疫苗文章','B。首段解釋疫苗作用，中段談群體免疫，末段總結對公共衛生的重要性。A、C 不是全文主軸，D 只抓到一段的局部對比。'],
    ['閱讀 · 疫苗文章','官方答案 D。第二段用 deliver genetic instructions 與 produce a harmless piece 描述 mRNA 疫苗，與題目措辭最直接重疊。文章下一句也說病毒載體會遞送遺傳物質，且某些載體也讓宿主細胞產生抗原，所以 C 在較廣的機轉層次也可說通。'],
    ['閱讀 · 疫苗文章','B。第四段明說高接種比例可減少傳播，連帶保護不能接種者。文章沒有說他們不會暴露、天然免疫更強或遭排除於公衛規劃。'],
    ['閱讀 · 疫苗文章','C。文中的 herd immunity 是社區有足夠多人具免疫力，使傳播及疫情規模下降。A 是個人免疫，B 把範圍限縮到醫院，D 混入法律要求。'],
    ['閱讀 · 疫苗文章','C。This memory 指前一句的 memory of the pathogen，即免疫系統保留辨識病原的能力。A 是首次反應本身，B、D 並非代名詞指向的對象。']
  ];
  rows.forEach(([topic,explanation],i)=>{ notes[id(i+1)] = {topic,explanation}; });
  const opt35 = bank.get(35).options.D;
  const opt45 = bank.get(45).options.D;
  const ai = opt35.slice(opt35.indexOf('The integration of Artificial Intelligence')).trim();
  const start = opt45.indexOf('Vaccines are biological preparations');
  const end = opt45.indexOf('outbreaks worldwide.',start);
  const vaccines = opt45.slice(start,end+'outbreaks worldwide.'.length).trim();
  const line = /\s+(?:本科目不可以使用計算機|系所：學士後醫學系|國立中興大學 115 學年度).*$/;
  for (const q of bank.values()) {
    const entry = notes[id(q.number)];
    entry.options = Object.fromEntries(Object.entries(q.options).map(([k,v])=>[k,v.replace(line,'')]));
    if (q.number >= 36 && q.number <= 45) Object.assign(entry,{stem:`請選擇文章第 ${q.number} 格的最適答案。`,passage:ai,transcriptionChecked:true});
    if (q.number >= 46) entry.passage = vaccines;
  }
  notes[id(35)].options.D = 'discrete';
  notes[id(45)].options.D = 'volatile';
})();

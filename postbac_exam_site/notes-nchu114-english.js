(() => {
  const notes = window.QUESTION_NOTES;
  const firstPage = [
    ['醫學字彙','D。Potency 指藥物產生效應的強度，與 treating previously resistant infections 相符。Chronicity 是慢性程度，validity 是有效性或效度，proficiency 是人的熟練程度。嚴格的藥理學會以達到同等效果所需的劑量來比較 potency。',6],
    ['醫學字彙','A。Asymptomatic 表無症狀，符合不知道自己帶有病毒。Convalescent 是康復期，metastatic 指轉移性，preemptive 指先發制人或預先防範。'],
    ['醫學字彙','D。Selective effects 具有選擇性，對應 specifically targeted cancer cells、健康組織大致不受影響。Arbitrary 任意、deleterious 有害、discriminatory 通常指帶有歧視或區別的作法。'],
    ['醫學字彙','B。Congenital 指先天存在，符合染色體異常的語境。Concurrent 同時發生，contingent 視條件而定，conducive 有助於。先天與遺傳並非同義，跨世代相似只能作為家族性線索。'],
    ['醫學字彙','A。Incubation period 是感染後到症狀出現前的潛伏期。Perfusion 是組織灌流，remission 是緩解，suppression 是抑制，都不表示這段無症狀等待期。']
  ];
  firstPage.forEach(([topic,explanation,match], i) => {
    const id = '114-中興-英文-' + String(i+1).padStart(3,'0');
    const related = match ? [{id:'115-中興-英文-'+String(match).padStart(3,'0')}] : [];
    notes[id] = {topic,explanation,related};
    if (match) notes[related[0].id].related = [{id}];
  });
  const rest = [
    ['實驗字彙','B。Biofertilizer 是由生物來源或生物作用取得的肥料。Nutrient-rich 和恢復土壤品質都指向施肥；pesticide 防治有害生物，herbicide 除草，preservative 防腐。'],
    ['實驗字彙','B。後文 these biological samples 就是 specimens（檢體或樣本）。掠食者、棲地、化石都不能用於題目所述的活體繁殖研究。'],
    ['醫學字彙','C。逗點後用無有效成分的對照物直接定義 placebo（安慰劑）。Vaccine 是疫苗，antidote 是解毒劑，prescription 是處方。'],
    ['一般字彙','D。Stamina 是持久耐力，與 longer periods without fatigue 對應。Resilience 是受壓後恢復，dexterity 是靈巧，equilibrium 是平衡。'],
    ['醫學字彙','A。Post-mortem examination 指死後解剖檢查，等於 autopsy。Biopsy 是取樣做組織檢查，diagnosis 是診斷，prognosis 是預後。'],
    ['文法 · 假設語氣','A。Suggest that 表示建議時，that 子句可用原形動詞，即使主詞是第三人稱也寫 take。其他時態或不定詞不能填入此結構。'],
    ['文法 · 假設語氣','C。Would have avoided 提示與過去事實相反，if 子句用 had + 過去分詞。D 是被動，但主詞 patient 應是主動遵從計畫。'],
    ['文法 · 連接詞','B。Despite 為介系詞，後接名詞片語，且前後是「儘管用藥，症狀仍持續」的讓步關係。Although、while 在此通常接完整子句；because 單獨亦不能直接接這個名詞片語。'],
    ['文法 · 被動語態','D。手術是被執行，且句子提出未來應如何安排，故 should be + 過去分詞。B 雖為被動，但 was performed 與未來的條件表述不合；A、C 讓手術成為執行者。'],
    ['文法 · 時態','C。手稿消失先於研究人員在過去發現的時間點，過去完成式 had disappeared 表示更早已完成。A、D 連到現在，B 表當時正在消失。'],
    ['文法 · 連接詞','B。Meticulously planned 與 unexpected failures 是出乎預期的轉折，nevertheless 表「儘管如此」。Hence 是結果，moreover 是添加，instead 多表示改採另一方式。'],
    ['文法 · 介系詞','A。固定搭配 insist on + 名詞或 V-ing，故為 insisted on continuing。另可說 insist that + 子句，其他介系詞不合本句。'],
    ['文法 · 關係子句','B。逗點後是非限定關係子句，scientists collaborate 已有主詞與動詞，缺的是地點 in which，等同 where。Whose scientists 文法上可指該機構的科學家，語義也可通。原卷以地點作主要線索並採 B。'],
    ['文法 · 使役','C。Had + 受詞 + 過去分詞表示安排某事被完成。Made 或 let 搭主動時多接原形。Got an operation performed 在口語也能成立，官方題以典型 have something done 作答。'],
    ['文法 · 倒裝','B。Only after 時間副詞片語置首，主要子句倒裝，且 consider 為原形，所以需要過去式助動詞 did。Had 後通常需過去分詞，was、have 也不合。'],
    ['克漏字 · 孤獨','B。空格後的 Similarly 引出美國公共衛生首長的警示，前面需先有另一公共衛生組織的觀點，B 的 WHO 與全球議題相符。E 的青少年例子較適合下一格。'],
    ['克漏字 · 孤獨','E。前句說 different age groups，E 以 in particular 把範圍縮到青少年並給比例。其他句談都市、心理結果、WHO 或建議，不承接年齡差異。'],
    ['克漏字 · 孤獨','A。前文談生物性健康後果，Additionally 接上精神健康後果，讓下文 these severe health implications 同時涵蓋兩方面。插入都市例子或對策會中斷這段因果。'],
    ['克漏字 · Lister','C。前句介紹消毒的創舉，C 以 Before his groundbreaking efforts 補上當時感染率高的背景，再接下句解釋當時的錯誤病因觀。'],
    ['克漏字 · Lister','B。下一句以 However 轉折，說他的證據與示範終於說服醫界。B 先交代同業抗拒，才能形成與後文的對比。'],
    ['克漏字 · Lister','D。前句說消毒降低感染死亡風險，D 再舉出防止敗血與壞疽、減少截肢這一具體效果，接下來才總結歷史影響。'],
    ['克漏字 · 真實與人造植物','C。前面問真實與人造自然有何差異，C 直接回答真實自然有難以複製的心理益處，再由歷史與生活例子展開。'],
    ['克漏字 · 真實與人造植物','D。Such inquiries 回指前句問葉為何變色、花為何開放。人造植物只能讓人推測設計者意圖，無法從中認識生物如何運作。'],
    ['克漏字 · 真實與人造植物','E。前句說真植物會回應照顧，E 給出陽光、光合作用和生長的例子。後句以真橡實能長大、塑膠不能作第二個例子。'],
    ['克漏字 · 真實與人造植物','B。前一句列出真植物的環境作用，B 用 In contrast 指出人造品大量製造造成的廢棄物和污染。珠三角的製造與污染是緊接的實例。'],
    ['閱讀 · 野火煙霧','D。第二段特別比較野火 PM2.5 與一般空污，並列出成分和神經影響的差異。文章也提到短期濃度激增，以及污染可通過血腦障壁，故 A、B 不合；C 只提呼吸途徑，太狹窄。'],
    ['閱讀 · 野火煙霧','A。第二段明列嗅神經、穿過血腦障壁與調節神經系統三路，正好是 B、C、D。呼吸道的炎性反應未列在此段，因此選 A。'],
    ['閱讀 · 野火煙霧','D。文章以每單位濃度增加伴隨更高失智診斷 odds 說明暴露量與結果的關聯。並未說影響只在暴露當下、由既有病況決定，或在特定年齡最重。這是按文章作答，不能單憑此段推定因果。'],
    ['閱讀 · 野火煙霧','C。第三段先說考試期間煙霧暴露伴隨分數下降，再連到未來收入估計。財產損害雖在開頭提過，屬火災本身，非該段說的認知經濟後果。'],
    ['閱讀 · 野火煙霧','D。文中破折號後用目睹自己的環境迅速改變時的苦惱解釋 solastalgia。重點是熟悉環境變化帶來的心理感受，不是生理症狀或臨床量表。'],
    ['閱讀 · AI 醫療','B。首段寫影像、評估、個人化治療的潛力，次段寫資源與公平等問題，末段寫安全、驗證和人機合作。三段是潛能、問題、解法。'],
    ['閱讀 · AI 醫療','C。末段的 continuous monitoring 是持續監測，並沒有說必須 continuous real-time updates。診斷錯誤責任、醫療差距，以及對基本問題的注意力被轉移，都有寫到。'],
    ['閱讀 · AI 醫療','A。第二段說影響死亡率 remains to be definitively established，即尚未確證。文中沒有給證據證明死亡率下降，也沒說依專科而不同或特指研究的追蹤時程。'],
    ['閱讀 · AI 醫療','A。Synergistic 指不同成分合作、互相增強。原文搭 human expertise 與 machine capabilities，故 collaborative 最接近。Sequential 只表依序，independent 與合作相反。'],
    ['閱讀 · AI 醫療','D。結尾說以 AI 支援專業人員，讓人員保留判斷與病人互動。前文也稱它是 complementary tool，所以不能理解為取代醫師或以減成本作為唯一目標。'],
    ['閱讀 · 醫學人文','A。第二段把文學、藝術與倫理納入醫學，目的在理解病人的情緒、社會與倫理脈絡。這是深化臨床教育，不是取代科學訓練或要求所有人精通人文。'],
    ['閱讀 · 醫學人文','C。歷史和重新納入課程在首段，觀察與同理在第二段，實用與智性價值的辯論在末段。以醫療科技提升診斷並未討論。'],
    ['閱讀 · 醫學人文','C。前文指出課程可能培養同理，末段提醒這效果不會自動發生。A 太絕對，B 把沒有保證當成毫無證據，D 忽略文中的情緒教育。'],
    ['閱讀 · 醫學人文','A。Instrumental 在末段和 intellectual 相對，是作為達成照護或教育目標的手段；詞義不是樂器、純理論或無足輕重。'],
    ['閱讀 · 醫學人文','C。觀察細節、情緒韌性與理解病人需要都在第二、三段。全文談補充及整合醫學訓練，沒有把人文當成全面替代方案。'],
    ['閱讀 · 疫苗信任','B。首段由疫苗貢獻轉到信任下降，後文依序談調查、錯誤資訊、免疫保護與政治社會因素。A、C、D 只碰到局部或偏離重點。'],
    ['閱讀 · 疫苗信任','A。文章明說社群媒體放大 misinformation，讓錯誤說法傳得更快。免疫保護隨時間減弱也在文中出現，但 B 把研究所述的保護變化概括成疫苗效力下降，A 與下降之因的原文最直接。'],
    ['閱讀 · 疫苗信任','D。原文直接指出年輕人常用社群媒體取得健康資訊，而該媒介放大錯誤資訊。沒有說教育程度較低、政策阻止接種或健康顧慮較少。'],
    ['閱讀 · 疫苗信任','B。Waning 指逐漸減弱，所以是對感染的保護隨時間下降。A 相反，C 是突然永久失效，D 是一開始就沒有保護。'],
    ['閱讀 · 疫苗信任','B。文章給的數字為 2019 年 19%、2024 年 30%，相差 11 個百分點。題目問 percentage points，直接相減即可。']
  ];
  const ranges = [[21,23,['21-a']],[24,26,['24-a']],[27,30,['27-a']],[31,35,['31-a','31-b']],
    [36,40,['36-a','36-b']],[41,45,['41-a','41-b']],[46,50,['46-a']]];
  rest.forEach(([topic,explanation],i)=>{
    const number = i+6;
    const id = '114-中興-英文-' + String(number).padStart(3,'0');
    const range = ranges.find(([start,end])=>start<=number && number<=end);
    notes[id] = {topic,explanation};
    if (range) notes[id].passageImages = range[2].map(name=>`assets/nchu114-eng-${name}.png`);
  });
  for (const [old,newer] of [[39,45],[46,46]]) {
    const a = '114-中興-英文-'+String(old).padStart(3,'0');
    const b = '115-中興-英文-'+String(newer).padStart(3,'0');
    notes[a].related = [{id:b}];
    notes[b].related = [{id:a}];
  }
})();

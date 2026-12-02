(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '112-高醫-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['字彙｜salvage a reputation','A。Salvage 在醜聞語境是挽救受損名聲，redeem 本身也可指挽回聲譽。Relapse 復發，repel 排斥，revere 尊崇，revoke 撤銷。'],
    ['字彙｜latent variable 潛在變項','C。Latent variable 指未被直接觀察、可由指標推估的潛在變項。Underlying 表示位於表面現象之下，最接近。Underestimated 是被低估，underdeveloped 是發展不足。'],
    ['字彙｜ambivalence 矛盾感受','C。薪水吸引人、工時卻不理想，同時存在正反兩種感受即 ambivalence。Hesitancy 是猶豫，與此情境的反應最接近。Objection 偏向反對，empathy 是同理。'],
    ['字彙｜prodigal 揮霍的','B。繼承人大量花錢、最後一無所有，表明 prodigal 指揮霍的，與 extravagant 的奢侈用法相近。Peripheral 是周邊或次要，vulnerable 指脆弱。'],
    ['字彙｜stagnant 停滯的','C。即使勞動市場人力吃緊，收入能力仍未見明顯成長，所以用 stagnant。Dormant 常指休眠或暫不活躍，在選項中最近。Concomitant 是伴隨的，nonchalant 是不在意的。'],
    ['字彙｜obfuscate 模糊或混淆','D。律師使事實難以理解，以致陪審團困惑。Obfuscate 偏向讓事情變得晦澀，perplex 偏向使人感到困惑，是最接近的選項。Elucidate 指澄清，方向相反。'],
    ['字彙｜soporific 令人昏昏欲睡的','E。Nodded off 表已打瞌睡，呼應 soporific 的催眠語意。Somnolent 可形容睏倦或使人想睡的事物。Abstruse 是難懂，garrulous 是多話，均未直接指睡意。'],
    ['字彙｜placate 安撫','D。Placate the masses 指安撫群眾，pacify 亦指平息或使人平靜。Coddle 是溺愛或過度保護，berate 是斥責，efface 是抹除。'],
    ['字彙｜diverse 多樣的','D。族群組成愈來愈多元，varied 意為具有不同類型，最接近 diverse。Disrupted 是受干擾，distorted 是遭扭曲，diluted 偏向被稀釋。'],
    ['片語｜dissuade someone from doing','A。Dissuade 指勸阻，deter someone from doing 也有阻止某人採取行動之意。Refrain from 是主詞自己避免做某事，impel、propel 則帶有推動方向。'],
    ['字彙｜erratic 難以預測的','C。下一句說無法預測股市表現，故形容其動向沒有規律用 erratic。Eclectic 是兼採各種來源，eligible 是合資格，erudite 是博學。'],
    ['字彙｜cryptic 語意隱晦','A。聽眾難以理解真意，cryptic 指隱晦、像謎一般的。Lucid 指清楚，語意相反。Fecund 是富饒或多產，solicitous 偏殷勤關切。'],
    ['字彙｜nadir 最低點','B。衰退期間利潤跌到低點，之後才回到從前水準，故用 nadir。Apogee、pinnacle、summit、zenith 都可比喻高點。'],
    ['字彙｜emulate 模仿學習','D。學校準備仿效其他老牌學院已有的課程，emulate 表仿效值得追隨的做法。Elongate 是拉長，elucidate 是闡明，emigrate 是移居國外。'],
    ['字彙｜derogatory 貶抑的','A。Despite 顯示關係沒有因和解努力而改善，derogatory remarks 指貶抑的評論。Laudable 指值得稱讚，gregarious 是愛交際，pedagogical 與教學有關。'],
    ['字彙｜remain solvent 保持償債能力','E。提高保費的目的在維持財務償付能力，solvent 當形容詞就是有能力付清債務。Fraudulent 是有詐欺性，negligent 是疏忽的，pertinent 是切題的。'],
    ['字彙｜segregate 隔離','B。Integrated classes 指融合不同群體的課程，種族隔離政府要求改成分隔，故用 segregate。Safeguard 是保護，supplant 意為取代，systemize 是系統化。'],
    ['字彙｜engulf 吞沒、淹沒','D。山崩土石覆蓋一整排房屋，用 engulfed 表被災害吞沒。Enacted 指立法，engraved 是雕刻，enlisted 指應募或取得協助。'],
    ['片語｜in bulk 大量購買','E。In bulk 是固定搭配，指成批、大量地購買。此處 a one-time purchase 說的是購買次數，與單次大量購買並不矛盾。'],
    ['字彙｜fertile 土壤肥沃','A。Rich 及 good for growing crops 說明表土適合農作，與 fertile 的肥沃義相符。Fictional 是虛構的，figurative 是比喻性的，fragile 是易碎的。'],
    ['文法｜suggest that 加原形動詞','C。醫師提出建議，suggest that 後可用「主詞 I + 原形 start」。D、E 的過去時態通常用於 suggest 表「暗示某事為真」的語意，和此處提供建議不同。'],
    ['文法｜given 作介系詞','E。Given the fierce competition 等於 considering the fierce competition，後面接背景因素。Be given、gave、to give 都無法在這裡作介系詞。'],
    ['用法｜effective 表生效日期','D。Effective next Monday 指辭職從下週一生效，以形容詞 effective 補充何時生效。Effect 常作名詞「效果」或動詞「促成」，effectiveness 是有效性。'],
    ['文法｜非限定 who 與 be known for','B。逗號後需非限定關係子句，用 who 指 grandmother。Known for 後接有名的原因，known as 用來接身分或名稱。逗號後用 that 不合非限定用法。'],
    ['文法｜be expected to 的被動結構','C。Which was designed … 是補充說明，移除後主句仍要有謂語。The theater is expected to be completed 表預期劇院將竣工，並保留「由人完成」的被動語意。'],
    ['文法挑錯｜ultimate 改為 ultimately','C。修飾 resulting 這個分詞動作需要副詞 ultimately，表示最終造成。Ultimate 是形容詞，如 the ultimate result。Either … or … 則並列水過多或不足。'],
    ['文法挑錯｜主動分詞修飾 projects','D。計畫會把物資發送出去，可寫 projects distributing medical equipment，或用 projects that distributed …。題示 distributed 放在原位容易讀成被動，無法表達原句的主動修飾。'],
    ['文法挑錯｜創立博物館是被動動作','A。博物館是被創立的，且 in 1952 指已完成的過去時間，故改 was founded。Since then 搭現在完成式 has been visited，表示到現在仍累積訪客。'],
    ['文法挑錯｜並列主詞與 affects','D。官方答案為 D，但 In addition 本身可以用來補充下一點。若依一般主謂一致判讀，複合主詞 the loss … and the impact … 接 affect 較自然，因此 E 較有通用語法依據。網站保留官方計分。'],
    ['文法挑錯｜受影響的 survivors and families','C。Was affected 不能原樣接在複數名詞 families 後。可直接以 affected by … 作縮減的被動關係子句，或用 who were affected by …；去掉逗號中的補述，主動詞仍為 says。'],
    ['閱讀｜篩選比賽描述與未提到的感受','B。Thrilling、toughest，及迷路後遇上極端天候的事件，可支持 A、C、D、E。文末提及再參賽及名次，未說這項賽事本身會給參賽者成就感。'],
    ['閱讀插句｜these people 指先前的求生者','A。[ 1 ] 前說人們英勇求生的故事，插句的 these people 接續這些人，講讀者很難想像當時如何應對。後面的 The truth, though 再轉入並非所有求生者都如此英勇。'],
    ['閱讀字彙｜ordeal 艱難考驗','D。After his ordeal 回指迷失沙漠到獲救的經歷，trial 在這裡是艱難考驗。Devastation 偏破壞或悲痛，valor 指勇氣。原卷 closet 是 closest 的誤植。'],
    ['閱讀細節｜求生故事中的人物動機','B。依文章，人物擔心久缺水會帶來緩慢、痛苦的死亡，這個恐懼說明其當時想法。朋友說過缺水的痛苦，未提供行動建議，也未說朋友本人有此經歷。'],
    ['閱讀細節｜從兩段時間加總','A。題文說他先花三天找路，其後又過五天才被遊牧民發現。按題文以 3 + 5 約為八天。發現他的人並非原本來搜尋的人，他也已遠離原路線。'],
    ['閱讀主旨｜醫療旅遊的風險','B。文章先舉事件，再談國外就醫可能遇到的照護品質、語言和追蹤等問題，以及可做的準備。開場的墨西哥事件用來帶出風險，並非全文批評墨西哥。'],
    ['閱讀文體｜account 是事件敘述','B。第一段陳述何人去墨西哥、旅行的原因及遇到的事件，屬 an account。未以反諷、社論立場或悼念死者為核心。'],
    ['閱讀細節｜研究品質與比較費用','A。文中明說先研究品質再考慮價格，沒有推薦選更便宜的處置。B、C、D 都可由文章找到。E 的接送雖有提到，但說成「建議安排當地導遊」也超出原文，須留意選項措辭。'],
    ['閱讀細節｜回國前的追蹤計畫','C。文末建議處置後拿到新病歷並規劃後續照護，因為回國後醫師未必容易取得當地治療細節。題文也把語言落差列為風險，D 方向相反。'],
    ['閱讀插句｜處置後的風險仍可能持續','E。[ 5 ] 前是術後保留病歷、安排追蹤，插句點出完成處置並不代表後續不再有風險。下一句再舉返家後出現問題、醫師難知處置細節為例。'],
    ['閱讀手法｜以營運實例說明複雜性','B。作者用 For example 帶出額外信用審核、確認交貨及補寄發票等例子。這些是一般營運中可能發生的分支，用來說明一件看似簡單的事如何變得複雜。'],
    ['閱讀字彙｜eye-watering 金額高得驚人','E。Eye-watering amounts 指高到讓人吃驚的金額，文中用占年度營收 20% 到 30% 作為語境線索。Considerable 表相當可觀，最接近。'],
    ['閱讀主旨｜找出流程瓶頸以改善營運','B。流程探勘利用資料理解真實工作流程，好判斷重複審查是否拖慢交貨等問題。模型和演算法是手段，最後指向改善和更新流程。'],
    ['閱讀判斷｜模型建立需要條件','E。文中指出需要可供分析的紀錄和處理資料的演算法，並未保證任何公司都能輕易獨立完成。A 至 D 都可從案例、問題與方法的敘述得到支持。'],
    ['閱讀主旨｜流程探勘作為可能解法','D。前段提出企業流程複雜、成本高的問題，後段介紹流程探勘如何看見實際運作。Celonis 的成功是例證，焦點在解法與用途。'],
    ['閱讀細節｜廢氣再利用在文章中的例子','A。文章指出新創將工業排放中的碳轉為乙醇，再接續作為紡織原料。釀酒比喻用於幫助讀者理解概念，沒有說公司為釀酒廠發電或用改造植物生產紡織品。'],
    ['閱讀字彙｜tax the environment','A。Tax 在此作動詞，指使某物承受負荷，所以 taxing the environment 是造成環境負擔，與收稅和增加政府收入無關。'],
    ['閱讀推論｜廢棄物可成其他用途的資源','D。文中用鋼廠排放可再利用製衣，說明對一個流程無用的東西可成為另一流程的原料。D 是最貼近循環經濟精神的概括，其餘選項把未出現的肥料、廢金屬或減產寫入文章。'],
    ['閱讀細節｜鋼廠排放可成為製衣原料','C。文章明說鋼廠廢氣可作新材料來源。D 的 recycled fabrics 暗示使用回收舊布，和從廢氣製新纖維不同。E 也不符，原文比較的是類似功能，未聲稱更耐用。'],
    ['閱讀標題｜將廢氣變為有價值材料','A。Turning Air into Green Gold 用 green gold 比喻原先作為排放物的氣體再成為有價值的材料，直接呼應公司案例。E 的循環經濟正確但過廣，B、C 和 D 各抓了背景而漏掉再利用。'],
  ];
  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });
  for (const [number, answerNote] of [
    [3, '官方採 C。Ambivalence 指同時有相反感受，hesitancy 指猶豫，兩詞並非可在所有語境互換。'],
    [29, '官方採 D。In addition 可用於補充資訊，按一般主謂一致規則，E 的 affects 改為 affect 更有語法依據。'],
    [33, '保留原卷 closet。文意應為 closest。'],
    [38, '官方採 A。文章提及有人提供接送，但 E 將此改寫成安排當地導遊的建議，措辭也超出文章。'],
  ]) notes[id(number)].answerNote = answerNote;
  notes[id(36)].reference = ['美國 CDC 國外就醫與醫療旅遊風險', 'https://www.cdc.gov/yellow-book/hcp/health-care-abroad/medical-tourism.html'];
  notes[id(51)] = {
    topic: '英文作文｜急診中的生成式 AI 與人員監督',
    reference: ['WHO 醫療大型多模態模型的倫理與治理指引', 'https://www.who.int/publications/b/70584'],
    explanation: `自評指引
原卷作文 20 分，至少寫 200 個英文字。先用自己的話解釋題引中的表面矛盾，再寫一個可協助急診團隊的情境和一個可能出錯的情境。交代由誰核對、核對什麼、何時必須交由臨床團隊判斷。結尾清楚說明把 AI 放進急診流程的條件。

練習範文
An emergency department needs speed, but speed has value only when the information reaching a clinician is reliable. ChatGPT can read and organize a long note in seconds. Yet it may overlook a change in a patient’s condition or confidently fill a gap with information that was never recorded. The striking contrast in the prompt captures both sides of that ability.

Consider a crowded shift during which a physician takes over care for several patients. An approved tool could help turn long notes into a brief handover with a separate list of pending results. That would give the incoming physician more time to talk to patients and review their charts. But a polished summary could also omit an unresolved concern. The clinician should be able to check each important claim against its source and should review the handover before relying on it.

Supervision also means deciding where the tool belongs. It can draft a summary or rephrase an explanation in plain language, while the clinical team remains responsible for examining the patient and making decisions. Patient information should stay within approved systems. The department should also measure how often drafts omit essential information and whether reviewing them actually saves time.

ChatGPT can be helpful in emergency care if it makes reliable information easier to find. Its speed is a reason to test it carefully, and the final judgment requires a clinician who can check the record and speak with the patient.`,
  };
  for (const [number, other] of [
    [21, '112-私醫-英文-014'],
    [24, '112-私醫-英文-025'],
    [27, '114-義守-英文-033'],
    [28, '111-高醫-英文-026'],
    [30, '115-高醫-英文-026'],
    [38, '114-私醫-英文-042'],
    [51, '111-高醫-英文-051'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item => item.id === to)) notes[from].related = [...related, {id: to}];
    }
  }
})();

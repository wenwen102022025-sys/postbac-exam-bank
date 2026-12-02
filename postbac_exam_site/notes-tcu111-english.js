(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `111-慈濟-英文-${String(number).padStart(3,'0')}`;
  const rows = [
    ['字彙｜標誌性特徵','A。Hallmark of 指某事物的典型特徵，空格前的 which 指向 insulin resistance。Hostage 是人質，hegemony 是霸權，hydrosphere 是水圈。'],
    ['搭配｜衝突升高為戰爭','A。Escalate to 表程度升高到更嚴重階段。主詞可以是危機或爭端，結果是 war。Excoriates 是嚴厲批評，exhilarates 是使興奮，eviscerates 原指去除內臟。'],
    ['字彙｜昔日的尖端科技','B。Cutting-edge 指最先進的，與後方 now it’s an ordinary type of treatment 構成過去和現在的對比。Cutting board 是砧板，cut down 是削減，cut up 是切碎。'],
    ['搭配｜為省成本而偷工減料','A。Cut corners on security 表犧牲安全標準，和 trying to save money 呼應。Dig around 是翻找或追查，kick off 是開始。By 後接動名詞交代手段。'],
    ['字彙｜同時發生的減少','D。Concomitant 意為伴隨某情況出現。此處表示政府干預增加之際，幾項經濟指標同時下降。Resistible 是可抗拒，nonrefundable 是不得退費，fetching 是吸引人的。'],
    ['字彙｜勾勒或詳細描述','D。Delineate 可以指描述某事的輪廓或主要特徵，符合文章一節交代探訪性質。Evict 是驅逐住戶，gormandize 是大吃，poach 可指盜獵或挖角。'],
    ['字彙｜資訊謬誤','C。Fallacious 表基於錯誤觀念、具有謬誤，和 contradicting 一起修飾 information。Amiable 指友善，affectional 指情感相關，imminent 表即將發生。'],
    ['字彙｜症狀獲得緩解','C。Alleviate symptoms 指緩解症狀，題句用被動 are alleviated。Intoxicate 可指使醉，conglomerate 是聚集成團，equivocate 是用模稜兩可的說法。'],
    ['字彙｜容易相信不實療效','B。Gullible 指輕信或容易上當。前文所謂 miracle cures 和後文願意購買提供語境。Malicious 是惡意的，revocable 是可撤銷的，intolerable 是難以忍受的。'],
    ['搭配｜壓力減弱','C。Stress has abated 表壓力已緩和，與前句壓力下皮質醇增加的情境相對。Engross 是使全神貫注，inundate 是淹沒，reconstitute 是重組。'],
    ['字彙｜短暫存在','B。Ephemeral 表持續時間短。泡泡只過幾分鐘便破，是直接線索。Imperious 是專橫，retrievable 是可取回，felicitous 是恰當或得體。'],
    ['搭配｜雙向互信','D。Reciprocal trust 是互相信任，符合醫病對話需要雙方建立信任的意思。Gastronomic 關於美食，sumptuous 是豪華，mal-functional 在此也不符合語意。'],
    ['搭配｜有固定時長的會談','C。A one-hour session with the psychologist 是與心理師進行一次一小時的會談。Detection 是偵測，omission 是遺漏，destitution 是赤貧。'],
    ['字彙｜對抗疾病','D。Combat 可作及物動詞表示對抗，combat disease 直接接受詞。Subscribe 常搭 to，wallow 常搭 in，popularize 表推廣而非對抗。'],
    ['字彙｜遇困難仍鎮定','A。Imperturbable 表很難被打亂心情，能修飾 calm。Contentious 是好爭辯或引起爭議，injudicious 是欠考慮，repugnant 是令人厭惡的。'],
    ['克漏字｜讓別人留下好印象','C。View them favorably 是對他們有正面的觀感，符合前後文探討病人如何看待醫師著裝。Fiercely 是激烈地，feverishly 是狂熱地，flamboyantly 是浮誇地。'],
    ['克漏字｜以 call for 呼籲採取行動','B。Call for … to look at 表呼籲醫療機構檢視服裝規範。Call back 是回電或召回，call off 是取消。空格後的機構是受呼籲者，to look 交代呼籲內容。'],
    ['克漏字｜現在仍未有規範','D。主句要目前尚未有規範的機構制定規範。If they don’t already have one 用現在簡單式描述現況，one 指一套著裝規範。'],
    ['克漏字｜假想情境下會穿的衣服','A。What applicants would wear 指應徵者在面試的情境通常會穿什麼，would 表假想場合的典型選擇。To wear 無法作有主詞的子句核心，wears 也不配複數 applicants。'],
    ['克漏字｜規範因場合而異','D。Heterogeneous 是多樣而不一致的，與上一句其他產業的標準比較明確形成對照。Duplicitous 是欺詐的，exponential 是以指數增加的，gangling 是瘦高笨拙。'],
    ['克漏字｜the extent to which','A。To the extent 表達「達到某種程度」，改作名詞片語加關係子句即 the extent to which，表示數位互動有多大程度無法取代親身接觸。'],
    ['克漏字｜連續輕按輸入','B。Tapping away 描寫不停在手機或裝置上輕按，和 group chats 呼應。Tampering 通常接 with，表示未經許可地動手腳。Throw away 是丟掉，tear away 可指掙脫。'],
    ['克漏字｜疫苗的推出與部署','B。Vaccine rollout 指推出、分發與施打計畫。句中假設推行順利，才預期夏天恢復群聚活動。Radius 是半徑，revenue 是營收，rebuke 是斥責。'],
    ['克漏字｜未來完成式與 have a toll on','A。從未來活動恢復的時間回望，Covid 到那時已對許多人造成情緒負擔，故用 will have had。空格有省略關係詞的結構，the emotional toll 是 had 的受詞。'],
    ['克漏字｜經濟困境增加的壓力','D。Strain 指負擔或壓力，the added strain of hardship 表困境帶來的額外壓力。Sloth 是懶惰或樹懶，sloop 是單桅帆船，sequin 是亮片。'],
    ['克漏字｜由上下文辨識對人的侵害','B。Abuse 指虐待或不當侵害。State-sanctioned 和後文對搜身的批評支持這個字。Backdrop 是背景，prohibition 是禁令，exhumation 是掘出埋葬遺體。'],
    ['克漏字｜not occur in a vacuum','C。In a vacuum 是在與外界隔絕、沒有脈絡的情況下。下文談校園管理風氣，作者正說明此事並非孤立事件。Mausoleum 是陵墓，hearth 是爐邊。'],
    ['克漏字｜被動動名詞片語','D。Pupils being sent into isolation 指學生遭送去隔離，和搜書包、留校及巡邏等措施並列。送人的不是 pupils，所以不用主動 sending。'],
    ['克漏字｜支持某主張的人','A。Proponents of 這種作法的人稱讚嚴格管理，和後方 Supporters 同義。Proprietors 是業主，prodigies 是天才，procrastinators 是做事拖延者。'],
    ['克漏字｜被視為值得尊重的人','C。Their humanity is never questioned 表他們作為人應受的尊重未被質疑，呼應前文貧窮社區的學生權利遭侵蝕。Creativity、productivity 偏重能力或產出，沒有接上本文的批評。'],
    ['閱讀｜確認城堡功能的原文列舉','B。第二段談攻防功能，第三段談行政、社交及權力象徵。題文沒有將宗教活動列作城堡功能。'],
    ['閱讀｜確認城堡防禦特徵','D。第四段有抬高門窗，第五段有木橋、塔樓和多重城牆。文章沒有提用充水深溝圍繞城牆。'],
    ['閱讀｜火藥削弱城堡防禦的原因','C。末段指出火炮到十五世紀已能突破石牆，城堡於是失去原有防禦價值。文中並未將變化歸因於流行風格或單兵射擊。'],
    ['閱讀｜定位段落中心句','C。第五段從侵擾增加寫到改良工事，接著列射孔、塔樓和多重城牆，都是增強防禦的措施。第二段談如何用城堡控制佔領地，第三段著重非軍事用途，末段談火藥如何削弱城堡。'],
    ['閱讀｜區分有明示與自行推論','A。末段說城堡不再有原始用途，但仍是遊客想看的壯麗遺跡，未稱它們可怕。第二、三、四段分別支持英格蘭早期城堡、行政用途和石材較能抗火。'],
    ['閱讀｜比對原文對新個體形成的描述','A。第三段將新個體形成歸在文章稱為 kinetic replication 的現象，A 重述該段的定義。B 的降解是另一段描述的生命末期，C、D 則混入早期設計的敘述。'],
    ['閱讀｜現行用途與未來展望','D。第四段以 Currently 指出當時用於研究細胞如何協作形成複雜結構。微塑膠清理、藥物遞送等在後段標成可能的未來用途。'],
    ['閱讀｜以可分解性作因果線索','C。相關段落以 biodegradable 為線索，解釋這些細胞組成的結構用完儲能後會退化。電池、尺寸小和假想的微塑膠應用都不是此處理由。'],
    ['閱讀｜辨認 all 造成的過度概括','B。文中說形狀可因任務而異，不能概括成全部形狀與重量相同。其他三項各能在文章對自癒、群體行動和移動的描述找到對應。'],
    ['閱讀｜以全文範圍選標題','B。全文先介紹所謂 xenobots，接著說明其特徵、研究用途和未來想像。A、C 只涵蓋人物或發展時間，D 則把全文誇大成 AI 最終用途。'],
    ['閱讀｜用上下文推斷 decay','B。Dental decay 指牙體腐壞，對應 worsened condition。首段也提到與蛀牙相關的痛，足以辨識它是病變，不是牙科處理或假牙。'],
    ['閱讀｜辨認拔除病牙的歷史歸功','C。文章把拔除患病牙齒的概念歸於古希臘的 Aesculapius。到家診療只描述中世紀富人，且下文說平民在市集也有機會拔牙。針灸在文中用於緩痛。'],
    ['閱讀｜以關鍵人物定位時間','C。文中稱 Pierre Fauchard 為現代牙醫之父，並將其接在延續至十八世紀初的理髮師外科傳統之後。古代的拔牙和十九世紀假牙技術都不是這個時間線索。'],
    ['閱讀｜假牙製程和價格的關係','A。原文把價格下降直接連到 1851 年可依照口腔模型塑形並裝上人造瓷牙的新製程。較早的金、銀、象牙是假牙昂貴的原因。'],
    ['閱讀｜區分顯微觀察與細菌證實','D。文章說 Black 奠定現代填牙技術時所依據的是生物學原理與顯微評估。細菌致病說要到六十年代才得到證實，兩手可空出來操作則是踏板牙鑽的優點。'],
    ['閱讀｜理解影子疫情的範圍','A。用語指疫情及其應對措施引起的連鎖後果，包括醫療中斷、其他疾病原可避免的死亡、貧窮與就學受阻。B、C、D 各只選了部分現象或直接死亡。'],
    ['閱讀｜排除未鋪陳的後續議題','B。文章已引出經濟損失、照護中斷和就學受阻，可以接續談 A、C、D。區域衝突未在文中鋪陳，符合 EXCEPT。'],
    ['閱讀｜選能涵蓋兩種衝擊的標題','A。開頭劃分病毒直接造成的死亡與防疫、照護中斷所引發的間接衝擊。A 以兩種疫情涵蓋這個對照。B、C、D 皆把內容限縮到特定地理區域。'],
    ['閱讀｜核對作者實際使用的類比','D。末段的類比對象是氣候危機，作者藉此說明不同地區承受的後果不同。文中談經濟困難，卻未比較 COVID 疫情與全球經濟衰退的損害程度。'],
    ['閱讀｜醫療受阻與其他疾病','C。作者說非洲幾國相對年輕，也說 HIV、瘧疾及結核病的照護受疫情影響。因此 C 有原文依據。作者提家人所在國不能確定其國籍，文中也說疫情期間就醫變難。'],
  ];
  rows.forEach(([topic,explanation],i) => {
    notes[id(i + 1)] = {topic,explanation};
  });
  notes[id(42)].answerNote = '原文歸功於拔除病牙這個概念，沒有明寫由他親自執行。四個選項以 C 最貼近原文。';
  notes[id(44)].answerNote = '保留 A 的原卷拼字 antificial procelain，依引文應理解成 artificial porcelain。';
  notes[id(46)].answerNote = '本文所說的影子疫情特指疫情應對帶來的間接後果，涵蓋範圍比選項列舉的單一影響更廣。';
  for (const [number,other] of [
    [39,'111-中國醫-英文-042'],
    [40,'114-私醫-英文-050'],
    [48,'111-中國醫-英文-041'],
  ]) {
    for (const [from,to] of [[id(number),other],[other,id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item=>item.id===to)) notes[from].related = [...related,{id:to}];
    }
  }
})();

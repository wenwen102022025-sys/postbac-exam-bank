(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => '112-義守-英文-' + String(number).padStart(3, '0');
  const rows = [
    ['字彙｜replenish 補充存量','A。Replenish 表補充用掉或不足的存量，最符合雞蛋供應回補的語境。Revoke 是撤銷，reproach 是責備，expel 是驅逐。原句把 egg shortage 當作 replenish 的受詞，通常會寫成 replenish the egg supply 或 ease the egg shortage。'],
    ['字彙｜denounce 公開譴責','D。世界領袖在聯合國對入侵行為作公開譴責，應用 denounced。Alleviated 指減輕困難，deported 指依法遣返人員，confiscated 指沒收物品。'],
    ['字彙｜mortality 與 morbidity','A。前句的 death toll 指死亡人數，對應 mortality。Morbidity 指罹病情形，morality 指道德，mobility 指移動能力。此處語境比較實際死亡負擔與官方通報。'],
    ['字彙｜reiterate 重申','B。Over and over again 明示動作一再發生，reiterate 表重申民主的重要性。Exonerate 是洗清嫌疑，circumvent 是規避，abolish 是廢除。'],
    ['字彙｜adverse effects','D。Adverse effects 表不利影響，呼應 however 所帶出的轉折。Adverbial 指副詞性的，adversary 指對手，advocate 指倡議者或提倡。這題考的是用字搭配，當歸的敘述是題幹設定。'],
    ['字彙｜permeate 滲透','B。Permeate 指遍布或滲透，濕氣四處瀰漫才會使毛巾難乾、窗戶起霧。Perpetrate 是犯下，proliferate 是快速增生，perspire 是流汗。'],
    ['字彙｜constipation 排便困難','B。題幹以排便變少及糞便難排作為便祕的詞義線索。Infarction 指梗塞造成的組織壞死，diarrhea 是腹瀉，paralysis 是癱瘓。'],
    ['字彙｜reinforce 加強','A。按題意，reinforce your immune system 表加強免疫功能。Enforce 常帶法規或要求，mitigate 表減輕，petrify 可指使石化或使極為恐懼。此處只根據句意選字。'],
    ['字彙｜tax rebate','C。Tax rebate 表退回部分稅款，搭配 receive 和句中的款項。Tax evasion 是逃漏稅，attrition 是耗損或人數逐漸減少，attribute 作名詞是屬性。'],
    ['字彙｜arthritis 關節炎','D。Joints become swollen and painful 描述關節腫痛，對應 arthritis。Osteoporosis 指骨質疏鬆，hepatitis 指肝炎，bronchitis 指支氣管炎。'],
    ['字彙｜gynecologist 婦科醫師','C。題幹定義為診治女性生殖系統的疾病，對應 gynecologist。Oncologist、cardiologist、dermatologist 分別是腫瘤科、心臟科與皮膚科醫師。ABC 的劇情介紹將 Meredith Grey 的職位寫為一般外科主任，故作答應以題幹給的定義為準。'],
    ['字彙｜strive to 努力做到','B。Strive to be up-to-date 表努力掌握最新資訊，多方蒐集消息說明如何做到。Stray 是偏離，gratify 是使滿足，content 作動詞常用 content oneself with。'],
    ['字彙｜meticulous attention','C。Meticulous attention 表細心周全地注意病患需求，符合受到感謝的語境。Ruthless 是無情的，negligent 是疏忽的，indifferent 是漠不關心的。'],
    ['片語｜immerse oneself in','C。Immerse yourself in a language 表把自己置於該語言環境中，使日常常有接觸和使用的機會。Decompose 是分解，resemble 是相似，synthesize 是合成或整合。'],
    ['字彙｜stethoscope 聽診器','D。Listen to the patient’s heart 指心臟聽診，使用 stethoscope。Telescope、microscope、kaleidoscope 分別是望遠鏡、顯微鏡、萬花筒。'],
    ['文法｜weather permitting','A。Weather permitting 是獨立分詞結構，意思是「天氣許可的話」，相當於 if the weather permits。Weather 是 permitting 的邏輯主語。B 需要另外加上 if 等連接成分。'],
    ['文法｜以 that 指代比較項目','D。官方選 that of a woman’s，其中 that 代替 the size，a woman’s 省略 eyes。比較的兩端都是眼睛大小。B 的 those 會代指 eyes，C 會把大小接到 a woman 本人。若有足夠語境，A 也可將 a woman’s 理解為省略後面的 eye size。'],
    ['文法｜過去反事實條件句','C。主句 would have brought 回看未發生的事，if 子句用過去完成進行式 hadn’t been studying，設想對方當時沒有在讀書。句尾說話者不想打擾，呼應這個反事實前提。'],
    ['文法｜介系詞加 whom','A。原搭配是 have confidence in someone，將 in 跟關係代名詞 whom 一起移到分句開頭。B、D 缺少 in，C 同時使用 whom 與 him，重複表達同一個受詞。'],
    ['文法｜regret 加完成動名詞','D。Regret doing 表對過去行為感到遺憾。Not having finished 的完成式凸顯未完成學業早於現在的後悔。Regret to do 常用於表示遺憾地宣布一件事。'],
    ['文法｜used to be 表昔今對比','C。Used to be 表過去曾是某種情況，和 today 所引出的情況形成時間對照。Be used to being 表習慣於某情形，題幹需要的是過去的狀態。'],
    ['文法｜more likely to do','A。結構為 be more likely to + 原形動詞 + than，說明某組出現某情況的可能性較高。Suffer from 接疾病或症狀，前方的 to 是不定詞標記，所以用 suffer。'],
    ['文法｜insist on 加動名詞','C。Insist on his coming 是較正式的寫法，his 表示由她丈夫執行 coming。口語也能用 D 的 him coming。若改成 insist that 且要表示要求，可用 that he come 或 that he should come。'],
    ['文法｜be comprised of 表組成','B。Be comprised of 表由……組成，填入後接百分比。C 要補 of 才成為 be made up of。Consist of 作主動結構，若改寫可用 we consist of。Made into 表被製成某物。'],
    ['文法｜recommend that 加原形','A。Recommend that 表建議時，子句可用祈使虛擬語氣，不因主詞 the patient 是單數而加 s。後面的 try to quit 表設法戒菸。'],
    ['克漏字｜free of 擺脫','B。Shoot free of Earth’s pull 指飛離或擺脫地球引力束縛，呼應前面的 overcome the force of gravity。In lieu of 是「取代」，long for 是渴望，back up 可指後退或支援。'],
    ['克漏字｜physical condition','D。後文談體液重新分布與臉部腫脹，都是身體狀態，因此填 physical。Abstract 是抽象的，sensational 可指引起轟動的，catastrophic 是災難性的。'],
    ['克漏字｜as a result 引出結果','A。上句說體液移到頭部和上半身，下句說太空人臉部浮腫，兩句是因果關係。As a result 可以獨立置於句首接逗號。Even though 和 as if 會引導從屬結構。'],
    ['克漏字｜severe 嚴重程度','C。More severe 表症狀或效應更嚴重，接著以火星任務時間較長及伴隨症狀支持此一描述。Contagious 是可傳染的，lucrative 指能獲利，aggressive 常形容侵襲性或積極程度。'],
    ['克漏字｜be accompanied by','D。Be accompanied by 表伴隨，列出暈眩、頭痛和噁心等同現症狀。Set off 或 brought about 若要表被某物引發，還需 by，而且會將伴隨症狀解讀成原因。Deprived of 表失去。'],
    ['克漏字｜high 作位置副詞','B。Lifted high into the sky 描述被抬到實際的高處。Highly 常用來表程度，例如 highly regarded。Height 是名詞，heightening 表加劇或升高的動作。'],
    ['克漏字｜turn 加年齡','A。Turn 130 years old 表滿 130 歲。2023 是題文所述的已定時間，用 turned 對應。Make、take、keep 均不能在此直接接年齡表「滿幾歲」。'],
    ['克漏字｜in diameter 直徑量法','B。尺寸後用 in diameter 說明量的是直徑。也可改成 had a diameter of 250 feet。單換成 of 或 with 會破壞原句的量度結構。'],
    ['克漏字｜it takes time for X to do','A。It took 20 minutes for that wheel to turn around once，指摩天輪轉一圈花了 20 分鐘。For 引出不定詞的邏輯主語 that wheel，句中已有 to turn。'],
    ['克漏字｜a total of 表總數','C。A total of 13 wheels 指加上新設置的一座後總共 13 座。A number of 常泛指若干，amount 多用於不可數量，quantity 雖可表量，此處的精確合計用 total 最自然。'],
    ['克漏字｜come in a variety of','A。Comes in a wide variety of flavors 指這種食品有多種口味，it 是單數所以用 comes。Come up with 是想出，come down on 是嚴厲批評，後兩者也無法表示產品口味種類。'],
    ['克漏字｜be credited with doing','D。Be credited with producing 表被認為是製作某物的人，和題文給予某群體首創功勞的語意相符。Prone to 或 inclined to 表傾向，derived from 表源自某處。'],
    ['克漏字｜once 引導時間子句','A。Once the Sabbath was over 表「安息日一結束」，下文才能迅速烘烤。Despite、regardless of 通常要接名詞性成分，if only 表願望或較強的條件，無法表這裡的時間先後。'],
    ['克漏字｜even 形容均勻程度','B。a more even baking 中，baking 是名詞，前方要用形容詞 even 描述烘烤更均勻。若改為動詞句，可用 bake more evenly。Ordered 是有次序，identical 是相同。'],
    ['克漏字｜which 引導補充說明','A。逗號後的 which 可回指前面把繩子穿過孔的做法，再用 allows for 說明它使搬運更容易。That 不能引導這種非限定關係子句。原卷末尾並列不工整，可理解為也讓攤商展示更方便。'],
    ['閱讀｜辨認衛教文章','D。本文先說明 MS 的機轉，再介紹常見視覺問題、病程與遇熱時的變化，符合面向一般讀者的疾病簡介。文中沒有推銷內容，也沒有談氣候變遷或物理定律。'],
    ['閱讀｜區分根本機轉與誘發因子','C。首段將功能受損連回神經纖維的髓鞘與神經損傷，後文分別舉視神經和腦幹作例。末段所述溫度是症狀暫時加重的誘因，題目問的是根本原因。'],
    ['閱讀｜從首段推知症狀不限視覺','B。首段還提到身體控制受損及其他感覺障礙，所以可推知症狀超出視覺。第二段只說三種視覺問題通常分開發生，並未支持 A 作為文義推論。末段說降溫後症狀減輕，排除 C。'],
    ['閱讀｜由受影響部位判斷研究領域','B。題文把視神經炎、複視和眼震連到髓鞘、視神經及腦幹，因此依文章最貼近的研究領域是神經系統。文中沒有把這些視覺症狀歸因於腸胃、認知或淋巴器官。'],
    ['閱讀｜用篇幅判斷標題範圍','D。首段由 MS 引到視覺，接著分別談視神經炎、複視、眼震及遇熱症狀，標題應涵蓋這些視覺問題。A、B 的範圍包括 MS 的各類症狀，C 只涵蓋末段。'],
    ['閱讀｜篇章主軸是舞蹈治療','A。首段以人類與動物的律動開場，後三段說明人如何把舞蹈用於療癒，以及這項用途近代如何復興。B 偏編舞史，C 只涵蓋部分例子，D 只反映開頭的比較。'],
    ['閱讀｜從第二段定位起源','B。第二段先描述重複的律動產生愉悅感，再說舞蹈與正向心理感受建立連結，文中據此解釋舞蹈治療的起源。鳥的群舞是首段的對照，現代課程與原有功能消失都是後來的敘述。'],
    ['閱讀｜NOT true 搭配細節定位','C。夜店段明說仍可看到 ritualistic and therapeutic effect，故「缺乏療癒作用」與文章相反。段落也描述群體活動和情緒高昂，與 A、D 相符。'],
    ['閱讀｜區分動物律動與人類用途','B。第二段明示只有人類把舞蹈用於治療目的。求偶舞出自前段的動物行為例子，末段還說傳統與另類醫療工作者都認真看待舞蹈治療。'],
    ['閱讀｜判斷作者舉例目的','D。第三段先提出舞蹈被賦予療癒力量，接著列舉宗教、婚喪等場合來說明這種用途的廣度。求偶是首段的另一例，另類醫療工作者則出現在末段。'],
  ];
  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });
  for (const [number, answerNote] of [
    [1, '官方答案為 A。原卷保留 egg shortage will be replenished，較自然的搭配是補充 egg supply 或緩解 egg shortage。'],
    [11, '按題幹的專科定義採官方 C。ABC 的官方劇情介紹記載 Meredith Grey 曾任一般外科主任。'],
    [17, '按官方答案 D 計分。A 若將 a woman’s 理解為 a woman’s eye size 的省略，也可形成比較。'],
    [23, '按官方答案 C 計分。D 的 him coming 在口語與一般用法中也成立。'],
  ]) notes[id(number)].answerNote = answerNote;
  notes[id(11)].reference = ['ABC 官方劇情介紹','https://abc.com/news/8275dad7-77ef-4892-96ee-73d6894cb6e0/category/740841'];
  notes[id(23)].reference = ['Cambridge English Grammar Today 的 -ing 結構','https://dictionary.cambridge.org/grammar/british-grammar/verb-ing'];
  for (const [number, other] of [
    [17, '111-義守-英文-018'],
    [18, '111-義守-英文-014'],
    [18, '112-中國醫-英文-011'],
    [25, '111-義守-英文-012'],
  ]) {
    for (const [from, to] of [[id(number), other], [other, id(number)]]) {
      const related = notes[from].related ?? [];
      if (!related.some(item => item.id === to)) notes[from].related = [...related, {id:to}];
    }
  }
})();

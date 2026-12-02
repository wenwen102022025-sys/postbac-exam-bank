(() => {
  const notes = window.QUESTION_NOTES;
  const id = number => `111-私醫-英文-${String(number).padStart(3, '0')}`;
  const rows = [
    ['字彙｜改編給特定讀者','A。Adapt a play for children 指把劇本改編成適合兒童的版本，句中用 had been adapted 表示改編已先完成。Oppress 是壓迫，exceed 是超過，pierce 是刺穿。'],
    ['搭配｜擾亂食物鏈','A。Disrupt food chains 指破壞食物鏈的正常運作，呼應前文提到企鵝大量死亡。Dissuade 通常接人，表示勸阻，dignify 指使有尊嚴，speculate 指推測。'],
    ['字彙｜心情不佳','D。Grumpy 指脾氣差或易怒，和 morosely 的陰鬱語氣相符。Consecutive 指連續的，prevenient 指先行的，incremental 指逐步增加的。'],
    ['字彙｜飛行高度','A。Fly at an altitude of 15,000 meters 表示在海拔一萬五千公尺處飛行。Amplitude 是振幅，aptitude 是天分，attitude 是態度，在航空也可指姿態。'],
    ['搭配｜認知能力','C。Cognitive abilities 指理解、記憶、推理等認知能力。此處和 emotional maturity 並列，都是老師選教材時須考慮的發展面向。'],
    ['同義字｜廢除制度','C。The abolition of slavery 指廢除奴隸制度；四個選項裡 revocation 最接近撤銷或廢止。Abundance 是充裕，inventory 是存貨或清單，compulsion 是強制。'],
    ['同義字｜接連而來的資訊','B。A barrage of information 指大量資訊接二連三地湧來。Succession 抓到接續而來的意思，barrage 另外帶有密集、令人應接不暇的語感。'],
    ['同義字｜變差或退化','D。Deteriorate 在句中指腦細胞狀態變差，最接近 worsen。Enliven 是使有活力，embellish 和 decorate 則都偏向裝飾。'],
    ['同義字｜平凡日常','D。Mundane 指尋常、平凡，常帶有乏味的語感，最接近 common。Baneful 是有害的，parlous 是危險的，incomparable 是無可比擬的。'],
    ['同義字｜學歷資格','A。Educational credentials 指用來證明教育程度或資格的憑證，因此 certificates 最接近。Creed 是信條，crash 是碰撞或崩潰，craze 是一時流行。'],
    ['文法｜程度片語置首倒裝','D。原語序為 It was so difficult to get into college that …。將 so difficult 放到句首作強調，was 放在主詞 it 之前，形成 So difficult was it … that …。'],
    ['文法｜完成分詞先於主句','B。Having worked 表示擔任志工的經驗先於主句的 understood，兩個動作的主體都是 she。Had been working 若作有限動詞，需要明示主詞及從屬結構。'],
    ['文法｜instead of 加動名詞','D。Instead of condemning 表示前述做法被另一種做法取代，符合原文對兩種情況的對照。In spite of 表讓步，therefore 表結果，likewise 表相似。'],
    ['文法｜與現在事實相反的假設','B。If the house were bigger 設想與現況不同的房屋大小，主句用 would 加原形 have，表示假設成立時會有空間擺沙發。'],
    ['文法｜住院的被動語態','B。Be admitted to a unit 指獲准入院或被收治到某病房。Last night 確立過去時間，因此用 was admitted to。'],
    ['文法｜過去分詞表示被動','D。Discouraged by … 可理解成 Because he was discouraged by …，描述 he 因提案乏人關注而受挫。主句已有 proceeded，前面用分詞片語即可。'],
    ['文法｜關係代名詞的所有格','A。Whose 後接 self-help book，表示「那位作者的自助書」。在關係子句裡，主詞是整個 whose self-help book。Who 與 whom 都無法直接表示書的歸屬。'],
    ['文法｜副詞修飾形容詞','C。Popular 是形容詞，前面用副詞 increasingly 修飾，becoming increasingly popular 表示「越來越受歡迎」。'],
    ['文法｜未來時間副詞子句','A。By the time 引導時間子句，談未來仍用現在簡單式 gets。主句的 will already have finished 表示在老闆回來這個未來時間點之前已經完成。'],
    ['搭配｜criticize someone for doing','C。Criticize someone for doing something 表示因某事批評某人。題幹是被動 has been criticized，後面保留 for confining 說明受批評的原因。'],
    ['克漏字｜由破折號後的定義解字','A。空格後直接解釋要先處理手術器械和表面上的細菌，指出 antisepsis 所指的防腐或消毒概念。Antiknock 指抗爆震，antihero 是反英雄，antipathy 是反感。'],
    ['克漏字｜culminate in','D。Culminate in 表示經過一段發展，最後達到某結果。句中巴斯德的長期工作終於有所貢獻，in 後面正是該結果。'],
    ['克漏字｜罹患疾病','C。Contract smallpox 指感染天花。句中較不容易得到的是疾病，contract 在這裡用的是「染上」，並非名詞「合約」。'],
    ['克漏字｜縮減被動關係子句','B。Chickens exposed to … 是 chickens that were exposed to … 的縮減形式，受暴露於該菌株的是雞，句子的主要動詞在後面的 were not killed。'],
    ['克漏字｜施打疫苗的被動語態','D。It 回指前文的 the vaccine，在文中歷史敘事的過去時間接受施打，故為 was administered。Administer a vaccine 是施打疫苗的常見搭配。'],
    ['克漏字｜裝上零件','C。Attach a car part 表示裝上汽車零件，符合依既定程式完成機械組裝的情境。Degrade 是使劣化，calm 是使平靜，attack 是攻擊。'],
    ['克漏字｜介系詞 to 加動名詞','A。When it comes to 意為「談到／遇到……時」。此處 to 是介系詞，後接動名詞 picking up，表示拿起陌生物體的動作。'],
    ['克漏字｜操作物件','D。Handle objects 指拿取或操作物件，呼應前文雞蛋的例子及 TacTip 的用途。Neutralize 是中和，falsify 是偽造，defy 是違抗。'],
    ['克漏字｜偵測細小紋理','A。Detect finer textures 指偵測更細微的紋理，說明裝置變小何以能提升靈巧度。Liberate、stomp、evacuate 分別指解放、踩踏與撤離。'],
    ['克漏字｜把感覺轉成反應','B。Translate 在這裡有「轉換」之意，神經末梢把偵測到的訊息轉成有助於控制手指的訊號。Proclaim 是宣布，stagger 是踉蹌，flirt 是調情。'],
    ['克漏字｜分散在廣大區域','C。Scattered over an immense area 指分散在非常廣大的區域，呼應下一句列舉的歐洲、中東及更東方。Warrant 是使有正當理由，preempt 是搶先處置。'],
    ['克漏字｜以粗糙推知反義','A。前文形容工具 rough and simple，後接 not as refined as，表示工具不如智人的精細。Hypnotic、tentative 和 envious 分別指催眠的、暫定的和嫉妒的。'],
    ['克漏字｜the bulk of','B。The bulk of their diet 指飲食的大部分，後面補出主要食物是大型和中型動物的肉。Veil 是面紗，hurdle 是障礙，repair 是修繕。'],
    ['克漏字｜由後文同義線索選字','C。Vanished from Earth 指從地球上消失，分號後的 their disappearance 直接呼應。Estimate 是估計，expedite 是加快，develop 是發展。'],
    ['克漏字｜征服土地','D。Conquered their lands 指征服其領地，符合下文提到智人可能造成尼安德塔人滅絕的假說。其他選項是浸泡、模仿或抓刮。'],
    ['閱讀｜辨認文中提到的族群','A。文章說蘇美人用楔形文字記錄生活大事，也寫出早期文學作品。巴比倫和伊拉克南部出現在後面的地理與政權敘述。'],
    ['閱讀｜灌溉如何補足雨量','B。文中提到居民築渠引導短期洪水灌溉作物，並明說有效率的灌溉使社會能在少雨時發展。Watering systems 是 irrigation systems 的改述。'],
    ['閱讀｜辨別文字的最初用途','C。第二段先說日常交易需要可靠記錄，因此有了楔形文字。文學及生活紀錄是後來才出現的用途。'],
    ['閱讀｜漢摩拉比法典','D。文中以一套著名的 laws 描述漢摩拉比的成就，並舉犯罪、財產與家庭糾紛的法律裁決為例。'],
    ['閱讀｜lost to the sands of time','D。片語表示建築隨歲月而消失，後文提到現代靠城市遺址和泥板文獻去理解這段歷史。C 把比喻誤讀成有史料支持的沙塵暴。'],
    ['閱讀｜整篇文章的目的','B。文章先定義迷因，再討論它容易傳播的原因、用途以及正反影響。全球暖化只是其中一個例子，無法涵蓋全文。'],
    ['閱讀｜反向查找文章線索','C。文章將資訊簡潔列為快速傳播的原因。即時反應、情感共鳴與可改作的創意空間也有提到，所以冗長難懂的資訊符合題幹的 NOT。'],
    ['閱讀字彙｜引起反應','A。Provoke an instant reaction 意為「立刻引起反應」，arouse 也可表示喚起情緒或反應。Boast 是吹噓，address 是處理或稱呼，eradicate 是根除。'],
    ['閱讀字彙｜在網路上迅速傳播','D。Viral 在此指像病毒一樣迅速廣傳。四個答案中 famous 最接近廣為人知的效果，但字義仍有差別，迅速擴散也可能發生在不知名的人或內容上。'],
    ['閱讀｜辨識簡化論述','D。作者說單張北極熊照片與全球暖化的關係可能不明，接著指出迷因可能把複雜問題簡化。D 符合這個例子的用意。'],
    ['閱讀｜以全文選標題','B。癌症登月計畫是引子，後半集中在癌症預防被低估的原因與其價值。B 的 prevention treatment 措辭生硬，仍是最能涵蓋全文的選項。'],
    ['閱讀｜辨認文中未列的原因','D。研究較複雜、成果較不戲劇化及利潤較低，文章均有提到。文末還在討論怎麼讓議員重視預防，因此「所有議員早已明確認同」不符。'],
    ['閱讀字彙｜unenticing','C。Enticing 是吸引人的，unenticing 意為缺乏吸引力。後文用成果不易呈現、治療更具戲劇性且獲利較高，解釋為何研究者較少被吸引。'],
    ['閱讀｜辨明登月計畫的靈感','D。首段把 1969 年 Apollo 11 的成功直接列為癌症登月計畫的靈感來源。C 籠統寫成整體經費不足，文中具體指出的是癌症預防與相關研究投入太少。'],
    ['閱讀｜作者引用個人經驗的目的','A。Koh 問議員是否曾痛失原可避免失去的親友，用切身經驗讓癌症預防具體、迫切。題文中的 humanizes、relevance 和 immediacy 是判斷線索。']
  ];

  rows.forEach(([topic, explanation], index) => {
    notes[id(index + 1)] = {topic, explanation};
  });

  const link = (questionIds) => {
    for (const questionId of questionIds) {
      const related = notes[questionId].related ?? [];
      notes[questionId].related = [...related, ...questionIds
        .filter(other => other !== questionId && !related.some(item => item.id === other))
        .map(other => ({id: other}))];
    }
  };
  link([id(11), '114-高醫-英文-024', '114-私醫-英文-012']);
  link([id(12), '114-高醫-英文-022']);

  notes[id(43)].answerNote = '原卷題幹寫 paragraph 2，provoke 的變形 provokes 位於迷因文章第一段。';
})();

// EssayDot v9.7 — 100% Original Copyright-Free Simulated Prompts & 3-Tier Benchmark Essays
// Legal Notice:
// - ALL prompts, SVG practice sheets, and ALL 30 benchmark essays are 100% original creations by EssayDot.
// - No third-party exam illustrations, past-paper text, or real student handwriting scans are included.

export const PROMPT_BANK = {
  'gsat-en': {
    notice: '以下皆為 EssayDot 依台灣高中英文兩段式作文標準原創設計之模擬練習題與三階示範，無任何第三方版權內容。',
    prompts: [
      {
        id: 'gsat-115-pets',
        year: '原創模擬 A',
        title: '模擬題 A｜現代家庭養寵物風氣',
        benchmarkGroupId: 'gsat-115-pets',
        prompt:
          '近年來越來越多人把毛小孩當成家人照顧。請寫一篇至少 120 字的兩段式英文作文：(1) 第一段描述你在公園或日常居家所觀察到的現代養寵物現象；(2) 第二段結合自身經驗或觀察，說明此趨勢背後的原因與對生活的影響。'
      },
      {
        id: 'gsat-114-typhoon',
        year: '原創模擬 B',
        title: '模擬題 B｜颱風停課日的兩種日常',
        benchmarkGroupId: 'gsat-114-typhoon',
        prompt:
          '每當颱風接近宣布停班停課時，街頭常出現截然不同的兩種景象。請寫一篇至少 120 字的兩段式英文作文：(1) 第一段對比狂風暴雨居家防災與風雨暫歇逛街排隊兩種情景；(2) 第二段分享你對停班停課決策的想法與親身經驗。'
      },
      {
        id: 'gsat-113-robot',
        year: '原創模擬 C',
        title: '模擬題 C｜高中生的 AI 學習小幫手',
        benchmarkGroupId: null,
        prompt:
          '許多高中生正面臨時間管理、考前焦慮或課業壓力。請寫一篇至少 120 字的兩段式英文作文：(1) 第一段說明如果有一位學習小幫手協助你解決一項日常難題，你會選哪一項與原因；(2) 第二段說明你希望它具備什麼功能，以及你會怎麼跟它分工合作。'
      },
      {
        id: 'gsat-112-emoji',
        year: '原創模擬 D',
        title: '模擬題 D｜訊息溝通與表情符號',
        benchmarkGroupId: null,
        prompt:
          '文字訊息與表情符號已是日常溝通的常態。請寫一篇至少 120 字的兩段式英文作文：(1) 第一段說明人們為何習慣在傳訊時搭配表情符號並舉例；(2) 第二段分享一次因訊息語氣產生誤會的經驗，以及如何避免類似困擾。'
      },
      {
        id: 'gsat-111-park',
        year: '原創模擬 E',
        title: '模擬題 E｜心目中的理想社區空間',
        benchmarkGroupId: null,
        prompt:
          '社區裡常見熱鬧的運動公園，也有安靜綠意滿滿的散步步道。請寫一篇至少 120 字的兩段式英文作文：(1) 第一段比較這兩種空間各自的優點；(2) 第二段描述你最想在社區裡新增的一座理想空間與理由。'
      }
    ]
  },
  'ielts-t2': {
    notice: '以下皆為 EssayDot 依 IELTS Task 2 官方評分標準原創之模擬題目與三階範例，未引用任何受版權保護之真題。',
    prompts: [
      {
        id: 'ielts-remote',
        year: '原創模擬',
        title: '遠距工作與團隊合作（Discuss Both Views）',
        benchmarkGroupId: 'ielts-remote',
        prompt:
          'Some people believe remote work improves work-life balance, while others argue it weakens team collaboration. Discuss both views and give your own opinion. (Write at least 250 words.)'
      },
      {
        id: 'ielts-phones',
        year: '原創模擬',
        title: '校園禁用手機與數位自律（Agree / Disagree）',
        benchmarkGroupId: null,
        prompt:
          'Some schools ban smartphones completely during school hours, while others believe students should learn to manage their own device use. To what extent do you agree or disagree with a full ban? (Write at least 250 words.)'
      },
      {
        id: 'ielts-transit',
        year: '原創模擬',
        title: '城市預算：大眾運輸或公園綠地（Opinion）',
        benchmarkGroupId: null,
        prompt:
          'City governments often face limited budgets. Should they spend more public money on expanding public transportation or on building green parks and walking spaces? Give reasons and relevant examples. (Write at least 250 words.)'
      }
    ]
  },
  'toefl-2026': {
    notice: '以下皆為 EssayDot 依 ETS 2026 新制 6 分制架構原創之模擬題，未引用官方版權試題。',
    prompts: [
      {
        id: 'toefl-ai',
        year: '2026 模擬',
        title: 'Academic Discussion｜大學課堂是否該允許 AI 輔助寫作',
        benchmarkGroupId: 'toefl-ai',
        prompt:
          'Your professor asks: "Should universities allow students to use AI writing tools for brainstorming and editing, or ban them to protect independent thinking?" Write a focused response (120+ words) explaining your view and responding to classmates who worry about over-reliance.'
      },
      {
        id: 'toefl-pedestrian',
        year: '2026 模擬',
        title: 'Academic Discussion｜市中心老街全面改為行人徒步區',
        benchmarkGroupId: null,
        prompt:
          'Your urban planning professor asks: "Should cities convert busy historic downtown streets into car-free pedestrian zones, even if local shop owners worry about deliveries and parking?" Share and support your position in 120+ words.'
      },
      {
        id: 'toefl-email',
        year: '2026 模擬',
        title: 'Email Task｜向教授協調小組專題分工',
        benchmarkGroupId: null,
        prompt:
          'Write a polite, concise email (100-150 words) to Professor Lin explaining that one member of your 3-person lab group dropped the course this week, outlining how the remaining two members plan to adjust the timeline, and requesting a short meeting after Thursday\'s lecture.'
      }
    ]
  },
  'daily-en': {
    notice: '原創日常英文練習題，適合自學者用自然道地的語氣紀錄生活。',
    prompts: [
      {
        id: 'daily-boba',
        year: '日常短文',
        title: '放學後的珍奶與考前紓壓',
        benchmarkGroupId: 'daily-boba',
        prompt: '今日英文小日記：記錄今天下課後和朋友排隊買珍奶、聊考試壓力的趣事。'
      },
      {
        id: 'daily-curfew',
        year: '日常短文',
        title: '一週睡前不滑手機實驗',
        benchmarkGroupId: null,
        prompt: '自由寫作：記錄你嘗試連續一週在睡前 30 分鐘把手機放到書桌另一頭的真實感受與改變。'
      }
    ]
  },
  'eiken-jp': {
    notice: '以下為 EssayDot 參考日本英檢 2 級意見論述形式原創的模擬題與三階示範，未使用任何考古題。',
    prompts: [
      {
        id: 'eiken-group',
        year: '原創模擬',
        title: '意見論述｜課堂上該不該多一點小組活動',
        benchmarkGroupId: 'eiken-group',
        prompt: 'TOPIC: Some people say that high school students should have more group work in class. Do you agree with this opinion? Give two reasons. POINTS: Communication / Motivation / Fairness. (Suggested length: 80–100 words.)'
      }
    ]
  },
  'ielts-t1': {
    notice: '以下為 EssayDot 參考 IELTS Academic Task 1 形式原創的模擬題，地名與數據皆為虛構。',
    prompts: [
      {
        id: 'ielts1-commute',
        year: '原創模擬',
        title: 'Task 1 圖表題｜小鎮通勤方式的變化',
        benchmarkGroupId: 'ielts1-commute',
        prompt: 'The table shows the percentage of commuters using four types of transport in the town of Greenford in 2005 and 2025. Car: 52% → 35%. Bus: 24% → 22%. Train: 14% → 25%. Bicycle: 10% → 18%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)'
      }
    ]
  },
  'gre-en': {
    notice: '以下為 EssayDot 參考 GRE Analyze an Issue 形式原創的模擬題，未使用官方題庫。',
    prompts: [
      {
        id: 'gre-library',
        year: '原創模擬',
        title: 'Analyze an Issue｜該用到館人數評斷圖書館嗎',
        benchmarkGroupId: 'gre-library',
        prompt: 'Claim: Cities should judge the success of a public library mainly by how many people visit it. Discuss the extent to which you agree or disagree with the claim, and address the strongest reasons or examples that could be used to challenge your position.'
      }
    ]
  },
  'gept-inter': {
    notice: '以下為 EssayDot 參考全民英檢形式原創的模擬題與三階示範，未使用任何考古題。',
    prompts: [
      {
        id: 'gept-skill',
        year: '原創模擬',
        title: '引導寫作｜學會一項新技能的經驗',
        benchmarkGroupId: 'gept-skill',
        prompt: '請寫一篇約 120 字的英文短文，描述一次你學會新技能的經驗（例如煮菜、游泳或騎腳踏車），並說明過程中遇到的困難，以及你從中學到什麼。'
      }
    ]
  },
  'gept-elem': {
    notice: '以下為 EssayDot 參考全民英檢形式原創的模擬題與三階示範，未使用任何考古題。',
    prompts: [
      {
        id: 'gept-umbrella',
        year: '原創模擬',
        title: '看圖寫作｜下雨天的好同學',
        benchmarkGroupId: 'gept-umbrella',
        prompt: '看圖寫作（約 50 字）。圖一：放學時下起大雨，Andy 沒有雨傘。圖二：同學 May 走過來，和他一起撐傘。圖三：兩人走到公車站，開心地說再見。請用英文寫出這個故事。'
      }
    ]
  }
};

export const BENCHMARK_SETS = [
  // =========================================================================
  // SET 1: 115 年台灣學測英文作文「寵物與毛小孩」 (High / Mid / Low)
  // =========================================================================
  {
    groupId: 'gsat-115-pets',
    packId: 'gsat-en',
    shortLabel: '模擬題 A・現代養寵物',
    examPrompt: PROMPT_BANK['gsat-en'].prompts[0].prompt,
    tiers: {
      high: {
        id: 'gsat-115-pets-high',
        number: 1,
        tier: 'high',
        tierLabel: '高分 18/20',
        benchmarkGroupId: 'gsat-115-pets',
        studentName: '模擬題 A（寵物）｜高分示範 (18/20)',
        packId: 'gsat-en',
        examPrompt: PROMPT_BANK['gsat-en'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: './demo-photos/gsat-115-pets-high.svg',
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'In recent years, pets have moved from backyards to the very center of family life in Taiwan. On a sunny afternoon in the park, it is now common to see dogs riding comfortably in strollers or resting on their owners\' shoulders right beside parents pushing baby carriages. Inside many homes, a striking contrast has emerged as well. Whereas families once gathered around dining tables to feed infants and check homework, many households today pamper dogs with spoon-fed meals, tailored outfits, soft beds, and tall cat trees.\n\nFrom my own observation, this shift comes from both economic pressure and a deeper need for companionship. With housing prices climbing and work hours staying long, many young adults hesitate to raise children, choosing instead to adopt pets that offer warmth without the lifelong cost of schooling. My older cousin, for example, works late every weekday and says her corgi keeps her apartment from feeling empty. While this trend fuels a booming pet industry and brings real emotional comfort, it also reflects Taiwan\'s declining birth rate. If more young people turn to pets instead of starting families, society will soon have to prepare for a smaller workforce and a much older population.',
          score: 18.0,
          maxScore: 20,
          scoreReason:
            '極具說服力的特優水準（18 分）。第一段自然融會三張圖片的戶外與室內對比，畫面感立體且沒有逐圖報流水帳；第二段以表姊的親身觀察切入，清楚剖析高房價、工時長與陪伴需求，並延伸至少子化與高齡社會影響，邏輯連貫、語氣成熟。僅有一處可微調得更精練（tailored outfits 可換成更貼近日常的 little sweaters / cozy outfits），已達頂標佳作。',
          dimensions: [
            { key: 'content', label: '內容切題', score: 4.5, max: 5, note: '完整描寫公園與居家今昔對照，並具體提出個人觀察、成因與社會影響。' },
            { key: 'organization', label: '組織結構', score: 4.5, max: 5, note: '兩段焦點分明，Whereas / From my own observation / While 轉折自然無縫。' },
            { key: 'grammar', label: '文法句構', score: 4.5, max: 5, note: '全篇零重大文法錯，靈活運用 with + O + V-ing 與讓步子句。' },
            { key: 'vocabulary', label: '字彙拼字', score: 4.5, max: 5, note: 'pamper / companionship / declining birth rate 精準道地，全篇零拼字錯誤。' }
          ],
          howToImprove: [
            '【保持優勢】你的「先寫具體畫面、再用身邊親友例子帶出社會現象」寫法非常穩健，完全避開空泛口號。',
            '【精雕細節】若想衝 19–20 分滿分區，可把第二段結尾的 smaller workforce 再扣回年輕世代如何平衡生活與生育壓力，觀點會更有層次。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'tailored outfits',
              shortTag: '更貼近日常',
              category: '語氣微調',
              upgraded: 'cozy outfits',
              reason: '原句文法完全正確！tailored 偏向高級訂製服；想更貼近日常，可以換成 cozy outfits 或 cute little sweaters。',
              tip: '描寫寵物日常穿著可用：cozy outfits / cute little sweaters'
            },
            {
              original: 'a striking contrast has emerged as well.',
              shortTag: '更洗鍊銜接',
              category: '句型變化',
              upgraded: 'the same shift is just as visible behind closed doors.',
              reason: '原句已很優秀！若改用 behind closed doors（在室內家中）呼應前一句的公園戶外場景，空間切換更有畫面張力。',
              tip: '對比室內外場景可用：Out in the park... Behind closed doors...'
            },
            {
              original: 'it also reflects Taiwan\'s declining birth rate.',
              shortTag: '點出深層連結',
              category: '字彙升級',
              upgraded: 'it quietly mirrors Taiwan\'s shrinking birth rate.',
              reason: '原句很準確，換成 mirrors 搭配 shrinking birth rate，語感更像外媒專欄文章。',
              tip: '高分替換動詞：reflects → mirrors / highlights'
            }
          ],
          minimalFixText:
            'In recent years, pets have moved from backyards to the very center of family life in Taiwan. On a sunny afternoon in the park, it is now common to see dogs riding comfortably in strollers or resting on their owners\' shoulders right beside parents pushing baby carriages. Inside many homes, a striking contrast has emerged as well. Whereas families once gathered around dining tables to feed infants and check homework, many households today pamper dogs with spoon-fed meals, tailored outfits, soft beds, and tall cat trees.\n\nFrom my own observation, this shift comes from both economic pressure and a deeper need for companionship. With housing prices climbing and work hours staying long, many young adults hesitate to raise children, choosing instead to adopt pets that offer warmth without the lifelong cost of schooling. My older cousin, for example, works late every weekday and says her corgi keeps her apartment from feeling empty. While this trend fuels a booming pet industry and brings real emotional comfort, it also reflects Taiwan\'s declining birth rate. If more young people turn to pets instead of starting families, society will soon have to prepare for a smaller workforce and a much older population.',
          upgradedText:
            'In recent years, pets have moved from backyards to the very center of family life in Taiwan. On a sunny afternoon in the park, it is now common to see dogs riding comfortably in strollers or resting on their owners\' shoulders right beside parents pushing baby carriages. The same shift is just as visible behind closed doors. Whereas families once gathered around dining tables to feed infants and check homework, many households today pamper dogs with spoon-fed meals, cozy outfits, soft beds, and tall cat trees.\n\nFrom my own observation, this shift comes from both economic pressure and a deeper need for companionship. With housing prices climbing and work hours staying long, many young adults hesitate to raise children, choosing instead to adopt pets that offer warmth without the lifelong cost of schooling. My older cousin, for example, works late every weekday and says her corgi keeps her apartment from feeling empty. While this trend fuels a booming pet industry and brings real emotional comfort, it also highlights Taiwan\'s shrinking birth rate. If more young people turn to pets instead of starting families, society will soon have to prepare for a smaller workforce and a much older population.',
          styleRewrites: {
            exam: {
              label: '考場特優範文',
              text:
                'In recent years, pets have moved from backyards to the very center of family life in Taiwan. On a sunny afternoon in the park, it is now common to see dogs riding comfortably in strollers or resting on their owners\' shoulders right beside parents pushing baby carriages. The same shift is just as visible behind closed doors. Whereas families once gathered around dining tables to feed infants and check homework, many households today pamper dogs with spoon-fed meals, cozy outfits, soft beds, and tall cat trees.\n\nFrom my own observation, this shift comes from both economic pressure and a deeper need for companionship. With housing prices climbing and work hours staying long, many young adults hesitate to raise children, choosing instead to adopt pets that offer warmth without the lifelong cost of schooling. My older cousin, for example, works late every weekday and says her corgi keeps her apartment from feeling empty. While this trend fuels a booming pet industry and brings real emotional comfort, it also highlights Taiwan\'s shrinking birth rate. If more young people turn to pets instead of starting families, society will soon have to prepare for a smaller workforce and a much older population.',
              highlights: [
                { phrase: 'moved from backyards to the very center of family life', note: '一句話就把「寵物角色與過去不同」寫出強烈對比感。' },
                { phrase: 'With housing prices climbing and work hours staying long', note: 'with + 受詞 + 現在分詞，學測文法句構拿高分的經典利器。' }
              ]
            },
            native: {
              label: '道地母語自然風',
              text:
                'Walk through any park in Taiwan on a weekend and you will probably spot as many dog strollers as baby strollers. Some owners even carry small dogs on their shoulders while parents push toddlers right next to them. Home life has changed just as much. Where families used to spend evenings bottle-feeding babies and helping with schoolwork, plenty of apartments now revolve around spoon-fed pups, dog sweaters, plush beds, and ceiling-high cat trees.\n\nLooking around at people I know, the reasons feel pretty clear: life is expensive and lonely. Rent and home prices keep rising, and long workdays make raising kids feel out of reach for a lot of young adults. My cousin gets home after eight most nights, and she jokes that her corgi is the only reason her place feels alive. Pets give people genuine comfort and keep the pet economy thriving, yet this shift also points to Taiwan\'s falling birth rate. As fewer households choose to have children, the whole country will have to adjust to an aging society.',
              highlights: [
                { phrase: 'spot as many dog strollers as baby strollers', note: '用 Walk through any park 開頭＋as many... as，母語感十足。' },
                { phrase: 'revolve around spoon-fed pups', note: '「生活繞著毛小孩打轉」超自然的動詞片語 revolve around。' }
              ]
            }
          },
          highlights: [
            { phrase: 'moved from backyards to the very center of family life', note: '一句話就把「寵物角色與過去不同」寫出強烈對比感。' }
          ]
        }
      },
      mid: {
        id: 'gsat-115-pets-mid',
        number: 2,
        tier: 'mid',
        tierLabel: '中分 13/20',
        benchmarkGroupId: 'gsat-115-pets',
        studentName: '模擬題 A（寵物）｜中分示範 (13/20)',
        packId: 'gsat-en',
        examPrompt: PROMPT_BANK['gsat-en'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: './demo-photos/gsat-115-pets-mid.svg',
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'Nowadays, keeping pets is becoming more and more popular in Taiwan, and people treat them like their own childs. In the first picture, we can see people pushing dogs in strollers or carrying them on their shoulders in a park, just like parents take care of babies. In the other two pictures, there is a big diference between traditional families and modern pet owners. In the past, parents spent time feeding babies with bottles and helping kids with homework. Today, however, many people use spoons to feed their dogs and buy cute clothes and big cat trees for them.\n\nThere are two main reasons why this phenomenon happens. First, raising a child costs too much money and time, so many young couples would rather raising a dog or a cat than having a baby. Second, modern people often feel lonely after work, and pets can give them warm company without judging them. In my opinion, although pets bring a lot of joy to our life, this trend may make Taiwan\'s low birth rate get even worse in the future. Therefore, the government should think about how to help young people afford both pets and families.',
          score: 13.0,
          maxScore: 20,
          scoreReason:
            '兩段結構清楚、切題完整，對三張圖片的對照與成因影響都有說到重點，屬於穩健的中上卷（13 分）。主要扣分點在不規則複數拼錯（childs）、拼字失誤（diference），以及 would rather 後面接 V-ing 的文法錯誤。修完這三處基本扣分點並把句首換掉重複的 In the...，分數立刻能衝上 16+！',
          dimensions: [
            { key: 'content', label: '內容切題', score: 3.5, max: 5, note: '三張圖的現象、兩個成因與少子化影響皆有涵蓋，內容紮實。' },
            { key: 'organization', label: '組織結構', score: 3.5, max: 5, note: '段落分工明確，First / Second / Therefore 脈絡順暢。' },
            { key: 'grammar', label: '文法句構', score: 3.0, max: 5, note: 'childs 與 would rather raising...than having 扣分明顯。' },
            { key: 'vocabulary', label: '字彙拼字', score: 3.0, max: 5, note: '能用 phenomenon / warm company，但 diference 漏寫一個 f。' }
          ],
          howToImprove: [
            '【基本必改】不規則複數要背熟：child 的複數是 children，絕不能加 s 寫成 childs！',
            '【基本必改】would rather + 原形動詞 + than + 原形動詞：要寫 would rather raise ... than have，不能接 V-ing。',
            '【進階加分】把偏流水帳的「In the first picture... In the other two pictures...」改用場景對比句，文章立刻成熟一個檔次。'
          ],
          issues: [
            {
              original: 'treat them like their own childs',
              shortTag: '不規則複數',
              category: '名詞單複數',
              hint: 'child 是不規則變化名詞，複數不能直接加 s 喔！',
              fix: 'treat them like their own children',
              reason: 'child 的複數形式為 children，寫成 childs 是大考閱卷老師一眼就會扣分的基本錯。',
              example: 'Many couples treat their pets like their own children. （許多夫妻把寵物當成親生孩子照顧。）'
            },
            {
              original: 'a big diference between traditional families',
              shortTag: '拼字漏 f',
              category: '拼字錯誤',
              hint: 'difference 中間有幾個 f？',
              fix: 'a big difference between traditional families',
              reason: 'difference 有雙寫 ff，交卷前花 30 秒掃描高頻雙母音／雙子音字很划算！',
              example: 'There is a noticeable difference between past and present lifestyles. （過去與現在的生活方式有明顯差異。）'
            },
            {
              original: 'would rather raising a dog or a cat than having a baby',
              shortTag: '改原形動詞',
              category: '固定句型錯誤',
              hint: 'would rather A than B 的 A 和 B 應該用原形動詞還是 V-ing？',
              fix: 'would rather raise a dog or a cat than have a baby',
              reason: 'would rather + 原形動詞 + than + 原形動詞，前後動詞都必須保持原形（raise / have）。',
              example: 'Many young adults would rather adopt a cat than raise a child. （許多年輕人寧願領養貓也不願生孩子。）'
            }
          ],
          upgrades: [
            {
              original: 'In the first picture, we can see people pushing dogs in strollers or carrying them on their shoulders in a park, just like parents take care of babies.',
              shortTag: '去看圖報流水帳',
              category: '句型變化',
              upgraded: 'In parks across Taiwan, dogs now ride in strollers or rest on their owners\' shoulders right beside parents pushing baby carriages.',
              reason: '原句意思很清楚，但「In the first picture, we can see...」太像國小看圖說故事。直接描寫公園裡的真實畫面，立刻拉出高分差距！',
              tip: '看圖作文高分訣竅：少寫 In picture 1, we can see...，直接把場景寫活！'
            },
            {
              original: 'make Taiwan\'s low birth rate get even worse in the future.',
              shortTag: '精準高分動詞',
              category: '字彙升級',
              upgraded: 'further deepen Taiwan\'s declining birth rate.',
              reason: '原句文法正確，但 make... get even worse 偏口語；用 deepen（加深）＋ declining birth rate 更洗鍊有力。',
              tip: '「使問題惡化」高分表達：worsen / deepen the problem'
            }
          ],
          minimalFixText:
            'Nowadays, keeping pets is becoming more and more popular in Taiwan, and people treat them like their own children. In the first picture, we can see people pushing dogs in strollers or carrying them on their shoulders in a park, just like parents take care of babies. In the other two pictures, there is a big difference between traditional families and modern pet owners. In the past, parents spent time feeding babies with bottles and helping kids with homework. Today, however, many people use spoons to feed their dogs and buy cute clothes and big cat trees for them.\n\nThere are two main reasons why this phenomenon happens. First, raising a child costs too much money and time, so many young couples would rather raise a dog or a cat than have a baby. Second, modern people often feel lonely after work, and pets can give them warm company without judging them. In my opinion, although pets bring a lot of joy to our life, this trend may make Taiwan\'s low birth rate get even worse in the future. Therefore, the government should think about how to help young people afford both pets and families.',
          upgradedText:
            'Keeping pets has become increasingly common in Taiwan, with many owners treating their animals like family members. In parks across Taiwan, dogs now ride in strollers or rest on their owners\' shoulders right beside parents pushing baby carriages. Inside many homes, the contrast with the past is just as striking. Whereas parents once spent evenings bottle-feeding infants and checking homework, many households today pamper their dogs with spoon-fed meals, cute outfits, and tall cat trees.\n\nTwo main factors drive this shift. First, the high cost of housing and education leads many young couples to choose pets rather than raise children. Second, busy city workers often come home exhausted and lonely, and pets offer unconditional warmth after a long day. While this trend brings genuine comfort to individuals, it may further deepen Taiwan\'s declining birth rate. Going forward, society needs stronger support so young adults do not have to choose between financial stability and starting a family.',
          styleRewrites: {
            exam: {
              label: '考場高分範文',
              text:
                'Keeping pets has become increasingly common in Taiwan, with many owners treating their animals like family members. In parks across Taiwan, dogs now ride in strollers or rest on their owners\' shoulders right beside parents pushing baby carriages. Inside many homes, the contrast with the past is just as striking. Whereas parents once spent evenings bottle-feeding infants and checking homework, many households today pamper their dogs with spoon-fed meals, cute outfits, and tall cat trees.\n\nTwo main factors drive this shift. First, the high cost of housing and education leads many young couples to choose pets rather than raise children. Second, busy city workers often come home exhausted and lonely, and pets offer unconditional warmth after a long day. While this trend brings genuine comfort to individuals, it may further deepen Taiwan\'s declining birth rate. Going forward, society needs stronger support so young adults do not have to choose between financial stability and starting a family.',
              highlights: [
                { phrase: 'with many owners treating their animals like family members', note: '附帶狀況 with 分詞結構，馬上取代偏平的 and people treat...' },
                { phrase: 'further deepen Taiwan\'s declining birth rate', note: '比 make low birth rate get worse 更精準有說服力。' }
              ]
            },
            native: {
              label: '道地母語自然風',
              text:
                'Pets have basically become the new kids in Taiwan. Head to any local park and you will see dogs cruising in strollers or perched on their owners\' shoulders right next to parents with babies. Things look different at home, too. Families used to spend nights bottle-feeding infants and helping with homework, whereas plenty of people now spoon-feed their pups and fill their living rooms with dog outfits and cat trees.\n\nIt is easy to see why this is happening. Raising kids takes huge amounts of time and money, so a lot of young couples find it far more realistic to adopt a dog or cat. On top of that, coming home to a wagging tail beats walking into an empty apartment after a long shift. Pets clearly make life happier, yet the flip side is a falling birth rate that Taiwan will eventually have to face.',
              highlights: [
                { phrase: 'cruising in strollers', note: '超有畫面感的自然用字：「舒服地坐在推車裡兜風」。' },
                { phrase: 'coming home to a wagging tail', note: '用「搖尾巴迎接」取代抽象的 warm company，瞬間活起來！' }
              ]
            }
          },
          highlights: [
            { phrase: 'further deepen Taiwan\'s declining birth rate', note: '比 make low birth rate get worse 更精準有說服力。' }
          ]
        }
      },
      low: {
        id: 'gsat-115-pets-low',
        number: 3,
        tier: 'low',
        tierLabel: '低分 7/20',
        benchmarkGroupId: 'gsat-115-pets',
        studentName: '模擬題 A（寵物）｜低分示範 (7/20)',
        packId: 'gsat-en',
        examPrompt: PROMPT_BANK['gsat-en'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: './demo-photos/gsat-115-pets-low.svg',
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'In Taiwan, many people likes to feed dog and cat now. In the park, some people push dog in a car like baby. And at home, before parents feed baby and teach homework, now people feed dog with spoon and give dog cloth to wear. So pet is very important now.\n\nBecause have baby need very much money, so young people don\'t want have baby. They work very busy every day and feel lonely. If they feed a dog, the dog can play with them and make them happy. Because more people feed pet, maybe Taiwan will have less baby in the future. I think this is good and bad.',
          score: 7.0,
          maxScore: 20,
          scoreReason:
            '有看出圖片想表達的「把寵物當小孩養」與「養小孩太貴」這兩個重點，也分成兩段，屬於基礎起點（7 分）。扣分集中在幾處超經典的台式基礎錯誤：把「養寵物 keep/raise a pet」一直寫成「feed（餵食）」、Because 和 so 同時出現、複數主詞配單數動詞（many people likes）、以及字數偏短（僅約 110 字，未達學測 120 字門檻）。先把這幾個關鍵點救起來，立刻就能跳上 11–12 分！',
          dimensions: [
            { key: 'content', label: '內容切題', score: 2.0, max: 5, note: '大方向對，但字數不足 120 字，且結尾 I think this is good and bad 太籠統。' },
            { key: 'organization', label: '組織結構', score: 2.0, max: 5, note: '有分兩段，但句與句之間偏零碎，缺少明確的轉折詞。' },
            { key: 'grammar', label: '文法句構', score: 1.5, max: 5, note: 'Because...so 連用、people likes、don\'t want have 缺 to 等基礎文法待補強。' },
            { key: 'vocabulary', label: '字彙拼字', score: 1.5, max: 5, note: '把「養寵物」誤用成 feed、「衣服」誤寫 cloth、「推車」寫成 car。' }
          ],
          howToImprove: [
            '【頭號必改】「養寵物」是 keep / raise / adopt a pet，不是 feed a dog（feed 只有「餵食」的意思）！',
            '【基本必改】英文裡 Because 和 so 不能出現在同一個句子裡，兩個只能留一個！',
            '【必達門檻】學測作文至少要寫滿 120 字，把最後一句「good and bad」多寫兩句具體例子就能穩穩過門檻！'
          ],
          issues: [
            {
              original: 'many people likes to feed dog and cat',
              shortTag: '動詞／養≠餵',
              category: '主詞動詞與關鍵用字',
              hint: '① people 是複數，like 不能加 s；②「養寵物」不是 feed 喔，該用哪個動詞？',
              fix: 'many people like to keep dogs and cats',
              reason: 'people 是複數名詞配原形 like；「飼養寵物」應用 keep / raise，feed 只指餵飯；可數名詞表泛指需用複數 dogs and cats。',
              example: 'Many families like to keep dogs and cats as companions. （許多家庭喜歡養狗和貓作伴。）'
            },
            {
              original: 'push dog in a car like baby',
              shortTag: '推車／冠詞',
              category: '用字與冠詞',
              hint: '「嬰兒推車／寵物推車」不是汽車 car，英文叫什麼？單數可數名詞前少了什麼？',
              fix: 'push dogs in strollers like babies',
              reason: '推車是 stroller（汽車才是 car）；dogs / babies 補上複數或冠詞才合文法。',
              example: 'Some owners push older dogs in strollers at the park. （有些飼主會在公園用推車推年老的狗狗。）'
            },
            {
              original: 'before parents feed baby and teach homework, now people feed dog with spoon',
              shortTag: '過去對比現在',
              category: '時態與句子連接',
              hint: '說「以前都會……，現在……」，過去的習慣用哪個片語？兩句中間還少了哪個連接詞？',
              fix: 'parents used to feed babies and help with homework, but now people feed dogs with spoons',
              reason: '過去的習慣用 used to + 原形動詞；兩個完整句子要用 but 連接；「教功課」說 help with homework；baby、dog、spoon 泛指時用複數。',
              example: 'My parents used to read to me, but now I read to our dog. （以前爸媽念書給我聽，現在換我念給狗狗聽。）'
            },
            {
              original: 'give dog cloth to wear',
              shortTag: 'cloth≠衣服',
              category: '易混字彙',
              hint: 'cloth 是「一塊布」，「衣服」要怎麼拼？',
              fix: 'give dogs clothes to wear',
              reason: 'cloth 指布料，衣服是 clothes（永遠複數）；dog 是可數名詞，泛指時用複數 dogs。',
              example: 'She loves to dress her puppy in warm clothes. （她喜歡替小狗穿保暖的衣服。）'
            },
            {
              original: 'pet is very important',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '泛指所有寵物時，pet 要用單數還是複數？be 動詞也要跟著改。',
              fix: 'pets are very important',
              reason: 'pet 是可數名詞，泛指時用複數 pets，動詞改用 are。',
              example: 'Pets are part of the family in many homes. （在很多家庭裡，寵物就是家人。）'
            },
            {
              original: 'Because have baby need very much money, so young people don\'t want have baby',
              shortTag: 'Because/so 擇一',
              category: '連接詞與不定詞',
              hint: '① Because 和 so 不能同時用；② want 後面接動詞中間要加什麼？',
              fix: 'Because raising a baby costs a lot of money, young people don\'t want to have babies',
              reason: '英文句子中 Because 與 so 只能留一個；當主詞的動作改用動名詞 raising；want 後接動詞必須加 to（want to have）。',
              example: 'Because living costs are high, many couples wait to have children. （因為生活費高，許多夫妻延後生育。）'
            },
            {
              original: 'They work very busy every day',
              shortTag: 'busy 的用法',
              category: '句型誤用',
              hint: 'busy 是形容詞，前面要用哪個動詞？',
              fix: 'They are very busy with work every day',
              reason: 'busy 是形容詞，要搭配 be 動詞：be busy with work，不能寫 work very busy。',
              example: 'My parents are busy with work on weekdays. （我爸媽平日忙著工作。）'
            },
            {
              original: 'If they feed a dog',
              shortTag: '養寵物用 keep',
              category: '關鍵用字',
              hint: '這裡是「養狗」，不是「餵狗」，該用哪個動詞？',
              fix: 'If they keep a dog',
              reason: 'feed 只有「餵食」的意思；「養」要用 keep / have / raise。',
              example: 'If you keep a dog, you need to walk it every day. （如果養狗，就要每天帶牠散步。）'
            },
            {
              original: 'more people feed pet',
              shortTag: '養寵物用 keep',
              category: '關鍵用字',
              hint: '同樣是「養」寵物；pet 泛指時要用複數。',
              fix: 'more people keep pets',
              reason: '「養寵物」是 keep pets；pet 是可數名詞，泛指時用複數。',
              example: 'More people keep pets in big cities now. （現在大城市裡養寵物的人變多了。）'
            },
            {
              original: 'have less baby in the future',
              shortTag: '可數用 fewer',
              category: '可數名詞修飾',
              hint: 'baby 可以數，表「更少」要用 fewer + 複數名詞喔！',
              fix: 'have fewer babies in the future',
              reason: 'less 修飾不可數名詞（如 less money），可數名詞要用 fewer + 複數（fewer babies）。',
              example: 'The country may have fewer students in the coming decade. （這個國家未來十年學生人數可能會減少。）'
            }
          ],
          upgrades: [
            {
              original: 'I think this is good and bad.',
              shortTag: '收尾太籠統',
              category: '表達具體度',
              upgraded: 'While pets bring comfort to lonely workers, Taiwan also needs to care about its low birth rate.',
              reason: '「good and bad」太像考卷沒時間隨便收尾！點出「好處是陪伴、隱憂是少子化」，閱卷分數會直接多 2 分。',
              tip: '萬用雙面收尾句：While [優點], we also need to face [隱憂].'
            }
          ],
          minimalFixText:
            'In Taiwan, many people like to keep dogs and cats now. In the park, some people push dogs in strollers like babies. And at home, parents used to feed babies and help with homework, but now people feed dogs with spoons and give dogs clothes to wear. So pets are very important now.\n\nBecause raising a baby costs a lot of money, young people don\'t want to have babies. They are very busy with work every day and feel lonely. If they keep a dog, the dog can play with them and make them happy. Because more people keep pets, maybe Taiwan will have fewer babies in the future. I think this is good and bad.',
          upgradedText:
            'In Taiwan, keeping dogs and cats has become very popular. At the park, many owners push their dogs in strollers just like parents with babies. At home, families once spent their time bottle-feeding infants and checking homework, but today many people spoon-feed their pets and dress them in cute clothes. Clearly, pets have become beloved family members.\n\nOne big reason for this change is money. Because raising a child costs so much, many young adults choose to adopt a pet instead. In addition, busy workers often feel lonely after long workdays, and coming home to a friendly dog makes them feel much happier. While pets bring real comfort to modern life, Taiwan may also face fewer babies in the future, so society needs to support young families too.',
          styleRewrites: {
            exam: {
              label: '高一就能學會的 14 分版',
              text:
                'In Taiwan, keeping dogs and cats has become very popular. At the park, many owners push their dogs in strollers just like parents with babies. At home, families once spent their time bottle-feeding infants and checking homework, but today many people spoon-feed their pets and dress them in cute clothes. Clearly, pets have become beloved family members.\n\nOne big reason for this change is money. Because raising a child costs so much, many young adults choose to adopt a pet instead. In addition, busy workers often feel lonely after long workdays, and coming home to a friendly dog makes them feel much happier. While pets bring real comfort to modern life, Taiwan may also face fewer babies in the future, so society needs to support young families too.',
              highlights: [
                { phrase: 'Clearly, pets have become beloved family members.', note: '用簡單單字就做出漂亮的第一段小結！' },
                { phrase: 'choose to adopt a pet instead', note: '用 instead 自然收束對比，輕鬆擺脫中式直譯。' }
              ]
            }
          },
          highlights: [
            { phrase: 'choose to adopt a pet instead', note: '用 instead 自然收束對比，輕鬆擺脫中式直譯。' }
          ]
        }
      }
    }
  },

  // =========================================================================
  // SET 2: 114 年台灣學測英文作文「颱風假」 (High / Mid / Low)
  // =========================================================================
  {
    groupId: 'gsat-114-typhoon',
    packId: 'gsat-en',
    shortLabel: '模擬題 B・颱風停課日',
    examPrompt: PROMPT_BANK['gsat-en'].prompts[1].prompt,
    tiers: {
      high: {
        id: 'gsat-114-typhoon-high',
        number: 4,
        tier: 'high',
        tierLabel: '高分 18/20',
        benchmarkGroupId: 'gsat-114-typhoon',
        studentName: '模擬題 B（颱風日）｜高分示範 (18/20)',
        packId: 'gsat-en',
        examPrompt: PROMPT_BANK['gsat-en'].prompts[1].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: './demo-photos/gsat-114-typhoon-high.svg',
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'Whenever a typhoon nears Taiwan, city governments must decide overnight whether to cancel work and classes, often leading to two completely different scenes the next morning. In one scenario, fierce winds bend street trees, torrential rain floods narrow alleys, and families huddle indoors beside flashlights and instant noodles, hoping the power stays on. In the other, however, the storm shifts course unexpectedly, leaving calm skies and dry streets. Instead of sheltering at home, crowds flock to shopping malls, karaoke lounges, and movie theaters, turning an emergency day off into an unscheduled holiday.\n\nAs a high school student, I have mixed feelings about typhoon days, though I still believe public safety must come first. Last autumn, our city called off classes when the forecast warned of dangerous gusts. By noon, the rain had barely drizzled, and many classmates posted photos from crowded cafes. Even so, I remembered another typhoon two years earlier when a sudden squall toppled road signs along my bus route. Weather predictions can never be 100 percent exact, and asking officials to gamble with commuters\' lives is unfair. To me, a quiet typhoon day is not a wasted policy, provided people stay alert and treat it as a chance to rest safely at home.',
          score: 18.0,
          maxScore: 20,
          scoreReason:
            '畫面張力與思辨深度兼具的特優佳作（18 分）。第一段以具體細節對照「狂風暴雨停電備戰」與「改道放晴排隊逛街」兩種情境，讀來如臨現場；第二段結合自身兩次截然不同的颱風經驗，不流於單純喊爽或批評政府，精準點出氣象不確定性與通勤安全優先的立論，收尾圓滿有力。',
          dimensions: [
            { key: 'content', label: '內容切題', score: 4.5, max: 5, note: '兩種情景對比鮮明，個人經驗與理性立場結合得恰到好處。' },
            { key: 'organization', label: '組織結構', score: 4.5, max: 5, note: 'In one scenario / In the other / Even so 層次分明，起承轉合極順。' },
            { key: 'grammar', label: '文法句構', score: 4.5, max: 5, note: '分詞構句、provided 條件子句與時態切換（過去完成式 had barely drizzled）皆準確無誤。' },
            { key: 'vocabulary', label: '字彙拼字', score: 4.5, max: 5, note: 'torrential rain / shifts course / sudden squall / toppled 用字精準生動。' }
          ],
          howToImprove: [
            '【保持優勢】善用對比經驗（去年無風無雨 vs 兩年前強風吹倒路標）讓論點極有說服力。',
            '【微調精進】the rain had barely drizzled 文法沒有錯，只是 rain 和 drizzle 語意稍微重複；想更精煉，可以寫 only a light drizzle had fallen。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'the rain had barely drizzled',
              shortTag: '更精煉',
              category: '用字精煉',
              upgraded: 'only a light drizzle had fallen',
              reason: '原句完全正確！rain 和 drizzle 的意思稍微重複，改成 only a light drizzle had fallen 更精煉。',
              tip: '描寫雨勢很小可用：only a light drizzle had fallen'
            },
            {
              original: 'Weather predictions can never be 100 percent exact',
              shortTag: '更洗鍊書面語',
              category: '字彙升級',
              upgraded: 'Forecasts always carry a margin of uncertainty',
              reason: '原句完全正確！換成 carry a margin of uncertainty（帶有誤差範圍），更有評論文章的成熟筆力。',
              tip: '討論預測與風險可用：carry a margin of uncertainty'
            }
          ],
          minimalFixText:
            'Whenever a typhoon nears Taiwan, city governments must decide overnight whether to cancel work and classes, often leading to two completely different scenes the next morning. In one scenario, fierce winds bend street trees, torrential rain floods narrow alleys, and families huddle indoors beside flashlights and instant noodles, hoping the power stays on. In the other, however, the storm shifts course unexpectedly, leaving calm skies and dry streets. Instead of sheltering at home, crowds flock to shopping malls, karaoke lounges, and movie theaters, turning an emergency day off into an unscheduled holiday.\n\nAs a high school student, I have mixed feelings about typhoon days, though I still believe public safety must come first. Last autumn, our city called off classes when the forecast warned of dangerous gusts. By noon, the rain had barely drizzled, and many classmates posted photos from crowded cafes. Even so, I remembered another typhoon two years earlier when a sudden squall toppled road signs along my bus route. Weather predictions can never be 100 percent exact, and asking officials to gamble with commuters\' lives is unfair. To me, a quiet typhoon day is not a wasted policy, provided people stay alert and treat it as a chance to rest safely at home.',
          upgradedText:
            'Whenever a typhoon nears Taiwan, city governments must decide overnight whether to cancel work and classes, often leading to two starkly different scenes the next morning. In one scenario, fierce winds bend street trees, torrential rain floods narrow alleys, and families huddle indoors beside flashlights and instant noodles, hoping the power stays on. In the other, however, the storm shifts course unexpectedly, leaving calm skies and dry streets. Instead of sheltering at home, crowds flock to shopping malls, karaoke lounges, and movie theaters, turning an emergency day off into an unscheduled holiday.\n\nAs a high school student, I have mixed feelings about typhoon days, though I still believe public safety must come first. Last autumn, our city called off classes when the forecast warned of dangerous gusts. By noon, only a light drizzle had fallen, and many classmates posted photos from crowded cafes. Even so, I remembered another typhoon two years earlier when a sudden squall toppled road signs along my bus route. Forecasts always carry a margin of uncertainty, and asking officials to gamble with commuters\' lives is unfair. To me, a quiet typhoon day is never a wasted precaution, provided people stay alert and treat it as a chance to rest safely at home.',
          styleRewrites: {
            exam: {
              label: '考場特優範文',
              text:
                'Whenever a typhoon nears Taiwan, city governments must decide overnight whether to cancel work and classes, often leading to two starkly different scenes the next morning. In one scenario, fierce winds bend street trees, torrential rain floods narrow alleys, and families huddle indoors beside flashlights and instant noodles, hoping the power stays on. In the other, however, the storm shifts course unexpectedly, leaving calm skies and dry streets. Instead of sheltering at home, crowds flock to shopping malls, karaoke lounges, and movie theaters, turning an emergency day off into an unscheduled holiday.\n\nAs a high school student, I have mixed feelings about typhoon days, though I still believe public safety must come first. Last autumn, our city called off classes when the forecast warned of dangerous gusts. By noon, only a light drizzle had fallen, and many classmates posted photos from crowded cafes. Even so, I remembered another typhoon two years earlier when a sudden squall toppled road signs along my bus route. Forecasts always carry a margin of uncertainty, and asking officials to gamble with commuters\' lives is unfair. To me, a quiet typhoon day is never a wasted precaution, provided people stay alert and treat it as a chance to rest safely at home.',
              highlights: [
                { phrase: 'turning an emergency day off into an unscheduled holiday', note: '精準抓出台灣颱風假特有的「防災假變突發連假」畫面感！' },
                { phrase: 'gamble with commuters\' lives', note: '「拿通勤族性命當賭注」，動詞 gamble 用得極有份量。' }
              ]
            }
          },
          highlights: [
            { phrase: 'turning an emergency day off into an unscheduled holiday', note: '精準抓出台灣颱風假特有的「防災假變突發連假」畫面感！' }
          ]
        }
      },
      mid: {
        id: 'gsat-114-typhoon-mid',
        number: 5,
        tier: 'mid',
        tierLabel: '中分 13/20',
        benchmarkGroupId: 'gsat-114-typhoon',
        studentName: '模擬題 B（颱風日）｜中分示範 (13/20)',
        packId: 'gsat-en',
        examPrompt: PROMPT_BANK['gsat-en'].prompts[1].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: './demo-photos/gsat-114-typhoon-mid.svg',
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'In Taiwan, typhoon days do not always look the same. On the one hand, when a strong typhoon really hits, there is heavy rain and strong wind outside. Streets become dangerous, trees fall down, and people have to stay at home to keep safe. On the other hand, sometimes the typhoon changes its way, so the weather is surprisingly calm and sunny. In this case, many people go out to department stores or movie theaters, and long lines appear everywhere just like a weekend.\n\nTo be honest, I used to feel very exciting whenever the news announced a typhoon day. Last year, my school was canceled for two days, and I stayed home catching up on sleep and watching dramas with my family. However, I also know that typhoon days can bring inconvenience to service workers who still have to work in the rain. Also, if we miss too many classes, teachers will rush through the lessons before exams. Therefore, although I enjoy having an extra day to relax, I think people should stay home instead of hang out carelessly during a typhoon day.',
          score: 13.0,
          maxScore: 20,
          scoreReason:
            '結構完整、段落清楚，且除了寫自己的開心經驗，還能想到服務業辛苦與趕課壓力，想法很成熟（13 分）。主要扣分在幾個高中常見文法小陷阱：feel exciting（情緒形容詞 -ed / -ing 混淆）、instead of 後面漏改 V-ing（hang out）、以及直譯的搭配詞（changes its way）。把這幾處修乾淨就能輕鬆上 16 分！',
          dimensions: [
            { key: 'content', label: '內容切題', score: 3.5, max: 5, note: '兩種情景、親身經驗與雙面看法都有交代，立論平衡。' },
            { key: 'organization', label: '組織結構', score: 3.5, max: 5, note: 'On the one hand / On the other hand / However 轉折清楚。' },
            { key: 'grammar', label: '文法句構', score: 3.0, max: 5, note: 'feel exciting 與 instead of hang out 是明顯文法扣分點。' },
            { key: 'vocabulary', label: '字彙拼字', score: 3.0, max: 5, note: '拼字全對！但 changes its way 是直譯，用字也偏基礎。' }
          ],
          howToImprove: [
            '【基本必改】形容「人感到興奮」用 excited（-ed），形容「事情令人興奮」才用 exciting（-ing）。',
            '【基本必改】instead of 的 of 是介系詞，後面動詞一定要加 -ing（instead of hanging out）。',
            '【道地升級】「颱風轉向」說 changes its path / shifts course，不說 changes its way。'
          ],
          issues: [
            {
              original: 'the typhoon changes its way',
              shortTag: '改 path/course',
              category: '搭配詞誤用',
              hint: '「颱風改變路徑」英文常說 path 或 course，比較不說 way 喔！',
              fix: 'the typhoon changes its path',
              reason: '氣象報導中颱風路徑用 path 或 course（changes its path / shifts course），寫 way 偏中式直譯。',
              example: 'The storm unexpectedly changed its path overnight. （暴風一夜之間出人意料地改變了路徑。）'
            },
            {
              original: 'feel very exciting whenever the news announced',
              shortTag: '改 excited',
              category: '情緒形容詞混淆',
              hint: '主詞是「人（I）」，表達「我覺得很興奮」要用 -ed 還是 -ing？',
              fix: 'feel very excited whenever the news announced',
              reason: '形容人的感受用過去分詞 excited；exciting 用來形容「令人興奮的事物」（如 an exciting day）。',
              example: 'Students often feel excited when a surprise holiday is announced. （宣布意外放假時學生常感到興奮。）'
            },
            {
              original: 'instead of hang out carelessly',
              shortTag: '介系詞＋V-ing',
              category: '動名詞錯誤',
              hint: 'of 是介系詞，後面的動詞 hang 要變成什麼形式？',
              fix: 'instead of hanging out carelessly',
              reason: '介系詞 of 後面必須接動名詞 V-ing，故 hang out 應改為 hanging out。',
              example: 'Stay indoors instead of going out during a typhoon warning. （發布颱風警報時應待在室內，不要外出。）'
            }
          ],
          upgrades: [
            {
              original: 'long lines appear everywhere just like a weekend.',
              shortTag: '更有畫面感',
              category: '句型變化',
              upgraded: 'malls and cinemas soon fill up as if it were an ordinary weekend.',
              reason: '原句文法正確，換成假設語氣 as if it were... 既能展示進階句型，畫面也更生動。',
              tip: '描寫「宛如……」加分句型：as if it were + 名詞'
            },
            {
              original: 'teachers will rush through the lessons before exams.',
              shortTag: '更自然搭配',
              category: '字彙升級',
              upgraded: 'teachers have to squeeze extra material into every class before midterms.',
              reason: '原句已經不錯，換成 squeeze extra material into every class（把進度硬塞進每堂課），學生看了超有共鳴！',
              tip: '趕課道地說法：rush through the syllabus / squeeze extra material into class'
            }
          ],
          minimalFixText:
            'In Taiwan, typhoon days do not always look the same. On the one hand, when a strong typhoon really hits, there is heavy rain and strong wind outside. Streets become dangerous, trees fall down, and people have to stay at home to keep safe. On the other hand, sometimes the typhoon changes its path, so the weather is surprisingly calm and sunny. In this case, many people go out to department stores or movie theaters, and long lines appear everywhere just like a weekend.\n\nTo be honest, I used to feel very excited whenever the news announced a typhoon day. Last year, my school was canceled for two days, and I stayed home catching up on sleep and watching dramas with my family. However, I also know that typhoon days can bring inconvenience to service workers who still have to work in the rain. Also, if we miss too many classes, teachers will rush through the lessons before exams. Therefore, although I enjoy having an extra day to relax, I think people should stay home instead of hanging out carelessly during a typhoon day.',
          upgradedText:
            'In Taiwan, typhoon days can unfold in two completely opposite ways. When a severe storm strikes directly, heavy rain and fierce winds make the streets hazardous, forcing families to stay indoors for safety. Other times, however, the typhoon changes its path overnight, leaving calm and surprisingly sunny skies. Before long, department stores and movie theaters fill up as if it were an ordinary weekend.\n\nTo be honest, I used to feel thrilled whenever a typhoon day was announced. Last year, when classes were canceled for two days, I happily caught up on sleep and watched dramas with my family. Yet I have also come to realize that extra days off put pressure on service workers who still commute in harsh weather, and teachers have to squeeze extra material into every class before exams. While I appreciate an occasional pause to recharge, a typhoon day works best when people treat it as a precaution and stay safely at home.',
          styleRewrites: {
            exam: {
              label: '考場高分範文',
              text:
                'In Taiwan, typhoon days can unfold in two completely opposite ways. When a severe storm strikes directly, heavy rain and fierce winds make the streets hazardous, forcing families to stay indoors for safety. Other times, however, the typhoon changes its path overnight, leaving calm and surprisingly sunny skies. Before long, department stores and movie theaters fill up as if it were an ordinary weekend.\n\nTo be honest, I used to feel thrilled whenever a typhoon day was announced. Last year, when classes were canceled for two days, I happily caught up on sleep and watched dramas with my family. Yet I have also come to realize that extra days off put pressure on service workers who still commute in harsh weather, and teachers have to squeeze extra material into every class before exams. While I appreciate an occasional pause to recharge, a typhoon day works best when people treat it as a precaution and stay safely at home.',
              highlights: [
                { phrase: 'unfold in two completely opposite ways', note: '用 unfold（展開）代替 do not always look the same，開頭俐落又有氣勢。' },
                { phrase: 'fill up as if it were an ordinary weekend', note: '假設語氣 as if it were 是學測文法加分王牌！' }
              ]
            }
          },
          highlights: [
            { phrase: 'unfold in two completely opposite ways', note: '用 unfold（展開）代替 do not always look the same，開頭俐落又有氣勢。' }
          ]
        }
      },
      low: {
        id: 'gsat-114-typhoon-low',
        number: 6,
        tier: 'low',
        tierLabel: '低分 7/20',
        benchmarkGroupId: 'gsat-114-typhoon',
        studentName: '模擬題 B（颱風日）｜低分示範 (7/20)',
        packId: 'gsat-en',
        examPrompt: PROMPT_BANK['gsat-en'].prompts[1].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: './demo-photos/gsat-114-typhoon-low.svg',
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'When typhoon come to Taiwan, sometime we don\'t go to school. In one picture, the rain is very big and wind is strong, so people stay at home and very afraid. In another picture, no rain and no wind, so many people go to watch movie and go shopping in department store. This is very funny.\n\nI very like typhoon day because I can sleep late and play computer game. Last year we have typhoon day, I eat instant noodle with my brother and we are very happy. Although typhoon day is good, but sometimes the rain is dangerous. So we must careful and stay home.',
          score: 7.0,
          maxScore: 20,
          scoreReason:
            '有抓到兩張圖的對比（大風大雨 vs 無風無雨看電影）也寫了跟弟弟吃泡麵的可愛生活經驗，屬於基礎起點（7 分）。主要扣分在字數偏短（約 106 字未達 120 字）、非常典型的中式直譯（rain is very big / I very like）、Although 和 but 連用、漏掉 be 動詞（must careful）與過去式漏改（Last year we have）。先把這五個基本功補起來，分數馬上升級！',
          dimensions: [
            { key: 'content', label: '內容切題', score: 2.0, max: 5, note: '兩段皆有回應題目，但字數略低於 120 字且看法較簡短。' },
            { key: 'organization', label: '組織結構', score: 2.0, max: 5, note: '兩段劃分清楚，但句子偏短，結尾較倉促。' },
            { key: 'grammar', label: '文法句構', score: 1.5, max: 5, note: 'Although...but 連用、must careful 漏 be、過去式漏改扣分較多。' },
            { key: 'vocabulary', label: '字彙拼字', score: 1.5, max: 5, note: 'very like / rain is very big 屬典型中式英文直譯。' }
          ],
          howToImprove: [
            '【頭號必改】「很喜歡」不能寫 very like！英文要用 like ... very much 或 really like。',
            '【基本必改】英文裡 Although 和 but 不能同時出現；而且「大雨」說 heavy rain，不說 big rain。',
            '【基本必改】描述去年經驗（Last year）整句都要用過去式（had / ate / were），並把最後一句多補充一兩句安全理由，字數就能穩過 120 字！'
          ],
          issues: [
            {
              original: 'When typhoon come to Taiwan, sometime we',
              shortTag: '冠詞／第三人稱',
              category: '冠詞、動詞與拼字',
              hint: '① typhoon 是單數可數名詞，前面少了什麼？② come 要加什麼？③「有時候」怎麼拼？',
              fix: 'When a typhoon comes to Taiwan, sometimes we',
              reason: '單數可數名詞前要加 a；主詞是單數，動詞用 comes；「有時候」是 sometimes，sometime 是「某個時候」。',
              example: 'When a storm comes, we sometimes stay at school. （暴風雨來時，我們有時會留在學校。）'
            },
            {
              original: 'the rain is very big and wind is strong',
              shortTag: '大雨用 heavy',
              category: '中式直譯',
              hint: '英文形容「雨很大」不用 big，要用哪個形容詞？',
              fix: 'the rain is very heavy and the wind is strong',
              reason: '英文「大雨」固定搭配 heavy rain（或 raining heavily），不用 big rain；wind 前面也要加 the，和 the rain 一致。',
              example: 'Heavy rain flooded several streets last night. （昨晚的大雨淹沒了幾條街道。）'
            },
            {
              original: 'and very afraid',
              shortTag: '漏 be 動詞',
              category: '句構缺動詞',
              hint: 'afraid 是形容詞，前面少了哪個動詞？',
              fix: 'and are very afraid',
              reason: 'afraid 是形容詞，前面要有 be 動詞；主詞是 people，所以用 are。',
              example: 'The children stay close and are afraid of the thunder. （孩子們靠在一起，很怕打雷。）'
            },
            {
              original: 'no rain and no wind',
              shortTag: '漏 there is',
              category: '句構缺動詞',
              hint: '這句沒有動詞！「沒有雨」的「有」英文怎麼說？',
              fix: 'there is no rain and no wind',
              reason: '英文句子一定要有動詞；表示「有／沒有」用 there is。',
              example: 'There is no wind this morning. （今天早上沒有風。）'
            },
            {
              original: 'watch movie and go shopping in department store',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: 'movie 和 department store 都可以數，泛指時要用什麼形式？',
              fix: 'watch movies and go shopping in department stores',
              reason: '可數名詞不能單獨用單數；泛指時用複數 movies、department stores。',
              example: 'On rainy days, people watch movies or visit museums. （下雨天，大家會看電影或逛博物館。）'
            },
            {
              original: 'I very like typhoon day',
              shortTag: '改 really like',
              category: '副詞位置誤用',
              hint: 'very 不能直接放在動詞 like 前面喔！應該怎麼改？',
              fix: 'I really like typhoon days',
              reason: '修飾動詞不能寫 very like，必須寫 really like 或 like ... very much。',
              example: 'I really like staying home on rainy weekends. （我真的很喜歡下雨週末待在家。）'
            },
            {
              original: 'play computer game',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: 'game 可以數，泛指「玩電腦遊戲」時要加什麼？',
              fix: 'play computer games',
              reason: 'game 是可數名詞，泛指時用複數 computer games。',
              example: 'We played board games all afternoon. （我們整個下午都在玩桌遊。）'
            },
            {
              original: 'Last year we have typhoon day, I eat instant noodle with my brother and we are very happy',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: 'Last year 是去年發生的事，三個動詞 have / eat / are 都要改成過去式！',
              fix: 'Last year, when we had a typhoon day, I ate instant noodles with my brother and we were very happy',
              reason: '過去明確時間（Last year）全句動詞皆須用過去式（had / ate / were），泡麵常用複數 instant noodles。',
              example: 'Last summer we had a typhoon day and cooked soup together. （去年夏天放颱風假時我們一起煮湯。）'
            },
            {
              original: 'Although typhoon day is good, but sometimes the rain is dangerous',
              shortTag: 'Although/but 擇一',
              category: '連接詞重複',
              hint: '中文說「雖然……但是……」，但英文裡 Although 和 but 不能同時寫！',
              fix: 'Although a typhoon day is good, sometimes the rain is dangerous',
              reason: '英文中 Although 與 but 只能留一個，同時寫會被大考扣分。typhoon day 是單數可數名詞，前面也要加 a。',
              example: 'Although the sky looks calm, strong winds may arrive later. （雖然天空看起來平靜，強風稍後可能會到。）'
            },
            {
              original: 'we must careful',
              shortTag: '漏 be 動詞',
              category: '句構缺動詞',
              hint: 'careful 是形容詞，助動詞 must 後面少了哪個原形動詞？',
              fix: 'we must be careful',
              reason: '助動詞 must 後面一定要接原形動詞，搭配形容詞 careful 時必須補上 be（must be careful）。',
              example: 'Drivers must be careful on wet roads. （駕駛在濕滑路面必須小心。）'
            }
          ],
          upgrades: [
            {
              original: 'This is very funny.',
              shortTag: '更貼切收尾',
              category: '用字精準度',
              upgraded: 'These two scenes show how unpredictable typhoons can be.',
              reason: 'funny 是「搞笑好笑」，形容天氣反差用 surprising 或 unpredictable（難以預測）更貼切！',
              tip: '描寫天氣多變萬用字：unpredictable（難以預測的）'
            }
          ],
          minimalFixText:
            'When a typhoon comes to Taiwan, sometimes we don\'t go to school. In one picture, the rain is very heavy and the wind is strong, so people stay at home and are very afraid. In another picture, there is no rain and no wind, so many people go to watch movies and go shopping in department stores. This is very funny.\n\nI really like typhoon days because I can sleep late and play computer games. Last year, when we had a typhoon day, I ate instant noodles with my brother and we were very happy. Although a typhoon day is good, sometimes the rain is dangerous. So we must be careful and stay home.',
          upgradedText:
            'When a typhoon approaches Taiwan, schools and offices sometimes close for safety, yet the weather can look completely different from what people expect. On some typhoon days, heavy rain and strong winds sweep across the streets, forcing everyone to stay indoors. On other days, however, the sky stays calm and dry, so crowds head out to movie theaters and department stores as if it were a holiday. These two scenes show how unpredictable typhoons can be.\n\nLike many students, I really enjoy an unexpected typhoon day because I can sleep late and take a break from homework. Last year, when we had a day off, my brother and I cooked instant noodles together and watched movies all afternoon. Still, I know that typhoons can turn dangerous very quickly. Even when the weather seems fine, we must be careful and treat a typhoon day as a time to stay safe at home.',
          styleRewrites: {
            exam: {
              label: '高一就能學會的 14 分版',
              text:
                'When a typhoon approaches Taiwan, schools and offices sometimes close for safety, yet the weather can look completely different from what people expect. On some typhoon days, heavy rain and strong winds sweep across the streets, forcing everyone to stay indoors. On other days, however, the sky stays calm and dry, so crowds head out to movie theaters and department stores as if it were a holiday. These two scenes show how unpredictable typhoons can be.\n\nLike many students, I really enjoy an unexpected typhoon day because I can sleep late and take a break from homework. Last year, when we had a day off, my brother and I cooked instant noodles together and watched movies all afternoon. Still, I know that typhoons can turn dangerous very quickly. Even when the weather seems fine, we must be careful and treat a typhoon day as a time to stay safe at home.',
              highlights: [
                { phrase: 'take a break from homework', note: '國中就會的單字組合，讀起來卻超自然！' }
              ]
            }
          },
          highlights: [
            { phrase: 'take a break from homework', note: '國中就會的單字組合，讀起來卻超自然！' }
          ]
        }
      }
    }
  },

  // =========================================================================
  // SET 3: IELTS Writing Task 2 原創模擬「遠距工作與團隊合作」 (Band 8.0 / 6.5 / 5.0)
  // =========================================================================
  {
    groupId: 'ielts-remote',
    packId: 'ielts-t2',
    shortLabel: 'IELTS・遠距工作',
    examPrompt: PROMPT_BANK['ielts-t2'].prompts[0].prompt,
    tiers: {
      high: {
        id: 'ielts-remote-high',
        number: 7,
        tier: 'high',
        tierLabel: 'Band 8.0',
        benchmarkGroupId: 'ielts-remote',
        studentName: 'IELTS 範例｜Band 8.0',
        packId: 'ielts-t2',
        examPrompt: PROMPT_BANK['ielts-t2'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'In recent years, remote work has moved from a rare perk to a standard arrangement across many industries. Supporters argue that skipping the office gives employees far better control over their daily lives, whereas critics warn that physical distance erodes team cohesion. In my view, remote work offers clear personal benefits, yet companies only capture those gains when they pair flexible schedules with intentional collaboration.\n\nThose who favor working from home point first to the hours reclaimed from daily commuting. Instead of sitting in congested traffic for two hours a day, employees can exercise, cook proper meals, or pick up their children from school. Because staff spend less energy on transit and office noise, many report lower burnout and sharper focus on deep analytical tasks. Flexibility also allows parents and caregivers to remain in full-time careers that would otherwise be difficult to manage.\n\nAt the same time, concerns about teamwork carry real weight. In a shared workspace, colleagues resolve minor misunderstandings in minutes through brief desk-side chats. Once a team disperses, those quick check-ins often turn into slow email chains or delayed replies that stall momentum. Junior employees feel this gap most sharply, since learning by observing experienced coworkers is much harder through scheduled video calls alone.\n\nOverall, while working apart does reduce spontaneous contact, its gains for employee well-being are too substantial to abandon. A hybrid model that reserves focused days for home work and sets regular in-person sessions for brainstorming gives both individuals and teams the strongest foundation.',
          score: 8.0,
          maxScore: 9,
          scoreReason:
            '紮實的 Band 8.0 作答。用具體機制完整回應正反兩面（省下通勤時間、留住要照顧家人的員工、帶新人），全文立場清楚又有層次，學術搭配詞自然道地，文法幾乎零失誤。',
          dimensions: [
            { key: 'tr', label: '題目回應', score: 8.0, max: 9, note: '正反兩面都用真實的職場例子充分展開，結論清楚而且平衡。' },
            { key: 'cc', label: '連貫與銜接', score: 8.0, max: 9, note: '四段推進順暢，前後指代自然（"those quick check-ins"、"this gap"）。' },
            { key: 'lr', label: '詞彙運用', score: 8.0, max: 9, note: '搭配詞精準（erodes team cohesion、stall momentum、spontaneous contact），沒有硬塞術語。' },
            { key: 'gra', label: '文法準確度', score: 8.0, max: 9, note: '句型有變化，子句和標點都掌握得很準確。' }
          ],
          howToImprove: [
            '保持現在這種自然語氣就好；用字已經精準到 Band 8，不必再硬塞罕見慣用語。',
            '想衝 Band 8.5 以上，可以簡短承認一個反例（例如靠清楚的書面紀錄跨時區順利運作的全遠距團隊）。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'sets regular in-person sessions',
              shortTag: '動詞選擇',
              category: '搭配詞潤飾',
              upgraded: 'schedules regular in-person sessions',
              reason: '原句文法正確！這是 Band 8 到 8.5 的小潤飾："schedules" 和 "sessions" 的搭配比 "sets" 更自然。',
              tip: '常見搭配："schedule a session" / "schedule a meeting"。'
            },
            {
              original: 'its gains for employee well-being are too substantial to abandon.',
              shortTag: '收尾更精簡',
              category: '學術語氣',
              upgraded: 'its benefits for employee well-being outweigh the coordination costs.',
              reason: '用精準的分析語氣直接點出利弊取捨。',
              tip: '很好用的收尾對比："the benefits for ___ outweigh the coordination costs."'
            }
          ],
          minimalFixText:
            'In recent years, remote work has moved from a rare perk to a standard arrangement across many industries. Supporters argue that skipping the office gives employees far better control over their daily lives, whereas critics warn that physical distance erodes team cohesion. In my view, remote work offers clear personal benefits, yet companies only capture those gains when they pair flexible schedules with intentional collaboration.\n\nThose who favor working from home point first to the hours reclaimed from daily commuting. Instead of sitting in congested traffic for two hours a day, employees can exercise, cook proper meals, or pick up their children from school. Because staff spend less energy on transit and office noise, many report lower burnout and sharper focus on deep analytical tasks. Flexibility also allows parents and caregivers to remain in full-time careers that would otherwise be difficult to manage.\n\nAt the same time, concerns about teamwork carry real weight. In a shared workspace, colleagues resolve minor misunderstandings in minutes through brief desk-side chats. Once a team disperses, those quick check-ins often turn into slow email chains or delayed replies that stall momentum. Junior employees feel this gap most sharply, since learning by observing experienced coworkers is much harder through scheduled video calls alone.\n\nOverall, while working apart does reduce spontaneous contact, its gains for employee well-being are too substantial to abandon. A hybrid model that reserves focused days for home work and sets regular in-person sessions for brainstorming gives both individuals and teams the strongest foundation.',
          upgradedText:
            'In recent years, remote work has moved from a rare perk to a standard arrangement across many industries. Supporters argue that skipping the office gives employees far better control over their daily lives, whereas critics warn that physical distance erodes team cohesion. In my view, remote work offers clear personal benefits, yet companies only capture those gains when they pair flexible schedules with intentional collaboration.\n\nThose who favor working from home point first to the hours reclaimed from daily commuting. Instead of sitting in congested traffic for two hours a day, employees can exercise, cook proper meals, or pick up their children from school. Because staff spend less energy on transit and office noise, many report lower burnout and sharper focus on deep analytical tasks. Flexibility also allows parents and caregivers to remain in full-time careers that would otherwise be difficult to manage.\n\nAt the same time, concerns about teamwork carry real weight. In a shared workspace, colleagues resolve minor misunderstandings in minutes through brief desk-side chats. Once a team disperses, those quick check-ins often turn into slow email chains or delayed replies that stall momentum. Junior employees feel this gap most sharply, since learning by observing experienced coworkers is much harder through scheduled video calls alone.\n\nOverall, while working apart does reduce spontaneous contact, its benefits for employee well-being outweigh the coordination costs. A hybrid model that reserves focused days for home work and schedules regular in-person sessions for brainstorming gives both individuals and teams the strongest foundation.',
          styleRewrites: {
            exam: {
              label: 'Band 8.5 範文',
              text:
                'In recent years, remote work has moved from a rare perk to a standard arrangement across many industries. Supporters argue that skipping the office gives employees far better control over their daily lives, whereas critics warn that physical distance erodes team cohesion. In my view, remote work offers clear personal benefits, yet companies only capture those gains when they pair flexible schedules with intentional collaboration.\n\nThose who favor working from home point first to the hours reclaimed from daily commuting. Instead of sitting in congested traffic for two hours a day, employees can exercise, cook proper meals, or pick up their children from school. Because staff spend less energy on transit and office noise, many report lower burnout and sharper focus on deep analytical tasks. Flexibility also allows parents and caregivers to remain in full-time careers that would otherwise be difficult to manage.\n\nAt the same time, concerns about teamwork carry real weight. In a shared workspace, colleagues resolve minor misunderstandings in minutes through brief desk-side chats. Once a team disperses, those quick check-ins often turn into slow email chains or delayed replies that stall momentum. Junior employees feel this gap most sharply, since learning by observing experienced coworkers is much harder through scheduled video calls alone.\n\nOverall, while working apart does reduce spontaneous contact, its benefits for employee well-being outweigh the coordination costs. A hybrid model that reserves focused days for home work and schedules regular in-person sessions for brainstorming gives both individuals and teams the strongest foundation.',
              highlights: [
                { phrase: 'hours reclaimed from daily commuting', note: '精簡的分詞片語，讀起來像真人寫的，又保有學術感。' }
              ]
            }
          },
          highlights: [
            { phrase: 'hours reclaimed from daily commuting', note: '精簡的分詞片語，讀起來像真人寫的，又保有學術感。' }
          ]
        }
      },
      mid: {
        id: 'ielts-remote-mid',
        number: 8,
        tier: 'mid',
        tierLabel: 'Band 6.5',
        benchmarkGroupId: 'ielts-remote',
        studentName: 'IELTS 範例｜Band 6.5',
        packId: 'ielts-t2',
        examPrompt: PROMPT_BANK['ielts-t2'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'In recent years, working from home has become very popular in many countries. Some people think it brings a lot of benefits for personal life, while others worry that companies will lose teamwork. In my opinion, remote work is helpful as long as teams set clear communication rules.\n\nOn the one hand, remote work saves employees a huge amount of commuting time. Instead of spending two hours in traffic every day, workers can use that time to exercise, cook healthy meals, or stay with their family. Because of this, many people feel less stressed and more focused when they finish their tasks.\n\nOn the other hand, working separately makes casual discussion much harder. In an office, colleagues can solve a small problem in two minutes by walking to each other\'s desk. When everyone works at home, a simple question often turns into a long chain of emails, which slow down the whole project. New employees also find it difficult to learn useful informations from experienced coworkers.\n\nIn conclusion, although remote work can reduce daily interaction among staff, its flexibility is too valuable to ignore. If companies combine remote days with regular in-person meetings, both workers and teams can benefit.',
          score: 6.5,
          maxScore: 9,
          scoreReason:
            '全文立場清楚，正反兩面討論平衡，四段結構安排得當（Band 6.5）。卡在 Band 7 以下的原因是兩個經典文法失誤（不可數的 "informations"、"which slow down" 的主謂一致），加上重複使用基礎詞彙（"very popular"、"a lot of benefits"）。',
          dimensions: [
            { key: 'tr', label: '題目回應', score: 7.0, max: 9, note: '兩種觀點都有回應，也用具體例子清楚說明自己的看法。' },
            { key: 'cc', label: '連貫與銜接', score: 7.0, max: 9, note: '四段推進合邏輯；轉折清楚，只是稍微公式化。' },
            { key: 'lr', label: '詞彙運用', score: 6.0, max: 9, note: '用字好讀，但 "informations" 是不可數名詞錯誤，"very popular" 這類說法也偏基礎。' },
            { key: 'gra', label: '文法準確度', score: 6.0, max: 9, note: '子句運用有變化，但被主謂一致（"which slow down"）和單複數失誤拖累。' }
          ],
          howToImprove: [
            '修正不可數名詞："information" 永遠不加 -s（寫 "useful information"）。',
            '檢查關係子句的動詞一致："a long chain of emails" 是單數，要寫 "which slows down"。',
            '把 "very popular"、"a lot of benefits" 這類基礎說法換成自然搭配詞，就有機會上 Band 7.5 以上。'
          ],
          issues: [
            {
              original: 'turns into a long chain of emails, which slow down the whole project',
              shortTag: '要寫 slows',
              category: '主謂一致',
              hint: '拖慢專案的是 "emails"，還是單數的 "long chain"？',
              fix: 'turns into a long chain of emails, which slows down the whole project',
              reason: '"which" 指單數名詞 "chain"（或前面整件事），所以動詞要用單數："slows down"。',
              example: 'Unclear feedback creates extra revisions, which slows down delivery.'
            },
            {
              original: 'learn useful informations from experienced coworkers',
              shortTag: '不可數',
              category: '不可數名詞',
              hint: '英文的 "information" 可以加複數 -s 嗎？',
              fix: 'learn useful information from experienced coworkers',
              reason: '"Information" 在英文是不可數名詞，永遠不加 -s。',
              example: 'Mentors share practical information during onboarding.'
            }
          ],
          upgrades: [
            {
              original: 'working from home has become very popular in many countries.',
              shortTag: 'Band 7+ 詞彙',
              category: '自然搭配詞',
              upgraded: 'remote work has become a standard arrangement across many industries.',
              reason: '文法沒錯，但 "very popular" 是 Band 6 的基礎說法。"A standard arrangement" 自然又精準。',
              tip: '把 "very popular" 換成 "widely adopted" 或 "a standard arrangement"。'
            },
            {
              original: 'its flexibility is too valuable to ignore.',
              shortTag: '收尾更有力',
              category: '精簡語氣',
              upgraded: 'the gains in daily flexibility outweigh that drawback.',
              reason: '結尾寫成 "outweigh that drawback"，就能俐落回應題目要的利弊衡量。',
              tip: '實用收尾句型："the gains in ___ outweigh that drawback."'
            }
          ],
          minimalFixText:
            'In recent years, working from home has become very popular in many countries. Some people think it brings a lot of benefits for personal life, while others worry that companies will lose teamwork. In my opinion, remote work is helpful as long as teams set clear communication rules.\n\nOn the one hand, remote work saves employees a huge amount of commuting time. Instead of spending two hours in traffic every day, workers can use that time to exercise, cook healthy meals, or stay with their family. Because of this, many people feel less stressed and more focused when they finish their tasks.\n\nOn the other hand, working separately makes casual discussion much harder. In an office, colleagues can solve a small problem in two minutes by walking to each other\'s desk. When everyone works at home, a simple question often turns into a long chain of emails, which slows down the whole project. New employees also find it difficult to learn useful information from experienced coworkers.\n\nIn conclusion, although remote work can reduce daily interaction among staff, its flexibility is too valuable to ignore. If companies combine remote days with regular in-person meetings, both workers and teams can benefit.',
          upgradedText:
            'In recent years, remote work has become a standard arrangement across many industries. Supporters point to clear gains in personal well-being, whereas critics warn that distance can erode team cohesion. In my view, flexible work succeeds when organizations pair it with deliberate communication habits.\n\nFirst, eliminating the daily commute gives employees back hours of productive time. Rather than sitting in heavy traffic, staff can exercise, prepare nutritious meals, or spend time with family, which lowers burnout and sharpens focus during working hours.\n\nStill, working apart removes spontaneous problem-solving. In a shared office, a quick desk-side chat can settle a minor snag in minutes; remotely, the same question often stretches into an email thread that stalls momentum. Junior staff also miss the informal coaching that comes from observing seasoned colleagues.\n\nOverall, while remote setups reduce casual contact, the gains in daily flexibility outweigh that drawback. A hybrid schedule that pairs focused home days with regular in-person sessions offers the most sustainable balance.',
          styleRewrites: {
            exam: {
              label: 'Band 8 範文',
              text:
                'In recent years, remote work has become a standard arrangement across many industries. Supporters point to clear gains in personal well-being, whereas critics warn that distance can erode team cohesion. In my view, flexible work succeeds when organizations pair it with deliberate communication habits.\n\nFirst, eliminating the daily commute gives employees back hours of productive time. Rather than sitting in heavy traffic, staff can exercise, prepare nutritious meals, or spend time with family, which lowers burnout and sharpens focus during working hours.\n\nStill, working apart removes spontaneous problem-solving. In a shared office, a quick desk-side chat can settle a minor snag in minutes; remotely, the same question often stretches into an email thread that stalls momentum. Junior staff also miss the informal coaching that comes from observing seasoned colleagues.\n\nOverall, while remote setups reduce casual contact, the gains in daily flexibility outweigh that drawback. A hybrid schedule that pairs focused home days with regular in-person sessions offers the most sustainable balance.',
              highlights: [
                { phrase: 'erode team cohesion', note: '自然的學術搭配詞，取代 "lose teamwork"。' },
                { phrase: 'stalls momentum', note: '俐落的動詞＋名詞搭配，取代 "slows down the whole project"。' }
              ]
            }
          },
          highlights: [
            { phrase: 'erode team cohesion', note: '自然的學術搭配詞，取代 "lose teamwork"。' }
          ]
        }
      },
      low: {
        id: 'ielts-remote-low',
        number: 9,
        tier: 'low',
        tierLabel: 'Band 5.0',
        benchmarkGroupId: 'ielts-remote',
        studentName: 'IELTS 範例｜Band 5.0',
        packId: 'ielts-t2',
        examPrompt: PROMPT_BANK['ielts-t2'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'Nowadays many worker want to work in home. Some people say this is good for life, other people say it is bad for team work. I think work at home has good point and bad point.\n\nFirst, work in home can save many time. People do not need take bus or drive car to company. So they can sleep more and eat with family. This make them happy and not tired.\n\nSecond, if everyone stay at home, they cannot talk face to face. When there is a problem, they must send message and wait long time. Sometimes people feel lonely and do not know what their coworker doing. So the company work become slow.\n\nIn conclusion, work at home is convenient, but office is also important. Company should let worker choose what they want.',
          score: 5.0,
          maxScore: 9,
          scoreReason:
            '看得懂題目，也試著寫正反兩面，但離 250 字的要求差很多（只有約 134 字），基礎文法錯誤也多（漏冠詞、不可數的 "many time"、漏助動詞、第三人稱漏 -s）。每個主體段補一個具體的職場例子，再修好主謂一致，就能到 Band 6.0。',
          dimensions: [
            { key: 'tr', label: '題目回應', score: 5.0, max: 9, note: '離 250 字目標差很多；想法切題但沒有展開，主旨也模糊。' },
            { key: 'cc', label: '連貫與銜接', score: 5.5, max: 9, note: '基本分段清楚（First / Second / In conclusion），但轉折比較機械。' },
            { key: 'lr', label: '詞彙運用', score: 5.0, max: 9, note: '詞彙很有限又基礎（"good point"、"work in home"、"many time"）。' },
            { key: 'gra', label: '文法準確度', score: 4.5, max: 9, note: '主謂不一致頻繁，need 後面漏 "to"，進行式也漏 "is/are"。' }
          ],
          howToImprove: [
            '先寫到 250 字：每個主體段各補一個具體例子（例如通勤時數、帶新人）。',
            '修正數量詞和介系詞：寫 "work from home"（不是 "in home"）和 "a lot of time"（不是 "many time"）。',
            '第三人稱單數動詞一定要檢查："This makes them happy"、"everyone stays"、"the work becomes"。'
          ],
          issues: [
            {
              original: 'many worker want to work in home',
              shortTag: '複數／from home',
              category: '複數與介系詞',
              hint: '"many" 後面接複數名詞；"work ___ home" 該填哪個介系詞？',
              fix: 'many workers want to work from home',
              reason: '"many" 後面用複數 "workers"；標準說法是 "work from home"（或 "work at home"），不會說 "work in home"。',
              example: 'Many workers prefer to work from home twice a week.'
            },
            {
              original: 'good for life, other people say it is bad for team work',
              shortTag: '逗號拼接',
              category: '連接詞與拼字',
              hint: '兩個完整句子只用逗號連起來，中間少了哪個連接詞？"teamwork" 要分開寫嗎？',
              fix: 'good for life, while other people say it is bad for teamwork',
              reason: '兩個完整句子不能只用逗號連接，對比時加 "while"；"teamwork" 是一個字。',
              example: 'Some staff enjoy quiet mornings, while others miss office chats.'
            },
            {
              original: 'good point and bad point',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '優缺點通常不只一個，"point" 要加什麼？',
              fix: 'good points and bad points',
              reason: '"point" 是可數名詞，不能單獨用單數；泛指優缺點時用複數。',
              example: 'Every work schedule has good points and bad points.'
            },
            {
              original: 'work in home can save many time',
              shortTag: '動名詞／much time',
              category: '不可數名詞',
              hint: '"time" 是不可數名詞！該用 "many" 還是 "a lot of"？',
              fix: 'working from home can save a lot of time',
              reason: '句子主詞用動名詞（"working"）；不可數的 "time" 要搭配 "a lot of" 或 "much"，不能用 "many"。',
              example: 'Working from home saves a lot of commuting time.'
            },
            {
              original: 'do not need take bus or drive car to company',
              shortTag: '要寫 need to take',
              category: '不定詞錯誤',
              hint: '"do not need" 後面、動詞 "take" 前面要加哪個字？',
              fix: 'do not need to take a bus or drive a car to the company',
              reason: '"do not need" 後面一定接「to＋原形動詞」（"need to take"），可數名詞也要有冠詞（"a bus"、"a car"、"the company"）。',
              example: 'Remote workers do not need to take a crowded bus every morning.'
            },
            {
              original: 'This make them',
              shortTag: '第三人稱 -s',
              category: '主詞動詞一致',
              hint: '主詞 "This" 是單數，"make" 要怎麼改？',
              fix: 'This makes them',
              reason: '單數主詞 "This" 搭配 "makes"。',
              example: 'A short walk makes the afternoon easier.'
            },
            {
              original: 'everyone stay at home',
              shortTag: '第三人稱 -s',
              category: '主詞動詞一致',
              hint: '"everyone" 看起來是很多人，但文法上是單數還是複數？',
              fix: 'everyone stays at home',
              reason: '"everyone" 文法上是單數，動詞要加 -s。',
              example: 'Everyone joins the meeting on Monday.'
            },
            {
              original: 'must send message and wait long time',
              shortTag: '複數／冠詞',
              category: '名詞單複數與冠詞',
              hint: '"message" 可以數，要用什麼形式？"long time" 前面少了哪個字？',
              fix: 'must send messages and wait a long time',
              reason: '"message" 是可數名詞，泛指時用複數；固定說法是 "a long time"。',
              example: 'Remote staff send messages and sometimes wait a long time for replies.'
            },
            {
              original: 'do not know what their coworker doing',
              shortTag: '漏了 are',
              category: '漏助動詞',
              hint: '"coworkers ___ doing" 少了一個 be 動詞！',
              fix: 'do not know what their coworkers are doing',
              reason: '現在進行式要用「is/are＋V-ing」（"what their coworkers are doing"）。',
              example: 'Managers sometimes worry about what remote teammates are working on.'
            },
            {
              original: 'the company work become slow',
              shortTag: '\'s／第三人稱',
              category: '所有格與主詞動詞一致',
              hint: '「公司的工作」要怎麼表示「的」？"work" 是單數，"become" 要改嗎？',
              fix: 'the company\'s work becomes slow',
              reason: '所有格用 "company\'s"；"work" 是不可數名詞，動詞用單數 "becomes"。',
              example: 'The team\'s work becomes easier with clear notes.'
            },
            {
              original: 'but office is also important',
              shortTag: '漏了 the',
              category: '冠詞遺漏',
              hint: '"office" 是單數可數名詞，前面少了什麼？',
              fix: 'but the office is also important',
              reason: '單數可數名詞前要有冠詞，這裡指上班的辦公室，用 "the office"。',
              example: 'Home is quiet, but the office is better for teamwork.'
            },
            {
              original: 'Company should let worker choose',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '泛指所有公司和員工時，這兩個名詞要用什麼形式？',
              fix: 'Companies should let workers choose',
              reason: '可數名詞泛指時用複數："companies"、"workers"。',
              example: 'Companies should let workers set their own hours.'
            }
          ],
          upgrades: [
            {
              original: 'Sometimes people feel lonely',
              shortTag: '更精準的用字',
              category: '自然搭配詞',
              upgraded: 'Over time, some staff feel isolated',
              reason: '原句文法正確！"isolated" 更能說出遠距工作和同事疏離的感覺。',
              tip: '談遠距工作的缺點可用："feel isolated from the team"。'
            }
          ],
          minimalFixText:
            'Nowadays many workers want to work from home. Some people say this is good for life, while other people say it is bad for teamwork. I think work at home has good points and bad points.\n\nFirst, working from home can save a lot of time. People do not need to take a bus or drive a car to the company. So they can sleep more and eat with family. This makes them happy and not tired.\n\nSecond, if everyone stays at home, they cannot talk face to face. When there is a problem, they must send messages and wait a long time. Sometimes people feel lonely and do not know what their coworkers are doing. So the company\'s work becomes slow.\n\nIn conclusion, work at home is convenient, but the office is also important. Companies should let workers choose what they want.',
          upgradedText:
            'Nowadays, many employees prefer to work from home. While supporters say remote work improves personal life, critics worry that it weakens teamwork. In my view, remote work offers strong everyday benefits as long as teams still meet regularly.\n\nFirst, working from home saves a huge amount of commuting time. Instead of taking crowded buses or sitting in traffic every morning, employees can rest longer, exercise, and eat meals with their families. As a result, they feel less stressed and have more energy for their daily tasks.\n\nOn the other hand, staying apart makes face-to-face communication difficult. When a sudden problem comes up, workers have to send messages and wait for replies instead of solving it in a quick chat. Over time, some staff feel isolated and lose track of what their teammates are working on, which slows down projects.\n\nIn conclusion, working from home brings valuable flexibility, yet in-person contact remains essential for strong teamwork. A hybrid schedule that combines remote days with office meetings offers the best balance for both sides.',
          styleRewrites: {
            exam: {
              label: '目標 Band 6.5 升級版',
              text:
                'Nowadays, many employees prefer to work from home. While supporters say remote work improves personal life, critics worry that it weakens teamwork. In my view, remote work offers strong everyday benefits as long as teams still meet regularly.\n\nFirst, working from home saves a huge amount of commuting time. Instead of taking crowded buses or sitting in traffic every morning, employees can rest longer, exercise, and eat meals with their families. As a result, they feel less stressed and have more energy for their daily tasks.\n\nOn the other hand, staying apart makes face-to-face communication difficult. When a sudden problem comes up, workers have to send messages and wait for replies instead of solving it in a quick chat. Over time, some staff feel isolated and lose track of what their teammates are working on, which slows down projects.\n\nIn conclusion, working from home brings valuable flexibility, yet in-person contact remains essential for strong teamwork. A hybrid schedule that combines remote days with office meetings offers the best balance for both sides.',
              highlights: [
                { phrase: 'lose track of what their teammates are working on', note: '"do not know what their coworker doing" 的自然升級說法。' }
              ]
            }
          },
          highlights: [
            { phrase: 'lose track of what their teammates are working on', note: '"do not know what their coworker doing" 的自然升級說法。' }
          ]
        }
      }
    }
  },

  // =========================================================================
  // SET 4: TOEFL iBT 2026 新制原創模擬「AI 寫作工具進大學課堂」 (5.5 / 4.0 / 2.5 out of 6)
  // =========================================================================
  {
    groupId: 'toefl-ai',
    packId: 'toefl-2026',
    shortLabel: 'TOEFL 2026・AI 寫作',
    examPrompt: PROMPT_BANK['toefl-2026'].prompts[0].prompt,
    tiers: {
      high: {
        id: 'toefl-ai-high',
        number: 10,
        tier: 'high',
        tierLabel: '高分 5.5/6',
        benchmarkGroupId: 'toefl-ai',
        studentName: 'TOEFL 2026｜高分示範 (5.5/6)',
        packId: 'toefl-2026',
        examPrompt: PROMPT_BANK['toefl-2026'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'I believe universities should allow students to use AI tools for brainstorming and grammar feedback, rather than imposing a blanket ban. While I understand why classmates worry that students might let software write entire essays for them, banning the technology ignores how modern workplaces already operate. A far more practical approach is teaching students where AI support ends and independent analysis begins. For instance, in my history seminar, our professor lets us test counterarguments with an AI assistant during the outline stage, but requires us to submit our raw notes and cite primary sources ourselves. That way, we still wrestle with the evidence and build our own thesis, while gaining faster feedback on unclear phrasing. Teaching responsible boundaries prepares graduates far better than pretending these tools do not exist.',
          score: 5.5,
          maxScore: 6,
          scoreReason:
            '優秀的 2026 TOEFL 學術討論作答（5.5/6）。直接回應同學對過度依賴的擔心，用生動的歷史研討課例子提出具體的課堂做法，學術文字俐落自然，字數也超過 120 字的目標。',
          dimensions: [
            { key: 'task', label: '任務達成', score: 5.5, max: 6, note: '直接回答教授，也用貼近現實的例子回應同學的擔心。' },
            { key: 'org', label: '組織與流暢度', score: 5.5, max: 6, note: '單篇學術討論的結構緊湊，推論步驟清楚。' },
            { key: 'lang', label: '語言與文法', score: 5.5, max: 6, note: '複雜句型準確，學術動詞道地（imposing a blanket ban、wrestle with evidence）。' }
          ],
          howToImprove: [
            '已經接近滿分；想拿 6.0，要讓每個論點都扣回「老師怎麼確認是學生自己寫的」。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'gaining faster feedback on unclear phrasing.',
              shortTag: '收尾更俐落',
              category: '精簡語氣',
              upgraded: 'catching awkward phrasing earlier in the revision process.',
              reason: '把修改怎麼實際幫助學生寫作，講得更具體一點。',
              tip: '點明確切階段（"during revision"），學術例子會更清楚。'
            }
          ],
          minimalFixText:
            'I believe universities should allow students to use AI tools for brainstorming and grammar feedback, rather than imposing a blanket ban. While I understand why classmates worry that students might let software write entire essays for them, banning the technology ignores how modern workplaces already operate. A far more practical approach is teaching students where AI support ends and independent analysis begins. For instance, in my history seminar, our professor lets us test counterarguments with an AI assistant during the outline stage, but requires us to submit our raw notes and cite primary sources ourselves. That way, we still wrestle with the evidence and build our own thesis, while gaining faster feedback on unclear phrasing. Teaching responsible boundaries prepares graduates far better than pretending these tools do not exist.',
          upgradedText:
            'I believe universities should allow students to use AI tools for brainstorming and grammar feedback, rather than imposing a blanket ban. While I understand why classmates worry that students might let software write entire essays for them, banning the technology ignores how modern workplaces already operate. A far more practical approach is teaching students where AI support ends and independent analysis begins. For instance, in my history seminar, our professor lets us test counterarguments with an AI assistant during the outline stage, but requires us to submit our raw notes and cite primary sources ourselves. That way, we still wrestle with the evidence and build our own thesis, while catching awkward phrasing earlier in the revision process. Teaching responsible boundaries prepares graduates far better than pretending these tools do not exist.',
          styleRewrites: {
            exam: {
              label: 'TOEFL 6.0 範文',
              text:
                'I believe universities should allow students to use AI tools for brainstorming and grammar feedback, rather than imposing a blanket ban. While I understand why classmates worry that students might let software write entire essays for them, banning the technology ignores how modern workplaces already operate. A far more practical approach is teaching students where AI support ends and independent analysis begins. For instance, in my history seminar, our professor lets us test counterarguments with an AI assistant during the outline stage, but requires us to submit our raw notes and cite primary sources ourselves. That way, we still wrestle with the evidence and build our own thesis, while catching awkward phrasing earlier in the revision process. Teaching responsible boundaries prepares graduates far better than pretending these tools do not exist.',
              highlights: [
                { phrase: 'imposing a blanket ban', note: '表達「全面禁止」的自然學術說法。' }
              ]
            }
          },
          highlights: [
            { phrase: 'imposing a blanket ban', note: '表達「全面禁止」的自然學術說法。' }
          ]
        }
      },
      mid: {
        id: 'toefl-ai-mid',
        number: 11,
        tier: 'mid',
        tierLabel: '中分 4.0/6',
        benchmarkGroupId: 'toefl-ai',
        studentName: 'TOEFL 2026｜中分示範 (4.0/6)',
        packId: 'toefl-2026',
        examPrompt: PROMPT_BANK['toefl-2026'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'In my opinion, universities should allow students using AI tools for brainstorming and editing instead of banning them completely. I agree with my classmates that some students may depend too much on AI and stop thinking by themselves. However, completely banning AI is not realistic because almost every job will use these tools in the future. For example, when I write an English paper, asking AI to point out my grammar mistakes helps me learn faster than waiting a week for feedbacks. As long as professors require students to write their own ideas and show their drafting process, AI can be a useful tutor rather than a cheating tool. Therefore, schools should teach students how to use AI wisely.',
          score: 4.0,
          maxScore: 6,
          scoreReason:
            '以 2026 TOEFL 評分來看，是穩健的 4.0/6。觀點清楚，有回應同學的擔心，也舉了切題的親身例子。沒到 5.0 以上，是因為兩個文法失誤（"allow students using"、不可數的 "feedbacks"）和用字稍微籠統。',
          dimensions: [
            { key: 'task', label: '任務達成', score: 4.5, max: 6, note: '立場清楚，也直接回應過度依賴的擔心。' },
            { key: 'org', label: '組織與流暢度', score: 4.0, max: 6, note: '推進合邏輯，連接詞清楚（However、For example、Therefore）。' },
            { key: 'lang', label: '語言與文法', score: 3.5, max: 6, note: '"allow students using" 和複數 "feedbacks" 需要修正。' }
          ],
          howToImprove: [
            '使用不定詞句型："allow someone to do something"（寫 "allow students to use"）。',
            '"Feedback" 在英文是不可數名詞，永遠不加 -s。',
            '把你的課堂做法寫得更具體一點（例如和作文一起交大綱或筆記）。'
          ],
          issues: [
            {
              original: 'allow students using AI tools',
              shortTag: '用 allow＋to V',
              category: '動詞句型',
              hint: '"allow＋人" 後面接 V-ing，還是「to＋動詞」？',
              fix: 'allow students to use AI tools',
              reason: '"Allow＋受詞" 後面一定接「to＋原形動詞」（"allow students to use"）。',
              example: 'The instructor allows students to use dictionaries during drafts.'
            },
            {
              original: 'waiting a week for feedbacks',
              shortTag: '不可數',
              category: '不可數名詞',
              hint: '"feedback" 可以加複數 -s 嗎？',
              fix: 'waiting a week for feedback',
              reason: '"Feedback" 不可數，永遠不加 -s。',
              example: 'Quick feedback helps writers spot recurring mistakes.'
            }
          ],
          upgrades: [
            {
              original: 'almost every job will use these tools in the future.',
              shortTag: '主詞更自然',
              category: '搭配詞',
              upgraded: 'most workplaces already expect graduates to work alongside these tools.',
              reason: '工作本身不會「使用工具」，人和職場才會。改用 "workplaces" 當主詞，讀起來俐落很多。',
              tip: '主詞要配合理的動詞（"workplaces expect" 比 "jobs use" 好）。'
            }
          ],
          minimalFixText:
            'In my opinion, universities should allow students to use AI tools for brainstorming and editing instead of banning them completely. I agree with my classmates that some students may depend too much on AI and stop thinking by themselves. However, completely banning AI is not realistic because almost every job will use these tools in the future. For example, when I write an English paper, asking AI to point out my grammar mistakes helps me learn faster than waiting a week for feedback. As long as professors require students to write their own ideas and show their drafting process, AI can be a useful tutor rather than a cheating tool. Therefore, schools should teach students how to use AI wisely.',
          upgradedText:
            'In my view, universities should allow students to use AI tools for brainstorming and editing instead of imposing a full ban. While my classmates rightly point out that some students could grow overly dependent on software, banning AI ignores the reality that most workplaces already expect graduates to work alongside these tools. For example, when I draft an essay, getting immediate grammar feedback helps me recognize patterns far faster than waiting a week for comments. If professors require students to submit their outlines and original notes, AI functions as a practical writing coach rather than a shortcut. Teaching clear rules is far more effective than a strict ban.',
          styleRewrites: {
            exam: {
              label: 'TOEFL 5.5 升級版',
              text:
                'In my view, universities should allow students to use AI tools for brainstorming and editing instead of imposing a full ban. While my classmates rightly point out that some students could grow overly dependent on software, banning AI ignores the reality that most workplaces already expect graduates to work alongside these tools. For example, when I draft an essay, getting immediate grammar feedback helps me recognize patterns far faster than waiting a week for comments. If professors require students to submit their outlines and original notes, AI functions as a practical writing coach rather than a shortcut. Teaching clear rules is far more effective than a strict ban.',
              highlights: [
                { phrase: 'functions as a practical writing coach rather than a shortcut', note: '對比鮮明，直接命中題目重點。' }
              ]
            }
          },
          highlights: [
            { phrase: 'functions as a practical writing coach rather than a shortcut', note: '對比鮮明，直接命中題目重點。' }
          ]
        }
      },
      low: {
        id: 'toefl-ai-low',
        number: 12,
        tier: 'low',
        tierLabel: '低分 2.5/6',
        benchmarkGroupId: 'toefl-ai',
        studentName: 'TOEFL 2026｜低分示範 (2.5/6)',
        packId: 'toefl-2026',
        examPrompt: PROMPT_BANK['toefl-2026'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'I think university should let student use AI tool. Because AI is very fast and can help student check grammar mistake. Some student say AI make people lazy, I think maybe yes, but teacher can check. If student use AI to learn English, their writing will become good. So don\'t ban AI.',
          score: 2.5,
          maxScore: 6,
          scoreReason:
            '有表達清楚的看法，但篇幅太短（約 52 字，不到建議 120 字的一半），沒有具體例子，也常漏掉複數、冠詞，還有不完整句（"Because AI is very fast..."）。補一個具體的課堂例子，再把不完整句併起來，就能跳到 4.0 以上。',
          dimensions: [
            { key: 'task', label: '任務達成', score: 2.5, max: 6, note: '太短，也沒有真正回應同學對過度依賴的擔心。' },
            { key: 'org', label: '組織與流暢度', score: 2.5, max: 6, note: '逗號拼接和不完整句打斷了流暢度。' },
            { key: 'lang', label: '語言與文法', score: 2.5, max: 6, note: '重複出現的名詞漏了複數 -s（"student"、"tool"、"mistake"），也有主謂不一致。' }
          ],
          howToImprove: [
            '至少寫 120 字：補一個親身例子，說明你怎麼用 AI，又不讓它代寫作文。',
            '"Because..." 不要單獨成句，要接到前一個子句。',
            '泛指一般情況時記得加複數 -s（"universities"、"students"、"AI tools"、"grammar mistakes"）。'
          ],
          issues: [
            {
              original: 'university should let student use AI tool. Because AI is very fast',
              shortTag: '複數／不完整句',
              category: '複數與不完整句',
              hint: '把 "because" 子句接回主句，泛指的名詞改成複數！',
              fix: 'universities should let students use AI tools because AI is very fast',
              reason: '"because" 子句不能單獨成句；泛指一般概念的可數名詞要用複數。',
              example: 'Universities should let students use AI tools because they provide fast feedback.'
            },
            {
              original: 'help student check grammar mistake',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '"student" 和 "mistake" 都可以數，泛指時要用什麼形式？',
              fix: 'help students check grammar mistakes',
              reason: '可數名詞泛指時用複數："students"、"mistakes"。',
              example: 'AI tools help students check spelling mistakes.'
            },
            {
              original: 'Some student say AI make people lazy, I think maybe yes',
              shortTag: '主謂一致／逗號拼接',
              category: '主謂一致與逗號拼接',
              hint: '改成複數 "students"、單數動詞 "makes"；兩個完整句子之間，逗號要換成什麼標點？',
              fix: 'Some students say AI makes people lazy. I think maybe yes',
              reason: '單數 "AI" 搭配 "makes"；兩個獨立子句不能只用逗號連接，可以改用句點。',
              example: 'Some students say AI makes learners lazy. I partly agree.'
            },
            {
              original: 'but teacher can check',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '泛指老師時，"teacher" 要用單數還是複數？',
              fix: 'but teachers can check',
              reason: '"teacher" 是可數名詞，泛指時用複數 "teachers"。',
              example: 'Teachers can check drafts in class.'
            },
            {
              original: 'If student use AI',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '動詞 "use" 沒有加 -s，主詞應該是單數還是複數？',
              fix: 'If students use AI',
              reason: '泛指學生用複數 "students"，也剛好搭配動詞 "use"。',
              example: 'If students use AI carefully, they can learn faster.'
            }
          ],
          upgrades: [
            {
              original: 'So don\'t ban AI.',
              shortTag: '學術語氣',
              category: '語體',
              upgraded: 'For these reasons, universities should guide AI use instead of banning it.',
              reason: '"So don\'t..." 這種祈使加縮寫的說法，對 TOEFL 學術討論來說太口語。',
              tip: 'TOEFL 發言用正式的總結句收尾："For these reasons, universities should..."'
            }
          ],
          minimalFixText:
            'I think universities should let students use AI tools because AI is very fast and can help students check grammar mistakes. Some students say AI makes people lazy. I think maybe yes, but teachers can check. If students use AI to learn English, their writing will become good. So don\'t ban AI.',
          upgradedText:
            'I believe universities should allow students to use AI tools for editing and brainstorming because they offer fast, helpful feedback on grammar mistakes. While some classmates worry that AI makes students lazy, professors can prevent cheating by asking students to submit their outlines and notes before turning in a final essay. When I use an AI tool only to check unclear sentences after writing my own draft, I learn much faster and remember my mistakes. For these reasons, universities should teach responsible AI habits instead of banning the technology altogether.',
          styleRewrites: {
            exam: {
              label: 'TOEFL 4.5 升級版',
              text:
                'I believe universities should allow students to use AI tools for editing and brainstorming because they offer fast, helpful feedback on grammar mistakes. While some classmates worry that AI makes students lazy, professors can prevent cheating by asking students to submit their outlines and notes before turning in a final essay. When I use an AI tool only to check unclear sentences after writing my own draft, I learn much faster and remember my mistakes. For these reasons, universities should teach responsible AI habits instead of banning the technology altogether.',
              highlights: [
                { phrase: 'teach responsible AI habits instead of banning the technology', note: '清楚自然的學術收尾。' }
              ]
            }
          },
          highlights: [
            { phrase: 'teach responsible AI habits instead of banning the technology', note: '清楚自然的學術收尾。' }
          ]
        }
      }
    }
  },

  // =========================================================================
  // SET 5: 自我精進日常短文「下課後的珍奶小確幸」 (9.0 / 7.5 / 5.0 out of 10)
  // =========================================================================
  {
    groupId: 'daily-boba',
    packId: 'daily-en',
    shortLabel: '日常寫作・珍奶小確幸',
    examPrompt: PROMPT_BANK['daily-en'].prompts[0].prompt,
    tiers: {
      high: {
        id: 'daily-boba-high',
        number: 13,
        tier: 'high',
        tierLabel: '高分 9.0/10',
        benchmarkGroupId: 'daily-boba',
        studentName: '日常寫作｜高分示範 (9.0/10)',
        packId: 'daily-en',
        examPrompt: PROMPT_BANK['daily-en'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'After school today, I finally checked out the new bubble tea spot everyone has been talking about with my friend Lily. The line stretched out the door, so we ended up waiting almost twenty minutes. Even though my feet were sore by the time we got our drinks, the first sip of brown sugar milk tea made the wait totally worth it. Sitting down to vent about our upcoming exam over boba took a huge weight off my mind.',
          score: 9.0,
          maxScore: 10,
          scoreReason:
            '語氣極度自然道地、畫面生動（stretched out the door / took a huge weight off my mind），完全沒有翻譯腔，讀起來就像母語高中生寫的真實日記（9.0 分）！',
          dimensions: [
            { key: 'naturalness', label: '道地自然度', score: 3.0, max: 3, note: 'check out / ended up waiting / over boba 全部都是道地母語口吻。' },
            { key: 'grammar', label: '文法正確度', score: 3.0, max: 3, note: '過去式與現在完成進行式（has been talking about）切換無懈可擊。' },
            { key: 'clarity', label: '語意清楚度', score: 1.5, max: 2, note: '敘事流暢，節奏輕快。' },
            { key: 'vocabulary', label: '用字精準度', score: 1.5, max: 2, note: 'vent / sore / totally worth it 精準又有溫度。' }
          ],
          howToImprove: [
            '這篇已經非常自然！若想讓小日記更有個人聲音，可以多補一句朋友 Lily 說的一句好笑吐槽或點了什麼甜度冰塊。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'with my friend Lily.',
              shortTag: '語序更順',
              category: '日常語氣',
              upgraded: 'together with my friend Lily (put earlier: "Lily and I finally checked out...")',
              reason: '把主詞直接寫成 Lily and I finally checked out...，就不會讓 with my friend Lily 離動詞 checked out 隔太遠！',
              tip: '母語者日常更常直接寫：Lily and I finally checked out...'
            }
          ],
          minimalFixText:
            'After school today, I finally checked out the new bubble tea spot everyone has been talking about with my friend Lily. The line stretched out the door, so we ended up waiting almost twenty minutes. Even though my feet were sore by the time we got our drinks, the first sip of brown sugar milk tea made the wait totally worth it. Sitting down to vent about our upcoming exam over boba took a huge weight off my mind.',
          upgradedText:
            'After school today, Lily and I finally checked out the new bubble tea spot everyone has been raving about. The line stretched out the door, so we ended up waiting almost twenty minutes. Even though my feet were sore by the time we got our drinks, the first sip of brown sugar milk tea made the wait totally worth it. Sitting down to vent about our upcoming exam over boba took a huge weight off my mind.',
          styleRewrites: {
            native: {
              label: '道地母語自然風',
              text:
                'After school today, Lily and I finally checked out the new bubble tea spot everyone has been raving about. The line stretched out the door, so we ended up waiting almost twenty minutes. Even though my feet were sore by the time we got our drinks, the first sip of brown sugar milk tea made the wait totally worth it. Sitting down to vent about our upcoming exam over boba took a huge weight off my mind.',
              highlights: [
                { phrase: 'raving about', note: '比 talking about 更有「大家都在狂推」的活力！' }
              ]
            }
          },
          highlights: [
            { phrase: 'took a huge weight off my mind', note: '「心裡輕鬆一大半」的溫暖母語說法。' }
          ]
        }
      },
      mid: {
        id: 'daily-boba-mid',
        number: 14,
        tier: 'mid',
        tierLabel: '中分 7.5/10',
        benchmarkGroupId: 'daily-boba',
        studentName: '日常寫作｜中分示範 (7.5/10)',
        packId: 'daily-en',
        examPrompt: PROMPT_BANK['daily-en'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'Today after school, I went to a new bubble tea shop with my friend Lily. The shop was very crowded, so we wait for twenty minutes. Although my legs were very tired, the brown sugar milk tea taste really delicious! We talked a lot about our coming exam and feel much better.',
          score: 7.5,
          maxScore: 10,
          scoreReason:
            '句子親切自然、情境畫面感很棒（7.5 分）！主要小瑕疵仍是「過去式偶爾滑回現在式」（wait / taste / feel），記得寫完日記通篇檢查一次過去式！',
          dimensions: [
            { key: 'naturalness', label: '道地自然度', score: 2.5, max: 3, note: '整體很自然，只有 legs were tired 稍微偏直譯。' },
            { key: 'grammar', label: '文法正確度', score: 2.0, max: 3, note: '過去式有 3 處漏改（wait / taste / feel）。' },
            { key: 'clarity', label: '語意清楚度', score: 1.5, max: 2, note: '意思完全清楚。' },
            { key: 'vocabulary', label: '用字精準度', score: 1.5, max: 2, note: 'coming exam 可換成 upcoming exam 更道地。' }
          ],
          howToImprove: [
            '【基本必改】描述剛發生的事記得通篇保持過去式（waited / tasted / felt）。',
            '【進階更道地】描述「站到腳痠」母語者常說 my feet were sore，比 legs were very tired 更自然！'
          ],
          issues: [
            {
              original: 'so we wait for twenty minutes',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '前面寫 The shop was very crowded，這裡的 wait 要用什麼時態？',
              fix: 'so we waited for twenty minutes',
              reason: '已經發生過的事，動詞 wait 要改過去式 waited。',
              example: 'The cafe was full, so we waited outside for ten minutes. （咖啡廳客滿，所以我們在外面等了十分鐘。）'
            },
            {
              original: 'the brown sugar milk tea taste really delicious',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '喝珍奶是剛發生的過去經驗，taste 要怎麼改？',
              fix: 'the brown sugar milk tea tasted really delicious',
              reason: '與整篇日記保持過去式一致（tasted）。',
              example: 'The homemade pasta tasted even better than I expected. （手工義大利麵比我想像中更好吃。）'
            },
            {
              original: 'feel much better',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '前面用了 talked，後面的 feel 要用什麼時態？',
              fix: 'felt much better',
              reason: 'felt 要和前面的 talked 一樣用過去式。',
              example: 'After chatting with my friend, I felt much calmer about the upcoming test. （跟朋友聊完後，面對快來的考試安心多了。）'
            }
          ],
          upgrades: [
            {
              original: 'Today after school, I went to a new bubble tea shop with my friend Lily.',
              shortTag: '母語者動詞',
              category: '道地搭配',
              upgraded: 'After school today, I checked out a new bubble tea spot with my friend Lily.',
              reason: '原句文法完全正確！母語者說「去踩點一家新開的店」超常用 check out a new spot，語氣立刻變輕快道地。',
              tip: '日常萬用：check out a new ___ spot（去踩點一家新開的……店）'
            },
            {
              original: 'Although my legs were very tired',
              shortTag: '去中式直譯',
              category: '道地搭配',
              upgraded: 'Even though my feet were sore from standing in line',
              reason: '中文講「腳很痠」翻成 legs were tired 稍微直譯；英文母語者久站會說 my feet were sore！',
              tip: '久站腳痠地道說法：my feet were sore'
            },
            {
              original: 'our coming exam',
              shortTag: '更常見的搭配',
              category: '道地搭配',
              upgraded: 'our upcoming exam',
              reason: '原句可以成立！upcoming exam 是更常見的搭配。',
              tip: '快到的考試或活動：upcoming exam / upcoming trip'
            }
          ],
          minimalFixText:
            'Today after school, I went to a new bubble tea shop with my friend Lily. The shop was very crowded, so we waited for twenty minutes. Although my legs were very tired, the brown sugar milk tea tasted really delicious! We talked a lot about our coming exam and felt much better.',
          upgradedText:
            'After school today, I checked out a new bubble tea spot with my friend Lily. The line was packed, so we ended up waiting twenty minutes. My feet were sore by the time we got our drinks, but the brown sugar milk tea was totally worth it! Chatting about our upcoming exam over boba took a huge weight off my mind.',
          styleRewrites: {
            native: {
              label: '道地母語自然風',
              text:
                'After school today, I checked out a new bubble tea spot with my friend Lily. The line was packed, so we ended up waiting twenty minutes. My feet were sore by the time we got our drinks, but the brown sugar milk tea was totally worth it! Chatting about our upcoming exam over boba took a huge weight off my mind.',
              highlights: [
                { phrase: 'was totally worth it', note: '排隊很累但「完全值得」，超自然又萬用的日常英文！' },
                { phrase: 'took a huge weight off my mind', note: '「讓我心裡輕鬆一大半」，比 felt much better 更有畫面感。' }
              ]
            }
          },
          highlights: [
            { phrase: 'was totally worth it', note: '排隊很累但「完全值得」，超自然又萬用的日常英文！' }
          ]
        }
      },
      low: {
        id: 'daily-boba-low',
        number: 15,
        tier: 'low',
        tierLabel: '低分 5.0/10',
        benchmarkGroupId: 'daily-boba',
        studentName: '日常寫作｜低分示範 (5.0/10)',
        packId: 'daily-en',
        examPrompt: PROMPT_BANK['daily-en'].prompts[0].prompt,
        createdAt: '2026-12-29 19:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText:
            'Today I and Lily go to drink bubble tea after school. Many people wait there, so we wait 20 minute. My foot is very pain, but the drink is very yummy. We talk exam and I am happy.',
          score: 5.0,
          maxScore: 10,
          scoreReason:
            '意思大家都看得懂，勇敢開口寫日記很棒（5.0 分）！重點先修正四個最常卡住初學者的地方：「我和 Lily」順序要寫 Lily and I、全部改過去式、pain 是名詞不能寫 is very pain、以及 talk about 漏介系詞。',
          dimensions: [
            { key: 'naturalness', label: '道地自然度', score: 1.5, max: 3, note: 'I and Lily / very pain 偏向中文逐字翻譯。' },
            { key: 'grammar', label: '文法正確度', score: 1.0, max: 3, note: '整篇忘了改過去式、複數 minute 漏 s、talk 缺 about。' },
            { key: 'clarity', label: '語意清楚度', score: 1.5, max: 2, note: '語意清楚不難猜。' },
            { key: 'vocabulary', label: '用字精準度', score: 1.0, max: 2, note: 'pain 要改用形容詞 sore / hurt。' }
          ],
          howToImprove: [
            '【小禮貌順序】英文裡提到「我和朋友」，習慣把朋友放前面：Lily and I（不要寫 I and Lily）。',
            '【基本必改】寫日記回憶今天發生的事，動詞統一用過去式（went / waited / talked）。',
            '【詞性注意】腳痠痛說 my feet were sore 或 my feet hurt，不說 my foot is pain。'
          ],
          issues: [
            {
              original: 'I and Lily go to drink bubble tea',
              shortTag: '順序／過去式',
              category: '代名詞順序與時態',
              hint: '① 英文習慣把別人放前面（Lily and I）；② 今天放學去過了，go 要用過去式！',
              fix: 'Lily and I went to drink bubble tea',
              reason: '英文慣例把自己放後面（Lily and I）；描述已發生的事用過去式 went。',
              example: 'Sam and I went to get iced coffee after class. （山姆和我下課後去買冰咖啡。）'
            },
            {
              original: 'Many people wait there',
              shortTag: '過去進行式',
              category: '時態不一致',
              hint: '你們到的時候，大家「正在」排隊，要用什麼時態？',
              fix: 'Many people were waiting there',
              reason: '描述過去某個時間正在進行的事，用 were + V-ing。',
              example: 'Some students were waiting outside the library. （有些學生在圖書館外面等。）'
            },
            {
              original: 'we wait 20 minute',
              shortTag: '過去式／複數',
              category: '時態與複數',
              hint: '20 分鐘大於 1，minute 要加 s，wait 要改過去式！',
              fix: 'we waited for 20 minutes',
              reason: 'wait for + 一段時間，過去式 waited，超過 1 分鐘要加複數 minutes。',
              example: 'We waited for 15 minutes in the rain. （我們在雨中等了 15 分鐘。）'
            },
            {
              original: 'My foot is very pain',
              shortTag: '詞性錯誤',
              category: '詞性誤用',
              hint: 'pain 是名詞！形容兩隻腳很痠痛怎麼寫？',
              fix: 'My feet were very sore',
              reason: '站久兩隻腳痠用複數 feet + 形容詞 sore（或動詞 hurt）。',
              example: 'My feet were sore after walking around the night market. （逛完夜市我腳好痠。）'
            },
            {
              original: 'the drink is',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '飲料是剛剛喝的，is 要改成什麼？',
              fix: 'the drink was',
              reason: '整篇日記都在寫過去的事，is 要改成 was。',
              example: 'The soup was hot and tasty. （那碗湯又熱又好喝。）'
            },
            {
              original: 'We talk exam',
              shortTag: '加 about / 過去式',
              category: '動詞搭配',
              hint: 'talk 是不及物動詞，「聊某件事」中間少了一個介系詞喔！',
              fix: 'We talked about our exam',
              reason: '「聊到某事」必須寫 talk about + 事物，且改用過去式 talked。',
              example: 'We talked about our weekend plans during lunch. （我們午餐時聊了週末計畫。）'
            },
            {
              original: 'I am happy',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '這是今天放學後的心情，am 要改成什麼？',
              fix: 'I was happy',
              reason: '和前面的過去式一致，am 要改成 was。',
              example: 'I was happy to see my old classmates. （看到老同學我很開心。）'
            }
          ],
          upgrades: [
            {
              original: 'very yummy',
              shortTag: '更有情緒',
              category: '日常表達',
              upgraded: 'totally worth it',
              reason: 'very yummy 沒有錯！說 totally worth it（超值得）更能呼應前面排隊很久、腳又痠。',
              tip: '排隊之後的好評：It was totally worth it.'
            }
          ],
          minimalFixText:
            'Today Lily and I went to drink bubble tea after school. Many people were waiting there, so we waited for 20 minutes. My feet were very sore, but the drink was very yummy. We talked about our exam and I was happy.',
          upgradedText:
            'After school today, Lily and I went to grab bubble tea at a new shop. It was super crowded, so we waited for 20 minutes. Even though my feet were really sore, the drink was totally worth it. We talked about our upcoming exam and I felt much less stressed afterward.',
          styleRewrites: {
            native: {
              label: '自然日常升級版',
              text:
                'After school today, Lily and I went to grab bubble tea at a new shop. It was super crowded, so we waited for 20 minutes. Even though my feet were really sore, the drink was totally worth it. We talked about our upcoming exam and I felt much less stressed afterward.',
              highlights: [
                { phrase: 'went to grab bubble tea', note: '母語者買飲料最常說 grab a drink / grab bubble tea！' }
              ]
            }
          },
          highlights: [
            { phrase: 'went to grab bubble tea', note: '母語者買飲料最常說 grab a drink / grab bubble tea！' }
          ]
        }
      }
    }
  },
  {
    groupId: 'eiken-group',
    packId: 'eiken-jp',
    shortLabel: '英檢 2 級・小組活動',
    examPrompt: 'TOPIC: Some people say that high school students should have more group work in class. Do you agree with this opinion? Give two reasons. POINTS: Communication / Motivation / Fairness. (Suggested length: 80–100 words.)',
    tiers: {
      high: {
        id: 'eiken-group-high',
        number: 16,
        tier: 'high',
        tierLabel: '高分 15/16',
        benchmarkGroupId: 'eiken-group',
        studentName: '日本英檢 2 級｜高分示範 (15/16)',
        packId: 'eiken-jp',
        examPrompt: 'TOPIC: Some people say that high school students should have more group work in class. Do you agree with this opinion? Give two reasons. POINTS: Communication / Motivation / Fairness. (Suggested length: 80–100 words.)',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'I agree that high school students should have more group work in class. First, group work improves communication skills. When students share ideas, they learn to explain their opinions clearly and listen to classmates who think differently. These skills will be useful at university and at work. Second, students can help each other understand difficult subjects. For example, a student who is good at math can show others how to solve a problem, and teaching it makes the student\'s own knowledge deeper. For these reasons, I think schools should include more group work in their lessons.',
          score: 15,
          maxScore: 16,
          scoreReason: '立場清楚，兩個理由都有具體說明，結尾也回到主張（15/16）。長度落在 80–100 字的建議範圍，文法沒有錯誤；用字再多一點變化就能滿分。',
          dimensions: [
            {
              key: 'content',
              label: '内容 Content',
              score: 4,
              max: 4,
              note: '兩個理由都切題，還有具體例子。'
            },
            {
              key: 'structure',
              label: '構成 Structure',
              score: 4,
              max: 4,
              note: '主張、理由、結論順序清楚。'
            },
            {
              key: 'vocabulary',
              label: '語彙 Vocabulary',
              score: 3,
              max: 4,
              note: '用字正確，但 group work 重複較多。'
            },
            {
              key: 'grammar',
              label: '文法 Grammar',
              score: 4,
              max: 4,
              note: '句子有長有短，沒有文法錯誤。'
            }
          ],
          howToImprove: [
            '把重複的 group work 換成 working together 或 these activities。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'makes the student\'s own knowledge deeper',
              shortTag: '更精簡',
              category: '進階說法',
              upgraded: 'deepens the student\'s own knowledge',
              reason: '原句正確！make... deeper 可以用一個動詞 deepen 說完，句子更俐落。',
              tip: 'make ... deeper → deepen'
            },
            {
              original: 'These skills will be useful at university and at work.',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'These skills will serve them well at university and at work.',
              reason: '原句正確！serve them well 表示「以後很有幫助」，比 useful 更有變化。',
              tip: 'serve someone well'
            }
          ],
          minimalFixText: 'I agree that high school students should have more group work in class. First, group work improves communication skills. When students share ideas, they learn to explain their opinions clearly and listen to classmates who think differently. These skills will be useful at university and at work. Second, students can help each other understand difficult subjects. For example, a student who is good at math can show others how to solve a problem, and teaching it makes the student\'s own knowledge deeper. For these reasons, I think schools should include more group work in their lessons.',
          upgradedText: 'I agree that high school students should have more group work in class. First, group work improves communication skills. When students share ideas, they learn to explain their opinions clearly and listen to classmates who think differently. These skills will serve them well at university and at work. Second, students can help each other understand difficult subjects. For example, a student who is good at math can show others how to solve a problem, and teaching it deepens the student\'s own knowledge. For these reasons, I think schools should include more group work in their lessons.'
        }
      },
      mid: {
        id: 'eiken-group-mid',
        number: 17,
        tier: 'mid',
        tierLabel: '中分 11/16',
        benchmarkGroupId: 'eiken-group',
        studentName: '日本英檢 2 級｜中分示範 (11/16)',
        packId: 'eiken-jp',
        examPrompt: 'TOPIC: Some people say that high school students should have more group work in class. Do you agree with this opinion? Give two reasons. POINTS: Communication / Motivation / Fairness. (Suggested length: 80–100 words.)',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'I agree with this opinion. I have two reasons. First, students can improve their communication skill. In group work, they have to talk with their classmates and listen to different ideas. It is useful for their future job. Second, group work is more fun than just listen to the teacher. If students enjoy the class, they will study harder. For example, when I made a poster with my group last year, I could remembered the topic very well. That is why I think high school students should have more group work.',
          score: 11,
          maxScore: 16,
          scoreReason: '有立場、兩個理由和自己的例子，內容完整（11/16）。扣分在三處基本文法：skill 漏複數、than 後面的動詞形式，以及 could 後面用了過去式。',
          dimensions: [
            {
              key: 'content',
              label: '内容 Content',
              score: 3,
              max: 4,
              note: '兩個理由都切題，第一個理由可以說得更具體。'
            },
            {
              key: 'structure',
              label: '構成 Structure',
              score: 3,
              max: 4,
              note: 'First、Second、That is why 帶出清楚的順序。'
            },
            {
              key: 'vocabulary',
              label: '語彙 Vocabulary',
              score: 3,
              max: 4,
              note: '用字正確，但偏基礎。'
            },
            {
              key: 'grammar',
              label: '文法 Grammar',
              score: 2,
              max: 4,
              note: '有三處基本文法錯誤，但不影響理解。'
            }
          ],
          howToImprove: [
            '寫完檢查三件事：可數名詞的複數、than 後面的動詞、could 後面的原形。',
            '第一個理由補一句例子，內容分會更高。'
          ],
          issues: [
            {
              original: 'improve their communication skill.',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '這個名詞可以數，泛指或不只一個時要用什麼形式？',
              fix: 'improve their communication skills.',
              reason: '可數名詞泛指或超過一個時，要用複數。',
              example: 'Club activities improve our social skills.'
            },
            {
              original: 'than just listen to the teacher',
              shortTag: '改 V-ing',
              category: '動名詞',
              hint: '這裡的動作要當名詞用，動詞該怎麼改？',
              fix: 'than just listening to the teacher',
              reason: '把動作當名詞用（當主詞、放在 than 後面，或接在 The most difficult thing was 後面）時，用 V-ing。',
              example: 'Cooking together is more fun than eating alone.'
            },
            {
              original: 'I could remembered the topic',
              shortTag: 'could + 原形',
              category: '助動詞用法',
              hint: 'could 後面的動詞要用什麼形式？',
              fix: 'I could remember the topic',
              reason: 'can、could、will 等助動詞後面一律接原形動詞。',
              example: 'I could answer every question on the test.'
            }
          ],
          upgrades: [
            {
              original: 'I agree with this opinion. I have two reasons.',
              shortTag: '開頭更俐落',
              category: '進階說法',
              upgraded: 'I agree with this opinion for two reasons.',
              reason: '原句正確！兩個短句可以合成一句，省下字數寫理由。',
              tip: 'I agree ... for two reasons.'
            },
            {
              original: 'It is useful for their future job.',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'This experience will help them in their future careers.',
              reason: '原句正確！寫出 This experience，讀者更清楚你指的是什麼。',
              tip: 'help someone in their future career'
            }
          ],
          minimalFixText: 'I agree with this opinion. I have two reasons. First, students can improve their communication skills. In group work, they have to talk with their classmates and listen to different ideas. It is useful for their future job. Second, group work is more fun than just listening to the teacher. If students enjoy the class, they will study harder. For example, when I made a poster with my group last year, I could remember the topic very well. That is why I think high school students should have more group work.',
          upgradedText: 'I agree with this opinion for two reasons. First, students can improve their communication skills. In group work, they have to talk with their classmates and listen to different ideas. This experience will help them in their future careers. Second, group work is more fun than just listening to the teacher. If students enjoy the class, they will study harder. For example, when I made a poster with my group last year, I could remember the topic very well. That is why I think high school students should have more group work.'
        }
      },
      low: {
        id: 'eiken-group-low',
        number: 18,
        tier: 'low',
        tierLabel: '低分 7/16',
        benchmarkGroupId: 'eiken-group',
        studentName: '日本英檢 2 級｜低分示範 (7/16)',
        packId: 'eiken-jp',
        examPrompt: 'TOPIC: Some people say that high school students should have more group work in class. Do you agree with this opinion? Give two reasons. POINTS: Communication / Motivation / Fairness. (Suggested length: 80–100 words.)',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'I agree. Because group work is good. First, student can talk with friend. It is fun and they don\'t sleepy. Second, they can teach each other. My friend is good at English, so he teach me English. I am understand English now. But some student don\'t work, it is not fair. So I think group work is good.',
          score: 7,
          maxScore: 16,
          scoreReason: '看得出贊成，也有兩個理由（7/16）。不過長度離建議的 80 字還差一段，最後又提到不公平，立場變得模糊。先把複數、三單 -s 和 be 動詞修好，分數就會上來。',
          dimensions: [
            {
              key: 'content',
              label: '内容 Content',
              score: 2,
              max: 4,
              note: '有兩個理由，但說明太短。'
            },
            {
              key: 'structure',
              label: '構成 Structure',
              score: 2,
              max: 4,
              note: '有 First、Second，但結尾前的反面意見打亂了順序。'
            },
            {
              key: 'vocabulary',
              label: '語彙 Vocabulary',
              score: 2,
              max: 4,
              note: 'good、fun 等基礎字重複。'
            },
            {
              key: 'grammar',
              label: '文法 Grammar',
              score: 1,
              max: 4,
              note: '複數、be 動詞和三單 -s 都常出錯。'
            }
          ],
          howToImprove: [
            '每個理由後面加一句 For example, ...，就能接近 80 字。',
            '只寫支持自己立場的理由；反面意見可以先不寫。'
          ],
          issues: [
            {
              original: 'I agree. Because group work is good.',
              shortTag: '不完整句',
              category: '不完整句',
              hint: 'Because 帶出的子句可以自己當一個句子嗎？',
              fix: 'I agree because group work is good.',
              reason: 'because 子句不能單獨成句，要接在主要子句後面。',
              example: 'I like this club because the members are kind.'
            },
            {
              original: 'student can talk with friend',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '這個名詞可以數，泛指或不只一個時要用什麼形式？',
              fix: 'students can talk with friends',
              reason: '可數名詞泛指或超過一個時，要用複數。',
              example: 'Students can practice with classmates.'
            },
            {
              original: 'they don\'t sleepy',
              shortTag: '漏 be 動詞',
              category: '句構缺動詞',
              hint: '這個字是形容詞，前面少了哪個動詞？',
              fix: 'they aren\'t sleepy',
              reason: '形容詞（sleepy、scared）前面要有 be 動詞；否定用 aren\'t，不是 don\'t。',
              example: 'We aren\'t tired after a good night\'s sleep.'
            },
            {
              original: 'so he teach me English',
              shortTag: '第三人稱 -s',
              category: '主詞動詞一致',
              hint: '主詞是單數還是複數？動詞要跟著改。',
              fix: 'so he teaches me English',
              reason: '現在式的單數主詞要搭配加 -s 的動詞（be 動詞用 is，do 用 does，have 用 has）；nobody 和 the number of... 也算單數。',
              example: 'My sister teaches me math on Sundays.'
            },
            {
              original: 'I am understand English now',
              shortTag: '動詞重複',
              category: '多餘的 be 動詞',
              hint: '句子裡已經有一般動詞了，還需要 be 動詞嗎？',
              fix: 'I understand English now',
              reason: '一般動詞（understand、go）前面不用再加 am、is、are。',
              example: 'I understand the rules of this game.'
            },
            {
              original: 'But some student don\'t work, it is not fair',
              shortTag: '加複數／逗號拼接',
              category: '名詞單複數與冠詞',
              hint: '這個名詞可以數，泛指或不只一個時要用什麼形式？',
              fix: 'But some students don\'t work, and it is not fair',
              reason: '可數名詞泛指或超過一個時，要用複數。兩個完整句子不能只用逗號連接，要加 and 等連接詞、改用分號，或把其中一句改短。',
              example: 'Some members come late, and it causes problems.'
            }
          ],
          upgrades: [
            {
              original: 'So I think group work is good.',
              shortTag: '收尾更有力',
              category: '進階說法',
              upgraded: 'For these reasons, I think schools should have more group work.',
              reason: '原句正確！結尾直接回答題目問的「該不該增加」，主張更清楚。',
              tip: 'For these reasons, I think ...'
            }
          ],
          minimalFixText: 'I agree because group work is good. First, students can talk with friends. It is fun and they aren\'t sleepy. Second, they can teach each other. My friend is good at English, so he teaches me English. I understand English now. But some students don\'t work, and it is not fair. So I think group work is good.',
          upgradedText: 'I agree because group work is good. First, students can talk with friends. It is fun and they aren\'t sleepy. Second, they can teach each other. My friend is good at English, so he teaches me English. I understand English now. But some students don\'t work, and it is not fair. For these reasons, I think schools should have more group work.'
        }
      }
    }
  },
  {
    groupId: 'ielts1-commute',
    packId: 'ielts-t1',
    shortLabel: 'IELTS Task 1・通勤方式',
    examPrompt: 'The table shows the percentage of commuters using four types of transport in the town of Greenford in 2005 and 2025. Car: 52% → 35%. Bus: 24% → 22%. Train: 14% → 25%. Bicycle: 10% → 18%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)',
    tiers: {
      high: {
        id: 'ielts1-commute-high',
        number: 19,
        tier: 'high',
        tierLabel: '高分 Band 8.0',
        benchmarkGroupId: 'ielts1-commute',
        studentName: 'IELTS Task 1 範例｜高分示範 (Band 8.0)',
        packId: 'ielts-t1',
        examPrompt: 'The table shows the percentage of commuters using four types of transport in the town of Greenford in 2005 and 2025. Car: 52% → 35%. Bus: 24% → 22%. Train: 14% → 25%. Bicycle: 10% → 18%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'The table compares how commuters in Greenford travelled to work in 2005 and 2025, showing the proportions who used cars, buses, trains and bicycles.\n\nOverall, driving lost considerable ground over the two decades, although the car remained the most common choice. Trains and bicycles, by contrast, both became noticeably more popular, while bus use hardly changed.\n\nIn 2005, just over half of all commuters (52%) drove to work. This was more than double the figure for the bus, which ranked second at 24%. Trains and bicycles were used far less, at 14% and 10% respectively.\n\nBy 2025, the share of drivers had fallen by 17 percentage points to 35%. The most striking growth was in rail travel, which climbed to 25% and overtook the bus as the second most popular option. Cycling also rose sharply, from 10% to 18%, narrowing the gap with bus travel to only four percentage points. The proportion of bus passengers, meanwhile, slipped by just two points to 22%.',
          score: 8,
          maxScore: 9,
          scoreReason: '有清楚的 Overview，數據正確，也比較了排名和差距（Band 8.0）。沒有猜測原因，用字精準；再增加一點句型變化就能往上。',
          dimensions: [
            {
              key: 'ta',
              label: 'Task Achievement',
              score: 8,
              max: 9,
              note: 'Overview 抓到三個主要特徵，數據全部正確。'
            },
            {
              key: 'cc',
              label: 'Coherence & Cohesion',
              score: 8,
              max: 9,
              note: '先寫 2005，再寫 2025，比較容易讀懂。'
            },
            {
              key: 'lr',
              label: 'Lexical Resource',
              score: 8,
              max: 9,
              note: 'lost ground、overtook、respectively 用得準確。'
            },
            {
              key: 'gra',
              label: 'Grammatical Range & Accuracy',
              score: 8,
              max: 9,
              note: '時態和子句都穩定，沒有錯誤。'
            }
          ],
          howToImprove: [
            '試著用分詞片語或倍數說法，讓數據句更有變化。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'Cycling also rose sharply, from 10% to 18%',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'Cycling nearly doubled, from 10% to 18%',
              reason: '原句正確！nearly doubled 直接說出變化幅度，比 rose sharply 更精準。',
              tip: 'nearly double / more than halve'
            },
            {
              original: 'The most striking growth was in rail travel, which climbed to 25% and overtook the bus',
              shortTag: '更精簡',
              category: '進階說法',
              upgraded: 'Rail travel saw the most striking growth, climbing to 25% and overtaking the bus',
              reason: '原句正確！用分詞片語把變化接在後面，句型更有變化。',
              tip: 'X saw the most striking growth, climbing to ...'
            }
          ],
          minimalFixText: 'The table compares how commuters in Greenford travelled to work in 2005 and 2025, showing the proportions who used cars, buses, trains and bicycles.\n\nOverall, driving lost considerable ground over the two decades, although the car remained the most common choice. Trains and bicycles, by contrast, both became noticeably more popular, while bus use hardly changed.\n\nIn 2005, just over half of all commuters (52%) drove to work. This was more than double the figure for the bus, which ranked second at 24%. Trains and bicycles were used far less, at 14% and 10% respectively.\n\nBy 2025, the share of drivers had fallen by 17 percentage points to 35%. The most striking growth was in rail travel, which climbed to 25% and overtook the bus as the second most popular option. Cycling also rose sharply, from 10% to 18%, narrowing the gap with bus travel to only four percentage points. The proportion of bus passengers, meanwhile, slipped by just two points to 22%.',
          upgradedText: 'The table compares how commuters in Greenford travelled to work in 2005 and 2025, showing the proportions who used cars, buses, trains and bicycles.\n\nOverall, driving lost considerable ground over the two decades, although the car remained the most common choice. Trains and bicycles, by contrast, both became noticeably more popular, while bus use hardly changed.\n\nIn 2005, just over half of all commuters (52%) drove to work. This was more than double the figure for the bus, which ranked second at 24%. Trains and bicycles were used far less, at 14% and 10% respectively.\n\nBy 2025, the share of drivers had fallen by 17 percentage points to 35%. Rail travel saw the most striking growth, climbing to 25% and overtaking the bus as the second most popular option. Cycling nearly doubled, from 10% to 18%, narrowing the gap with bus travel to only four percentage points. The proportion of bus passengers, meanwhile, slipped by just two points to 22%.'
        }
      },
      mid: {
        id: 'ielts1-commute-mid',
        number: 20,
        tier: 'mid',
        tierLabel: '中分 Band 6.0',
        benchmarkGroupId: 'ielts1-commute',
        studentName: 'IELTS Task 1 範例｜中分示範 (Band 6.0)',
        packId: 'ielts-t1',
        examPrompt: 'The table shows the percentage of commuters using four types of transport in the town of Greenford in 2005 and 2025. Car: 52% → 35%. Bus: 24% → 22%. Train: 14% → 25%. Bicycle: 10% → 18%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'The table shows the percentage of people who used four kinds of transport to go to work in Greenford in 2005 and 2025.\n\nOverall, fewer people used cars in 2025, but more people used trains and bicycles. The car was the most popular transport in both years.\n\nIn 2005, 52% of commuters travelled by car. This means that more than half of the people drove to work. The bus was in second place with 24%, and the train was in third place with 14%. The bicycle was the lowest figure, which were 10%.\n\nIn 2025, the percentage of car users decreased to 35%. The train increased from 14% to 25%, so it became more popular than the bus. The number of people who cycled also increase to 18%. The bus did not change very much, because it only fell by 2%. In general, the biggest change was the car, which dropped 17%, and the second biggest change was the train, which rise by 11%.',
          score: 6,
          maxScore: 9,
          scoreReason: '有 Overview，也寫到主要數據，達到 150 字（Band 6.0）。要再往上，得分清楚「百分比」和「百分點」，修好幾處動詞，並把重複的 The bus was、The train was 換個寫法。',
          dimensions: [
            {
              key: 'ta',
              label: 'Task Achievement',
              score: 6,
              max: 9,
              note: '主要特徵都有寫到，但差距的單位不正確。'
            },
            {
              key: 'cc',
              label: 'Coherence & Cohesion',
              score: 6,
              max: 9,
              note: '分段清楚，句子開頭較重複。'
            },
            {
              key: 'lr',
              label: 'Lexical Resource',
              score: 6,
              max: 9,
              note: 'increase、popular 重複，趨勢用字可以更多樣。'
            },
            {
              key: 'gra',
              label: 'Grammatical Range & Accuracy',
              score: 6,
              max: 9,
              note: '有幾處動詞時態和單複數錯誤，但不影響理解。'
            }
          ],
          howToImprove: [
            '兩個百分比相減時，寫 percentage points。',
            '準備三個趨勢動詞輪流用，例如 rise、climb、overtake。'
          ],
          issues: [
            {
              original: 'which were 10%',
              shortTag: '單數用 was',
              category: '主詞動詞一致',
              hint: 'which 指的是 figure，單數還是複數？',
              fix: 'which was 10%',
              reason: 'which 指單數的 figure，過去式的 be 動詞用 was。',
              example: 'The lowest figure was 5%.'
            },
            {
              original: 'The number of people who cycled also increase to 18%',
              shortTag: '比例不是人數／改過去式',
              category: '數據精確度',
              hint: '18% 是人數還是比例？',
              fix: 'The percentage of people who cycled also increased to 18%',
              reason: '資料給的是百分比，要說 the percentage of，不能說 the number of。描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'The percentage of people who walked increased to 12%.'
            },
            {
              original: 'it only fell by 2%',
              shortTag: '百分點',
              category: '數據精確度',
              hint: '從 24% 變成 22%，減少的是 2% 還是 2 個百分點？',
              fix: 'it only fell by 2 percentage points',
              reason: '兩個百分比相減，差距要說 percentage points；說 fell by 2% 會變成另一個意思。',
              example: 'Bus use fell by 3 percentage points, from 20% to 17%.'
            },
            {
              original: 'which dropped 17%',
              shortTag: '百分點',
              category: '數據精確度',
              hint: '從 24% 變成 22%，減少的是 2% 還是 2 個百分點？',
              fix: 'which dropped 17 percentage points',
              reason: '兩個百分比相減，差距要說 percentage points；說 fell by 2% 會變成另一個意思。',
              example: 'The figure dropped 10 percentage points, from 40% to 30%.'
            },
            {
              original: 'which rise by 11%',
              shortTag: '改過去式／百分點',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'which rose by 11 percentage points',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。兩個百分比相減，差距要說 percentage points；說 fell by 2% 會變成另一個意思。',
              example: 'Train use rose by 5 percentage points.'
            }
          ],
          upgrades: [
            {
              original: 'The train increased from 14% to 25%, so it became more popular than the bus.',
              shortTag: '更精簡',
              category: '進階說法',
              upgraded: 'Train use rose from 14% to 25%, overtaking the bus.',
              reason: '原句正確！用 overtaking 一個字就能說出「超過」，更精簡。',
              tip: 'overtake + noun'
            },
            {
              original: 'The bus did not change very much',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'Bus use remained fairly stable',
              reason: '原句正確！remained fairly stable 是描述數據變化很小的常用說法。',
              tip: 'remain fairly stable'
            }
          ],
          minimalFixText: 'The table shows the percentage of people who used four kinds of transport to go to work in Greenford in 2005 and 2025.\n\nOverall, fewer people used cars in 2025, but more people used trains and bicycles. The car was the most popular transport in both years.\n\nIn 2005, 52% of commuters travelled by car. This means that more than half of the people drove to work. The bus was in second place with 24%, and the train was in third place with 14%. The bicycle was the lowest figure, which was 10%.\n\nIn 2025, the percentage of car users decreased to 35%. The train increased from 14% to 25%, so it became more popular than the bus. The percentage of people who cycled also increased to 18%. The bus did not change very much, because it only fell by 2 percentage points. In general, the biggest change was the car, which dropped 17 percentage points, and the second biggest change was the train, which rose by 11 percentage points.',
          upgradedText: 'The table shows the percentage of people who used four kinds of transport to go to work in Greenford in 2005 and 2025.\n\nOverall, fewer people used cars in 2025, but more people used trains and bicycles. The car was the most popular transport in both years.\n\nIn 2005, 52% of commuters travelled by car. This means that more than half of the people drove to work. The bus was in second place with 24%, and the train was in third place with 14%. The bicycle was the lowest figure, which was 10%.\n\nIn 2025, the percentage of car users decreased to 35%. Train use rose from 14% to 25%, overtaking the bus. The percentage of people who cycled also increased to 18%. Bus use remained fairly stable, because it only fell by 2 percentage points. In general, the biggest change was the car, which dropped 17 percentage points, and the second biggest change was the train, which rose by 11 percentage points.'
        }
      },
      low: {
        id: 'ielts1-commute-low',
        number: 21,
        tier: 'low',
        tierLabel: '低分 Band 4.5',
        benchmarkGroupId: 'ielts1-commute',
        studentName: 'IELTS Task 1 範例｜低分示範 (Band 4.5)',
        packId: 'ielts-t1',
        examPrompt: 'The table shows the percentage of commuters using four types of transport in the town of Greenford in 2005 and 2025. Car: 52% → 35%. Bus: 24% → 22%. Train: 14% → 25%. Bicycle: 10% → 18%. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. (Write at least 150 words.)',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'The table show four transport in Greenford. In 2005 many people use car, it is 52%. Bus is 24% and train is 14% and bicycle is 10%.\n\nIn 2025 car is 35%. It is go down. I think this is because the oil is expensive. Train is 25% and bicycle is 18%, they are go up. Bus is 22%.\n\nSo car is the most popular in two years.',
          score: 4.5,
          maxScore: 9,
          scoreReason: '所有數字都有寫到而且正確，但沒有清楚的 Overview，字數也只有要求的一半左右（Band 4.5）。先補一句整體趨勢，再把過去的資料都改成過去式。',
          dimensions: [
            {
              key: 'ta',
              label: 'Task Achievement',
              score: 4,
              max: 9,
              note: '數據正確，但沒有 Overview，還加了自己的猜測。'
            },
            {
              key: 'cc',
              label: 'Coherence & Cohesion',
              score: 4,
              max: 9,
              note: '多半是把數字逐一列出，少了比較。'
            },
            {
              key: 'lr',
              label: 'Lexical Resource',
              score: 5,
              max: 9,
              note: '用字簡單但看得懂。'
            },
            {
              key: 'gra',
              label: 'Grammatical Range & Accuracy',
              score: 4,
              max: 9,
              note: '時態、冠詞和動詞形式都常出錯。'
            }
          ],
          howToImprove: [
            '第二段先寫 Overall, ...，用一句話說出誰增加、誰減少。',
            '刪掉 I think 和原因，改寫數據之間的比較。'
          ],
          issues: [
            {
              original: 'The table show four transport',
              shortTag: '第三人稱 -s／types of',
              category: '主詞動詞一致',
              hint: '主詞是單數還是複數？動詞要跟著改。',
              fix: 'The table shows four types of transport',
              reason: '現在式的單數主詞要搭配加 -s 的動詞（be 動詞用 is，do 用 does，have 用 has）；nobody 和 the number of... 也算單數。transport 是不可數名詞，前面要加 types of 才能搭配數字。',
              example: 'The chart shows three types of energy.'
            },
            {
              original: 'many people use car, it is 52%',
              shortTag: '改過去式／加複數／逗號拼接',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'many people used cars, at 52%',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。可數名詞泛指或超過一個時，要用複數。兩個完整句子不能只用逗號連接，要加 and 等連接詞、改用分號，或把其中一句改短。',
              example: 'Most people used buses, at 60%.'
            },
            {
              original: 'Bus is 24% and train is 14% and bicycle is 10%',
              shortTag: '改過去式／漏冠詞',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'The bus was at 24%, the train was at 14% and the bicycle was at 10%',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。',
              example: 'The bus was at 30% in 2010.'
            },
            {
              original: 'In 2025 car is 35%. It is go down.',
              shortTag: '改過去式／漏冠詞／動詞重複',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'In 2025, the car was at 35%. It went down.',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。一般動詞（understand、go）前面不用再加 am、is、are。',
              example: 'The figure for the car went down.'
            },
            {
              original: 'Train is 25% and bicycle is 18%, they are go up. Bus is 22%.',
              shortTag: '改過去式／漏冠詞／逗號拼接／動詞重複',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'The train was at 25% and the bicycle was at 18%; both went up. The bus was at 22%.',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。兩個完整句子不能只用逗號連接，要加 and 等連接詞、改用分號，或把其中一句改短。一般動詞（understand、go）前面不用再加 am、is、are。',
              example: 'The train and the bicycle both went up.'
            },
            {
              original: 'So car is the most popular in two years',
              shortTag: '改過去式／漏冠詞／both years',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'So the car was the most popular in both years',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。in two years 是「兩年後」；「兩個年份都」要說 in both years。',
              example: 'The bus was the least popular in both years.'
            }
          ],
          upgrades: [
            {
              original: 'I think this is because the oil is expensive.',
              shortTag: '用數據取代猜測',
              category: '進階說法',
              upgraded: 'This was the largest change in the table, a fall of 17 percentage points.',
              reason: '這句文法沒有錯，但 Task 1 只要求描述資料，不能猜原因。換成比較數據，分數會更高。',
              tip: 'This was the largest change, a fall of ...'
            }
          ],
          minimalFixText: 'The table shows four types of transport in Greenford. In 2005 many people used cars, at 52%. The bus was at 24%, the train was at 14% and the bicycle was at 10%.\n\nIn 2025, the car was at 35%. It went down. I think this is because the oil is expensive. The train was at 25% and the bicycle was at 18%; both went up. The bus was at 22%.\n\nSo the car was the most popular in both years.',
          upgradedText: 'The table shows four types of transport in Greenford. In 2005 many people used cars, at 52%. The bus was at 24%, the train was at 14% and the bicycle was at 10%.\n\nIn 2025, the car was at 35%. It went down. This was the largest change in the table, a fall of 17 percentage points. The train was at 25% and the bicycle was at 18%; both went up. The bus was at 22%.\n\nSo the car was the most popular in both years.'
        }
      }
    }
  },
  {
    groupId: 'gre-library',
    packId: 'gre-en',
    shortLabel: 'GRE・圖書館的價值',
    examPrompt: 'Claim: Cities should judge the success of a public library mainly by how many people visit it. Discuss the extent to which you agree or disagree with the claim, and address the strongest reasons or examples that could be used to challenge your position.',
    tiers: {
      high: {
        id: 'gre-library-high',
        number: 22,
        tier: 'high',
        tierLabel: '高分 5.5/6',
        benchmarkGroupId: 'gre-library',
        studentName: 'GRE 範例｜高分示範 (5.5/6)',
        packId: 'gre-en',
        examPrompt: 'Claim: Cities should judge the success of a public library mainly by how many people visit it. Discuss the extent to which you agree or disagree with the claim, and address the strongest reasons or examples that could be used to challenge your position.',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'Visitor numbers are attractive to city officials because they are easy to collect and easy to explain. A library that nobody enters is clearly failing, and a busy one is probably doing something right. Yet treating attendance as the main measure of success confuses activity with value. Visitor counts belong in any evaluation, but only as a starting point.\n\nThe strongest problem with the claim is that a visit tells us nothing about what the visitor gained. Consider two branches. One draws crowds by offering free wireless internet and comfortable seats; the other helps forty unemployed adults a month write applications and learn basic computer skills. The first will win any contest of numbers, but the second may change more lives. If funding follows the door counter, managers will sensibly copy the first branch and cut the programs that matter most to people with few alternatives.\n\nAttendance also hides work that happens outside the building. Many libraries now lend electronic books, answer questions online and deliver materials to elderly residents. A city that counts only people walking through the door could record these improvements as a decline.\n\nSupporters of the claim could reply that softer measures are open to abuse. Any director can describe a nearly empty branch as meaningful to the community, whereas a visitor count is difficult to argue with. This objection has force, and it explains why attendance should never be ignored. A sharp fall in visits ought to prompt hard questions. However, the answer to vague claims is better evidence, not a single number. Cities can track course completion, loans across all formats and regular surveys of residents, including those who never visit.\n\nIn short, attendance can reveal whether a library is reaching people, but not whether it is serving them well. Officials who keep that distinction in mind will use visitor numbers to begin a conversation about success rather than to end it.',
          score: 5.5,
          maxScore: 6,
          scoreReason: '立場細膩：承認到館人數有用，但說明它不該是主要標準（5.5/6）。兩間分館的對比很有說服力，也認真回應了反方。用字再精準一點就有機會滿分。',
          dimensions: [
            {
              key: 'insight',
              label: '批判思考與立場深度',
              score: 5.5,
              max: 6,
              note: '分清楚「有人來」和「有幫助」，見解有深度。'
            },
            {
              key: 'reasoning',
              label: '推論嚴密性與具體例證',
              score: 5.5,
              max: 6,
              note: '例子具體，也推到了經費分配的後果。'
            },
            {
              key: 'organization',
              label: '長篇論證結構與讓步段',
              score: 5.5,
              max: 6,
              note: '反方意見和回應放在一起，銜接自然。'
            },
            {
              key: 'language',
              label: '學術英文駕馭度',
              score: 5.5,
              max: 6,
              note: '用字精準，長短句交錯，沒有錯誤。'
            }
          ],
          howToImprove: [
            '可以補一個界線：在什麼情況下，到館人數反而是合理的主要標準？'
          ],
          issues: [],
          upgrades: [
            {
              original: 'The strongest problem with the claim is that',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'The most serious flaw in the claim is that',
              reason: '原句正確！批評論點時，serious flaw 是更精準的搭配。',
              tip: 'a serious flaw in the argument'
            },
            {
              original: 'Attendance also hides work that happens outside the building.',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'Attendance figures also obscure work done beyond the building itself.',
              reason: '原句正確！主詞寫成 Attendance figures，再用 obscure，學術語氣更明確。',
              tip: 'figures obscure ...'
            }
          ],
          minimalFixText: 'Visitor numbers are attractive to city officials because they are easy to collect and easy to explain. A library that nobody enters is clearly failing, and a busy one is probably doing something right. Yet treating attendance as the main measure of success confuses activity with value. Visitor counts belong in any evaluation, but only as a starting point.\n\nThe strongest problem with the claim is that a visit tells us nothing about what the visitor gained. Consider two branches. One draws crowds by offering free wireless internet and comfortable seats; the other helps forty unemployed adults a month write applications and learn basic computer skills. The first will win any contest of numbers, but the second may change more lives. If funding follows the door counter, managers will sensibly copy the first branch and cut the programs that matter most to people with few alternatives.\n\nAttendance also hides work that happens outside the building. Many libraries now lend electronic books, answer questions online and deliver materials to elderly residents. A city that counts only people walking through the door could record these improvements as a decline.\n\nSupporters of the claim could reply that softer measures are open to abuse. Any director can describe a nearly empty branch as meaningful to the community, whereas a visitor count is difficult to argue with. This objection has force, and it explains why attendance should never be ignored. A sharp fall in visits ought to prompt hard questions. However, the answer to vague claims is better evidence, not a single number. Cities can track course completion, loans across all formats and regular surveys of residents, including those who never visit.\n\nIn short, attendance can reveal whether a library is reaching people, but not whether it is serving them well. Officials who keep that distinction in mind will use visitor numbers to begin a conversation about success rather than to end it.',
          upgradedText: 'Visitor numbers are attractive to city officials because they are easy to collect and easy to explain. A library that nobody enters is clearly failing, and a busy one is probably doing something right. Yet treating attendance as the main measure of success confuses activity with value. Visitor counts belong in any evaluation, but only as a starting point.\n\nThe most serious flaw in the claim is that a visit tells us nothing about what the visitor gained. Consider two branches. One draws crowds by offering free wireless internet and comfortable seats; the other helps forty unemployed adults a month write applications and learn basic computer skills. The first will win any contest of numbers, but the second may change more lives. If funding follows the door counter, managers will sensibly copy the first branch and cut the programs that matter most to people with few alternatives.\n\nAttendance figures also obscure work done beyond the building itself. Many libraries now lend electronic books, answer questions online and deliver materials to elderly residents. A city that counts only people walking through the door could record these improvements as a decline.\n\nSupporters of the claim could reply that softer measures are open to abuse. Any director can describe a nearly empty branch as meaningful to the community, whereas a visitor count is difficult to argue with. This objection has force, and it explains why attendance should never be ignored. A sharp fall in visits ought to prompt hard questions. However, the answer to vague claims is better evidence, not a single number. Cities can track course completion, loans across all formats and regular surveys of residents, including those who never visit.\n\nIn short, attendance can reveal whether a library is reaching people, but not whether it is serving them well. Officials who keep that distinction in mind will use visitor numbers to begin a conversation about success rather than to end it.'
        }
      },
      mid: {
        id: 'gre-library-mid',
        number: 23,
        tier: 'mid',
        tierLabel: '中分 4/6',
        benchmarkGroupId: 'gre-library',
        studentName: 'GRE 範例｜中分示範 (4/6)',
        packId: 'gre-en',
        examPrompt: 'Claim: Cities should judge the success of a public library mainly by how many people visit it. Discuss the extent to which you agree or disagree with the claim, and address the strongest reasons or examples that could be used to challenge your position.',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'Public libraries cost money, so cities need a way to know if they are successful. Some people think the number of visitors is the best way to judge them. I partly agree with this claim because visitor numbers are useful, but I believe they should not be the main standard.\n\nFirst, visitor numbers are simple and clear. If a library has many visitors, it means that people in the city know about it and want to use it. For example, the library in my town added a study room for students, and the number of visitors increased quickly. This shows that the library gave people something they needed.\n\nHowever, the number of visitors do not show the quality of the service. Some people go to the library only to sleep or use the free air conditioning. On the other hand, a small library may have less visitors, but it can help children to improve their reading. This kind of result is more important than a big number.\n\nSome people may say that quality is difficult to measure. This is true, but cities can ask residents to answer a survey or count how many people join the classes. These informations are not perfect, but it gives a better picture.\n\nIn conclusion, cities should look at visitor numbers, but they should also consider what people learn from the library. A good library is not only a busy place but also a place that helps people.',
          score: 4,
          maxScore: 6,
          scoreReason: '立場清楚，也提到反方並回應，是穩健的 4.0/6。例子合理但停在表面；把其中一個例子再往下分析一層，並修好三處文法，就能往 5 分走。',
          dimensions: [
            {
              key: 'insight',
              label: '批判思考與立場深度',
              score: 4,
              max: 6,
              note: '有部分同意的立場，但理由較常見。'
            },
            {
              key: 'reasoning',
              label: '推論嚴密性與具體例證',
              score: 4,
              max: 6,
              note: '有例子，但沒有說明為什麼能證明論點。'
            },
            {
              key: 'organization',
              label: '長篇論證結構與讓步段',
              score: 4,
              max: 6,
              note: '五段分工清楚，有反方段落。'
            },
            {
              key: 'language',
              label: '學術英文駕馭度',
              score: 3.5,
              max: 6,
              note: '大致清楚，有三處基本文法錯誤。'
            }
          ],
          howToImprove: [
            '選一個例子，多寫兩句「所以這代表……」，把推論寫完整。',
            '檢查 the number of 搭配單數動詞，information 不加 -s。'
          ],
          issues: [
            {
              original: 'the number of visitors do not show',
              shortTag: '第三人稱 -s',
              category: '主詞動詞一致',
              hint: '主詞是單數還是複數？動詞要跟著改。',
              fix: 'the number of visitors does not show',
              reason: '現在式的單數主詞要搭配加 -s 的動詞（be 動詞用 is，do 用 does，have 用 has）；nobody 和 the number of... 也算單數。',
              example: 'The number of loans does not tell the whole story.'
            },
            {
              original: 'may have less visitors',
              shortTag: '可數用 fewer',
              category: '可數名詞修飾',
              hint: 'visitors 可以數，「比較少」要用 less 還是 fewer？',
              fix: 'may have fewer visitors',
              reason: '學術寫作裡，可數的複數名詞用 fewer，不可數名詞用 less。',
              example: 'Fewer residents joined the class this year.'
            },
            {
              original: 'These informations are not perfect, but it gives',
              shortTag: '不可數',
              category: '不可數名詞',
              hint: 'information 可以加 -s 嗎？',
              fix: 'This information is not perfect, but it gives',
              reason: 'information 是不可數名詞，不加 -s，搭配 this 和 is。',
              example: 'This information helps the city plan its budget.'
            }
          ],
          upgrades: [
            {
              original: 'This kind of result is more important than a big number.',
              shortTag: '更精簡',
              category: '進階說法',
              upgraded: 'Such results matter more than a high visitor count.',
              reason: '原句正確！matter more than 比 is more important than 精簡，high visitor count 也比 big number 具體。',
              tip: 'Such results matter more than ...'
            },
            {
              original: 'A good library is not only a busy place but also a place that helps people.',
              shortTag: '收尾更有力',
              category: '進階說法',
              upgraded: 'A good library is measured less by how busy it is than by how well it serves people.',
              reason: '原句正確！用 less by... than by... 收尾，直接回到題目的「如何評斷」。',
              tip: 'be measured less by A than by B'
            }
          ],
          minimalFixText: 'Public libraries cost money, so cities need a way to know if they are successful. Some people think the number of visitors is the best way to judge them. I partly agree with this claim because visitor numbers are useful, but I believe they should not be the main standard.\n\nFirst, visitor numbers are simple and clear. If a library has many visitors, it means that people in the city know about it and want to use it. For example, the library in my town added a study room for students, and the number of visitors increased quickly. This shows that the library gave people something they needed.\n\nHowever, the number of visitors does not show the quality of the service. Some people go to the library only to sleep or use the free air conditioning. On the other hand, a small library may have fewer visitors, but it can help children to improve their reading. This kind of result is more important than a big number.\n\nSome people may say that quality is difficult to measure. This is true, but cities can ask residents to answer a survey or count how many people join the classes. This information is not perfect, but it gives a better picture.\n\nIn conclusion, cities should look at visitor numbers, but they should also consider what people learn from the library. A good library is not only a busy place but also a place that helps people.',
          upgradedText: 'Public libraries cost money, so cities need a way to know if they are successful. Some people think the number of visitors is the best way to judge them. I partly agree with this claim because visitor numbers are useful, but I believe they should not be the main standard.\n\nFirst, visitor numbers are simple and clear. If a library has many visitors, it means that people in the city know about it and want to use it. For example, the library in my town added a study room for students, and the number of visitors increased quickly. This shows that the library gave people something they needed.\n\nHowever, the number of visitors does not show the quality of the service. Some people go to the library only to sleep or use the free air conditioning. On the other hand, a small library may have fewer visitors, but it can help children to improve their reading. Such results matter more than a high visitor count.\n\nSome people may say that quality is difficult to measure. This is true, but cities can ask residents to answer a survey or count how many people join the classes. This information is not perfect, but it gives a better picture.\n\nIn conclusion, cities should look at visitor numbers, but they should also consider what people learn from the library. A good library is measured less by how busy it is than by how well it serves people.'
        }
      },
      low: {
        id: 'gre-library-low',
        number: 24,
        tier: 'low',
        tierLabel: '低分 2.5/6',
        benchmarkGroupId: 'gre-library',
        studentName: 'GRE 範例｜低分示範 (2.5/6)',
        packId: 'gre-en',
        examPrompt: 'Claim: Cities should judge the success of a public library mainly by how many people visit it. Discuss the extent to which you agree or disagree with the claim, and address the strongest reasons or examples that could be used to challenge your position.',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'I agree with this claim. Library is for people, so many people come is good. If nobody come, the library waste money.\n\nIn my city, the library is very big and many student go there to study. They like it because it is quiet. So the library is success. Another library is small and old, nobody go there. The city should close it and use money for other thing.\n\nSome people say book is more important than visitors. But I don\'t think so. Nobody read the book, so the book is useless.\n\nIn conclusion, the number of visitors is the most important. The city must make more people go to library.',
          score: 2.5,
          maxScore: 6,
          scoreReason: '立場一致，也有自己城市的例子，但論證很短，對反方只說「我不這麼認為」，沒有說明理由（2.5/6）。先把每個論點的「為什麼」寫出來，再修複數、冠詞和三單 -s。',
          dimensions: [
            {
              key: 'insight',
              label: '批判思考與立場深度',
              score: 2.5,
              max: 6,
              note: '只看一面，沒有考慮例外情況。'
            },
            {
              key: 'reasoning',
              label: '推論嚴密性與具體例證',
              score: 2,
              max: 6,
              note: '從例子直接跳到「應該關掉」，中間少了推論。'
            },
            {
              key: 'organization',
              label: '長篇論證結構與讓步段',
              score: 2.5,
              max: 6,
              note: '有分段和結論，但每段都太短。'
            },
            {
              key: 'language',
              label: '學術英文駕馭度',
              score: 2.5,
              max: 6,
              note: '錯誤頻繁，但大意還看得懂。'
            }
          ],
          howToImprove: [
            '每個論點後面加一句 This matters because ...。',
            '認真回應一個反方理由，例如小圖書館對老人的重要性。'
          ],
          issues: [
            {
              original: 'Library is for people, so many people come is good',
              shortTag: '加複數／句子當主詞',
              category: '名詞單複數與冠詞',
              hint: '這個名詞可以數，泛指或不只一個時要用什麼形式？',
              fix: 'Libraries are for people, so it is good when many people come',
              reason: '可數名詞泛指或超過一個時，要用複數。完整句子不能直接當主詞；可以改成 it is good when...。',
              example: 'It is good when neighbors help each other.'
            },
            {
              original: 'If nobody come, the library waste money',
              shortTag: '第三人稱 -s',
              category: '主詞動詞一致',
              hint: '主詞是單數還是複數？動詞要跟著改。',
              fix: 'If nobody comes, the library wastes money',
              reason: '現在式的單數主詞要搭配加 -s 的動詞（be 動詞用 is，do 用 does，have 用 has）；nobody 和 the number of... 也算單數。',
              example: 'If nobody uses the room, it wastes space.'
            },
            {
              original: 'many student go there',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '這個名詞可以數，泛指或不只一個時要用什麼形式？',
              fix: 'many students go there',
              reason: '可數名詞泛指或超過一個時，要用複數。',
              example: 'Many students study there after school.'
            },
            {
              original: 'So the library is success',
              shortTag: '漏冠詞',
              category: '冠詞遺漏',
              hint: '單數可數名詞前面少了哪個小字？',
              fix: 'So the library is a success',
              reason: '單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。',
              example: 'The new program is a success.'
            },
            {
              original: 'Another library is small and old, nobody go there',
              shortTag: '逗號拼接／第三人稱 -s',
              category: '句子連接',
              hint: '兩個完整句子只用逗號連起來，少了什麼？',
              fix: 'Another library is small and old, and nobody goes there',
              reason: '兩個完整句子不能只用逗號連接，要加 and 等連接詞、改用分號，或把其中一句改短。現在式的單數主詞要搭配加 -s 的動詞（be 動詞用 is，do 用 does，have 用 has）；nobody 和 the number of... 也算單數。',
              example: 'The room is dark, and nobody goes in.'
            },
            {
              original: 'use money for other thing',
              shortTag: '漏冠詞／加複數',
              category: '冠詞遺漏',
              hint: '單數可數名詞前面少了哪個小字？',
              fix: 'use the money for other things',
              reason: '單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。可數名詞泛指或超過一個時，要用複數。',
              example: 'The city can use the money for other things, such as parks.'
            },
            {
              original: 'Some people say book is more important',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '這個名詞可以數，泛指或不只一個時要用什麼形式？',
              fix: 'Some people say books are more important',
              reason: '可數名詞泛指或超過一個時，要用複數。',
              example: 'Some people say parks are more important.'
            },
            {
              original: 'Nobody read the book, so the book is useless',
              shortTag: '少了 If／第三人稱 -s／加複數',
              category: '條件句',
              hint: '這句是在說「如果……」，少了哪個字？',
              fix: 'If nobody reads the books, the books are useless',
              reason: '說的是假設情況，前面要加 If，才不會變成在陳述事實。現在式的單數主詞要搭配加 -s 的動詞（be 動詞用 is，do 用 does，have 用 has）；nobody 和 the number of... 也算單數。可數名詞泛指或超過一個時，要用複數。',
              example: 'If nobody reads the report, it is useless.'
            },
            {
              original: 'go to library',
              shortTag: '漏冠詞',
              category: '冠詞遺漏',
              hint: '單數可數名詞前面少了哪個小字？',
              fix: 'go to the library',
              reason: '單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。',
              example: 'We go to the library every weekend.'
            }
          ],
          upgrades: [
            {
              original: 'I agree with this claim.',
              shortTag: '開頭更俐落',
              category: '進階說法',
              upgraded: 'I largely agree that visitor numbers are a fair way to judge a library.',
              reason: '原句正確！開頭直接說出同意什麼、同意到什麼程度，立場更清楚。',
              tip: 'I largely agree that ...'
            },
            {
              original: 'the number of visitors is the most important.',
              shortTag: '收尾更有力',
              category: '進階說法',
              upgraded: 'visitor numbers are the clearest sign of whether a library serves its city.',
              reason: '原句正確！說明「為什麼重要」，結論才不只是重複開頭。',
              tip: 'the clearest sign of whether ...'
            }
          ],
          minimalFixText: 'I agree with this claim. Libraries are for people, so it is good when many people come. If nobody comes, the library wastes money.\n\nIn my city, the library is very big and many students go there to study. They like it because it is quiet. So the library is a success. Another library is small and old, and nobody goes there. The city should close it and use the money for other things.\n\nSome people say books are more important than visitors. But I don\'t think so. If nobody reads the books, the books are useless.\n\nIn conclusion, the number of visitors is the most important. The city must make more people go to the library.',
          upgradedText: 'I largely agree that visitor numbers are a fair way to judge a library. Libraries are for people, so it is good when many people come. If nobody comes, the library wastes money.\n\nIn my city, the library is very big and many students go there to study. They like it because it is quiet. So the library is a success. Another library is small and old, and nobody goes there. The city should close it and use the money for other things.\n\nSome people say books are more important than visitors. But I don\'t think so. If nobody reads the books, the books are useless.\n\nIn conclusion, visitor numbers are the clearest sign of whether a library serves its city. The city must make more people go to the library.'
        }
      }
    }
  },
  {
    groupId: 'gept-skill',
    packId: 'gept-inter',
    shortLabel: 'GEPT 中級・學會新技能',
    examPrompt: '請寫一篇約 120 字的英文短文，描述一次你學會新技能的經驗（例如煮菜、游泳或騎腳踏車），並說明過程中遇到的困難，以及你從中學到什麼。',
    tiers: {
      high: {
        id: 'gept-skill-high',
        number: 25,
        tier: 'high',
        tierLabel: '高分 5/5',
        benchmarkGroupId: 'gept-skill',
        studentName: 'GEPT 中級｜高分示範 (5/5)',
        packId: 'gept-inter',
        examPrompt: '請寫一篇約 120 字的英文短文，描述一次你學會新技能的經驗（例如煮菜、游泳或騎腳踏車），並說明過程中遇到的困難，以及你從中學到什麼。',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'Last summer, I learned how to cook from my grandmother. At first, I thought cooking was easy because she always made it look simple. However, my first dish was a disaster. I put too much salt in the soup, and the vegetables were burned. I felt so embarrassed that I wanted to give up.\n\nMy grandmother only smiled and told me to try again. She taught me to taste the food while cooking and to control the heat carefully. After practicing every weekend for two months, I finally made a delicious dinner for my whole family. Seeing them enjoy the meal made me proud. From this experience, I learned that making mistakes is part of learning. As long as we are patient, we can get better little by little.',
          score: 5,
          maxScore: 5,
          scoreReason: '經驗、困難和收穫都寫到了，故事完整又自然，沒有文法錯誤（5 級分）。把一兩個基礎字換成更精準的說法，就更完美。',
          dimensions: [
            {
              key: 'task',
              label: '切題與內容完整',
              score: 5,
              max: 5,
              note: '題目問的三件事都有回答。'
            },
            {
              key: 'coherence',
              label: '結構與連貫性',
              score: 5,
              max: 5,
              note: '從失敗到成功，順序自然。'
            },
            {
              key: 'grammar',
              label: '文法與句構穩定度',
              score: 5,
              max: 5,
              note: '過去式全篇一致，沒有錯誤。'
            },
            {
              key: 'wording',
              label: '用字與拼寫準確度',
              score: 5,
              max: 5,
              note: 'disaster、embarrassed 用得自然。'
            }
          ],
          howToImprove: [
            '可以加一句奶奶說過的話，讓故事更有溫度。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'she always made it look simple',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'she always made it look effortless',
              reason: '原句正確！effortless 更能說出奶奶輕鬆熟練的樣子。',
              tip: 'make it look effortless'
            },
            {
              original: 'we can get better little by little.',
              shortTag: '收尾更有力',
              category: '進階說法',
              upgraded: 'our hard work will pay off in the end.',
              reason: '原句正確！pay off 表示「努力有回報」，用來收尾更有力。',
              tip: 'pay off in the end'
            }
          ],
          minimalFixText: 'Last summer, I learned how to cook from my grandmother. At first, I thought cooking was easy because she always made it look simple. However, my first dish was a disaster. I put too much salt in the soup, and the vegetables were burned. I felt so embarrassed that I wanted to give up.\n\nMy grandmother only smiled and told me to try again. She taught me to taste the food while cooking and to control the heat carefully. After practicing every weekend for two months, I finally made a delicious dinner for my whole family. Seeing them enjoy the meal made me proud. From this experience, I learned that making mistakes is part of learning. As long as we are patient, we can get better little by little.',
          upgradedText: 'Last summer, I learned how to cook from my grandmother. At first, I thought cooking was easy because she always made it look effortless. However, my first dish was a disaster. I put too much salt in the soup, and the vegetables were burned. I felt so embarrassed that I wanted to give up.\n\nMy grandmother only smiled and told me to try again. She taught me to taste the food while cooking and to control the heat carefully. After practicing every weekend for two months, I finally made a delicious dinner for my whole family. Seeing them enjoy the meal made me proud. From this experience, I learned that making mistakes is part of learning. As long as we are patient, our hard work will pay off in the end.'
        }
      },
      mid: {
        id: 'gept-skill-mid',
        number: 26,
        tier: 'mid',
        tierLabel: '中分 3/5',
        benchmarkGroupId: 'gept-skill',
        studentName: 'GEPT 中級｜中分示範 (3/5)',
        packId: 'gept-inter',
        examPrompt: '請寫一篇約 120 字的英文短文，描述一次你學會新技能的經驗（例如煮菜、游泳或騎腳踏車），並說明過程中遇到的困難，以及你從中學到什麼。',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'When I was ten years old, I learned to swim. My father took me to the swimming pool every Saturday. In the beginning, I was very afraid of water, so I didn\'t dare to put my head into the water. My father told me don\'t worry and he held my hands.\n\nThe most difficult thing was breathe. I always drank a lot of water and felt uncomfortable. I wanted to give up many times, but my father encouraged me keep trying. After three months, I can swim twenty-five meters by myself. I was very exciting and my father was happy, too.\n\nFrom this experience, I learned that we should not give up easily. If we practice every day, we will become better. Now swimming is my favorite sport, and I go swimming with my friends every summer.',
          score: 3,
          maxScore: 5,
          scoreReason: '內容完整，有困難也有收穫（3 級分）。主要扣分在五處基本文法，例如 told me don\'t worry 和 was very exciting。修好這些就很接近 4 級分。',
          dimensions: [
            {
              key: 'task',
              label: '切題與內容完整',
              score: 4,
              max: 5,
              note: '三個重點都有寫到。'
            },
            {
              key: 'coherence',
              label: '結構與連貫性',
              score: 3,
              max: 5,
              note: '分段清楚，但句子之間的連接較少。'
            },
            {
              key: 'grammar',
              label: '文法與句構穩定度',
              score: 3,
              max: 5,
              note: '動詞接法和時態有五處錯誤。'
            },
            {
              key: 'wording',
              label: '用字與拼寫準確度',
              score: 3,
              max: 5,
              note: '用字簡單清楚，water 重複較多。'
            }
          ],
          howToImprove: [
            '背熟三個句型：tell someone not to do、encourage someone to do、The hardest thing was V-ing。',
            '人的感受用 -ed：excited、bored、tired。'
          ],
          issues: [
            {
              original: 'My father told me don\'t worry and he',
              shortTag: 'not to + 動詞',
              category: '轉述用法',
              hint: '轉述「叫我不要……」時，don\'t 要換成什麼？',
              fix: 'My father told me not to worry, and he',
              reason: '轉述別人叫你不要做某事，用 tell someone not to + 原形動詞。',
              example: 'The coach told us not to run near the pool.'
            },
            {
              original: 'thing was breathe',
              shortTag: '改 V-ing',
              category: '動名詞',
              hint: '這裡的動作要當名詞用，動詞該怎麼改？',
              fix: 'thing was breathing',
              reason: '把動作當名詞用（當主詞、放在 than 後面，或接在 The most difficult thing was 後面）時，用 V-ing。',
              example: 'The hardest part was waking up early.'
            },
            {
              original: 'encouraged me keep trying',
              shortTag: '少了 to',
              category: '不定詞',
              hint: '這個動詞後面要先接哪個字，才能接另一個動詞？',
              fix: 'encouraged me to keep trying',
              reason: 'learn 和 encourage someone 後面接動詞時，要用 to + 原形動詞。',
              example: 'My teacher encouraged me to join the team.'
            },
            {
              original: 'I can swim twenty-five meters',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'I could swim twenty-five meters',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'After a year, I could play three songs.'
            },
            {
              original: 'I was very exciting',
              shortTag: '改 excited',
              category: '情緒形容詞',
              hint: '形容「人的感受」要用 -ed 還是 -ing？',
              fix: 'I was very excited',
              reason: '人感到興奮用 excited；exciting 形容讓人興奮的事。',
              example: 'I was excited about the race.'
            }
          ],
          upgrades: [
            {
              original: 'I always drank a lot of water',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'I kept swallowing water',
              reason: '原句正確！游泳時不小心喝到水，說 swallow water 更準確；kept 表示一直發生。',
              tip: 'keep + V-ing'
            },
            {
              original: 'If we practice every day, we will become better.',
              shortTag: '更精簡',
              category: '進階說法',
              upgraded: 'With regular practice, anyone can improve.',
              reason: '原句正確！用 With + 名詞開頭，句型更有變化，也更精簡。',
              tip: 'With regular practice, ...'
            }
          ],
          minimalFixText: 'When I was ten years old, I learned to swim. My father took me to the swimming pool every Saturday. In the beginning, I was very afraid of water, so I didn\'t dare to put my head into the water. My father told me not to worry, and he held my hands.\n\nThe most difficult thing was breathing. I always drank a lot of water and felt uncomfortable. I wanted to give up many times, but my father encouraged me to keep trying. After three months, I could swim twenty-five meters by myself. I was very excited and my father was happy, too.\n\nFrom this experience, I learned that we should not give up easily. If we practice every day, we will become better. Now swimming is my favorite sport, and I go swimming with my friends every summer.',
          upgradedText: 'When I was ten years old, I learned to swim. My father took me to the swimming pool every Saturday. In the beginning, I was very afraid of water, so I didn\'t dare to put my head into the water. My father told me not to worry, and he held my hands.\n\nThe most difficult thing was breathing. I kept swallowing water and felt uncomfortable. I wanted to give up many times, but my father encouraged me to keep trying. After three months, I could swim twenty-five meters by myself. I was very excited and my father was happy, too.\n\nFrom this experience, I learned that we should not give up easily. With regular practice, anyone can improve. Now swimming is my favorite sport, and I go swimming with my friends every summer.'
        }
      },
      low: {
        id: 'gept-skill-low',
        number: 27,
        tier: 'low',
        tierLabel: '低分 2/5',
        benchmarkGroupId: 'gept-skill',
        studentName: 'GEPT 中級｜低分示範 (2/5)',
        packId: 'gept-inter',
        examPrompt: '請寫一篇約 120 字的英文短文，描述一次你學會新技能的經驗（例如煮菜、游泳或騎腳踏車），並說明過程中遇到的困難，以及你從中學到什麼。',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'I learn ride bike when I am eight. My brother teach me. First time I very scared because the bike is very high. I fall down many time and my leg is hurt. I cry and don\'t want to learn.\n\nMy brother say "You can do it." He hold the bike and run behind me. One day he let go his hand but I don\'t know. I can ride it! I am so happy. It was a good day. Now I ride bike to school every day. I learn that don\'t give up is important.',
          score: 2,
          maxScore: 5,
          scoreReason: '故事很可愛，困難和收穫都有（2 級分）。可是回憶過去的事幾乎都用現在式，字數也不到 120 字。先把動詞全部改成過去式，進步會最明顯。',
          dimensions: [
            {
              key: 'task',
              label: '切題與內容完整',
              score: 3,
              max: 5,
              note: '故事完整，但細節和字數不足。'
            },
            {
              key: 'coherence',
              label: '結構與連貫性',
              score: 2,
              max: 5,
              note: '順序看得懂，但短句太多。'
            },
            {
              key: 'grammar',
              label: '文法與句構穩定度',
              score: 1,
              max: 5,
              note: '過去式幾乎都沒有改。'
            },
            {
              key: 'wording',
              label: '用字與拼寫準確度',
              score: 2,
              max: 5,
              note: '用字基礎，但拼字正確。'
            }
          ],
          howToImprove: [
            '寫完把每個動詞圈起來，過去的事一律改過去式。',
            '用 because、so、when 把短句接起來。'
          ],
          issues: [
            {
              original: 'I learn ride bike when I am eight',
              shortTag: '改過去式／少了 to／漏冠詞',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'I learned to ride a bike when I was eight',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。learn 和 encourage someone 後面接動詞時，要用 to + 原形動詞。單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。',
              example: 'I learned to play the piano when I was six.'
            },
            {
              original: 'My brother teach me',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'My brother taught me',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'My mother taught me how to cook rice.'
            },
            {
              original: 'First time I very scared because the bike is very high',
              shortTag: '漏 be 動詞／改過去式／漏冠詞',
              category: '句構缺動詞',
              hint: '這個字是形容詞，前面少了哪個動詞？',
              fix: 'The first time, I was very scared because the bike was very high',
              reason: '形容詞（sleepy、scared）前面要有 be 動詞；否定用 aren\'t，不是 don\'t。描述已經發生的事或過去的資料，動詞用過去式。單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。',
              example: 'I was scared because the room was dark.'
            },
            {
              original: 'I fall down many time and my leg is hurt',
              shortTag: '改過去式／加複數',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'I fell down many times, and my leg was hurt',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。可數名詞泛指或超過一個時，要用複數。',
              example: 'I fell down twice, and my knee was hurt.'
            },
            {
              original: 'I cry and don\'t want',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'I cried and didn\'t want',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'I cried and didn\'t want to go.'
            },
            {
              original: 'My brother say "You',
              shortTag: '改過去式／引號前加逗號',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'My brother said, "You',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。said 和引用的話之間要加逗號。',
              example: 'My teacher said, "Try again."'
            },
            {
              original: 'He hold the bike and run behind me',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'He held the bike and ran behind me',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'He held my hand and ran with me.'
            },
            {
              original: 'he let go his hand but I don\'t know',
              shortTag: 'let go 就夠了／改過去式',
              category: '固定說法',
              hint: '「放手」的英文還需要再說 his hand 嗎？',
              fix: 'he let go, but I didn\'t know',
              reason: '「放手」說 let go 就好；要說放開什麼，用 let go of。描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'He let go, but I didn\'t fall.'
            },
            {
              original: 'I can ride it! I am so happy.',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'I could ride it! I was so happy.',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'I could swim! I was so proud.'
            },
            {
              original: 'Now I ride bike',
              shortTag: '漏冠詞',
              category: '冠詞遺漏',
              hint: '單數可數名詞前面少了哪個小字？',
              fix: 'Now I ride a bike',
              reason: '單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。',
              example: 'She rides a bike to work.'
            },
            {
              original: 'I learn that don\'t give up is important',
              shortTag: '改過去式／改 V-ing',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'I learned that not giving up is important',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。把動作當名詞用（當主詞、放在 than 後面，或接在 The most difficult thing was 後面）時，用 V-ing。',
              example: 'I learned that not giving up is the key.'
            }
          ],
          upgrades: [
            {
              original: 'It was a good day.',
              shortTag: '收尾更有力',
              category: '進階說法',
              upgraded: 'It was a day I will never forget.',
              reason: '原句正確！換成 a day I will never forget，讀者更能感受到你的心情。',
              tip: 'a day I will never forget'
            }
          ],
          minimalFixText: 'I learned to ride a bike when I was eight. My brother taught me. The first time, I was very scared because the bike was very high. I fell down many times, and my leg was hurt. I cried and didn\'t want to learn.\n\nMy brother said, "You can do it." He held the bike and ran behind me. One day he let go, but I didn\'t know. I could ride it! I was so happy. It was a good day. Now I ride a bike to school every day. I learned that not giving up is important.',
          upgradedText: 'I learned to ride a bike when I was eight. My brother taught me. The first time, I was very scared because the bike was very high. I fell down many times, and my leg was hurt. I cried and didn\'t want to learn.\n\nMy brother said, "You can do it." He held the bike and ran behind me. One day he let go, but I didn\'t know. I could ride it! I was so happy. It was a day I will never forget. Now I ride a bike to school every day. I learned that not giving up is important.'
        }
      }
    }
  },
  {
    groupId: 'gept-umbrella',
    packId: 'gept-elem',
    shortLabel: 'GEPT 初級・一起撐傘',
    examPrompt: '看圖寫作（約 50 字）。圖一：放學時下起大雨，Andy 沒有雨傘。圖二：同學 May 走過來，和他一起撐傘。圖三：兩人走到公車站，開心地說再見。請用英文寫出這個故事。',
    tiers: {
      high: {
        id: 'gept-umbrella-high',
        number: 28,
        tier: 'high',
        tierLabel: '高分 5/5',
        benchmarkGroupId: 'gept-umbrella',
        studentName: 'GEPT 初級｜高分示範 (5/5)',
        packId: 'gept-elem',
        examPrompt: '看圖寫作（約 50 字）。圖一：放學時下起大雨，Andy 沒有雨傘。圖二：同學 May 走過來，和他一起撐傘。圖三：兩人走到公車站，開心地說再見。請用英文寫出這個故事。',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'It was raining hard after school yesterday. Andy did not have an umbrella, so he stood at the school gate and felt worried. Then his classmate May came over and shared her umbrella with him. They walked to the bus stop together. Andy thanked May, and they said goodbye with a smile.',
          score: 5,
          maxScore: 5,
          scoreReason: '三張圖的情節都寫到了，過去式一致，也有寫出心情（5 級分）。這樣的長度和句型在初級已經很完整。',
          dimensions: [
            {
              key: 'task',
              label: '圖片情節完整度',
              score: 5,
              max: 5,
              note: '三張圖的情節都有交代。'
            },
            {
              key: 'coherence',
              label: '故事連貫度',
              score: 5,
              max: 5,
              note: 'so、Then 讓故事順序清楚。'
            },
            {
              key: 'grammar',
              label: '基礎文法（時態/三單）',
              score: 5,
              max: 5,
              note: '過去式和冠詞都正確。'
            },
            {
              key: 'wording',
              label: '基礎字彙與拼字',
              score: 5,
              max: 5,
              note: '用字簡單準確，沒有拼字錯誤。'
            }
          ],
          howToImprove: [
            '可以加一句兩人邊走邊聊什麼，故事會更生動。'
          ],
          issues: [],
          upgrades: [
            {
              original: 'It was raining hard after school yesterday.',
              shortTag: '開頭更俐落',
              category: '進階說法',
              upgraded: 'When school finished yesterday, it was raining hard.',
              reason: '原句正確！用 When 開頭，故事的時間點更清楚。',
              tip: 'When ..., it was V-ing'
            },
            {
              original: 'Andy thanked May,',
              shortTag: '更精準的用字',
              category: '進階說法',
              upgraded: 'Andy thanked May for her help,',
              reason: '原句正確！加上 for her help，把感謝的原因說清楚。',
              tip: 'thank someone for ...'
            }
          ],
          minimalFixText: 'It was raining hard after school yesterday. Andy did not have an umbrella, so he stood at the school gate and felt worried. Then his classmate May came over and shared her umbrella with him. They walked to the bus stop together. Andy thanked May, and they said goodbye with a smile.',
          upgradedText: 'When school finished yesterday, it was raining hard. Andy did not have an umbrella, so he stood at the school gate and felt worried. Then his classmate May came over and shared her umbrella with him. They walked to the bus stop together. Andy thanked May for her help, and they said goodbye with a smile.'
        }
      },
      mid: {
        id: 'gept-umbrella-mid',
        number: 29,
        tier: 'mid',
        tierLabel: '中分 3/5',
        benchmarkGroupId: 'gept-umbrella',
        studentName: 'GEPT 初級｜中分示範 (3/5)',
        packId: 'gept-elem',
        examPrompt: '看圖寫作（約 50 字）。圖一：放學時下起大雨，Andy 沒有雨傘。圖二：同學 May 走過來，和他一起撐傘。圖三：兩人走到公車站，開心地說再見。請用英文寫出這個故事。',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'Yesterday it was raining after school. Andy forgot to bring his umbrella, so he can\'t go home. He was standing at the gate. His classmate May see him and she shared her umbrella with him. They walked to the bus stop together and talked happy. Andy said thank you to May, and they said goodbye.',
          score: 3,
          maxScore: 5,
          scoreReason: '三張圖都有寫到，故事看得懂（3 級分）。扣分在有些動詞忘了改過去式，以及 happy 要改成副詞 happily。',
          dimensions: [
            {
              key: 'task',
              label: '圖片情節完整度',
              score: 4,
              max: 5,
              note: '情節完整，細節可以再多一點。'
            },
            {
              key: 'coherence',
              label: '故事連貫度',
              score: 3,
              max: 5,
              note: '順序清楚，但第二句後面接得有點斷。'
            },
            {
              key: 'grammar',
              label: '基礎文法（時態/三單）',
              score: 3,
              max: 5,
              note: '過去式有兩處忘了改。'
            },
            {
              key: 'wording',
              label: '基礎字彙與拼字',
              score: 3,
              max: 5,
              note: '用字正確，只有 happy 詞性用錯。'
            }
          ],
          howToImprove: [
            '故事發生在昨天，每個動詞都要檢查是不是過去式。'
          ],
          issues: [
            {
              original: 'so he can\'t go home',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'so he couldn\'t go home',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'It was late, so I couldn\'t call you.'
            },
            {
              original: 'May see him and she shared',
              shortTag: '改過去式',
              category: '時態不一致',
              hint: '這件事已經發生過了，動詞要用什麼時態？',
              fix: 'May saw him, and she shared',
              reason: '描述已經發生的事或過去的資料，動詞用過去式。',
              example: 'Tom saw me, and he waved.'
            },
            {
              original: 'talked happy',
              shortTag: '改副詞',
              category: '詞性誤用',
              hint: '修飾 talked 這個動作，要用形容詞還是副詞？',
              fix: 'talked happily',
              reason: '修飾動作要用副詞：happily，不是 happy。',
              example: 'The children played happily.'
            }
          ],
          upgrades: [
            {
              original: 'He was standing at the gate.',
              shortTag: '更有畫面',
              category: '進階說法',
              upgraded: 'He stood at the school gate and waited for the rain to stop.',
              reason: '原句正確！多寫他在等雨停，畫面更清楚。',
              tip: 'wait for ... to + V'
            },
            {
              original: 'Andy said thank you to May',
              shortTag: '更精簡',
              category: '進階說法',
              upgraded: 'Andy thanked May for her help',
              reason: '原句正確！thanked 一個字就能取代 said thank you to。',
              tip: 'thank someone for ...'
            }
          ],
          minimalFixText: 'Yesterday it was raining after school. Andy forgot to bring his umbrella, so he couldn\'t go home. He was standing at the gate. His classmate May saw him, and she shared her umbrella with him. They walked to the bus stop together and talked happily. Andy said thank you to May, and they said goodbye.',
          upgradedText: 'Yesterday it was raining after school. Andy forgot to bring his umbrella, so he couldn\'t go home. He stood at the school gate and waited for the rain to stop. His classmate May saw him, and she shared her umbrella with him. They walked to the bus stop together and talked happily. Andy thanked May for her help, and they said goodbye.'
        }
      },
      low: {
        id: 'gept-umbrella-low',
        number: 30,
        tier: 'low',
        tierLabel: '低分 2/5',
        benchmarkGroupId: 'gept-umbrella',
        studentName: 'GEPT 初級｜低分示範 (2/5)',
        packId: 'gept-elem',
        examPrompt: '看圖寫作（約 50 字）。圖一：放學時下起大雨，Andy 沒有雨傘。圖二：同學 May 走過來，和他一起撐傘。圖三：兩人走到公車站，開心地說再見。請用英文寫出這個故事。',
        createdAt: '2026-12-30 21:00',
        imageDataUrl: null,
        strokes: [],
        chatHistory: [],
        result: {
          originalText: 'Today is rain. Andy no umbrella. He is sad. May come and she have a umbrella. They go to bus stop. Andy is happy and say thank you. They are good friend.',
          score: 2,
          maxScore: 5,
          scoreReason: '看得出三張圖的故事（2 級分），但每句都很短，字數離 50 字還差不少，也常漏掉動詞、冠詞和 -s。先讓每一句都有主詞和動詞。',
          dimensions: [
            {
              key: 'task',
              label: '圖片情節完整度',
              score: 3,
              max: 5,
              note: '有寫到三張圖，但細節太少。'
            },
            {
              key: 'coherence',
              label: '故事連貫度',
              score: 2,
              max: 5,
              note: '都是短句，沒有連接詞。'
            },
            {
              key: 'grammar',
              label: '基礎文法（時態/三單）',
              score: 1,
              max: 5,
              note: '漏動詞、漏 -s 的情況很多。'
            },
            {
              key: 'wording',
              label: '基礎字彙與拼字',
              score: 2,
              max: 5,
              note: '字很基礎，但大致拼對。'
            }
          ],
          howToImprove: [
            '每寫一句，就檢查有沒有動詞。',
            '用 so、then、because 把短句接成長句。'
          ],
          issues: [
            {
              original: 'Today is rain.',
              shortTag: '天氣用 It',
              category: '天氣說法',
              hint: '說「正在下雨」，主詞要用哪個字？',
              fix: 'It is raining today.',
              reason: '說天氣用 It 當主詞：It is raining。',
              example: 'It is raining this morning.'
            },
            {
              original: 'Andy no umbrella',
              shortTag: '漏動詞 has',
              category: '句構缺動詞',
              hint: '這句沒有動詞！「沒有雨傘」的「有」怎麼說？',
              fix: 'Andy has no umbrella',
              reason: '英文句子一定要有動詞；「沒有某樣東西」說 has no + 名詞。',
              example: 'I have no pencil.'
            },
            {
              original: 'May come and she have a umbrella',
              shortTag: '第三人稱 -s／漏冠詞',
              category: '主詞動詞一致',
              hint: '主詞是單數還是複數？動詞要跟著改。',
              fix: 'May comes, and she has an umbrella',
              reason: '現在式的單數主詞要搭配加 -s 的動詞（be 動詞用 is，do 用 does，have 用 has）；nobody 和 the number of... 也算單數。單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。',
              example: 'She has an apple and an orange.'
            },
            {
              original: 'go to bus stop',
              shortTag: '漏冠詞',
              category: '冠詞遺漏',
              hint: '單數可數名詞前面少了哪個小字？',
              fix: 'go to the bus stop',
              reason: '單數可數名詞前面要有 a、an 或 the；母音開頭的發音前用 an。',
              example: 'We go to the bus stop together.'
            },
            {
              original: 'and say thank you',
              shortTag: '第三人稱 -s',
              category: '主詞動詞一致',
              hint: '主詞是單數還是複數？動詞要跟著改。',
              fix: 'and says thank you',
              reason: '現在式的單數主詞要搭配加 -s 的動詞（be 動詞用 is，do 用 does，have 用 has）；nobody 和 the number of... 也算單數。',
              example: 'He smiles and says hello.'
            },
            {
              original: 'good friend',
              shortTag: '加複數',
              category: '名詞單複數與冠詞',
              hint: '這個名詞可以數，泛指或不只一個時要用什麼形式？',
              fix: 'good friends',
              reason: '可數名詞泛指或超過一個時，要用複數。',
              example: 'Lily and I are good friends.'
            }
          ],
          upgrades: [
            {
              original: 'He is sad.',
              shortTag: '更有畫面',
              category: '進階說法',
              upgraded: 'He waits at the school gate and feels worried.',
              reason: '原句正確！寫出他在哪裡、做什麼，字數也會更接近 50 字。',
              tip: 'feel worried'
            }
          ],
          minimalFixText: 'It is raining today. Andy has no umbrella. He is sad. May comes, and she has an umbrella. They go to the bus stop. Andy is happy and says thank you. They are good friends.',
          upgradedText: 'It is raining today. Andy has no umbrella. He waits at the school gate and feels worried. May comes, and she has an umbrella. They go to the bus stop. Andy is happy and says thank you. They are good friends.'
        }
      }
    }
  }
];

// Default 5 featured mid-tier exams shown in initial History (clean & uncluttered)
export const DEMO_EXAMS = [
  BENCHMARK_SETS[0].tiers.mid, // 原創模擬題 A（預設首開 13/20 中分，一鍵可切高分 18/20 或低分 7/20）
  BENCHMARK_SETS[1].tiers.mid, // 原創模擬題 B（13/20 中分，一鍵可切高／低分）
  BENCHMARK_SETS[2].tiers.mid, // IELTS Task 2（Band 6.5，一鍵可切 8.0 / 5.0）
  BENCHMARK_SETS[3].tiers.mid, // TOEFL 2026（4.0/6，一鍵可切 5.5 / 2.5）
  BENCHMARK_SETS[4].tiers.mid  // 日常寫作珍奶（7.5/10，一鍵可切 9.0 / 5.0）
];

export const LEGACY_DEMO_IDS = new Set(['real-1', 'real-2', 'real-3', 'demo-diary', 'demo-ielts-en']);

export function getBenchmarkSetByGroupId(groupId) {
  return BENCHMARK_SETS.find((s) => s.groupId === groupId) || null;
}

export function getBenchmarkSetForExam(exam) {
  if (!exam) return null;
  if (exam.benchmarkGroupId) return getBenchmarkSetByGroupId(exam.benchmarkGroupId);
  return BENCHMARK_SETS.find((s) => Object.values(s.tiers).some((t) => t.id === exam.id)) || null;
}

export function getBenchmarkSetsForPack(packId) {
  // The TOEFL samples use the id 'toefl-2026'; the exam list calls the same exam 'toefl-en'.
  const same = (id) => (id === 'toefl-2026' ? 'toefl-en' : id);
  return BENCHMARK_SETS.filter((s) => same(s.packId) === same(packId));
}

export function getAllBenchmarkExams() {
  return BENCHMARK_SETS.flatMap((s) => [s.tiers.high, s.tiers.mid, s.tiers.low]);
}

// EssayDot v9.6 — Tab ② Level-Matched Sentence Patterns + Optional Model Essay X-Ray (100% Zero-Key Friendly)
import { resolvePack } from './skill-packs.js?v=9.7';
import { localizePrompt } from './i18n.js?v=9.7';

export function getProficiencyTier(exam) {
  const score = Number(exam?.result?.score || 0);
  const max = Math.max(1, Number(exam?.result?.maxScore || 20));
  const ratio = score / max;
  if (ratio < 0.55) {
    return {
      id: 'foundation',
      badge: '🟢 基礎救命級（先把分數穩穩拉過及格）',
      short: '基礎救命級',
      color: '#0f766e',
      bg: '#f0fdfa',
      desc: '先不碰複雜倒裝，專挑 3 個套進去就能消滅中式錯句、寫起來馬上像樣的提分骨架來練習。'
    };
  }
  if (ratio < 0.8) {
    return {
      id: 'intermediate',
      badge: '🟡 進階升級級（往 16+ / Band 7.5 衝刺）',
      short: '進階升級級',
      color: '#b45309',
      bg: '#fffbeb',
      desc: '基本意思已清楚！重點練習「動名詞破題、對比轉折與分詞附帶狀況」，直接把中上卷推上高分區。'
    };
  }
  return {
    id: 'advanced',
    badge: '🔴 高分去模板級（往特優 / Band 8.5 精修）',
    short: '高分去模板級',
    color: '#b91c1c',
    bg: '#fef2f2',
    desc: '文法已穩健！練習「無生命主詞、精煉讓步與深層反思收尾」，擺脫制式考試模板味。'
  };
}

// Level-Matched Upgrade Patterns — Uses THIS essay's own upgrades/topic first; zero unrelated hardcoded topics!
export function getLevelUpgradePatterns(exam) {
  const tier = getProficiencyTier(exam);
  const issues = Array.isArray(exam?.result?.issues) ? exam.result.issues : [];
  const upgrades = Array.isArray(exam?.result?.upgrades) ? exam.result.upgrades : [];
  const u0 = upgrades[0];
  const u1 = upgrades[1];
  const u2 = upgrades[2];
  const weak0 = u0?.original || issues[0]?.original || '';
  const weak1 = u1?.original || issues[1]?.original || '';
  const weak2 = u2?.original || issues[2]?.original || '';

  if (tier.id === 'foundation') {
    return [
      {
        id: `lvl-f1-${exam?.id || 'x'}`,
        level: 'foundation',
        fromThisEssay: Boolean(u0?.upgraded),
        name: '🟢 提分骨架 1｜Some..., while others...（告別重複開頭）',
        whyForYou: u0?.reason || '基礎卷最容易一直重複「Many people...」。套這個雙槽對比骨架，一句話立刻有層次！',
        yourWeakSentence: weak0,
        modelSentence: u0?.upgraded || 'Some visitors stop to admire the scenery, while others rush through just to take photos.',
        templateParts: [
          { type: 'fixed', text: 'Some people ' },
          { type: 'slot', key: 'a', label: '第一種做法（原形動詞開頭）', placeholder: 'follow the rules carefully' },
          { type: 'fixed', text: ', while others ' },
          { type: 'slot', key: 'b', label: '第二種做法（原形動詞開頭）', placeholder: 'ignore the impact on others' },
          { type: 'fixed', text: '.' }
        ],
        sampleAnswers: { a: 'enjoy the view quietly', b: 'leave trash behind after visiting' }
      },
      {
        id: `lvl-f2-${exam?.id || 'x'}`,
        level: 'foundation',
        fromThisEssay: Boolean(u1?.upgraded),
        name: '🟢 提分骨架 2｜Because [原因], [結果].（徹底戒掉 Because...so）',
        whyForYou: u1?.reason || '中文習慣「因為……所以……」，但英文 Because 和 so 只能留一個！照這個骨架寫，因果句零扣分。',
        yourWeakSentence: weak1,
        modelSentence: u1?.upgraded || 'Because the problem affects everyone, people should take simple steps right away.',
        templateParts: [
          { type: 'fixed', text: 'Because ' },
          { type: 'slot', key: 'cause', label: '原因（完整句子：主詞＋動詞）', placeholder: 'the area becomes overcrowded' },
          { type: 'fixed', text: ', ' },
          { type: 'slot', key: 'effect', label: '結果（直接寫主詞＋動詞，不要加 so！）', placeholder: 'local staff need clearer rules' },
          { type: 'fixed', text: '.' }
        ],
        sampleAnswers: { cause: 'small habits add up over time', effect: 'everyone can make a visible difference' }
      },
      {
        id: `lvl-f3-${exam?.id || 'x'}`,
        level: 'foundation',
        fromThisEssay: Boolean(u2?.upgraded),
        name: '🟢 提分骨架 3｜It is [形容詞] for [人] to [原形V].（詞性零失誤）',
        whyForYou: u2?.reason || '最安全的萬用觀點句，完全避免漏掉 be 動詞或把形容詞當動詞用的常見失誤。',
        yourWeakSentence: weak2,
        modelSentence: u2?.upgraded || 'It is important for everyone to respect public spaces and follow simple guidelines.',
        templateParts: [
          { type: 'fixed', text: 'It is ' },
          { type: 'slot', key: 'adj', label: '形容詞（如 important / helpful / necessary）', placeholder: 'important' },
          { type: 'fixed', text: ' for ' },
          { type: 'slot', key: 'who', label: '對象（如 visitors / students / citizens）', placeholder: 'everyone' },
          { type: 'fixed', text: ' to ' },
          { type: 'slot', key: 'act', label: '動作（原形動詞開頭）', placeholder: 'take responsibility for their actions' },
          { type: 'fixed', text: '.' }
        ],
        sampleAnswers: { adj: 'necessary', who: 'the public', act: 'protect shared spaces for future visits' }
      }
    ];
  }

  if (tier.id === 'intermediate') {
    return [
      {
        id: `lvl-i1-${exam?.id || 'x'}`,
        level: 'intermediate',
        fromThisEssay: Boolean(u0?.upgraded),
        name: '🟡 衝分骨架 1｜[V-ing 現象] has become increasingly common...（俐落破題）',
        whyForYou: u0?.reason || '把中上卷常見的冗長開頭濃縮成俐落的主詞句構，第一句就能拉開檔次！',
        yourWeakSentence: weak0,
        modelSentence: u0?.upgraded || 'Visiting popular outdoor spots during peak seasons has become increasingly common in recent years.',
        templateParts: [
          { type: 'fixed', text: '' },
          { type: 'slot', key: 'topic', label: 'V-ing 本篇核心現象（填入你這題的主題）', placeholder: 'Taking steps to protect public areas' },
          { type: 'fixed', text: ' has become increasingly important for ' },
          { type: 'slot', key: 'group', label: '對象（填入你這題的族群）', placeholder: 'local communities' },
          { type: 'fixed', text: ' in recent years.' }
        ],
        sampleAnswers: { topic: 'Balancing convenience with responsibility', group: 'modern cities' }
      },
      {
        id: `lvl-i2-${exam?.id || 'x'}`,
        level: 'intermediate',
        fromThisEssay: Boolean(u1?.upgraded),
        name: '🟡 衝分骨架 2｜Whereas [對照面 A], [對照面 B].（考官最愛的對比句構）',
        whyForYou: u1?.reason || '比單調的 First / Second / On the other hand 更自然洗鍊，一筆就能展示複合句掌控力。',
        yourWeakSentence: weak1,
        modelSentence: u1?.upgraded || 'Whereas short-term convenience feels tempting, long-term care protects what people value most.',
        templateParts: [
          { type: 'fixed', text: 'Whereas ' },
          { type: 'slot', key: 'sideA', label: '對照面 A（完整句子，對應本篇現象）', placeholder: 'many people focus on immediate enjoyment' },
          { type: 'fixed', text: ', ' },
          { type: 'slot', key: 'sideB', label: '對照面 B（完整句子，提出另一面）', placeholder: 'few stop to think about the lasting cost' },
          { type: 'fixed', text: '.' }
        ],
        sampleAnswers: { sideA: 'strict rules may seem inconvenient at first', sideB: 'they preserve quality for everyone later' }
      },
      {
        id: `lvl-i3-${exam?.id || 'x'}`,
        level: 'intermediate',
        fromThisEssay: Boolean(u2?.upgraded),
        name: '🟡 衝分骨架 3｜With [名詞] [V-ing], [主詞] need to...（分詞附帶狀況）',
        whyForYou: u2?.reason || '學測 16+ 與 IELTS Band 7+ 最穩定的文法句構加分武器，一句話優雅帶出背景與結果。',
        yourWeakSentence: weak2,
        modelSentence: u2?.upgraded || 'With crowds growing larger every year, organizers need clearer plans to prevent damage.',
        templateParts: [
          { type: 'fixed', text: 'With ' },
          { type: 'slot', key: 'bg', label: '背景名詞＋V-ing（對應本篇情境）', placeholder: 'public attention growing quickly' },
          { type: 'fixed', text: ', ' },
          { type: 'slot', key: 'res', label: '帶出的結果或對策（完整句子）', placeholder: 'practical solutions are needed right away' },
          { type: 'fixed', text: '.' }
        ],
        sampleAnswers: { bg: 'daily pressure rising steadily', res: 'people need healthier ways to stay balanced' }
      }
    ];
  }

  // Advanced (>= 80%): anti-template rhetorical upgrades
  return [
    {
      id: `lvl-a1-${exam?.id || 'x'}`,
      level: 'advanced',
      fromThisEssay: Boolean(u0?.upgraded),
      name: '🔴 去模板骨架 1｜While [正面效益], the deeper challenge lies in [深層反思].',
      whyForYou: u0?.reason || '你已經具備高分底子！這個讓步轉折幫你從「列點分析」升級成「有深度的評論觀點」。',
      yourWeakSentence: weak0,
      modelSentence: u0?.upgraded || 'While this trend brings clear short-term benefits, the deeper challenge lies in keeping it sustainable.',
      templateParts: [
        { type: 'fixed', text: 'While ' },
        { type: 'slot', key: 'pro', label: '正面現象（完整子句，對應本篇主題）', placeholder: 'this change brings welcome convenience' },
        { type: 'fixed', text: ', the deeper challenge lies in ' },
        { type: 'slot', key: 'core', label: '深層核心問題（V-ing 或名詞片語）', placeholder: 'maintaining long-term balance' },
        { type: 'fixed', text: '.' }
      ],
      sampleAnswers: { pro: 'easy access attracts more people', core: 'protecting quality without closing doors' }
    },
    {
      id: `lvl-a2-${exam?.id || 'x'}`,
      level: 'advanced',
      fromThisEssay: Boolean(u1?.upgraded),
      name: '🔴 去模板骨架 2｜Growing pressure to [背景] has prompted [對象] to [行動].（無生命主詞）',
      whyForYou: u1?.reason || '用抽象趨勢當主詞取代重複的「Many people think...」，整段瞬間像外媒專欄文章。',
      yourWeakSentence: weak1,
      modelSentence: u1?.upgraded || 'Growing pressure to solve this issue has prompted local leaders to rethink existing policies.',
      templateParts: [
        { type: 'fixed', text: 'Growing pressure to ' },
        { type: 'slot', key: 'press', label: '壓力來源（原形動詞開頭）', placeholder: 'address public concerns quickly' },
        { type: 'fixed', text: ' has prompted ' },
        { type: 'slot', key: 'who', label: '對象（例：authorities / schools / families）', placeholder: 'decision-makers' },
        { type: 'fixed', text: ' to ' },
        { type: 'slot', key: 'act', label: '相應行動（原形動詞開頭）', placeholder: 'introduce clearer guidelines' },
        { type: 'fixed', text: '.' }
      ],
      sampleAnswers: { press: 'protect shared resources', who: 'local communities', act: 'adopt practical limits' }
    },
    {
      id: `lvl-a3-${exam?.id || 'x'}`,
      level: 'advanced',
      fromThisEssay: Boolean(u2?.upgraded),
      name: '🔴 去模板骨架 3｜[核心做法] is not merely [表面], but a practical way to [價值].',
      whyForYou: u2?.reason || '取代制式「In conclusion, I think...」，寫出簡潔有力、讓閱卷老師印象深刻的收尾句。',
      yourWeakSentence: weak2,
      modelSentence: u2?.upgraded || 'Setting clear rules is not merely a restriction, but a practical way to protect what everyone enjoys.',
      templateParts: [
        { type: 'fixed', text: '' },
        { type: 'slot', key: 'subj', label: '核心做法（V-ing 或名詞片語）', placeholder: 'Setting fair boundaries' },
        { type: 'fixed', text: ' is not merely ' },
        { type: 'slot', key: 'surface', label: '表面功能（名詞片語）', placeholder: 'a temporary fix' },
        { type: 'fixed', text: ', but a practical way to ' },
        { type: 'slot', key: 'value', label: '長遠價值（原形動詞開頭）', placeholder: 'build lasting respect for shared spaces' },
        { type: 'fixed', text: '.' }
      ],
      sampleAnswers: { subj: 'Building better habits', surface: 'a small personal choice', value: 'create a healthier environment for all' }
    }
  ];
}

// Built-in 100% Original Model Essay Library (Users can import their own via Photo OCR / Paste / .txt/.md!)
export const DEFAULT_MODEL_LIBRARY = [
  {
    id: 'model-gsat-115-pets',
    title: '原創範文 A｜現代家庭養寵物風氣（特優 18/20 示範）',
    packId: 'gsat-en',
    source: 'EssayDot 100% 原創無版權示範範文',
    text: `In recent years, pets have moved from backyards to the very center of family life in Taiwan. On a sunny afternoon in the park, it is now common to see dogs riding comfortably in strollers or resting on their owners' shoulders right beside parents pushing baby carriages. The same shift is just as visible behind closed doors. Whereas families once gathered around dining tables to feed infants and check homework, many households today pamper dogs with spoon-fed meals, cozy outfits, soft beds, and tall cat trees.

From my own observation, this shift comes from both economic pressure and a deeper need for companionship. With housing prices climbing and work hours staying long, many young adults hesitate to raise children, choosing instead to adopt pets that offer warmth without the lifelong cost of schooling. My older cousin, for example, works late every weekday and says her corgi keeps her apartment from feeling empty. While this trend fuels a booming pet industry and brings real emotional comfort, it also highlights Taiwan's shrinking birth rate. If more young people turn to pets instead of starting families, society will soon have to prepare for a smaller workforce and a much older population.`
  },
  {
    id: 'model-gsat-114-typhoon',
    title: '原創範文 B｜颱風停課日的兩種日常（特優 18/20 示範）',
    packId: 'gsat-en',
    source: 'EssayDot 100% 原創無版權示範範文',
    text: `Whenever a typhoon nears Taiwan, city governments must decide overnight whether to cancel work and classes, often leading to two starkly different scenes the next morning. In one scenario, fierce winds bend street trees, torrential rain floods narrow alleys, and families huddle indoors beside flashlights and instant noodles, hoping the power stays on. In the other, however, the storm shifts course unexpectedly, leaving calm skies and dry streets. Instead of sheltering at home, crowds flock to shopping malls, karaoke lounges, and movie theaters, turning an emergency day off into an unscheduled holiday.

As a high school student, I have mixed feelings about typhoon days, though I still believe public safety must come first. Last autumn, our city called off classes when the forecast warned of dangerous gusts. By noon, only a light drizzle had fallen, and many classmates posted photos from crowded cafes. Even so, I remembered another typhoon two years earlier when a sudden squall toppled road signs along my bus route. Forecasts always carry a margin of uncertainty, and asking officials to gamble with commuters' lives is unfair. To me, a quiet typhoon day is never a wasted precaution, provided people stay alert and treat it as a chance to rest safely at home.`
  },
  {
    id: 'model-daily-boba',
    title: '日常短文範文｜下課後的珍奶小確幸（道地母語自然風）',
    packId: 'daily-en',
    source: 'EssayDot 原創示範範文（可自由換成你喜歡的外媒／專欄短文）',
    text: `After school today, Lily and I finally checked out the new bubble tea spot everyone has been raving about. The line stretched out the door, so we ended up waiting almost twenty minutes. Even though my feet were sore by the time we got our drinks, the first sip of brown sugar milk tea made the wait totally worth it. Sitting down to vent about our upcoming exam over boba took a huge weight off my mind.`
  }
];

const GSAT_PETS_MID_PACK = {
  modelId: 'model-gsat-115-pets',
  modelTitle: DEFAULT_MODEL_LIBRARY[0].title,
  modelText: DEFAULT_MODEL_LIBRARY[0].text,
  structureMap: [
    {
      part: '第一段・破題對比',
      role: '一句話點出寵物從看家變家人，不逐圖報流水帳',
      quote: 'pets have moved from backyards to the very center of family life in Taiwan.',
      note: '比寫 In the first picture, we can see... 高明許多，第一句就抓住閱卷老師目光。'
    },
    {
      part: '第一段・今昔居家照護',
      role: '用 Whereas 連結過去育兒與今日養寵的居家畫面',
      quote: 'Whereas families once gathered around dining tables to feed infants..., many households today pamper dogs...',
      note: '一句對比就漂亮收束中圖與右圖，結構乾淨俐落。'
    },
    {
      part: '第二段・成因與觀察',
      role: '用 With + 受詞 + V-ing 點出高房價與工時長，再補表姊實例',
      quote: 'With housing prices climbing and work hours staying long, many young adults hesitate to raise children...',
      note: '既有具體生活實例，又有社會格局，輕鬆跨進優等區。'
    },
    {
      part: '第二段・雙面影響收束',
      role: '用 While 讓步子句兼顧「寵物商機／心靈陪伴」與「少子化挑戰」',
      quote: 'While this trend fuels a booming pet industry..., it also highlights Taiwan\'s shrinking birth rate.',
      note: '不偏頗、不空泛，漂亮回應題目「可能的影響」。'
    }
  ],
  highlights: [
    { phrase: 'moved from backyards to the very center of family life', tag: '破題畫面', color: 'teal', note: '比 more and more popular 更有具體變化感！' },
    { phrase: 'Whereas families once gathered around dining tables', tag: '結構轉折', color: 'blue', note: 'Whereas 開頭做今昔對比，是學測看圖作文最穩的高分利器。' },
    { phrase: 'With housing prices climbing and work hours staying long', tag: '句型變化', color: 'teal', note: 'with 分詞附帶狀況結構，文法句構立刻加分。' },
    { phrase: "highlights Taiwan's shrinking birth rate", tag: '精準搭配', color: 'amber', note: '比 make low birth rate get worse 精煉許多。' }
  ],
  gapChecks: [
    '📌 擺脫「In the first picture...」：中分卷常一張圖寫一句，容易變流水帳；高分範文改用「戶外公園 vs 室內居家」自然串聯三張圖。',
    '📌 基本扣分先歸零：childs（應為 children）、diference、would rather + V-ing（應接原形）都是考場最可惜的失分點。',
    '📌 舉一個身邊實例：第二段加入 1 句像「表姊加班回家有柯基陪伴」的真實細節，內容分數馬上拉開差距。'
  ],
  patterns: [
    {
      id: 'p-pets-1',
      level: 'intermediate',
      name: '句型 1｜Whereas 過去..., 今日...（看圖對比必殺技）',
      whyForYou: '把中圖（育兒）與右圖（養毛小孩）漂亮合成一句高分對比句，取代零碎的 In the past... Today...',
      yourWeakSentence: 'In the past, parents spent time feeding babies with bottles. Today, however, many people use spoons to feed their dogs.',
      modelSentence: 'Whereas families once spent evenings feeding infants, many households today pamper dogs like children.',
      templateParts: [
        { type: 'fixed', text: 'Whereas families once ' },
        { type: 'slot', key: 'past', label: '過去場景（過去式動詞開頭）', placeholder: 'spent evenings bottle-feeding infants' },
        { type: 'fixed', text: ', many households today ' },
        { type: 'slot', key: 'now', label: '今日場景（現在式動詞開頭）', placeholder: 'pamper their pets with cozy outfits and toys' },
        { type: 'fixed', text: '.' }
      ],
      sampleAnswers: { past: 'gathered around the table to check homework', now: 'spoon-feed their dogs and buy tall cat trees' }
    },
    {
      id: 'p-pets-2',
      level: 'intermediate',
      name: '句型 2｜With + 名詞 + V-ing, 結果...（精簡帶出社會成因）',
      whyForYou: '取代冗長的 First, raising a child costs too much money and time, so...，一句展現高中句構功力。',
      yourWeakSentence: 'Raising a child costs too much money and time, so many young couples would rather raising a dog than having a baby.',
      modelSentence: 'With living costs rising every year, many young adults choose to adopt pets instead of raising children.',
      templateParts: [
        { type: 'fixed', text: 'With ' },
        { type: 'slot', key: 'bg', label: '背景壓力（名詞 + V-ing，如 housing prices climbing）', placeholder: 'housing prices climbing rapidly' },
        { type: 'fixed', text: ', many young adults choose to ' },
        { type: 'slot', key: 'choice', label: '選擇動作（原形動詞開頭）', placeholder: 'adopt a pet instead of raising children' },
        { type: 'fixed', text: '.' }
      ],
      sampleAnswers: { bg: 'living costs rising and work hours staying long', choice: 'keep a dog for warm companionship' }
    },
    {
      id: 'p-pets-3',
      level: 'foundation',
      name: '🟢 基礎救命句型｜While [正面影響], this trend may also [隱憂].（雙面收尾）',
      whyForYou: '取代模糊的 I think this is good and bad，用一句話穩穩收束「正面陪伴＋少子化隱憂」。',
      yourWeakSentence: 'I think this is good and bad.',
      modelSentence: 'While pets bring genuine warmth to lonely workers, this trend may also deepen Taiwan\'s declining birth rate.',
      templateParts: [
        { type: 'fixed', text: 'While pets ' },
        { type: 'slot', key: 'pro', label: '正面好處（現在式動詞開頭）', placeholder: 'bring real comfort to busy workers' },
        { type: 'fixed', text: ', this trend may also ' },
        { type: 'slot', key: 'con', label: '可能隱憂（原形動詞開頭）', placeholder: 'deepen Taiwan\'s low birth rate' },
        { type: 'fixed', text: '.' }
      ],
      sampleAnswers: { pro: 'offer unconditional warmth after a long day', con: 'lead to an aging society in the future' }
    }
  ]
};

const GSAT_TYPHOON_PACK = {
  modelId: 'model-gsat-114-typhoon',
  modelTitle: DEFAULT_MODEL_LIBRARY[1].title,
  modelText: DEFAULT_MODEL_LIBRARY[1].text,
  structureMap: [
    {
      part: '第一段・雙場景對比',
      role: '用 In one scenario... In the other, however... 俐落切換風雨與放晴',
      quote: 'In one scenario, fierce winds bend street trees... In the other, however, the storm shifts course unexpectedly...',
      note: '畫面對比強烈，比 In one picture / In another picture 更自然有文采。'
    },
    {
      part: '第二段・真實對比經驗',
      role: '寫自己經歷過的「放晴逛街」與「強風吹倒路標」兩種回憶',
      quote: 'Even so, I remembered another typhoon two years earlier when a sudden squall toppled road signs...',
      note: '用真實細節撐起「安全優先」的立場，完全不會淪為八股說教。'
    }
  ],
  highlights: [
    { phrase: 'turning an emergency day off into an unscheduled holiday', tag: '畫面精準', color: 'teal', note: '一句點破台灣颱風假放晴逛百貨的獨特現象。' },
    { phrase: 'shifts course unexpectedly', tag: '精準搭配', color: 'amber', note: '「颱風出人意料轉向」，取代中式 changes its way。' },
    { phrase: "gamble with commuters' lives", tag: '觀點有力', color: 'blue', note: '「拿通勤族的性命當賭注」，立論瞬間很有份量。' }
  ],
  gapChecks: [
    '📌 常見錯誤清單：大雨是 heavy rain（不是 big rain）、很喜歡是 really like（不是 very like）、停課是 classes were canceled（不是 school was canceled）。',
    '📌 形容詞 -ed/-ing 與介系詞：人感到興奮用 excited；instead of 後面接 V-ing（instead of hanging out）。',
    '📌 讓觀點更立體：把「喜歡放假」和「安全／服務業辛苦」寫成對照，比單寫好玩有深度得多。'
  ],
  patterns: [
    {
      id: 'p-typ-1',
      level: 'intermediate',
      name: '句型 1｜In one scenario..., In the other, however...（對比雙情景）',
      whyForYou: '非常適合「兩種對比情景」題型，告別單調的 In one picture / In another picture。',
      yourWeakSentence: 'In one picture, the rain is very big. In another picture, no rain and no wind.',
      modelSentence: 'In one scenario, torrential rain floods the streets; in the other, however, calm skies draw crowds to shopping malls.',
      templateParts: [
        { type: 'fixed', text: 'In one scenario, ' },
        { type: 'slot', key: 's1', label: '風雨情景（完整句子）', placeholder: 'heavy rain and fierce winds keep families indoors' },
        { type: 'fixed', text: '; in the other, however, ' },
        { type: 'slot', key: 's2', label: '放晴情景（完整句子）', placeholder: 'calm weather turns the day into an extra holiday' },
        { type: 'fixed', text: '.' }
      ],
      sampleAnswers: { s1: 'fierce gusts bend trees and flood narrow alleys', s2: 'dry streets send crowds flocking to movie theaters' }
    },
    {
      id: 'p-typ-2',
      level: 'foundation',
      name: '🟢 基礎救命句型｜Although..., I believe people should ... instead of V-ing.（去 Although...but）',
      whyForYou: '一次修正「Although + but 連用」跟「instead of 忘記加 ing」兩個最常被扣分的點！',
      yourWeakSentence: 'Although typhoon day is good, but sometimes the rain is dangerous. People should stay home instead of hang out.',
      modelSentence: 'Although I enjoy having an extra day off, I believe people should stay home instead of hanging out carelessly.',
      templateParts: [
        { type: 'fixed', text: 'Although I enjoy ' },
        { type: 'slot', key: 'like', label: '放假好處（V-ing 或名詞）', placeholder: 'having an extra day to rest' },
        { type: 'fixed', text: ', I believe people should stay safe indoors instead of ' },
        { type: 'slot', key: 'avoid', label: '應避免的外出行為（一定要 V-ing！）', placeholder: 'hanging out at crowded malls' },
        { type: 'fixed', text: '.' }
      ],
      sampleAnswers: { like: 'sleeping late on a typhoon day', avoid: 'going out carelessly during a storm warning' }
    }
  ]
};

const DAILY_BOBA_PACK = {
  modelId: 'model-daily-boba',
  modelTitle: DEFAULT_MODEL_LIBRARY[2].title,
  modelText: DEFAULT_MODEL_LIBRARY[2].text,
  structureMap: [
    { part: '開場・踩點新店', role: '用生活動詞 check out 取代千篇一律的 went to', quote: 'Lily and I finally checked out the new bubble tea spot...', note: '語氣立刻變得像跟朋友聊天！' },
    { part: '轉折・排隊值得', role: '用 made the wait totally worth it 帶出幸福感', quote: 'the first sip of brown sugar milk tea made the wait totally worth it.', note: '比 taste really delicious 更有畫面感。' },
    { part: '收尾・紓壓共鳴', role: '用 took a huge weight off my mind 表達放心', quote: 'vent about our upcoming exam over boba took a huge weight off my mind.', note: '日常寫日記、發社群都超自然！' }
  ],
  highlights: [
    { phrase: 'checked out the new bubble tea spot', tag: '道地動詞', color: 'teal', note: '「去踩點一家新店」，母語者日常最高頻說法。' },
    { phrase: 'made the wait totally worth it', tag: '情緒張力', color: 'amber', note: '「讓剛剛的等待完全值得！」' },
    { phrase: 'took a huge weight off my mind', tag: '自然片語', color: 'blue', note: '「讓我心裡鬆了一大口氣」。' }
  ],
  gapChecks: [
    '📌 過去式一致：日記描述剛發生的事要通篇維持過去式（went / waited / tasted / felt）。',
    '📌 去中式直譯：腳痠用 my feet were sore，不寫 my legs were tired 或 my foot is pain。'
  ],
  patterns: [
    {
      id: 'p-d1-1',
      level: 'intermediate',
      name: '句型 1｜Even though..., ... made the wait totally worth it.（排隊美食萬用句）',
      whyForYou: '學這一句，以後去排任何拉麵店、咖啡廳、演唱會都能直接照樣造句！',
      yourWeakSentence: 'Although my legs were very tired, the brown sugar milk tea taste really delicious!',
      modelSentence: 'Even though my feet were sore, the first sip of brown sugar milk tea made the wait totally worth it.',
      templateParts: [
        { type: 'fixed', text: 'Even though ' },
        { type: 'slot', key: 'hard', label: '辛苦小抱怨（過去式，例：my feet were sore）', placeholder: 'my feet were sore from standing in line' },
        { type: 'fixed', text: ', ' },
        { type: 'slot', key: 'good', label: '讓人驚豔的亮點（例：the first sip of milk tea）', placeholder: 'the first sip of brown sugar milk tea' },
        { type: 'fixed', text: ' made the wait totally worth it.' }
      ],
      sampleAnswers: { hard: 'we had to wait twenty minutes in the heat', good: 'that icy brown sugar milk tea' }
    },
    {
      id: 'p-d1-2',
      level: 'intermediate',
      name: '句型 2｜Chatting about ... over ... took a huge weight off my mind.',
      whyForYou: '取代平淡的 We talked a lot about... and felt much better，一秒變自然英文。',
      yourWeakSentence: 'We talked a lot about our coming exam and feel much better.',
      modelSentence: 'Chatting about our upcoming exam over boba took a huge weight off my mind.',
      templateParts: [
        { type: 'fixed', text: 'Chatting about ' },
        { type: 'slot', key: 'topic', label: '聊的煩惱（例：our upcoming exam）', placeholder: 'our upcoming exam' },
        { type: 'fixed', text: ' over ' },
        { type: 'slot', key: 'drink', label: '配什麼吃喝（例：boba / coffee）', placeholder: 'coffee' },
        { type: 'fixed', text: ' took a huge weight off my mind.' }
      ],
      sampleAnswers: { topic: 'my work stress', drink: 'a cup of warm latte' }
    }
  ]
};

export const DEMO_MODEL_PACKS = {
  'gsat-115-pets-high': GSAT_PETS_MID_PACK,
  'gsat-115-pets-mid': GSAT_PETS_MID_PACK,
  'gsat-115-pets-low': GSAT_PETS_MID_PACK,
  'gsat-114-typhoon-high': GSAT_TYPHOON_PACK,
  'gsat-114-typhoon-mid': GSAT_TYPHOON_PACK,
  'gsat-114-typhoon-low': GSAT_TYPHOON_PACK,
  'daily-boba-high': DAILY_BOBA_PACK,
  'daily-boba-mid': DAILY_BOBA_PACK,
  'daily-boba-low': DAILY_BOBA_PACK
};

// Build Prompt for User's Own AI: X-Ray Model Essay + Generate Level-Matched Sentence Patterns
export function buildModelAnalysisPrompt(exam, modelText = '', hasImage = false, lang = 'zh-TW') {
  const pack = resolvePack(exam.packId);
  const tier = getProficiencyTier(exam);
  const weakList = (exam.result.issues || [])
    .slice(0, 5)
    .map((iss) => `- 原文「${iss.original}」(${iss.category})`)
    .join('\n');

  return localizePrompt(`你是專業的「EssayDot 範文解剖與黃金句型教練」。
請幫我把「使用者匯入的範文」做結構拆解，並依照「這位學生的真實能力程度 × 本篇主題 × 範文 × 學生草稿」，量身抽出 3 個最適合他立刻照樣造句提分的實用句型！

【考試目標與官方標準】
${pack.name}（${pack.sourceCitation}）
【學生目前程度分級】
得分：${exam.result.score}/${exam.result.maxScore} ${pack.unit} → 判定為「${tier.badge}」
分級選句型原則：${tier.desc}（若是基礎級，不要塞倒裝或冷僻字，請給最實用的保底句型。）

【本篇題目】
${exam.examPrompt || '（依範文與草稿主題判斷）'}

【學生自己寫出來的草稿】
${exam.result.originalText}

【學生這次的主要盲點】
${weakList || '（請對照草稿與範文找出 3 個最關鍵落差）'}

【使用者匯入的範文】
${hasImage && !modelText.trim() ? '（請先忠實辨識附圖中的範文全文填入 modelText，再進行以下拆解與句型設計！）' : modelText}

請「只輸出」一個合法的 JSON 物件（可用 \`\`\`json 包覆）：
{
  "modelTitle": "為這篇範文取一個簡短好辨識的標題",
  "modelText": "範文完整英文原文（若是拍照匯入則填辨識出的全文）",
  "structureMap": [
    {
      "part": "段落定位（例：第一段・開場句）",
      "role": "這段在考試中負責什麼得分任務",
      "quote": "範文中的關鍵英文短引句",
      "note": "台灣繁體中文白話說明這招為什麼得分"
    }
  ],
  "highlights": [
    {
      "phrase": "範文內值得畫色的精確英文片語（必須完全出現在 modelText 中）",
      "tag": "2-4字標籤（如：結構轉折 / 精準搭配 / 句型變化 / 基礎救命）",
      "color": "teal 或 amber 或 blue",
      "note": "台灣繁體中文解釋為什麼加分"
    }
  ],
  "gapChecks": [
    "對照範文與學生草稿的第 1 個最關鍵落差（台灣繁體中文，具體指出學生漏了什麼或寫太白）",
    "第 2 個關鍵落差",
    "第 3 個關鍵落差"
  ],
  "patterns": [
    {
      "id": "pat-1",
      "level": "${tier.id}",
      "name": "句型 1｜簡短中文名稱（務必輸出共 3 個緊扣本篇主題的句型：pat-1、pat-2、pat-3，嚴禁離題）",
      "whyForYou": "台灣繁體中文說明這個句型怎麼升級學生在這篇草稿裡寫的句子",
      "yourWeakSentence": "從學生草稿中挑出最需要用此句型升級的那一句",
      "modelSentence": "從上方同主題範文（modelText）裡對應抽出來的完整英文示範句",
      "templateParts": [
        { "type": "fixed", "text": "固定英文前段 " },
        { "type": "slot", "key": "s1", "label": "填空提示（中文說明詞性，並緊扣本篇主題）", "placeholder": "與本篇主題相關的英文小提示" },
        { "type": "fixed", "text": " 固定英文後段." }
      ],
      "sampleAnswers": { "s1": "與本篇主題相關的參考填空答案" }
    }
  ]
}
（提醒：patterns 陣列請務必填滿 3 個不同句型物件 pat-1、pat-2、pat-3，全部都必須緊扣這次的主題與上方範文！）`, lang, [modelText, exam.examPrompt, exam.result.originalText]);
}

// Build Prompt for User's Own AI: Generate a Same-Topic High-Scoring Model Essay + Structure Breakdown + 3 Level-Matched Patterns
export function buildSameTopicModelPrompt(exam, lang = 'zh-TW') {
  const pack = resolvePack(exam.packId);
  const tier = getProficiencyTier(exam);
  const weakList = (exam.result.issues || [])
    .slice(0, 5)
    .map((iss) => `- 原文「${iss.original}」(${iss.category})`)
    .join('\n');

  return localizePrompt(`你是「EssayDot 同主題考場高分範文與句型教練」。
請依「這位學生的本次題目與草稿主題」，寫一篇符合【${pack.name}】官方標準的「同主題高分原創範文」，並同時完成結構拆解、與學生草稿的 3 個落差對照，以及 3 個適合學生目前程度的照樣造句骨架。

【考試目標與官方標準】
${pack.name}（${pack.sourceCitation}）
${pack.targetWords ? `建議字數與分段：${pack.targetWords}` : ''}

【寫作鐵律（避免 AI 味）】
- 寫出真實高分考生會寫的自然英文，嚴禁使用破折號「—」與 AI 套話（如 delve, tapestry, beacon, testament, in today's fast-paced world, plays a pivotal role）。
- 保留與學生草稿相同的題目背景與寫作立場（或互補視角），讓學生能直接對照怎麼把同一個題目寫好。

【本篇題目】
${exam.examPrompt || '（請直接依下方學生草稿內容判斷本篇主題與寫作要求）'}

【學生目前程度分級】
得分：${exam.result.score}/${exam.result.maxScore} ${pack.unit} → 判定為「${tier.badge}」
分級選句型原則：${tier.desc}

【學生自己寫出來的草稿】
${exam.result.originalText}

【學生這次的主要盲點】
${weakList || '（請對照學生草稿找出 3 個最關鍵落差）'}

請「只輸出」一個合法的 JSON 物件（可用 \`\`\`json 包覆）：
{
  "modelTitle": "為這篇同主題範文取一個簡短中文標題（例：同主題高分範文・賞花季人潮與生態）",
  "modelText": "依本篇主題原創撰寫的完整英文高分範文（自然道地、符合考試字數與分段）",
  "structureMap": [
    {
      "part": "段落定位（例：第一段・切題開場）",
      "role": "這段在考試中負責什麼得分任務",
      "quote": "範文中的關鍵英文短引句",
      "note": "台灣繁體中文白話說明這招為什麼得分"
    }
  ],
  "highlights": [
    {
      "phrase": "範文內值得畫色的精確英文片語（必須完全出現在 modelText 中）",
      "tag": "2-4字標籤（如：結構轉折 / 精準搭配 / 句型變化 / 基礎救命）",
      "color": "teal 或 amber 或 blue",
      "note": "台灣繁體中文解釋為什麼加分"
    }
  ],
  "gapChecks": [
    "對照範文與學生草稿的第 1 個最關鍵落差（台灣繁體中文，具體指出學生漏了什麼或寫太白）",
    "第 2 個關鍵落差",
    "第 3 個關鍵落差"
  ],
  "patterns": [
    {
      "id": "pat-1",
      "level": "${tier.id}",
      "name": "句型 1｜簡短中文名稱（務必輸出共 3 個緊扣本篇主題的句型：pat-1、pat-2、pat-3，嚴禁離題）",
      "whyForYou": "台灣繁體中文說明這個句型怎麼升級學生在這篇草稿裡寫的句子",
      "yourWeakSentence": "從學生草稿中挑出最需要用此句型升級的那一句",
      "modelSentence": "從上方同主題範文（modelText）裡對應抽出來的完整英文示範句",
      "templateParts": [
        { "type": "fixed", "text": "固定英文前段 " },
        { "type": "slot", "key": "s1", "label": "填空提示（中文說明詞性，並緊扣本篇主題）", "placeholder": "與本篇主題相關的英文小提示" },
        { "type": "fixed", "text": " 固定英文後段." }
      ],
      "sampleAnswers": { "s1": "與本篇主題相關的參考填空答案" }
    }
  ]
}
（提醒：patterns 陣列請務必填滿 3 個不同句型物件 pat-1、pat-2、pat-3，全部都必須緊扣這次的主題與上方範文！）`, lang, [exam.examPrompt, exam.result.originalText]);
}

// Build Prompt for User's Own AI: Verify Student's Slot-Filled Sentence
export function buildPatternCheckPrompt(exam, pattern, builtSentence, lang = 'zh-TW') {
  const pack = resolvePack(exam.packId);
  const tier = getProficiencyTier(exam);
  const skeleton = (pattern.templateParts || [])
    .map((p) => (p.type === 'slot' ? `[${p.label}]` : p.text))
    .join('');

  return localizePrompt(`你是親切但精準的英文造句教練，請幫我驗收學生剛剛用「照樣造句」寫出來的這一句！

- 考試目標：${pack.name}（學生目前程度：${tier.short}）
- 練習句型：${pattern.name}
- 句型骨架：${skeleton}
- 學生原本寫得卡卡的原句：${pattern.yourWeakSentence || '（無）'}
- 學生剛剛套句型造出來的新句子：
"${builtSentence}"

請先用台灣繁體中文簡潔回覆（讓學生在對話框就能直接看懂）：
1. 評級（🌟 滿分過關 / 👍 很棒只差微調 / 🔧 再修一下就穩了）
2. 具體點出「這句練習句為什麼還不夠好」（文法／詞性／搭配／語氣哪裡卡住，直接點出原因）
3. 給一句保留學生想法的精修高分英文句，並說明為什麼這樣改更得分

最後請附上一個 \`\`\`json\`\`\` 區塊（讓學生可以直接貼回 EssayDot 展開診斷對照與存檔）：
\`\`\`json
{
  "verdict": "🌟 滿分過關 / 👍 很棒只差微調 / 🔧 再修一下就穩了",
  "studentSentence": "${builtSentence.replace(/"/g, '\\"')}",
  "weaknesses": [
    "第 1 個具體不夠好的地方與原因（台灣繁體中文）",
    "第 2 個可以更自然或更得分的地方（若已完美可寫優點）"
  ],
  "polishedSentence": "保留學生原本想法的精修高分英文句子",
  "whyBetter": "台灣繁體中文一句話說明精修後為什麼更道地得分"
}
\`\`\``, lang, [builtSentence, pattern.yourWeakSentence]);
}

export function assemblePatternSentence(pattern, slotValues = {}) {
  return (pattern.templateParts || [])
    .map((part) => {
      if (part.type === 'fixed') return part.text;
      const v = (slotValues[part.key] || '').trim();
      return v || `[${part.placeholder || part.label}]`;
    })
    .join('')
    .replace(/\s+([,.;!?])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

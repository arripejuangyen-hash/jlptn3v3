import { Mondai } from "@/lib/types";

// Set soal Bahasa #3 — independen dari set #1 dan #2

export const mondai1C: Mondai = {
  id: "lang3-mondai-1",
  number: 1,
  title: "Kanji Reading",
  instruction: "＿＿＿のことばの読み方として最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 1,
      prompt: "彼女は音楽の才能があると先生に言われた。",
      underline: "才能",
      choices: [
        { id: 1, text: "さいのう" },
        { id: 2, text: "ざいのう" },
        { id: 3, text: "さいねん" },
        { id: 4, text: "ざいねん" },
      ],
      answer: 1,
    },
    {
      id: 2,
      prompt: "この地域では毎年夏に大きな祭りが行われる。",
      underline: "地域",
      choices: [
        { id: 1, text: "ちき" },
        { id: 2, text: "じいき" },
        { id: 3, text: "ちいき" },
        { id: 4, text: "じき" },
      ],
      answer: 3,
    },
    {
      id: 3,
      prompt: "彼は責任感が強く、仕事を最後までやり遂げる。",
      underline: "責任感",
      choices: [
        { id: 1, text: "せきにんかん" },
        { id: 2, text: "せきにんがん" },
        { id: 3, text: "せきにいかん" },
        { id: 4, text: "せきにいがん" },
      ],
      answer: 1,
    },
    {
      id: 4,
      prompt: "台風の影響で電車が遅延した。",
      underline: "遅延",
      choices: [
        { id: 1, text: "ちえん" },
        { id: 2, text: "ちねん" },
        { id: 3, text: "おくえん" },
        { id: 4, text: "おくれん" },
      ],
      answer: 1,
    },
    {
      id: 5,
      prompt: "この映画の主人公は孤独な生活を送っている。",
      underline: "孤独",
      choices: [
        { id: 1, text: "こどく" },
        { id: 2, text: "こうどく" },
        { id: 3, text: "こどう" },
        { id: 4, text: "こうどう" },
      ],
      answer: 1,
    },
    {
      id: 6,
      prompt: "友人に勧められて、その本を読んでみた。",
      underline: "勧められて",
      choices: [
        { id: 1, text: "たのまれて" },
        { id: 2, text: "すすめられて" },
        { id: 3, text: "もとめられて" },
        { id: 4, text: "あつめられて" },
      ],
      answer: 2,
    },
    {
      id: 7,
      prompt: "彼女の発言は、その場の雰囲気を壊してしまった。",
      underline: "雰囲気",
      choices: [
        { id: 1, text: "ふんいき" },
        { id: 2, text: "ふうんき" },
        { id: 3, text: "ふんいけ" },
        { id: 4, text: "ふういき" },
      ],
      answer: 1,
    },
    {
      id: 8,
      prompt: "この薬は食後に服用してください。",
      underline: "服用",
      choices: [
        { id: 1, text: "ふくよう" },
        { id: 2, text: "ぶくよう" },
        { id: 3, text: "ふくゆう" },
        { id: 4, text: "ぶくゆう" },
      ],
      answer: 1,
    },
  ],
};

export const mondai2C: Mondai = {
  id: "lang3-mondai-2",
  number: 2,
  title: "Orthography",
  instruction: "＿＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 9,
      prompt: "彼はいつも時間をまもる人だ。",
      underline: "まもる",
      choices: [
        { id: 1, text: "待る" },
        { id: 2, text: "守る" },
        { id: 3, text: "保る" },
        { id: 4, text: "防る" },
      ],
      answer: 2,
    },
    {
      id: 10,
      prompt: "この計画はじつげんが難しいと思う。",
      underline: "じつげん",
      choices: [
        { id: 1, text: "実現" },
        { id: 2, text: "実験" },
        { id: 3, text: "実源" },
        { id: 4, text: "実験" },
      ],
      answer: 1,
    },
    {
      id: 11,
      prompt: "彼女はあたらしい仕事にちょうせんした。",
      underline: "ちょうせん",
      choices: [
        { id: 1, text: "挑線" },
        { id: 2, text: "調線" },
        { id: 3, text: "挑戦" },
        { id: 4, text: "調戦" },
      ],
      answer: 3,
    },
    {
      id: 12,
      prompt: "このかいぎには全員が参加する予定だ。",
      underline: "かいぎ",
      choices: [
        { id: 1, text: "会義" },
        { id: 2, text: "会議" },
        { id: 3, text: "快議" },
        { id: 4, text: "快義" },
      ],
      answer: 2,
    },
    {
      id: 13,
      prompt: "彼のえんぜつはとても上手だった。",
      underline: "えんぜつ",
      choices: [
        { id: 1, text: "演絶" },
        { id: 2, text: "演説" },
        { id: 3, text: "演節" },
        { id: 4, text: "宴説" },
      ],
      answer: 2,
    },
    {
      id: 14,
      prompt: "試験のけっかは来週発表される。",
      underline: "けっか",
      choices: [
        { id: 1, text: "結果" },
        { id: 2, text: "結可" },
        { id: 3, text: "決果" },
        { id: 4, text: "決可" },
      ],
      answer: 1,
    },
  ],
};

export const mondai3C: Mondai = {
  id: "lang3-mondai-3",
  number: 3,
  title: "Contextually-defined Expressions",
  instruction: "（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 15,
      prompt: "彼女は自分の（　　）を信じて、最後まであきらめなかった。",
      choices: [
        { id: 1, text: "可能性" },
        { id: 2, text: "必要性" },
        { id: 3, text: "重要性" },
        { id: 4, text: "安全性" },
      ],
      answer: 1,
    },
    {
      id: 16,
      prompt: "会議の日程が（　　）になったので、参加者全員に連絡した。",
      choices: [
        { id: 1, text: "変化" },
        { id: 2, text: "変更" },
        { id: 3, text: "変動" },
        { id: 4, text: "変換" },
      ],
      answer: 2,
    },
    {
      id: 17,
      prompt: "彼はどんな困難な状況でも（　　）を失わない人だ。",
      choices: [
        { id: 1, text: "冷静さ" },
        { id: 2, text: "正確さ" },
        { id: 3, text: "親切さ" },
        { id: 4, text: "丁寧さ" },
      ],
      answer: 1,
    },
    {
      id: 18,
      prompt: "彼女は友人の悩みを（　　）聞いてあげた。",
      choices: [
        { id: 1, text: "にこにこ" },
        { id: 2, text: "うろうろ" },
        { id: 3, text: "じっくり" },
        { id: 4, text: "ぶらぶら" },
      ],
      answer: 3,
    },
    {
      id: 19,
      prompt: "この町は観光客が多く、毎年（　　）が増えている。",
      choices: [
        { id: 1, text: "訪問者" },
        { id: 2, text: "来訪者" },
        { id: 3, text: "観覧者" },
        { id: 4, text: "見学者" },
      ],
      answer: 2,
    },
    {
      id: 20,
      prompt: "彼の作品は（　　）が高く、多くの人に愛されている。",
      choices: [
        { id: 1, text: "評判" },
        { id: 2, text: "評価" },
        { id: 3, text: "評論" },
        { id: 4, text: "評定" },
      ],
      answer: 1,
    },
    {
      id: 21,
      prompt: "仕事が忙しくて、最近（　　）が足りていない。",
      choices: [
        { id: 1, text: "運動" },
        { id: 2, text: "睡眠" },
        { id: 3, text: "学習" },
        { id: 4, text: "会話" },
      ],
      answer: 2,
    },
    {
      id: 22,
      prompt: "彼女は（　　）な性格で、誰とでもすぐ仲良くなれる。",
      choices: [
        { id: 1, text: "内向的" },
        { id: 2, text: "消極的" },
        { id: 3, text: "社交的" },
        { id: 4, text: "独立的" },
      ],
      answer: 3,
    },
    {
      id: 23,
      prompt: "彼は大事な話をするとき、いつも（　　）をくれる。",
      choices: [
        { id: 1, text: "合図" },
        { id: 2, text: "手紙" },
        { id: 3, text: "返事" },
        { id: 4, text: "連絡" },
      ],
      answer: 1,
    },
    {
      id: 24,
      prompt: "この製品は（　　）が高いので、多くの企業が採用している。",
      choices: [
        { id: 1, text: "信頼性" },
        { id: 2, text: "可能性" },
        { id: 3, text: "重要性" },
        { id: 4, text: "必要性" },
      ],
      answer: 1,
    },
    {
      id: 25,
      prompt: "彼女は新しい環境に（　　）するのが得意だ。",
      choices: [
        { id: 1, text: "対応" },
        { id: 2, text: "応用" },
        { id: 3, text: "適応" },
        { id: 4, text: "反応" },
      ],
      answer: 3,
    },
  ],
};

export const mondai4C: Mondai = {
  id: "lang3-mondai-4",
  number: 4,
  title: "Paraphrases",
  instruction: "＿＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 26,
      prompt: "彼の説明はとても明瞭だった。",
      underline: "明瞭",
      choices: [
        { id: 1, text: "わかりにくい" },
        { id: 2, text: "はっきりしている" },
        { id: 3, text: "むずかしい" },
        { id: 4, text: "ながい" },
      ],
      answer: 2,
    },
    {
      id: 27,
      prompt: "彼女はただちに行動を起こした。",
      underline: "ただちに",
      choices: [
        { id: 1, text: "ゆっくり" },
        { id: 2, text: "かならず" },
        { id: 3, text: "すぐに" },
        { id: 4, text: "たまに" },
      ],
      answer: 3,
    },
    {
      id: 28,
      prompt: "この仕事はアシスタントが担当します。",
      underline: "アシスタント",
      choices: [
        { id: 1, text: "部長" },
        { id: 2, text: "助手" },
        { id: 3, text: "先輩" },
        { id: 4, text: "専門家" },
      ],
      answer: 2,
    },
    {
      id: 29,
      prompt: "その計画は頓挫してしまった。",
      underline: "頓挫した",
      choices: [
        { id: 1, text: "うまくいった" },
        { id: 2, text: "終わった" },
        { id: 3, text: "途中で止まった" },
        { id: 4, text: "始まった" },
      ],
      answer: 3,
    },
    {
      id: 30,
      prompt: "彼はいつも率先して行動する。",
      underline: "率先して",
      choices: [
        { id: 1, text: "人より先に進んで" },
        { id: 2, text: "ゆっくりと" },
        { id: 3, text: "ひとりで" },
        { id: 4, text: "いやいや" },
      ],
      answer: 1,
    },
  ],
};

export const mondai5C: Mondai = {
  id: "lang3-mondai-5",
  number: 5,
  title: "Usage",
  instruction: "つぎのことばの使い方として最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 31,
      prompt: "断る",
      choices: [
        { id: 1, text: "彼女は友達の誘いを断って、家で勉強することにした。" },
        { id: 2, text: "彼は電話を断って、メッセージを送った。" },
        { id: 3, text: "先生は授業を断って、テストを始めた。" },
        { id: 4, text: "彼女は料理を断って、外食することにした。" },
      ],
      answer: 1,
    },
    {
      id: 32,
      prompt: "手間",
      choices: [
        { id: 1, text: "彼はいつも手間が短くて、すぐ仕事が終わる。" },
        { id: 2, text: "この料理は手間がかかるが、とてもおいしい。" },
        { id: 3, text: "彼女は手間が高くて、みんなに尊敬されている。" },
        { id: 4, text: "あの店は手間がいいので、いつも混んでいる。" },
      ],
      answer: 2,
    },
    {
      id: 33,
      prompt: "あいまい",
      choices: [
        { id: 1, text: "彼の返事はあいまいで、賛成なのか反対なのかわからない。" },
        { id: 2, text: "この部屋はあいまいで、とても過ごしやすい。" },
        { id: 3, text: "彼女の発音はあいまいで、とても正確だ。" },
        { id: 4, text: "その計画はあいまいで、すぐに実行できる。" },
      ],
      answer: 1,
    },
    {
      id: 34,
      prompt: "積極的",
      choices: [
        { id: 1, text: "彼女は積極的な性格で、人前で話すのが苦手だ。" },
        { id: 2, text: "彼は積極的に新しいことに挑戦するので、成長が早い。" },
        { id: 3, text: "あの店員は積極的で、お客さんに声をかけない。" },
        { id: 4, text: "この方法は積極的で、時間がかかりすぎる。" },
      ],
      answer: 2,
    },
    {
      id: 35,
      prompt: "乗り越える",
      choices: [
        { id: 1, text: "彼は毎朝バスに乗り越えて会社に行く。" },
        { id: 2, text: "彼女は試験の問題を乗り越えて、全部答えた。" },
        { id: 3, text: "彼は多くの困難を乗り越えて、夢を実現した。" },
        { id: 4, text: "彼女は新しい料理を乗り越えて、メニューに加えた。" },
      ],
      answer: 3,
    },
  ],
};

export const languageMondaisC: Mondai[] = [
  mondai1C, mondai2C, mondai3C, mondai4C, mondai5C,
];

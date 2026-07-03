import { Mondai } from "@/lib/types";

// 問題1: Kanji Reading — membaca cara baca kanji yang digarisbawahi
export const mondai1: Mondai = {
  id: "lang-mondai-1",
  number: 1,
  title: "Kanji Reading",
  instruction:
    "＿＿＿のことばの読み方として最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 1,
      prompt: "この公園には西側に大きな入り口があります。",
      underline: "西側",
      choices: [
        { id: 1, text: "にしがわ" },
        { id: 2, text: "せいがわ" },
        { id: 3, text: "にしそく" },
        { id: 4, text: "せいそく" },
      ],
      answer: 1,
    },
    {
      id: 2,
      prompt: "彼の説明はとても複雑でわかりにくかった。",
      underline: "複雑",
      choices: [
        { id: 1, text: "ふくざつ" },
        { id: 2, text: "ふっさつ" },
        { id: 3, text: "ふくさつ" },
        { id: 4, text: "ふっざつ" },
      ],
      answer: 1,
    },
    {
      id: 3,
      prompt: "今朝、駅前で知らない人に道を聞かれた。",
      underline: "知らない",
      choices: [
        { id: 1, text: "しらない" },
        { id: 2, text: "ちらない" },
        { id: 3, text: "しれない" },
        { id: 4, text: "ちれない" },
      ],
      answer: 1,
    },
    {
      id: 4,
      prompt: "昨日の夜、急に頭痛がして薬を飲んだ。",
      underline: "頭痛",
      choices: [
        { id: 1, text: "とうつう" },
        { id: 2, text: "ずつう" },
        { id: 3, text: "とうづう" },
        { id: 4, text: "づつう" },
      ],
      answer: 2,
    },
    {
      id: 5,
      prompt: "この電車の終点は大きな駅です。",
      underline: "終点",
      choices: [
        { id: 1, text: "しゅうでん" },
        { id: 2, text: "じゅうてん" },
        { id: 3, text: "しゅうてん" },
        { id: 4, text: "じゅうでん" },
      ],
      answer: 3,
    },
    {
      id: 6,
      prompt: "弟は試合に負けて悔しい顔をしていた。",
      underline: "悔しい",
      choices: [
        { id: 1, text: "くるしい" },
        { id: 2, text: "さびしい" },
        { id: 3, text: "くやしい" },
        { id: 4, text: "きびしい" },
      ],
      answer: 3,
    },
    {
      id: 7,
      prompt: "祖母はいつも美しい着物を着ている。",
      underline: "美しい",
      choices: [
        { id: 1, text: "うつくしい" },
        { id: 2, text: "やさしい" },
        { id: 3, text: "めずらしい" },
        { id: 4, text: "すばらしい" },
      ],
      answer: 1,
    },
    {
      id: 8,
      prompt: "先日、田中さんから郵便で書類が届いた。",
      underline: "郵便",
      choices: [
        { id: 1, text: "ようびん" },
        { id: 2, text: "ゆうびん" },
        { id: 3, text: "ようべん" },
        { id: 4, text: "ゆうべん" },
      ],
      answer: 2,
    },
  ],
};

// 問題2: Orthography — menulis kata dalam kanji
export const mondai2: Mondai = {
  id: "lang-mondai-2",
  number: 2,
  title: "Orthography",
  instruction:
    "＿＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 9,
      prompt: "駅のまわりにはマンションがたくさんある。",
      underline: "まわり",
      choices: [
        { id: 1, text: "回り" },
        { id: 2, text: "周り" },
        { id: 3, text: "周囲" },
        { id: 4, text: "巡り" },
      ],
      answer: 2,
    },
    {
      id: 10,
      prompt: "この説明書のずを見ながら組み立ててください。",
      underline: "ず",
      choices: [
        { id: 1, text: "絵" },
        { id: 2, text: "図" },
        { id: 3, text: "表" },
        { id: 4, text: "字" },
      ],
      answer: 2,
    },
    {
      id: 11,
      prompt: "今月は出費が多くて、貯金がへった。",
      underline: "へった",
      choices: [
        { id: 1, text: "細った" },
        { id: 2, text: "低った" },
        { id: 3, text: "減った" },
        { id: 4, text: "消った" },
      ],
      answer: 3,
    },
    {
      id: 12,
      prompt: "この道路はほどうがせまくて危ない。",
      underline: "ほどう",
      choices: [
        { id: 1, text: "歩動" },
        { id: 2, text: "走道" },
        { id: 3, text: "歩道" },
        { id: 4, text: "走動" },
      ],
      answer: 3,
    },
    {
      id: 13,
      prompt: "ドアをノックする音がきこえた。",
      underline: "きこえた",
      choices: [
        { id: 1, text: "聴えた" },
        { id: 2, text: "聞こえた" },
        { id: 3, text: "聴こえた" },
        { id: 4, text: "聞えた" },
      ],
      answer: 2,
    },
    {
      id: 14,
      prompt: "彼女は明るくてしんせつな性格だ。",
      underline: "せいかく",
      choices: [
        { id: 1, text: "姓格" },
        { id: 2, text: "性各" },
        { id: 3, text: "性格" },
        { id: 4, text: "姓各" },
      ],
      answer: 3,
    },
  ],
};

// 問題3: Contextually-defined Expressions — mengisi kata yang sesuai konteks
export const mondai3: Mondai = {
  id: "lang-mondai-3",
  number: 3,
  title: "Contextually-defined Expressions",
  instruction: "（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 15,
      prompt: "東京とロンドンは（　　）が8時間あるので、連絡する時間に気をつけている。",
      choices: [
        { id: 1, text: "時代" },
        { id: 2, text: "時期" },
        { id: 3, text: "時速" },
        { id: 4, text: "時差" },
      ],
      answer: 4,
    },
    {
      id: 16,
      prompt: "雨で試合が中止になり、（　　）ので家でテレビを見た。",
      choices: [
        { id: 1, text: "くわしい" },
        { id: 2, text: "だらしない" },
        { id: 3, text: "しかたない" },
        { id: 4, text: "うらやましい" },
      ],
      answer: 3,
    },
    {
      id: 17,
      prompt: "彼は大学生のときに留学することを（　　）した。",
      choices: [
        { id: 1, text: "予想" },
        { id: 2, text: "決心" },
        { id: 3, text: "証明" },
        { id: 4, text: "仮定" },
      ],
      answer: 2,
    },
    {
      id: 18,
      prompt: "兄はいつも（　　）を言って、家族を笑わせる。",
      choices: [
        { id: 1, text: "感想" },
        { id: 2, text: "文句" },
        { id: 3, text: "冗談" },
        { id: 4, text: "自慢" },
      ],
      answer: 3,
    },
    {
      id: 19,
      prompt: "ホテルに着いたが部屋にまだ入れず、フロントに荷物を（　　）出かけた。",
      choices: [
        { id: 1, text: "預けて" },
        { id: 2, text: "泊めて" },
        { id: 3, text: "配って" },
        { id: 4, text: "与えて" },
      ],
      answer: 1,
    },
    {
      id: 20,
      prompt: "駅で、電車が遅れているという（　　）が流れた。",
      choices: [
        { id: 1, text: "ガイダンス" },
        { id: 2, text: "アナウンス" },
        { id: 3, text: "コマーシャル" },
        { id: 4, text: "スピーチ" },
      ],
      answer: 2,
    },
    {
      id: 21,
      prompt: "土曜日は混むと思っていたが、（　　）店はすいていた。",
      choices: [
        { id: 1, text: "突然" },
        { id: 2, text: "当然" },
        { id: 3, text: "案外" },
        { id: 4, text: "年中" },
      ],
      answer: 3,
    },
    {
      id: 22,
      prompt: "彼は若い頃から努力を重ね、ついに有名な作家に（　　）。",
      choices: [
        { id: 1, text: "なった" },
        { id: 2, text: "つもった" },
        { id: 3, text: "かさねた" },
        { id: 4, text: "つくった" },
      ],
      answer: 1,
    },
    {
      id: 23,
      prompt: "朝から何も食べていないので、おなかが（　　）だ。",
      choices: [
        { id: 1, text: "ぺらぺら" },
        { id: 2, text: "からから" },
        { id: 3, text: "ぺこぺこ" },
        { id: 4, text: "どきどき" },
      ],
      answer: 3,
    },
    {
      id: 24,
      prompt: "鈴木さんが転勤するという話は、本人から直接聞いたので（　　）情報だ。",
      choices: [
        { id: 1, text: "満足な" },
        { id: 2, text: "正常な" },
        { id: 3, text: "完全な" },
        { id: 4, text: "確実な" },
      ],
      answer: 4,
    },
    {
      id: 25,
      prompt: "工事の人が来て、壁にエアコンを（　　）くれた。",
      choices: [
        { id: 1, text: "取り付けて" },
        { id: 2, text: "取り上げて" },
        { id: 3, text: "受け入れて" },
        { id: 4, text: "引き受けて" },
      ],
      answer: 1,
    },
  ],
};

// 問題4: Paraphrases — kalimat dengan arti paling mirip
export const mondai4: Mondai = {
  id: "lang-mondai-4",
  number: 4,
  title: "Paraphrases",
  instruction:
    "＿＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 26,
      prompt: "この布はとても柔らかいです。",
      underline: "柔らかい",
      choices: [
        { id: 1, text: "やわらかい" },
        { id: 2, text: "ぬれた" },
        { id: 3, text: "かたい" },
        { id: 4, text: "きれいな" },
      ],
      answer: 1,
    },
    {
      id: 27,
      prompt: "彼女はさっき会議室を出ました。",
      underline: "さっき",
      choices: [
        { id: 1, text: "急いで" },
        { id: 2, text: "少し前に" },
        { id: 3, text: "もうすぐ" },
        { id: 4, text: "ゆっくり" },
      ],
      answer: 2,
    },
    {
      id: 28,
      prompt: "この資料はオフィスに置いてください。",
      underline: "オフィス",
      choices: [
        { id: 1, text: "居間" },
        { id: 2, text: "事務所" },
        { id: 3, text: "廊下" },
        { id: 4, text: "風呂" },
      ],
      answer: 2,
    },
    {
      id: 29,
      prompt: "今、山本さんが新人を指導しています。",
      underline: "指導",
      choices: [
        { id: 1, text: "調べて" },
        { id: 2, text: "答えて" },
        { id: 3, text: "聞いて" },
        { id: 4, text: "教えて" },
      ],
      answer: 4,
    },
    {
      id: 30,
      prompt: "もうこの話はおしまいにしましょう。",
      underline: "おしまいにしましょう",
      choices: [
        { id: 1, text: "休みましょう" },
        { id: 2, text: "食事にしましょう" },
        { id: 3, text: "終わりにしましょう" },
        { id: 4, text: "始めましょう" },
      ],
      answer: 3,
    },
  ],
};

// 問題5: Usage — penggunaan kata yang paling tepat dalam kalimat
export const mondai5: Mondai = {
  id: "lang-mondai-5",
  number: 5,
  title: "Usage",
  instruction:
    "つぎのことばの使い方として最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 31,
      prompt: "つかむ",
      choices: [
        { id: 1, text: "昨日の引っ越しで何度も重い荷物をつかんだので腰が痛い。" },
        { id: 2, text: "電車が急に止まったので、すぐに手すりをつかんだ。" },
        { id: 3, text: "風で帽子が飛ばされたが、隣の人が走ってつかんでくれた。" },
        { id: 4, text: "母親が、生まれたばかりの赤ちゃんを大事そうにつかんでいる。" },
      ],
      answer: 2,
    },
    {
      id: 32,
      prompt: "修理",
      choices: [
        { id: 1, text: "今朝、夫とけんかしたので、早く仲を修理したい。" },
        { id: 2, text: "腕をけがしたとき、この病院で修理してもらった。" },
        { id: 3, text: "自転車のタイヤがパンクしたので、店で修理してもらった。" },
        { id: 4, text: "私が間違えた漢字を、先生が赤いペンで修理してくれた。" },
      ],
      answer: 3,
    },
    {
      id: 33,
      prompt: "目的",
      choices: [
        { id: 1, text: "今日はたくさん商品が売れて、目的の10万円を超えました。" },
        { id: 2, text: "レストランを予約するとき、窓側の席がいいと目的を伝えた。" },
        { id: 3, text: "来週から1か月海外に出張する目的なので、準備が忙しい。" },
        { id: 4, text: "この研究の目的は、新しい薬の効果を調べることです。" },
      ],
      answer: 4,
    },
    {
      id: 34,
      prompt: "懐かしい",
      choices: [
        { id: 1, text: "子どものときの写真を見て、懐かしい気持ちになった。" },
        { id: 2, text: "ここは500年前に建てられた懐かしい城なので、見学者が多い。" },
        { id: 3, text: "結婚して20年たつので、夫とは懐かしい関係だ。" },
        { id: 4, text: "私と山田さんは、会ってすぐに懐かしい友達になった。" },
      ],
      answer: 1,
    },
    {
      id: 35,
      prompt: "変化",
      choices: [
        { id: 1, text: "友人の都合が悪くなって、食事の約束が来週に変化してしまった。" },
        { id: 2, text: "引っ越して住所が変化したので、みんなに知らせた。" },
        { id: 3, text: "スマートフォンが登場して、人々の生活は大きく変化した。" },
        { id: 4, text: "会議の司会は、田中さんから佐藤さんに変化するそうだ。" },
      ],
      answer: 3,
    },
  ],
};

export const languageMondais: Mondai[] = [
  mondai1,
  mondai2,
  mondai3,
  mondai4,
  mondai5,
];

import { Mondai } from "@/lib/types";

export const grammarMondai1C: Mondai = {
  id: "grammar3-mondai-1",
  number: 6,
  title: "Sentential Grammar 1 (Selecting grammar form)",
  instruction: "つぎの文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 1,
      prompt: "この仕事は難しい（　）、やりがいがあってとても楽しい。",
      choices: [
        { id: 1, text: "けれども" },
        { id: 2, text: "ために" },
        { id: 3, text: "ように" },
        { id: 4, text: "ほどに" },
      ],
      answer: 1,
    },
    {
      id: 2,
      prompt: "A「最近、料理を始めたんですね。」\nB「ええ。毎日少しずつ（　）ようにしています。」",
      choices: [
        { id: 1, text: "練習する" },
        { id: 2, text: "練習した" },
        { id: 3, text: "練習して" },
        { id: 4, text: "練習しない" },
      ],
      answer: 1,
    },
    {
      id: 3,
      prompt: "試験に合格する（　）、毎日3時間は勉強している。",
      choices: [
        { id: 1, text: "ために" },
        { id: 2, text: "ように" },
        { id: 3, text: "から" },
        { id: 4, text: "ので" },
      ],
      answer: 1,
    },
    {
      id: 4,
      prompt: "彼女は体調が悪い（　）、無理をして仕事に来た。",
      choices: [
        { id: 1, text: "のに" },
        { id: 2, text: "から" },
        { id: 3, text: "ので" },
        { id: 4, text: "ために" },
      ],
      answer: 1,
    },
    {
      id: 5,
      prompt: "この問題は難しすぎて、私（　）は解けない。",
      choices: [
        { id: 1, text: "には" },
        { id: 2, text: "にも" },
        { id: 3, text: "でも" },
        { id: 4, text: "にしか" },
      ],
      answer: 1,
    },
    {
      id: 6,
      prompt: "（デパートで）\n客「すみません、このコートのMサイズは（　）か。」\n店員「少々お待ちください。確認いたします。」",
      choices: [
        { id: 1, text: "ありますでしょう" },
        { id: 2, text: "ございますでしょう" },
        { id: 3, text: "ございますでしょうか" },
        { id: 4, text: "ありますでしょうか" },
      ],
      answer: 3,
    },
    {
      id: 7,
      prompt: "この映画は何度見ても（　）。それほど感動的な作品だ。",
      choices: [
        { id: 1, text: "飽きない" },
        { id: 2, text: "飽きる" },
        { id: 3, text: "飽きた" },
        { id: 4, text: "飽きなかった" },
      ],
      answer: 1,
    },
    {
      id: 8,
      prompt: "この報告書は部長（　）確認していただく必要があります。",
      choices: [
        { id: 1, text: "が" },
        { id: 2, text: "に" },
        { id: 3, text: "で" },
        { id: 4, text: "を" },
      ],
      answer: 2,
    },
    {
      id: 9,
      prompt: "姉「この服、どうかな？」\n妹「うーん、色はいいけど、サイズが少し大きい（　）よ。」",
      choices: [
        { id: 1, text: "ようだ" },
        { id: 2, text: "らしい" },
        { id: 3, text: "そうだ" },
        { id: 4, text: "はずだ" },
      ],
      answer: 3,
    },
    {
      id: 10,
      prompt: "（電話で）\n田中「佐藤さん、明日の打ち合わせの資料、送って（　）か。」\n佐藤「はい、今すぐ送ります。」",
      choices: [
        { id: 1, text: "くれません" },
        { id: 2, text: "もらいません" },
        { id: 3, text: "いただけません" },
        { id: 4, text: "あげません" },
      ],
      answer: 3,
    },
    {
      id: 11,
      prompt: "彼がそんな失礼なことを言う（　）。いつも礼儀正しい人なのに。",
      choices: [
        { id: 1, text: "はずがない" },
        { id: 2, text: "かもしれない" },
        { id: 3, text: "に違いない" },
        { id: 4, text: "ようだ" },
      ],
      answer: 1,
    },
    {
      id: 12,
      prompt: "先生は、授業が終わると、いつも学生の質問に（　）。",
      choices: [
        { id: 1, text: "答えてあげる" },
        { id: 2, text: "答えてくれる" },
        { id: 3, text: "答えてもらう" },
        { id: 4, text: "答えていただく" },
      ],
      answer: 2,
    },
    {
      id: 13,
      prompt: "外を見たら、空が暗くなってきた。もうすぐ雨が降り（　）。",
      choices: [
        { id: 1, text: "そうだ" },
        { id: 2, text: "らしい" },
        { id: 3, text: "ようだ" },
        { id: 4, text: "はずだ" },
      ],
      answer: 1,
    },
  ],
};

export const grammarMondai2C: Mondai = {
  id: "grammar3-mondai-2",
  number: 7,
  title: "Sentential Grammar 2 (Sentence composition)",
  instruction: "つぎの文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 14,
      prompt: "彼女は ＿＿ ＿＿ ★ ＿＿ 頑張っている。",
      choices: [
        { id: 1, text: "夢を" },
        { id: 2, text: "ために" },
        { id: 3, text: "かなえる" },
        { id: 4, text: "毎日" },
      ],
      answer: 4,
      explanation: "並べ替え：1(夢を)-3(かなえる)-2(ために)-4(毎日)。★には4「毎日」が入る。",
    },
    {
      id: 15,
      prompt: "（授業で）\n先生「宿題を ＿＿ ＿＿ ★ ＿＿ ください。」\n生徒「はい、わかりました。」",
      choices: [
        { id: 1, text: "忘れない" },
        { id: 2, text: "ように" },
        { id: 3, text: "提出することを" },
        { id: 4, text: "して" },
      ],
      answer: 3,
      explanation: "並べ替え：1(忘れない)-2(ように)-3(提出することを)-4(して)。★には3「提出することを」が入る。",
    },
    {
      id: 16,
      prompt: "去年から日本語を勉強している。話せば ＿＿ ＿＿ ★ ＿＿ 自信がついてきた。",
      choices: [
        { id: 1, text: "話すほど" },
        { id: 2, text: "上手に" },
        { id: 3, text: "なっていくのが" },
        { id: 4, text: "わかって" },
      ],
      answer: 3,
      explanation: "並べ替え：1(話すほど)-2(上手に)-3(なっていくのが)-4(わかって)。★には3「なっていくのが」が入る。",
    },
    {
      id: 17,
      prompt: "新しいアパートに引っ越した。駅から ＿＿ ＿＿ ★ ＿＿ 選んだ。",
      choices: [
        { id: 1, text: "遠くても" },
        { id: 2, text: "静かな" },
        { id: 3, text: "場所を" },
        { id: 4, text: "住みたかったので" },
      ],
      answer: 3,
      explanation: "並べ替え：1(遠くても)-2(静かな)-3(場所を)-4(住みたかったので)→選んだ。★には3「場所を」が入る。",
    },
    {
      id: 18,
      prompt: "健康のために ＿＿ ＿＿ ★ ＿＿ 大切らしい。",
      choices: [
        { id: 1, text: "規則正しい" },
        { id: 2, text: "生活を" },
        { id: 3, text: "送ること" },
        { id: 4, text: "が" },
      ],
      answer: 3,
      explanation: "並べ替え：1(規則正しい)-2(生活を)-3(送ること)-4(が)。★には3「送ること」が入る。",
    },
  ],
};

export const grammarMondai3C: Mondai = {
  id: "grammar3-mondai-3",
  number: 8,
  title: "Text Grammar",
  instruction: "つぎの文章を読んで、文章全体の内容を考えて、19 から 22 の中に入る最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 19,
      passage: `以下は、留学生の作文である。

アルバイト
キム　ジュノ

私は大学の近くのカフェでアルバイトをしています。日本に来たばかりのころ、日本語に自信がなくて、接客の仕事は難しいと　19　。お客さんに何か聞かれたとき、うまく答えられないかもしれないと心配でした。

でも、店長が最初から丁寧に教えてくれました。最初は簡単な注文を取ることから始めて、少しずつ仕事を覚えていきました。　20　、お客さんに「日本語が上手ですね」と言っていただいたとき、とてもうれしかったです。それからは自信を持って接客できるようになりました。

今は　21　外国人のお客さんが来たとき、少し自分の国の言葉で話しかけることもあります。お客さんがうれしそうな顔をすると、私もうれしくなります。

このアルバイトは、日本語だけでなく、人と話す力も身につけられる　22　。`,
      prompt: "19",
      choices: [
        { id: 1, text: "思います" },
        { id: 2, text: "思っていました" },
        { id: 3, text: "思うからです" },
        { id: 4, text: "思ってしまいます" },
      ],
      answer: 2,
    },
    {
      id: 20,
      prompt: "20",
      choices: [
        { id: 1, text: "そして" },
        { id: 2, text: "でも" },
        { id: 3, text: "だから" },
        { id: 4, text: "あるとき" },
      ],
      answer: 4,
    },
    {
      id: 21,
      prompt: "21",
      choices: [
        { id: 1, text: "どの" },
        { id: 2, text: "その" },
        { id: 3, text: "ある" },
        { id: 4, text: "あの" },
      ],
      answer: 3,
    },
    {
      id: 22,
      prompt: "22",
      choices: [
        { id: 1, text: "場所にしました" },
        { id: 2, text: "場所なのです" },
        { id: 3, text: "場所にしましょう" },
        { id: 4, text: "場所でしょうか" },
      ],
      answer: 2,
    },
  ],
};

export const grammarMondaisC: Mondai[] = [
  grammarMondai1C, grammarMondai2C, grammarMondai3C,
];

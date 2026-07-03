import { Mondai } from "@/lib/types";

// 文法 問題1: melengkapi kalimat dengan tata bahasa yang tepat
export const grammarMondai1: Mondai = {
  id: "grammar-mondai-1",
  number: 6,
  title: "Sentential Grammar 1 (Selecting grammar form)",
  instruction:
    "つぎの文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 1,
      prompt: "妹の部屋は何度（　）入っても、いつもきれいに片付いている。",
      choices: [
        { id: 1, text: "も" },
        { id: 2, text: "は" },
        { id: 3, text: "など" },
        { id: 4, text: "ぐらい" },
      ],
      answer: 1,
    },
    {
      id: 2,
      prompt:
        "A「今日の夜、ラーメン食べに行かない？」\nB「いいね。辛いラーメン（　）どう？」",
      choices: [
        { id: 1, text: "に" },
        { id: 2, text: "だけ" },
        { id: 3, text: "まで" },
        { id: 4, text: "なんか" },
      ],
      answer: 4,
    },
    {
      id: 3,
      prompt:
        "私は毎年、友人の誕生日に手紙を書く。手紙（　）、普段は恥ずかしくて言えない気持ちを伝えられるからだ。",
      choices: [
        { id: 1, text: "でなら" },
        { id: 2, text: "になら" },
        { id: 3, text: "でしか" },
        { id: 4, text: "にしか" },
      ],
      answer: 1,
    },
    {
      id: 4,
      prompt:
        "いつもは歩いて学校に行くが、今朝は（　）寒かったので電車に乗った。",
      choices: [
        { id: 1, text: "ちっとも" },
        { id: 2, text: "あまりに" },
        { id: 3, text: "次第に" },
        { id: 4, text: "今にも" },
      ],
      answer: 2,
    },
    {
      id: 5,
      prompt:
        "先月、山登りをした。曇りの日だったが、登っていく（　）雲がなくなり、気持ちのいい景色が見えた。",
      choices: [
        { id: 1, text: "とすると" },
        { id: 2, text: "のにくらべて" },
        { id: 3, text: "にしたがって" },
        { id: 4, text: "のに対して" },
      ],
      answer: 3,
    },
    {
      id: 6,
      prompt:
        "（弟の部屋で）\n兄「この漫画、もう読んだ？借りてもいい？」\n弟「あ、それまだ途中なんだ。（　）、貸してあげるね。」",
      choices: [
        { id: 1, text: "読んでいたら" },
        { id: 2, text: "読み続けたら" },
        { id: 3, text: "読んでおいたら" },
        { id: 4, text: "読み終わったら" },
      ],
      answer: 4,
    },
    {
      id: 7,
      prompt:
        "来月、留学生の友達が日本での生活を終えて国に帰る。友達が国に（　）、たくさん思い出を作りたい。",
      choices: [
        { id: 1, text: "帰っていて" },
        { id: 2, text: "帰ってしまえば" },
        { id: 3, text: "帰っている間" },
        { id: 4, text: "帰ってしまう前に" },
      ],
      answer: 4,
    },
    {
      id: 8,
      prompt:
        "この神社は市内で最も古い神社で、（　）今から800年以上前だそうだ。",
      choices: [
        { id: 1, text: "建てられてからは" },
        { id: 2, text: "建てられたのは" },
        { id: 3, text: "建てさせるまでは" },
        { id: 4, text: "建てさせたときは" },
      ],
      answer: 2,
    },
    {
      id: 9,
      prompt:
        "姉「駅前に新しいパン屋ができたらしいね。知ってる？」\n妹「うん。すごく人気がある（　）よ。今日も店の前に行列ができてた。」",
      choices: [
        { id: 1, text: "ことだ" },
        { id: 2, text: "せいだ" },
        { id: 3, text: "みたいだ" },
        { id: 4, text: "つもりだ" },
      ],
      answer: 3,
    },
    {
      id: 10,
      prompt:
        "（会社で）\n田中「すみません、佐々木さん。この近くでいい歯医者を知っていたら（　）。さっきから歯が痛くて。」\n佐々木「大丈夫ですか。駅前のひかり歯科がよかったですよ。」",
      choices: [
        { id: 1, text: "教えたいんですが" },
        { id: 2, text: "教えてもいいですか" },
        { id: 3, text: "教えてもらうんですが" },
        { id: 4, text: "教えてほしいんですが" },
      ],
      answer: 4,
    },
    {
      id: 11,
      prompt:
        "中村さんは、会議で自分が作った表について質問されたときに、わからないと言っていたが、中村さんが作った表なのだから、（　）と思う。",
      choices: [
        { id: 1, text: "わからないに違いない" },
        { id: 2, text: "わからないはずがない" },
        { id: 3, text: "わからないかもしれない" },
        { id: 4, text: "わからなくてもしかたない" },
      ],
      answer: 2,
    },
    {
      id: 12,
      prompt: "母は、旅行に行くと、私と弟に必ずお土産を（　　）。",
      choices: [
        { id: 1, text: "買ってきてあげる" },
        { id: 2, text: "買っていってあげる" },
        { id: 3, text: "買ってきてくれる" },
        { id: 4, text: "買っていってくれる" },
      ],
      answer: 3,
    },
    {
      id: 13,
      prompt:
        "熱が出て今日は会社を休んでしまったが、一日寝ていたら、かなり楽になってきた。明日は会社に（　　）。",
      choices: [
        { id: 1, text: "行けそうだ" },
        { id: 2, text: "行けるそうだ" },
        { id: 3, text: "行きそうだ" },
        { id: 4, text: "行くそうだ" },
      ],
      answer: 1,
    },
  ],
};

// 文法 問題2: menyusun kalimat (sentence composition, dengan ★)
export const grammarMondai2: Mondai = {
  id: "grammar-mondai-2",
  number: 7,
  title: "Sentential Grammar 2 (Sentence composition)",
  instruction:
    "つぎの文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 14,
      prompt: "昨日、図書館で雑誌2冊　＿＿　＿＿　★　＿＿　本を1冊借りた。",
      choices: [
        { id: 1, text: "と" },
        { id: 2, text: "の" },
        { id: 3, text: "について" },
        { id: 4, text: "歴史の勉強の仕方" },
      ],
      answer: 3,
      explanation:
        "正しい順序：雑誌2冊『歴史の勉強の仕方』についての本を1冊借りた → 並べ替え後は 4-3-2-1 となり、★には3「について」が入る。",
    },
    {
      id: 15,
      prompt:
        "（駅で）\nA「あの本屋、＿＿　＿＿　★　＿＿　があるよ。寄ってみない？」\nB「いいね。」",
      choices: [
        { id: 1, text: "で" },
        { id: 2, text: "か何か" },
        { id: 3, text: "雑誌" },
        { id: 4, text: "見たこと" },
      ],
      answer: 4,
      explanation: "並べ替え：3-2-1-4。★には4「見たこと」が入る。",
    },
    {
      id: 16,
      prompt:
        "半年前にピアノを習い始めてから、毎日練習している。弾けば　＿＿　＿＿　★　＿＿　自分でもわかり、とても楽しい。",
      choices: [
        { id: 1, text: "上手に" },
        { id: 2, text: "弾くほど" },
        { id: 3, text: "なっていくのが" },
        { id: 4, text: "弾けるように" },
      ],
      answer: 3,
      explanation: "並べ替え：2-4-1-3。★には3「なっていくのが」が入る。",
    },
    {
      id: 17,
      prompt:
        "今の会社に就職したときに、東町で一人暮らしを始めた。会社から遠い　＿＿\n　＿＿　★　＿＿　からだ。",
      choices: [
        { id: 1, text: "東町を選んだ" },
        { id: 2, text: "のは" },
        { id: 3, text: "ずっと東町に住んでみたかった" },
        { id: 4, text: "のに" },
      ],
      answer: 1,
      explanation: "並べ替え：4-3-2-1。★には1「東町を選んだ」が入る。",
    },
    {
      id: 18,
      prompt:
        "冷蔵庫は家電の中でも特に故障しやすい製品だ。故障を防ぐ　＿＿　＿＿\n　★　＿＿　重要らしい。",
      choices: [
        { id: 1, text: "ことが" },
        { id: 2, text: "詰め込みすぎない" },
        { id: 3, text: "食品を" },
        { id: 4, text: "ためには" },
      ],
      answer: 1,
      explanation: "並べ替え：4-3-2-1。★には1「ことが」が入る。",
    },
  ],
};

// 文法 問題3: Text Grammar — melengkapi paragraf
export const grammarMondai3: Mondai = {
  id: "grammar-mondai-3",
  number: 8,
  title: "Text Grammar",
  instruction:
    "つぎの文章を読んで、文章全体の内容を考えて、19 から 22 の中に入る最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 19,
      passage: `以下は、留学生の作文である。

ファーマーズマーケット
タン　ミン

私は週末によく開かれるファーマーズマーケットが好きです。家の近くの公園で毎週土曜日に開かれていて、新鮮な野菜や果物が買えるので、とても楽しみにしています。

日本に来たばかりのころ、ファーマーズマーケットに行っても、どの店で何を買えばいいのかあまりわかりませんでした。どの店も同じような野菜を売っていると　19　。野菜の種類や味が店によって違うことに気づいたのは、通い始めて2か月ほどたったころでした。トマトやきゅうりなど、定番の野菜はだいたい同じです。　20　、それぞれの農家が作っている珍しい野菜や、その季節だけの特別な果物があるのです。育てている人と直接話しながら買い物ができるのも魅力で、いつ行っても新しい発見があります。見ているだけでも楽しいし、　21　農家の人もおいしい野菜を届けようとがんばっているようで、応援したくなります。

私にとってファーマーズマーケットは買い物をするだけの場所ではありません。新しい野菜や、その日だけの果物がたくさん並んでいて、行くと元気な気持ちになれる　22　。`,
      prompt: "19",
      choices: [
        { id: 1, text: "思います" },
        { id: 2, text: "思ってしまいます" },
        { id: 3, text: "思っていたからです" },
        { id: 4, text: "思っていました" },
      ],
      answer: 4,
    },
    {
      id: 20,
      prompt: "20",
      choices: [
        { id: 1, text: "つまり" },
        { id: 2, text: "ところで" },
        { id: 3, text: "ちなみに" },
        { id: 4, text: "でも" },
      ],
      answer: 4,
    },
    {
      id: 21,
      prompt: "21",
      choices: [
        { id: 1, text: "どの" },
        { id: 2, text: "その" },
        { id: 3, text: "この" },
        { id: 4, text: "あの" },
      ],
      answer: 1,
    },
    {
      id: 22,
      prompt: "22",
      choices: [
        { id: 1, text: "場所にしたのです" },
        { id: 2, text: "場所なのです" },
        { id: 3, text: "場所にするのでしょう" },
        { id: 4, text: "場所なのでしょうか" },
      ],
      answer: 2,
    },
  ],
};

export const grammarMondais: Mondai[] = [
  grammarMondai1,
  grammarMondai2,
  grammarMondai3,
];

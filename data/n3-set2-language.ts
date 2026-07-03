import { Mondai } from "@/lib/types";

// Set soal Bahasa #2 — independen dari set #1, untuk Tryout #2.

// 問題1: Kanji Reading
export const mondai1B: Mondai = {
  id: "lang2-mondai-1",
  number: 1,
  title: "Kanji Reading",
  instruction:
    "＿＿＿のことばの読み方として最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 1,
      prompt: "この機械の操作はとても簡単です。",
      underline: "操作",
      choices: [
        { id: 1, text: "そうさ" },
        { id: 2, text: "そうさく" },
        { id: 3, text: "しょうさ" },
        { id: 4, text: "しょうさく" },
      ],
      answer: 1,
    },
    {
      id: 2,
      prompt: "彼女は将来、医者になりたいと言っている。",
      underline: "将来",
      choices: [
        { id: 1, text: "しょうらい" },
        { id: 2, text: "じょうらい" },
        { id: 3, text: "しょうらん" },
        { id: 4, text: "じょうらん" },
      ],
      answer: 1,
    },
    {
      id: 3,
      prompt: "工事の音がうるさくて眠れなかった。",
      underline: "工事",
      choices: [
        { id: 1, text: "こうじ" },
        { id: 2, text: "こうし" },
        { id: 3, text: "くじ" },
        { id: 4, text: "くうじ" },
      ],
      answer: 1,
    },
    {
      id: 4,
      prompt: "母は毎朝庭の花に水を与えている。",
      underline: "与えて",
      choices: [
        { id: 1, text: "あたえて" },
        { id: 2, text: "そなえて" },
        { id: 3, text: "くわえて" },
        { id: 4, text: "かなえて" },
      ],
      answer: 1,
    },
    {
      id: 5,
      prompt: "今度の旅行の費用はみんなで分けます。",
      underline: "費用",
      choices: [
        { id: 1, text: "ひよう" },
        { id: 2, text: "びよう" },
        { id: 3, text: "ひゆ" },
        { id: 4, text: "びゆ" },
      ],
      answer: 1,
    },
    {
      id: 6,
      prompt: "彼は会議で鋭い質問をした。",
      underline: "鋭い",
      choices: [
        { id: 1, text: "するどい" },
        { id: 2, text: "けわしい" },
        { id: 3, text: "おしい" },
        { id: 4, text: "ずるい" },
      ],
      answer: 1,
    },
    {
      id: 7,
      prompt: "この公園には珍しい鳥がいる。",
      underline: "珍しい",
      choices: [
        { id: 1, text: "めずらしい" },
        { id: 2, text: "むずかしい" },
        { id: 3, text: "あやしい" },
        { id: 4, text: "おそろしい" },
      ],
      answer: 1,
    },
    {
      id: 8,
      prompt: "祖父は若い頃、船に乗って外国へ行った。",
      underline: "若い",
      choices: [
        { id: 1, text: "わかい" },
        { id: 2, text: "ふるい" },
        { id: 3, text: "おさない" },
        { id: 4, text: "するどい" },
      ],
      answer: 1,
    },
  ],
};

// 問題2: Orthography
export const mondai2B: Mondai = {
  id: "lang2-mondai-2",
  number: 2,
  title: "Orthography",
  instruction:
    "＿＿＿のことばを漢字で書くとき、最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 9,
      prompt: "テストの結果に少しおどろいた。",
      underline: "おどろいた",
      choices: [
        { id: 1, text: "驚いた" },
        { id: 2, text: "驚した" },
        { id: 3, text: "嗽いた" },
        { id: 4, text: "驚えた" },
      ],
      answer: 1,
    },
    {
      id: 10,
      prompt: "この機械はこしょうしているようだ。",
      underline: "こしょう",
      choices: [
        { id: 1, text: "古障" },
        { id: 2, text: "故症" },
        { id: 3, text: "故障" },
        { id: 4, text: "古症" },
      ],
      answer: 3,
    },
    {
      id: 11,
      prompt: "彼は自分の意見をはっきりとしゅちょうした。",
      underline: "しゅちょう",
      choices: [
        { id: 1, text: "主帳" },
        { id: 2, text: "主張" },
        { id: 3, text: "守張" },
        { id: 4, text: "守帳" },
      ],
      answer: 2,
    },
    {
      id: 12,
      prompt: "新しいきそくが来月から始まる。",
      underline: "きそく",
      choices: [
        { id: 1, text: "規則" },
        { id: 2, text: "規測" },
        { id: 3, text: "帰則" },
        { id: 4, text: "帰測" },
      ],
      answer: 1,
    },
    {
      id: 13,
      prompt: "問題のげんいんがやっとわかった。",
      underline: "げんいん",
      choices: [
        { id: 1, text: "源因" },
        { id: 2, text: "原困" },
        { id: 3, text: "原因" },
        { id: 4, text: "源困" },
      ],
      answer: 3,
    },
    {
      id: 14,
      prompt: "彼の話し方はいつもれいせいだ。",
      underline: "れいせい",
      choices: [
        { id: 1, text: "冷静" },
        { id: 2, text: "冷情" },
        { id: 3, text: "令静" },
        { id: 4, text: "令情" },
      ],
      answer: 1,
    },
  ],
};

// 問題3: Contextually-defined Expressions
export const mondai3B: Mondai = {
  id: "lang2-mondai-3",
  number: 3,
  title: "Contextually-defined Expressions",
  instruction: "（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 15,
      prompt: "新しい仕事に（　　）するまで、少し時間がかかりそうだ。",
      choices: [
        { id: 1, text: "意識" },
        { id: 2, text: "慣れ" },
        { id: 3, text: "適応" },
        { id: 4, text: "感覚" },
      ],
      answer: 3,
    },
    {
      id: 16,
      prompt: "会議の前に、資料を（　　）しておいてください。",
      choices: [
        { id: 1, text: "配布" },
        { id: 2, text: "発表" },
        { id: 3, text: "報告" },
        { id: 4, text: "提案" },
      ],
      answer: 1,
    },
    {
      id: 17,
      prompt: "彼の説明は（　　）していて、誰にでもわかりやすい。",
      choices: [
        { id: 1, text: "複雑" },
        { id: 2, text: "明確" },
        { id: 3, text: "曖昧" },
        { id: 4, text: "抽象" },
      ],
      answer: 2,
    },
    {
      id: 18,
      prompt: "弟は朝から（　　）で、何も話そうとしない。",
      choices: [
        { id: 1, text: "ふきげん" },
        { id: 2, text: "じょうぶ" },
        { id: 3, text: "とくい" },
        { id: 4, text: "ねっしん" },
      ],
      answer: 1,
    },
    {
      id: 19,
      prompt: "急に雨が降ってきたので、洗濯物を（　　）取り込んだ。",
      choices: [
        { id: 1, text: "そっと" },
        { id: 2, text: "あわてて" },
        { id: 3, text: "わざと" },
        { id: 4, text: "うっかり" },
      ],
      answer: 2,
    },
    {
      id: 20,
      prompt: "彼女は会社の経営方針について（　　）な意見を述べた。",
      choices: [
        { id: 1, text: "批判的" },
        { id: 2, text: "肯定的" },
        { id: 3, text: "感情的" },
        { id: 4, text: "個人的" },
      ],
      answer: 1,
    },
    {
      id: 21,
      prompt: "電車が止まってしまい、たくさんの人が駅で（　　）していた。",
      choices: [
        { id: 1, text: "混乱" },
        { id: 2, text: "活躍" },
        { id: 3, text: "進歩" },
        { id: 4, text: "成長" },
      ],
      answer: 1,
    },
    {
      id: 22,
      prompt: "あの店のラーメンは、いつも長い行列が（　　）。",
      choices: [
        { id: 1, text: "できている" },
        { id: 2, text: "建っている" },
        { id: 3, text: "進んでいる" },
        { id: 4, text: "続いている" },
      ],
      answer: 1,
    },
    {
      id: 23,
      prompt: "彼は試合に負けて、とても（　　）そうな顔をしていた。",
      choices: [
        { id: 1, text: "うらやましい" },
        { id: 2, text: "くやしい" },
        { id: 3, text: "あやしい" },
        { id: 4, text: "まぶしい" },
      ],
      answer: 2,
    },
    {
      id: 24,
      prompt: "この資料には、会社の今年の業績が（　　）まとめられている。",
      choices: [
        { id: 1, text: "詳細に" },
        { id: 2, text: "適度に" },
        { id: 3, text: "曖昧に" },
        { id: 4, text: "突然に" },
      ],
      answer: 1,
    },
    {
      id: 25,
      prompt: "週末は家でゆっくり過ごして、平日の（　　）をとった。",
      choices: [
        { id: 1, text: "疲労" },
        { id: 2, text: "感想" },
        { id: 3, text: "印象" },
        { id: 4, text: "予定" },
      ],
      answer: 1,
    },
  ],
};

// 問題4: Paraphrases
export const mondai4B: Mondai = {
  id: "lang2-mondai-4",
  number: 4,
  title: "Paraphrases",
  instruction:
    "＿＿＿に意味が最も近いものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 26,
      prompt: "彼の意見はいつも的確だ。",
      underline: "的確",
      choices: [
        { id: 1, text: "正しくて適切" },
        { id: 2, text: "面白くて新しい" },
        { id: 3, text: "短くて簡単" },
        { id: 4, text: "難しくて複雑" },
      ],
      answer: 1,
    },
    {
      id: 27,
      prompt: "彼女はようやく仕事を終えた。",
      underline: "ようやく",
      choices: [
        { id: 1, text: "すぐに" },
        { id: 2, text: "やっと" },
        { id: 3, text: "急に" },
        { id: 4, text: "わざと" },
      ],
      answer: 2,
    },
    {
      id: 28,
      prompt: "この部屋はリビングとして使っています。",
      underline: "リビング",
      choices: [
        { id: 1, text: "寝室" },
        { id: 2, text: "居間" },
        { id: 3, text: "台所" },
        { id: 4, text: "浴室" },
      ],
      answer: 2,
    },
    {
      id: 29,
      prompt: "彼は新しいプロジェクトを率いることになった。",
      underline: "率いる",
      choices: [
        { id: 1, text: "手伝う" },
        { id: 2, text: "見守る" },
        { id: 3, text: "リードする" },
        { id: 4, text: "報告する" },
      ],
      answer: 3,
    },
    {
      id: 30,
      prompt: "そろそろ会議を終わりにしましょう。",
      underline: "そろそろ",
      choices: [
        { id: 1, text: "もうすぐ" },
        { id: 2, text: "まだまだ" },
        { id: 3, text: "急に" },
        { id: 4, text: "結局" },
      ],
      answer: 1,
    },
  ],
};

// 問題5: Usage
export const mondai5B: Mondai = {
  id: "lang2-mondai-5",
  number: 5,
  title: "Usage",
  instruction:
    "つぎのことばの使い方として最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 31,
      prompt: "見直す",
      choices: [
        { id: 1, text: "提出する前に、もう一度レポートを見直したほうがいい。" },
        { id: 2, text: "毎朝、鏡を見直してから家を出る。" },
        { id: 3, text: "彼女は遠くの景色を見直していた。" },
        { id: 4, text: "子どものころのアルバムを見直して懐かしくなった。" },
      ],
      answer: 1,
    },
    {
      id: 32,
      prompt: "ふさわしい",
      choices: [
        { id: 1, text: "この服は、今日の天気にふさわしい温かさだ。" },
        { id: 2, text: "彼の態度は、リーダーとしてふさわしいものだった。" },
        { id: 3, text: "このケーキはふさわしい甘さで、とてもおいしい。" },
        { id: 4, text: "今日はふさわしい忙しさで、休む時間がなかった。" },
      ],
      answer: 2,
    },
    {
      id: 33,
      prompt: "見当",
      choices: [
        { id: 1, text: "彼がどこにいるのか、まったく見当がつかない。" },
        { id: 2, text: "あの店の料理は、見当がいいと評判だ。" },
        { id: 3, text: "明日の天気の見当が悪くなりそうだ。" },
        { id: 4, text: "彼女は新しい仕事に見当を持っている。" },
      ],
      answer: 1,
    },
    {
      id: 34,
      prompt: "とっさに",
      choices: [
        { id: 1, text: "彼はとっさに準備をして、旅行に出発した。" },
        { id: 2, text: "ボールが飛んできたので、とっさに体をよけた。" },
        { id: 3, text: "彼女はとっさに3年間、同じ会社で働いている。" },
        { id: 4, text: "週末はとっさに予定を立てて出かけることが多い。" },
      ],
      answer: 2,
    },
    {
      id: 35,
      prompt: "成り立つ",
      choices: [
        { id: 1, text: "この会社は、多くの社員の努力によって成り立っている。" },
        { id: 2, text: "彼は毎朝早く成り立って、ジョギングをしている。" },
        { id: 3, text: "新しいレストランが駅の近くに成り立った。" },
        { id: 4, text: "彼女のおかげで、私の生活は成り立つようになった。" },
      ],
      answer: 1,
    },
  ],
};

export const languageMondaisB: Mondai[] = [
  mondai1B,
  mondai2B,
  mondai3B,
  mondai4B,
  mondai5B,
];

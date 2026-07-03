import { Mondai } from "@/lib/types";

// 文法 問題1: melengkapi kalimat — set #2
export const grammarMondai1B: Mondai = {
  id: "grammar2-mondai-1",
  number: 6,
  title: "Sentential Grammar 1 (Selecting grammar form)",
  instruction:
    "つぎの文の（　）に入れるのに最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 1,
      prompt: "彼は忙しい（　）、いつも家族との時間を大切にしている。",
      choices: [
        { id: 1, text: "にしては" },
        { id: 2, text: "わりに" },
        { id: 3, text: "にしても" },
        { id: 4, text: "うえに" },
      ],
      answer: 2,
    },
    {
      id: 2,
      prompt:
        "A「今度の旅行、何を持って行くか決めた？」\nB「うん、必要な物（　）リストにまとめておいたよ。」",
      choices: [
        { id: 1, text: "を" },
        { id: 2, text: "が" },
        { id: 3, text: "は" },
        { id: 4, text: "も" },
      ],
      answer: 1,
    },
    {
      id: 3,
      prompt:
        "彼女は新しい言語を学ぶ（　）、毎日少しずつ練習を続けている。",
      choices: [
        { id: 1, text: "ために" },
        { id: 2, text: "として" },
        { id: 3, text: "にとって" },
        { id: 4, text: "について" },
      ],
      answer: 1,
    },
    {
      id: 4,
      prompt: "この資料は重要なので、なくさない（　）気をつけてください。",
      choices: [
        { id: 1, text: "ように" },
        { id: 2, text: "ために" },
        { id: 3, text: "とおりに" },
        { id: 4, text: "かわりに" },
      ],
      answer: 1,
    },
    {
      id: 5,
      prompt:
        "彼が約束を守らなかったことを考える（　）、もう一度信じるのは難しい。",
      choices: [
        { id: 1, text: "として" },
        { id: 2, text: "として見ると" },
        { id: 3, text: "と" },
        { id: 4, text: "にしても" },
      ],
      answer: 3,
    },
    {
      id: 6,
      prompt:
        "（カフェで）\n客「すみません、まだ料理が来ていないんですが。」\n店員「申し訳ございません。すぐに（　　）。」",
      choices: [
        { id: 1, text: "確認させていただきます" },
        { id: 2, text: "確認していただきます" },
        { id: 3, text: "確認してもらいます" },
        { id: 4, text: "確認してくださいます" },
      ],
      answer: 1,
    },
    {
      id: 7,
      prompt:
        "卒業して10年経つが、当時の友人とは今でも（　　）連絡を取り合っている。",
      choices: [
        { id: 1, text: "依然として" },
        { id: 2, text: "結局" },
        { id: 3, text: "案外" },
        { id: 4, text: "とっくに" },
      ],
      answer: 1,
    },
    {
      id: 8,
      prompt: "この建物は、有名な建築家に（　　）デザインされたそうだ。",
      choices: [
        { id: 1, text: "よって" },
        { id: 2, text: "とって" },
        { id: 3, text: "対して" },
        { id: 4, text: "関して" },
      ],
      answer: 1,
    },
    {
      id: 9,
      prompt:
        "妹「お兄ちゃん、この前借りたゲーム、もうクリアした？」\n兄「いや、まだ難しい（　　）よ。なかなか進まないんだ。」",
      choices: [
        { id: 1, text: "ところだ" },
        { id: 2, text: "ばかりだ" },
        { id: 3, text: "ものだ" },
        { id: 4, text: "わけだ" },
      ],
      answer: 2,
    },
    {
      id: 10,
      prompt:
        "（病院で）\n患者「先生、検査の結果はどうでしたか。」\n医者「特に問題はありませんでした。安心して（　　）。」",
      choices: [
        { id: 1, text: "いただいて結構です" },
        { id: 2, text: "もらって結構です" },
        { id: 3, text: "くださって結構です" },
        { id: 4, text: "いいでしょう" },
      ],
      answer: 1,
    },
    {
      id: 11,
      prompt:
        "彼女が一人でその大きな問題を解決したなんて、（　　）と思う。",
      choices: [
        { id: 1, text: "すばらしいわけがない" },
        { id: 2, text: "すばらしいに違いない" },
        { id: 3, text: "すばらしいかもしれない" },
        { id: 4, text: "すばらしくてもしかたない" },
      ],
      answer: 2,
    },
    {
      id: 12,
      prompt: "祖母は、孫が来るたびに、好きなお菓子を（　　）。",
      choices: [
        { id: 1, text: "作ってくれる" },
        { id: 2, text: "作ってあげる" },
        { id: 3, text: "作ってもらう" },
        { id: 4, text: "作っていただく" },
      ],
      answer: 1,
    },
    {
      id: 13,
      prompt:
        "頭痛がひどかったが、薬を飲んでしばらく休んだら、だいぶ（　　）。",
      choices: [
        { id: 1, text: "よくなりそうだ" },
        { id: 2, text: "よくなるそうだ" },
        { id: 3, text: "よさそうだ" },
        { id: 4, text: "よいそうだ" },
      ],
      answer: 1,
    },
  ],
};

// 文法 問題2: menyusun kalimat — set #2
export const grammarMondai2B: Mondai = {
  id: "grammar2-mondai-2",
  number: 7,
  title: "Sentential Grammar 2 (Sentence composition)",
  instruction:
    "つぎの文の ★ に入る最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 14,
      prompt: "今朝、駅で偶然　＿＿　＿＿　★　＿＿　会った。",
      choices: [
        { id: 1, text: "高校時代の" },
        { id: 2, text: "友人に" },
        { id: 3, text: "ぶり" },
        { id: 4, text: "5年" },
      ],
      answer: 4,
      explanation: "並べ替え：1-4-3-2。★には4「5年」が入る。",
    },
    {
      id: 15,
      prompt:
        "（オフィスで）\n上司「来週のプレゼン、準備は順調？」\n部下「はい、＿＿　＿＿　★　＿＿　ところです。」",
      choices: [
        { id: 1, text: "スライドを" },
        { id: 2, text: "作り終えた" },
        { id: 3, text: "ちょうど" },
        { id: 4, text: "今" },
      ],
      answer: 2,
      explanation: "並べ替え：4-3-1-2。★には2「作り終えた」が入る。",
    },
    {
      id: 16,
      prompt:
        "彼女は3年前から英会話を習い始めた。練習すれば　＿＿　＿＿　★　＿＿　自分でも実感できて、もっと頑張ろうと思う。",
      choices: [
        { id: 1, text: "上達していくのが" },
        { id: 2, text: "するほど" },
        { id: 3, text: "話せるように" },
        { id: 4, text: "なっていくのが" },
      ],
      answer: 4,
      explanation: "並べ替え：2-3-4-1。★には4「なっていくのが」が入る。",
    },
    {
      id: 17,
      prompt:
        "今の会社に入ったとき、駅から遠い場所で一人暮らしを始めた。それは　＿＿\n　＿＿　★　＿＿　からだ。",
      choices: [
        { id: 1, text: "静かな場所を" },
        { id: 2, text: "選んだ" },
        { id: 3, text: "ずっと自然の多い場所に住んでみたかった" },
        { id: 4, text: "のに" },
      ],
      answer: 1,
      explanation: "並べ替え：3-4-1-2。★には1「静かな場所を」が入る。",
    },
    {
      id: 18,
      prompt:
        "新しい冷蔵庫は省エネ機能が高い製品が多い。電気代を節約する　＿＿\n　＿＿　★　＿＿　重要らしい。",
      choices: [
        { id: 1, text: "選ぶ" },
        { id: 2, text: "ためには" },
        { id: 3, text: "省エネの製品を" },
        { id: 4, text: "ことが" },
      ],
      answer: 4,
      explanation: "並べ替え：2-3-1-4。★には4「ことが」が入る。",
    },
  ],
};

// 文法 問題3: Text Grammar — set #2
export const grammarMondai3B: Mondai = {
  id: "grammar2-mondai-3",
  number: 8,
  title: "Text Grammar",
  instruction:
    "つぎの文章を読んで、文章全体の内容を考えて、19 から 22 の中に入る最もよいものを、1・2・3・4から一つえらびなさい。",
  questions: [
    {
      id: 19,
      passage: `以下は、留学生の作文である。

自転車通学
リム　ソンヒ

私は大学に自転車で通っています。家から大学まで自転車で20分くらいかかりますが、毎日とても楽しみにしています。

日本に来たばかりのころ、自転車はただの移動手段だと　19　。バスや電車を使うよりお金がかからないし、早く着けるから自転車を選んだだけでした。最初の頃は、ただ早く大学に着くことだけを考えて走っていました。　20　、ある日、いつもと違う道を通ってみたら、季節の花が咲いている小さな公園を見つけました。それから、毎日少しだけ違う道を通って、いろいろな景色を楽しむようになりました。季節ごとに違う風景が見られるのが、　21　楽しみになっています。

自転車通学は、私にとって単なる移動の方法ではありません。毎日の発見と、季節の変化を感じられる　22　。`,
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
      answer: 3,
    },
    {
      id: 22,
      prompt: "22",
      choices: [
        { id: 1, text: "時間にしたのです" },
        { id: 2, text: "時間なのです" },
        { id: 3, text: "時間にするのでしょう" },
        { id: 4, text: "時間なのでしょうか" },
      ],
      answer: 2,
    },
  ],
};

export const grammarMondaisB: Mondai[] = [
  grammarMondai1B,
  grammarMondai2B,
  grammarMondai3B,
];

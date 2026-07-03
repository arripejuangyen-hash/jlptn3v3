import { Mondai } from "@/lib/types";

// 聴解 問題4: Utterance Expressions (発話表現)
// Aslinya berbasis ilustrasi (gambar situasi + tanda panah ke salah satu orang).
// Di sini, ilustrasi diganti dengan deskripsi situasi tertulis (visualDescription),
// karena tidak ada ilustrasi asli yang bisa direproduksi.
export const listeningMondai4: Mondai = {
  id: "listening-mondai-4",
  number: 4,
  title: "Utterance Expressions (発話表現)",
  instruction:
    "問題4では、えを見ながら質問を聞いてください。やじるし（➡）の人は何と言いますか。1から3の中から、最もよいものを一つえらんでください。",
  questions: [
    {
      id: 1,
      visualDescription:
        "オフィスで、後輩が大きい荷物を一人で運ぼうとして苦労している。それを見た先輩（➡）が声をかける場面。",
      prompt: "先輩は何と言いますか。",
      audioScript: "先輩は何と言いますか。",
      choices: [
        { id: 1, text: "持ちましょうか。手伝います。" },
        { id: 2, text: "持ってもらってもいいですか。" },
        { id: 3, text: "持っていただけますか。" },
      ],
      answer: 1,
    },
    {
      id: 2,
      visualDescription:
        "レストランで、店員（➡）がお客さんのテーブルに料理を運んできた場面。テーブルにはまだスペースが少ない。",
      prompt: "店員は何と言いますか。",
      audioScript: "店員は何と言いますか。",
      choices: [
        { id: 1, text: "失礼します。こちら、お下げしてもよろしいですか。" },
        { id: 2, text: "すみません、こちらの席は空いていますか。" },
        { id: 3, text: "お待たせいたしました。ご注文をお伺いします。" },
      ],
      answer: 1,
    },
    {
      id: 3,
      visualDescription:
        "図書館で、学生（➡）が探している本が見つからず、近くにいる図書館の係員に話しかけようとしている場面。",
      prompt: "学生は何と言いますか。",
      audioScript: "学生は何と言いますか。",
      choices: [
        { id: 1, text: "すみません、この本を借りていただけますか。" },
        { id: 2, text: "すみません、この本はどこにあるか教えていただけますか。" },
        { id: 3, text: "すみません、この本を読んでもいいですか。" },
      ],
      answer: 2,
    },
    {
      id: 4,
      visualDescription:
        "会社の受付で、訪問客（➡）が受付の人に取引先の担当者との面会を伝えようとしている場面。",
      prompt: "訪問客は何と言いますか。",
      audioScript: "訪問客は何と言いますか。",
      choices: [
        { id: 1, text: "営業部の中村さんとお約束しているのですが。" },
        { id: 2, text: "営業部の中村さんを呼んでもいいですか。" },
        { id: 3, text: "営業部の中村さんはどちらにいらっしゃいますか。" },
      ],
      answer: 1,
    },
  ],
};

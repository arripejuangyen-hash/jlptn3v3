import { notFound } from "next/navigation";
import { getTestById } from "@/data/tests";
import ResultClient from "./ResultClient";

export default async function ResultPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  const { testId } = await params;
  const test = getTestById(testId);
  if (!test) notFound();

  return <ResultClient test={test} />;
}

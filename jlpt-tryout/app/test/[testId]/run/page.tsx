import { notFound } from "next/navigation";
import { getTestById } from "@/data/tests";
import TestRunnerClient from "./TestRunnerClient";

export default async function RunTestPage({
  params,
}: {
  params: Promise<{ testId: string }>;
}) {
  const { testId } = await params;
  const test = getTestById(testId);
  if (!test) notFound();

  return <TestRunnerClient test={test} />;
}

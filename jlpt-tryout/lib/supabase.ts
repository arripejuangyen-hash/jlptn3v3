import { createBrowserClient } from "@supabase/ssr";

// Tipe database — cocok dengan schema SQL
export interface Profile {
  id: string;
  full_name: string | null;
  role: "student" | "teacher";
  created_at: string;
}

export interface Attempt {
  id: string;
  user_id: string;
  test_id: string;
  mode: "practice" | "exam";
  score: number;
  total: number;
  percentage: number;
  answers: Array<{ questionGlobalId: string; selectedChoiceId: number | null }>;
  finished_at: string;
}

// Client untuk dipakai di komponen browser (Client Components)
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

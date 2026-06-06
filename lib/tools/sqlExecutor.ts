import { createServerClient } from "@/lib/supabase/server";
import type { Customer360Row } from "@/lib/agent/types";

export async function executeSql(sql: string): Promise<Customer360Row[]> {
  const supabase = createServerClient();

  const { data, error } = await supabase.rpc("execute_safe_sql", {
    query: sql,
  });

  if (error) {
    throw new Error(`SQL execution failed: ${error.message}`);
  }

  if (!data || !Array.isArray(data)) {
    return [];
  }

  return data as Customer360Row[];
}

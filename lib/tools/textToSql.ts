import { getOpenAIClient, getOpenAIModel } from "@/lib/openai";
import { TEXT_TO_SQL_SYSTEM_PROMPT } from "@/lib/agent/prompts";
import type { ParsedIntent } from "@/lib/agent/types";

export async function generateSqlFromQuery(
  userQuery: string,
  intent: ParsedIntent
): Promise<string> {
  const openai = getOpenAIClient();

  const userPrompt = `RM Query: ${userQuery}

Parsed Intent:
- Product: ${intent.product}
- Goal: ${intent.goal}
- Timeframe: ${intent.timeframe}
- Filters: ${intent.filters.join(", ") || "none"}

Generate a PostgreSQL SELECT query for customer_360_view.`;

  const response = await openai.chat.completions.create({
    model: getOpenAIModel(),
    messages: [
      { role: "system", content: TEXT_TO_SQL_SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.1,
  });

  const sql = response.choices[0]?.message?.content?.trim();
  if (!sql) {
    throw new Error("Failed to generate SQL from query");
  }

  // Strip markdown code fences if present
  return sql.replace(/^```sql?\n?/i, "").replace(/\n?```$/i, "").trim();
}

import { getOpenAIClient, getOpenAIModel } from "@/lib/openai";
import { INTENT_PARSER_SYSTEM_PROMPT } from "@/lib/agent/prompts";
import type { ParsedIntent } from "@/lib/agent/types";

export async function parseIntent(userQuery: string): Promise<ParsedIntent> {
  const openai = getOpenAIClient();

  const response = await openai.chat.completions.create({
    model: getOpenAIModel(),
    messages: [
      { role: "system", content: INTENT_PARSER_SYSTEM_PROMPT },
      { role: "user", content: userQuery },
    ],
    response_format: { type: "json_object" },
    temperature: 0.2,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error("Failed to parse intent from query");
  }

  const parsed = JSON.parse(content) as Partial<ParsedIntent>;

  return {
    product: parsed.product || "general",
    goal: parsed.goal || "find customers",
    timeframe: parsed.timeframe || "any",
    filters: parsed.filters || [],
  };
}

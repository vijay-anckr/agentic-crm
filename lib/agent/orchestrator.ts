import { parseIntent } from "@/lib/tools/intentParser";
import { generateSqlFromQuery } from "@/lib/tools/textToSql";
import { validateSql } from "@/lib/tools/sqlValidator";
import { executeSql } from "@/lib/tools/sqlExecutor";
import { scoreCustomers } from "@/lib/tools/customerScoring";
import { recommendProducts } from "@/lib/tools/productRecommender";
import { generateMessagesForCustomers } from "@/lib/tools/messageGenerator";
import type {
  LeadSearchResult,
  Lead,
  RecommendedCustomer,
  SelectedCustomer,
  GeneratedMessage,
} from "@/lib/agent/types";

function formatLeadResponse(
  customers: RecommendedCustomer[]
): Lead[] {
  const sorted = [...customers]
    .filter((c) => !c.do_not_contact && c.recommendedProduct !== "None")
    .sort((a, b) => b.conversionScore - a.conversionScore);

  return sorted.map((customer, index) => ({
    customer_id: customer.customer_id,
    name: customer.name,
    city: customer.city,
    occupation: customer.occupation,
    monthly_income: customer.monthly_income,
    avg_balance: customer.avg_balance,
    credit_score: customer.credit_score,
    conversionScore: customer.conversionScore,
    scoreReasons: customer.scoreReasons,
    recommendedProduct: customer.recommendedProduct,
    productReason: customer.productReason,
    memoryInsight: customer.memoryInsight,
    last_interaction_date: customer.last_interaction_date,
    rank: index + 1,
  }));
}

export async function runLeadSearchAgent(
  userQuery: string
): Promise<LeadSearchResult> {
  const intent = await parseIntent(userQuery);
  const sql = await generateSqlFromQuery(userQuery, intent);
  const validatedSql = validateSql(sql);
  const rows = await executeSql(validatedSql);
  const scoredCustomers = scoreCustomers(rows);
  const recommendedCustomers = recommendProducts(scoredCustomers, intent);
  const leads = formatLeadResponse(recommendedCustomers);

  return {
    intent,
    generatedSql: validatedSql,
    leads,
  };
}

export async function generateMessagesForSelectedCustomers(
  customers: SelectedCustomer[]
): Promise<GeneratedMessage[]> {
  if (customers.length === 0) {
    throw new Error("No customers selected for message generation");
  }

  return generateMessagesForCustomers(customers);
}

export interface ParsedIntent {
  product: string;
  goal: string;
  timeframe: string;
  filters: string[];
}

export interface Customer360Row {
  customer_id: string;
  name: string;
  age: number | null;
  city: string | null;
  occupation: string | null;
  monthly_income: number | null;
  avg_balance: number | null;
  credit_score: number | null;
  relationship_years: number | null;
  existing_personal_loan: boolean | null;
  existing_home_loan: boolean | null;
  existing_credit_card: boolean | null;
  total_credit_last_30_days: number | null;
  total_debit_last_30_days: number | null;
  large_transactions_last_30_days: number | null;
  salary_credits_last_30_days: number | null;
  last_interaction_date: string | null;
  last_product_discussed: string | null;
  last_interaction_outcome: string | null;
  last_interaction_notes: string | null;
  preferred_channel: string | null;
  preferred_language: string | null;
  preferred_tone: string | null;
  best_contact_time: string | null;
  do_not_contact: boolean | null;
}

export interface ScoredCustomer extends Customer360Row {
  conversionScore: number;
  scoreReasons: string[];
}

export interface RecommendedCustomer extends ScoredCustomer {
  recommendedProduct: string;
  productReason: string;
  memoryInsight: string;
}

export interface Lead {
  customer_id: string;
  name: string;
  city: string | null;
  occupation: string | null;
  monthly_income: number | null;
  avg_balance: number | null;
  credit_score: number | null;
  conversionScore: number;
  scoreReasons: string[];
  recommendedProduct: string;
  productReason: string;
  memoryInsight: string;
  last_interaction_date: string | null;
  rank: number;
}

export interface LeadSearchResult {
  intent: ParsedIntent;
  generatedSql: string;
  leads: Lead[];
}

export interface SelectedCustomer {
  customer_id: string;
  name: string;
  city?: string | null;
  occupation?: string | null;
  relationship_years?: number | null;
  recommendedProduct: string;
  scoreReasons: string[];
  preferred_language?: string | null;
  preferred_tone?: string | null;
  last_interaction_notes?: string | null;
  do_not_contact?: boolean | null;
}

export interface GeneratedMessage {
  customerId: string;
  customerName: string;
  message: string;
  language: string;
}

export interface CustomerMemory {
  preferred_channel: string | null;
  preferred_language: string | null;
  preferred_tone: string | null;
  best_contact_time: string | null;
  do_not_contact: boolean;
  last_interaction_notes: string | null;
  last_product_discussed: string | null;
  last_interaction_outcome: string | null;
  last_interaction_date: string | null;
}

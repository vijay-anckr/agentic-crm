export interface TableMeta {
  id: string;
  name: string;
  label: string;
  description: string;
  purpose: string;
  keyColumns: string[];
  relationships: string[];
  icon: string;
}

export const DATABASE_TABLES: TableMeta[] = [
  {
    id: "customers",
    name: "customers",
    label: "Customers",
    description: "Core customer profile and banking relationship data.",
    purpose:
      "Stores identity, demographics, income, credit score, and existing product holdings for each customer.",
    keyColumns: [
      "name",
      "city",
      "occupation",
      "monthly_income",
      "avg_balance",
      "credit_score",
      "relationship_years",
    ],
    relationships: [
      "Linked to transactions, interactions, and customer_preferences via customer_id",
    ],
    icon: "👤",
  },
  {
    id: "transactions",
    name: "transactions",
    label: "Transactions",
    description: "Credit and debit transaction history per customer.",
    purpose:
      "Captures salary credits, large debits, and spending patterns used for scoring and eligibility.",
    keyColumns: [
      "transaction_date",
      "amount",
      "transaction_type",
      "category",
      "description",
    ],
    relationships: ["References customers(customer_id)"],
    icon: "💳",
  },
  {
    id: "products",
    name: "products",
    label: "Products",
    description: "Banking products available for recommendation.",
    purpose:
      "Defines Personal Loan, Pre-approved Personal Loan, Credit Card, and Home Loan Top-up eligibility rules.",
    keyColumns: [
      "product_name",
      "product_type",
      "min_income",
      "min_credit_score",
      "interest_rate",
      "max_amount",
    ],
    relationships: ["Used by the product recommender tool (not FK-linked)"],
    icon: "🏦",
  },
  {
    id: "interactions",
    name: "interactions",
    label: "Interactions",
    description: "Past RM–customer touchpoints across channels.",
    purpose:
      "Records WhatsApp, phone, branch, and email conversations to power memory insights and scoring.",
    keyColumns: [
      "interaction_date",
      "channel",
      "product_discussed",
      "outcome",
      "notes",
    ],
    relationships: ["References customers(customer_id)"],
    icon: "💬",
  },
  {
    id: "customer_preferences",
    name: "customer_preferences",
    label: "Customer Preferences",
    description: "Communication preferences and contact restrictions.",
    purpose:
      "Drives WhatsApp message tone, language, best contact time, and do-not-contact enforcement.",
    keyColumns: [
      "preferred_channel",
      "preferred_language",
      "preferred_tone",
      "best_contact_time",
      "do_not_contact",
    ],
    relationships: ["References customers(customer_id)"],
    icon: "⚙️",
  },
  {
    id: "customer_360_view",
    name: "customer_360_view",
    label: "Customer 360 View",
    description: "Aggregated single-table view combining all customer data.",
    purpose:
      "The AI queries this view for lead search. It rolls up transactions, interactions, and preferences per customer.",
    keyColumns: [
      "total_credit_last_30_days",
      "total_debit_last_30_days",
      "large_transactions_last_30_days",
      "salary_credits_last_30_days",
      "last_interaction_date",
      "do_not_contact",
    ],
    relationships: [
      "SQL view joining customers + transactions + interactions + customer_preferences",
    ],
    icon: "🔍",
  },
];

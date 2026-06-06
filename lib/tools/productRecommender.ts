import type { ParsedIntent, ScoredCustomer, RecommendedCustomer } from "@/lib/agent/types";

function buildMemoryInsight(customer: ScoredCustomer): string {
  if (customer.last_interaction_notes) {
    return customer.last_interaction_notes;
  }
  if (customer.last_product_discussed) {
    return `Previously discussed ${customer.last_product_discussed}`;
  }
  if (customer.last_interaction_outcome) {
    return `Last interaction outcome: ${customer.last_interaction_outcome}`;
  }
  return "No prior interaction notes available";
}

export function recommendProducts(
  customers: ScoredCustomer[],
  intent: ParsedIntent
): RecommendedCustomer[] {
  const productFocus = intent.product.toLowerCase();

  return customers.map((customer) => {
    const income = Number(customer.monthly_income) || 0;
    const creditScore = Number(customer.credit_score) || 0;

    if (customer.do_not_contact) {
      return {
        ...customer,
        recommendedProduct: "None",
        productReason: "Customer marked do not contact",
        memoryInsight: buildMemoryInsight(customer),
      };
    }

    if (creditScore < 650) {
      return {
        ...customer,
        recommendedProduct: "None",
        productReason: "Credit score below minimum threshold",
        memoryInsight: buildMemoryInsight(customer),
      };
    }

    if (income < 40000) {
      return {
        ...customer,
        recommendedProduct: "None",
        productReason: "Income below minimum eligibility",
        memoryInsight: buildMemoryInsight(customer),
      };
    }

    let recommendedProduct = "Personal Loan";
    let productReason = "Eligible based on income and credit profile";

    if (productFocus.includes("credit card")) {
      recommendedProduct = "Credit Card";
      productReason = "Good credit profile suitable for premium credit card";
    } else if (
      productFocus.includes("home") ||
      productFocus.includes("top-up") ||
      productFocus.includes("top up")
    ) {
      if (customer.existing_home_loan) {
        recommendedProduct = "Home Loan Top-up";
        productReason = "Existing home loan customer eligible for top-up";
      } else {
        recommendedProduct = "Personal Loan";
        productReason = "No existing home loan — personal loan recommended instead";
      }
    } else if (productFocus.includes("personal loan") || productFocus.includes("loan")) {
      if (
        creditScore >= 740 &&
        income >= 75000 &&
        !customer.existing_personal_loan
      ) {
        recommendedProduct = "Pre-approved Personal Loan";
        productReason = "High credit score and income qualify for pre-approved offer";
      } else {
        recommendedProduct = "Personal Loan";
        productReason = "Eligible based on income and credit profile";
      }
    }

    return {
      ...customer,
      recommendedProduct,
      productReason,
      memoryInsight: buildMemoryInsight(customer),
    };
  });
}

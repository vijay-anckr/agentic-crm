import type { Customer360Row, ScoredCustomer } from "@/lib/agent/types";

function daysSince(dateStr: string | null): number | null {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

export function scoreCustomers(rows: Customer360Row[]): ScoredCustomer[] {
  return rows.map((customer) => {
    const reasons: string[] = [];
    let score = 0;

    const income = Number(customer.monthly_income) || 0;
    const balance = Number(customer.avg_balance) || 0;
    const creditScore = Number(customer.credit_score) || 0;
    const relationshipYears = Number(customer.relationship_years) || 0;
    const salaryCredits = Number(customer.salary_credits_last_30_days) || 0;
    const largeTxns = Number(customer.large_transactions_last_30_days) || 0;

    if (customer.do_not_contact) {
      return {
        ...customer,
        conversionScore: 0,
        scoreReasons: ["Marked as do not contact"],
      };
    }

    // Income scoring
    if (income >= 150000) {
      score += 25;
      reasons.push("High monthly income");
    } else if (income >= 100000) {
      score += 20;
      reasons.push("Strong monthly income");
    } else if (income >= 75000) {
      score += 15;
      reasons.push("Good monthly income");
    } else if (income >= 50000) {
      score += 10;
      reasons.push("Eligible income level");
    }

    // Balance scoring
    if (balance >= 300000) {
      score += 20;
      reasons.push("High average balance");
    } else if (balance >= 200000) {
      score += 15;
      reasons.push("Strong average balance");
    } else if (balance >= 100000) {
      score += 10;
      reasons.push("Healthy account balance");
    }

    // Credit score
    if (creditScore >= 780) {
      score += 25;
      reasons.push("Excellent credit score");
    } else if (creditScore >= 740) {
      score += 20;
      reasons.push("Very good credit score");
    } else if (creditScore >= 700) {
      score += 15;
      reasons.push("Good credit score");
    } else if (creditScore >= 680) {
      score += 10;
      reasons.push("Acceptable credit score");
    }

    // Relationship
    if (relationshipYears >= 5) {
      score += 10;
      reasons.push("Long banking relationship");
    } else if (relationshipYears >= 3) {
      score += 7;
      reasons.push("Established relationship");
    } else if (relationshipYears >= 1) {
      score += 4;
      reasons.push("Active customer relationship");
    }

    // Transaction behavior
    if (salaryCredits >= 1) {
      score += 8;
      reasons.push("Regular salary credits");
    }
    if (largeTxns >= 1) {
      score += 5;
      reasons.push("Recent large transactions");
    }

    // Product eligibility
    if (!customer.existing_personal_loan) {
      score += 7;
      reasons.push("No existing personal loan");
    } else {
      score -= 20;
      reasons.push("Existing personal loan reduces eligibility");
    }

    // Interaction history
    const outcome = (customer.last_interaction_outcome || "").toLowerCase();
    if (outcome.includes("interested") || outcome.includes("positive")) {
      score += 5;
      reasons.push("Positive past interaction");
    }

    const daysSinceContact = daysSince(customer.last_interaction_date);
    if (daysSinceContact !== null && daysSinceContact <= 7) {
      score -= 10;
      reasons.push("Recently contacted — lower priority");
    }

    score = Math.max(0, Math.min(100, score));

    return {
      ...customer,
      conversionScore: score,
      scoreReasons: reasons.length > 0 ? reasons : ["Baseline profile match"],
    };
  });
}

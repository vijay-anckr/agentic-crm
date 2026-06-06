import { NextRequest, NextResponse } from "next/server";
import { generateMessagesForSelectedCustomers } from "@/lib/agent/orchestrator";
import type { SelectedCustomer } from "@/lib/agent/types";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customers } = body as { customers: SelectedCustomer[] };

    if (!customers || !Array.isArray(customers) || customers.length === 0) {
      return NextResponse.json(
        { error: "At least one customer must be selected" },
        { status: 400 }
      );
    }

    const messages = await generateMessagesForSelectedCustomers(customers);

    return NextResponse.json({ messages });
  } catch (error) {
    console.error("Generate messages error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to generate messages";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

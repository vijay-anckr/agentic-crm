import { NextRequest, NextResponse } from "next/server";
import { runLeadSearchAgent } from "@/lib/agent/orchestrator";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query } = body;

    if (!query || typeof query !== "string" || query.trim().length === 0) {
      return NextResponse.json(
        { error: "Query is required" },
        { status: 400 }
      );
    }

    const result = await runLeadSearchAgent(query.trim());

    if (result.leads.length === 0) {
      return NextResponse.json({
        ...result,
        message: "No matching leads found. Try adjusting your query.",
      });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Search leads error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to search leads";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

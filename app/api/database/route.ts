import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@/lib/supabase/server";
import { DATABASE_TABLES } from "@/lib/database/metadata";

const ALLOWED_TABLES = new Set(DATABASE_TABLES.map((t) => t.name));

export async function GET(request: NextRequest) {
  try {
    const table = request.nextUrl.searchParams.get("table");

    if (!table || !ALLOWED_TABLES.has(table)) {
      return NextResponse.json(
        { error: "Invalid or missing table parameter" },
        { status: 400 }
      );
    }

    const supabase = createServerClient();

    const { data, error, count } = await supabase
      .from(table)
      .select("*", { count: "exact" })
      .limit(50);

    if (error) {
      throw new Error(error.message);
    }

    const columns =
      data && data.length > 0 ? Object.keys(data[0]) : [];

    return NextResponse.json({
      table,
      columns,
      rows: data ?? [],
      totalCount: count ?? 0,
      displayedCount: data?.length ?? 0,
    });
  } catch (error) {
    console.error("Database fetch error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to fetch table data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

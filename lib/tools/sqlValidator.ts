const FORBIDDEN_KEYWORDS = [
  "insert",
  "update",
  "delete",
  "drop",
  "alter",
  "create",
  "truncate",
  "grant",
  "revoke",
];

const ALLOWED_TABLES = ["customer_360_view"];

export function validateSql(sql: string): string {
  const cleaned = sql.trim().replace(/;+\s*$/, "");

  if (!cleaned.toLowerCase().startsWith("select")) {
    throw new Error("Only SELECT queries are allowed");
  }

  const lowerSql = cleaned.toLowerCase();

  for (const keyword of FORBIDDEN_KEYWORDS) {
    const regex = new RegExp(`\\b${keyword}\\b`, "i");
    if (regex.test(lowerSql)) {
      throw new Error(`Unsafe SQL detected: ${keyword.toUpperCase()} is not allowed`);
    }
  }

  const hasAllowedTable = ALLOWED_TABLES.some((table) =>
    lowerSql.includes(table.toLowerCase())
  );
  if (!hasAllowedTable) {
    throw new Error("SQL must query customer_360_view only");
  }

  if (cleaned.includes(";")) {
    throw new Error("Multiple SQL statements are not allowed");
  }

  let validatedSql = cleaned;
  if (!/\blimit\s+\d+/i.test(validatedSql)) {
    validatedSql = `${validatedSql} limit 20`;
  }

  return validatedSql;
}

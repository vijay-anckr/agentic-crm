"use client";

import { useCallback, useEffect, useState } from "react";
import { DATABASE_TABLES, type TableMeta } from "@/lib/database/metadata";

interface TableData {
  table: string;
  columns: string[];
  rows: Record<string, unknown>[];
  totalCount: number;
  displayedCount: number;
}

function formatCellValue(value: unknown): string {
  if (value === null || value === undefined) return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default function DatabaseExplorer() {
  const [activeTable, setActiveTable] = useState<TableMeta>(DATABASE_TABLES[0]);
  const [data, setData] = useState<TableData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTable = useCallback(async (tableName: string) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/database?table=${tableName}`);
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || "Failed to load table");
      }

      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load table");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTable(activeTable.name);
  }, [activeTable, fetchTable]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
          Data Layer
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          Database Explorer
        </h2>
        <p className="mt-3 max-w-3xl text-slate-600 leading-relaxed">
          Browse the Supabase Postgres tables that power the agent. Raw tables
          store customer profiles, transactions, and interactions. The{" "}
          <strong className="font-semibold text-slate-800">
            Customer 360 view
          </strong>{" "}
          aggregates everything into one table — that is what the AI queries
          during lead search.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {DATABASE_TABLES.map((table) => (
          <button
            key={table.id}
            onClick={() => setActiveTable(table)}
            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors ${
              activeTable.id === table.id
                ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <span>{table.icon}</span>
            {table.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <span className="text-3xl">{activeTable.icon}</span>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              {activeTable.label}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {activeTable.description}
            </p>
            <p className="mt-2 text-sm text-slate-500">
              <span className="font-medium text-slate-700">Purpose:</span>{" "}
              {activeTable.purpose}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeTable.keyColumns.map((col) => (
                <span
                  key={col}
                  className="rounded-md bg-slate-100 px-2 py-1 text-xs font-mono text-slate-600"
                >
                  {col}
                </span>
              ))}
            </div>
            <ul className="mt-3 space-y-1">
              {activeTable.relationships.map((rel) => (
                <li key={rel} className="text-xs text-slate-500">
                  ↳ {rel}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3">
          <p className="text-sm font-medium text-slate-700">
            {activeTable.name}
            {data && (
              <span className="ml-2 font-normal text-slate-500">
                showing {data.displayedCount} of {data.totalCount} rows
              </span>
            )}
          </p>
          <button
            onClick={() => fetchTable(activeTable.name)}
            disabled={loading}
            className="text-xs font-medium text-blue-600 hover:text-blue-800 disabled:opacity-50"
          >
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="py-16 text-center text-sm text-slate-500">
            Loading table data...
          </div>
        ) : data && data.rows.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50">
                <tr>
                  {data.columns.map((col) => (
                    <th
                      key={col}
                      className="whitespace-nowrap px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {data.rows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/80">
                    {data.columns.map((col) => (
                      <td
                        key={col}
                        className="whitespace-nowrap px-4 py-2.5 text-slate-700 max-w-[240px] truncate"
                        title={formatCellValue(row[col])}
                      >
                        {formatCellValue(row[col])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-16 text-center text-sm text-slate-500">
            No rows found in this table.
          </div>
        )}
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-5">
        <h4 className="font-semibold text-blue-900">How the agent uses this data</h4>
        <ol className="mt-2 list-decimal list-inside space-y-1 text-sm text-blue-800">
          <li>RM query → OpenAI generates SQL against customer_360_view</li>
          <li>SQL executor fetches matching customers from Supabase</li>
          <li>Scoring engine reads income, credit score, transactions, interactions</li>
          <li>Memory tool pulls interaction notes & preferences for message generation</li>
        </ol>
      </div>
    </div>
  );
}

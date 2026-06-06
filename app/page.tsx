"use client";

import { useState, useCallback } from "react";
import AppHeader from "@/components/AppHeader";
import ProblemStatement from "@/components/ProblemStatement";
import QueryInput from "@/components/QueryInput";
import LeadTable from "@/components/LeadTable";
import MessagePanel from "@/components/MessagePanel";
import LoadingState from "@/components/LoadingState";
import type {
  Lead,
  ParsedIntent,
  GeneratedMessage,
  SelectedCustomer,
} from "@/lib/agent/types";

export default function HomePage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [messageLoading, setMessageLoading] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedCustomerIds, setSelectedCustomerIds] = useState<Set<string>>(
    new Set()
  );
  const [generatedMessages, setGeneratedMessages] = useState<GeneratedMessage[]>(
    []
  );
  const [error, setError] = useState<string | null>(null);
  const [generatedSql, setGeneratedSql] = useState<string | null>(null);
  const [intent, setIntent] = useState<ParsedIntent | null>(null);
  const [showSql, setShowSql] = useState(false);

  const handleSearch = useCallback(async () => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setLeads([]);
    setSelectedCustomerIds(new Set());
    setGeneratedMessages([]);
    setGeneratedSql(null);
    setIntent(null);

    try {
      const res = await fetch("/api/search-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim() }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to search leads");
      }

      setIntent(data.intent);
      setGeneratedSql(data.generatedSql);
      setLeads(data.leads || []);

      if (data.leads?.length === 0) {
        setError(data.message || "No matching leads found");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [query]);

  const handleToggle = useCallback((customerId: string) => {
    setSelectedCustomerIds((prev) => {
      const next = new Set(prev);
      if (next.has(customerId)) {
        next.delete(customerId);
      } else {
        next.add(customerId);
      }
      return next;
    });
  }, []);

  const handleSelectAll = useCallback(() => {
    setSelectedCustomerIds(new Set(leads.map((l) => l.customer_id)));
  }, [leads]);

  const handleClearSelection = useCallback(() => {
    setSelectedCustomerIds(new Set());
  }, []);

  const handleGenerateMessages = useCallback(async () => {
    if (selectedCustomerIds.size === 0) {
      setError("Please select at least one customer");
      return;
    }

    setMessageLoading(true);
    setError(null);

    const selectedCustomers: SelectedCustomer[] = leads
      .filter((l) => selectedCustomerIds.has(l.customer_id))
      .map((l) => ({
        customer_id: l.customer_id,
        name: l.name,
        city: l.city,
        occupation: l.occupation,
        recommendedProduct: l.recommendedProduct,
        scoreReasons: l.scoreReasons,
        last_interaction_notes: l.memoryInsight,
      }));

    try {
      const res = await fetch("/api/generate-messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customers: selectedCustomers }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate messages");
      }

      setGeneratedMessages(data.messages || []);
      setSelectedCustomerIds(new Set());
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setMessageLoading(false);
    }
  }, [selectedCustomerIds, leads]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <AppHeader />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        <ProblemStatement />

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-slate-900">
              Lead Search Assistant
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Ask a natural language question to find and rank high-potential
              customers.
            </p>
          </div>
          <QueryInput
            value={query}
            onChange={setQuery}
            onSubmit={handleSearch}
            loading={loading}
          />
        </section>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading && <LoadingState />}

        {intent && !loading && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-700 uppercase tracking-wide">
              Execution Summary
            </h2>
            <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-xs text-slate-400">Product</p>
                <p className="text-sm font-medium text-slate-800 capitalize">
                  {intent.product}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Goal</p>
                <p className="text-sm font-medium text-slate-800 capitalize">
                  {intent.goal}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Timeframe</p>
                <p className="text-sm font-medium text-slate-800 capitalize">
                  {intent.timeframe}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Leads Found</p>
                <p className="text-sm font-medium text-slate-800">
                  {leads.length}
                </p>
              </div>
            </div>

            {generatedSql && (
              <div className="mt-4">
                <button
                  onClick={() => setShowSql(!showSql)}
                  className="text-xs font-medium text-blue-600 hover:text-blue-800"
                >
                  {showSql ? "Hide" : "Show"} Generated SQL
                </button>
                {showSql && (
                  <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs text-green-400">
                    {generatedSql}
                  </pre>
                )}
              </div>
            )}
          </section>
        )}

        {leads.length > 0 && !loading && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <LeadTable
              leads={leads}
              selectedIds={selectedCustomerIds}
              onToggle={handleToggle}
              onSelectAll={handleSelectAll}
              onClearSelection={handleClearSelection}
            />
          </section>
        )}

        {leads.length > 0 && !loading && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <MessagePanel
              messages={generatedMessages}
              loading={messageLoading}
              onGenerate={handleGenerateMessages}
              selectedCount={selectedCustomerIds.size}
            />
          </section>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 mt-12">
        <p className="text-center text-xs text-slate-400">
          Agentic Banking CRM Assistant — POC for conversation-based lead
          identification and outreach
        </p>
      </footer>
    </div>
  );
}

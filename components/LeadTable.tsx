import type { Lead } from "@/lib/agent/types";
import LeadCard from "./LeadCard";

interface LeadTableProps {
  leads: Lead[];
  selectedIds: Set<string>;
  onToggle: (customerId: string) => void;
  onSelectAll: () => void;
  onClearSelection: () => void;
}

export default function LeadTable({
  leads,
  selectedIds,
  onToggle,
  onSelectAll,
  onClearSelection,
}: LeadTableProps) {
  if (leads.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 py-12 text-center">
        <p className="text-sm text-slate-500">No leads to display</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          Recommended Leads ({leads.length})
        </h2>
        <div className="flex gap-2">
          <button
            onClick={onSelectAll}
            className="text-xs font-medium text-blue-600 hover:text-blue-800"
          >
            Select all
          </button>
          <span className="text-slate-300">|</span>
          <button
            onClick={onClearSelection}
            className="text-xs font-medium text-slate-500 hover:text-slate-700"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="hidden lg:block overflow-x-auto rounded-xl border border-slate-200">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">
                Select
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">
                Rank
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">
                Customer
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">
                Score
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">
                Product
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">
                Why Selected
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-slate-600">
                Memory
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {leads.map((lead) => (
              <tr
                key={lead.customer_id}
                className={
                  selectedIds.has(lead.customer_id) ? "bg-blue-50/50" : ""
                }
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.has(lead.customer_id)}
                    onChange={() => onToggle(lead.customer_id)}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                </td>
                <td className="px-4 py-3 text-sm font-bold text-slate-800">
                  #{lead.rank}
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm font-medium text-slate-900">
                    {lead.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {lead.occupation} · {lead.city}
                  </p>
                  <p className="text-xs text-slate-400">
                    Income: ₹{lead.monthly_income?.toLocaleString("en-IN")} ·
                    Credit: {lead.credit_score}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                    {lead.conversionScore}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm font-medium text-indigo-700">
                    {lead.recommendedProduct}
                  </p>
                  <p className="text-xs text-slate-500">{lead.productReason}</p>
                </td>
                <td className="px-4 py-3">
                  <ul className="space-y-0.5">
                    {lead.scoreReasons.slice(0, 3).map((r) => (
                      <li key={r} className="text-xs text-slate-600">
                        • {r}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500 max-w-[200px]">
                  {lead.memoryInsight}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-4 lg:hidden">
        {leads.map((lead) => (
          <LeadCard
            key={lead.customer_id}
            lead={lead}
            selected={selectedIds.has(lead.customer_id)}
            onToggle={onToggle}
          />
        ))}
      </div>
    </div>
  );
}

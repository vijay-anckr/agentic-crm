import type { Lead } from "@/lib/agent/types";

interface LeadCardProps {
  lead: Lead;
  selected: boolean;
  onToggle: (customerId: string) => void;
}

function formatCurrency(value: number | null): string {
  if (value === null) return "—";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function scoreColor(score: number): string {
  if (score >= 80) return "bg-emerald-100 text-emerald-800";
  if (score >= 60) return "bg-blue-100 text-blue-800";
  if (score >= 40) return "bg-amber-100 text-amber-800";
  return "bg-slate-100 text-slate-600";
}

export default function LeadCard({ lead, selected, onToggle }: LeadCardProps) {
  return (
    <div
      className={`rounded-xl border p-5 transition-all ${
        selected
          ? "border-blue-500 bg-blue-50/50 shadow-sm ring-1 ring-blue-500/20"
          : "border-slate-200 bg-white hover:border-slate-300"
      }`}
    >
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={selected}
          onChange={() => onToggle(lead.customer_id)}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-800 text-xs font-bold text-white">
                {lead.rank}
              </span>
              <h3 className="text-base font-semibold text-slate-900">
                {lead.name}
              </h3>
            </div>
            <span
              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${scoreColor(lead.conversionScore)}`}
            >
              {lead.conversionScore}
            </span>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            {lead.occupation} · {lead.city}
          </p>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-slate-400">Income</span>
              <p className="font-medium text-slate-700">
                {formatCurrency(lead.monthly_income)}
              </p>
            </div>
            <div>
              <span className="text-slate-400">Balance</span>
              <p className="font-medium text-slate-700">
                {formatCurrency(lead.avg_balance)}
              </p>
            </div>
            <div>
              <span className="text-slate-400">Credit Score</span>
              <p className="font-medium text-slate-700">{lead.credit_score}</p>
            </div>
            <div>
              <span className="text-slate-400">Last Contact</span>
              <p className="font-medium text-slate-700">
                {lead.last_interaction_date || "—"}
              </p>
            </div>
          </div>

          <div className="mt-3">
            <span className="inline-flex rounded-md bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-700">
              {lead.recommendedProduct}
            </span>
            <p className="mt-1 text-xs text-slate-500">{lead.productReason}</p>
          </div>

          <div className="mt-3">
            <p className="text-xs font-medium text-slate-600">Why selected</p>
            <ul className="mt-1 flex flex-wrap gap-1">
              {lead.scoreReasons.map((reason) => (
                <li
                  key={reason}
                  className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600"
                >
                  {reason}
                </li>
              ))}
            </ul>
          </div>

          {lead.memoryInsight && (
            <div className="mt-3 rounded-md bg-amber-50 px-3 py-2">
              <p className="text-xs font-medium text-amber-800">Memory insight</p>
              <p className="text-xs text-amber-700">{lead.memoryInsight}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

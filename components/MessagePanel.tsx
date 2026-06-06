import type { GeneratedMessage } from "@/lib/agent/types";

interface MessagePanelProps {
  messages: GeneratedMessage[];
  loading: boolean;
  onGenerate: () => void;
  selectedCount: number;
}

export default function MessagePanel({
  messages,
  loading,
  onGenerate,
  selectedCount,
}: MessagePanelProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">
          WhatsApp Messages
        </h2>
        <button
          onClick={onGenerate}
          disabled={loading || selectedCount === 0}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Generating...
            </>
          ) : (
            `Generate WhatsApp Messages for Selected (${selectedCount})`
          )}
        </button>
      </div>

      {messages.length === 0 && !loading && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 py-8 text-center">
          <p className="text-sm text-slate-500">
            Select customers above, then click generate to create personalized
            WhatsApp messages.
          </p>
        </div>
      )}

      {messages.length > 0 && (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.customerId}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-slate-900">
                  {msg.customerName}
                </h3>
                <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                  {msg.language}
                </span>
              </div>
              <div className="rounded-lg bg-green-50 border border-green-100 p-4">
                <div className="flex items-start gap-2">
                  <span className="text-green-600 text-lg">💬</span>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

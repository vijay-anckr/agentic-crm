"use client";

interface QueryInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

const SUGGESTED_QUESTIONS = [
  "Find high-value customers likely to convert for a personal loan this month",
  "Find salaried customers with good credit score and no existing personal loan",
  "Find customers with high average balance who may be eligible for a credit card",
  "Find customers with positive past interactions and no recent contact",
];

export default function QueryInput({
  value,
  onChange,
  onSubmit,
  loading,
}: QueryInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="w-full space-y-3">
      <label htmlFor="query" className="block text-sm font-medium text-slate-700">
        Ask the AI assistant
      </label>
      <textarea
        id="query"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask: Find high-value customers likely to convert for personal loan this month"
        rows={3}
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 resize-none"
        disabled={loading}
      />

      <div className="space-y-2">
        <p className="text-xs font-medium text-slate-500">Suggested questions</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => onChange(question)}
              disabled={loading}
              className={`rounded-full border px-3 py-1.5 text-left text-xs transition-colors ${
                value === question
                  ? "border-blue-600 bg-blue-50 text-blue-800"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {question}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={loading || !value.trim()}
        className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Searching...
          </>
        ) : (
          "Find Leads"
        )}
      </button>
    </div>
  );
}

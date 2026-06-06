interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({
  message = "Running agent pipeline...",
}: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-4">
      <div className="relative">
        <div className="h-12 w-12 rounded-full border-4 border-blue-100" />
        <div className="absolute top-0 left-0 h-12 w-12 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
      <p className="text-sm text-slate-600">{message}</p>
      <div className="flex flex-col items-center gap-1 text-xs text-slate-400">
        <span>Parse intent → Generate SQL → Execute query</span>
        <span>→ Score customers → Recommend products</span>
      </div>
    </div>
  );
}

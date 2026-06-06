import AppHeader from "@/components/AppHeader";
import DatabaseExplorer from "@/components/DatabaseExplorer";

export default function DatabasePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      <AppHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <DatabaseExplorer />
      </main>
    </div>
  );
}

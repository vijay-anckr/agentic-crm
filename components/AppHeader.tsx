"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function AppHeader() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  };

  const navLinkClass = (href: string) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      pathname === href
        ? "bg-blue-50 text-blue-700"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <header className="border-b border-slate-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div>
          <Link href="/" className="block">
            <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              Agentic Banking CRM Assistant
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              AI assistant for Relationship Managers
            </p>
          </Link>
        </div>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link href="/" className={navLinkClass("/")}>
            Assistant
          </Link>
          <Link href="/database" className={navLinkClass("/database")}>
            Database Explorer
          </Link>
          <button
            onClick={handleLogout}
            className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
}

import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-slate-900">
          <p className="text-slate-400">Loading...</p>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}

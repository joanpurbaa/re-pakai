"use client";

import { useRouter } from "next/navigation";
import { Plus, Recycle } from "lucide-react";
import Link from "next/link";
import TextField from "../components/TextField";
import PasswordField from "../components/PasswordField";
import Button from "../components/Button";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.SubmitEvent) => {
    e.preventDefault();
    document.cookie = "re-pakai-auth=true; path=/; max-age=86400";
    router.push("/");
    router.refresh();
  };

  return (
    <div className="flex items-center justify-center min-h-full p-4 md:p-8 bg-slate-50">
      <div className="p-8 w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="flex justify-center mb-6">
            <div className="bg-emerald-100 p-3 rounded-xl">
              <Recycle className="w-8 h-8 text-emerald-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">Welcome Back</h2>
          <p className="text-center text-slate-500 mb-8">Sign in to manage your waste</p>

          <form onSubmit={handleLogin} className="space-y-5">
            <TextField label="Email Address" placeholder="you@example.com" id="id" type="email" />
            <PasswordField label="Password" id="password" />
            <Button label="Sign In" type="submit" />
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link href="/register" className="font-medium text-emerald-600 hover:text-emerald-500 hover:underline">
              Register
            </Link>
          </p>
        </div>
    </div>
  );
}

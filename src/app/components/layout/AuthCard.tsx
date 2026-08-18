"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import { cn } from "@/lib/utils";

type Tab = "login" | "register";

export default function AuthCard({ defaultTab }: { defaultTab: Tab }) {
  const [tab, setTab] = useState<Tab>(defaultTab);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regPass2, setRegPass2] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const setUser = useAppStore((s) => s.setUser);
  const router = useRouter();

  const handleLogin = async () => {
    setError("");
    if (!loginEmail || !loginPass) { setError("Please fill in all fields."); return; }

    setLoading(true);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: loginEmail, password: loginPass }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) { setError(data.error); return; }

    localStorage.setItem("gazto_token", data.token);
    setUser({ name: data.user.name, email: data.user.email });
    router.push("/dashboard");
  };

  const handleRegister = async () => {
    setError("");
    if (!regName || !regEmail || !regPass) { setError("Please fill in all fields."); return; }
    if (regPass !== regPass2) { setError("Passwords do not match."); return; }

    setLoading(true);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: regEmail, password: regPass, fullName: regName }),
    });
    const data = await res.json();
    setLoading(false);

    if (!res.ok) { setError(data.error); return; }

    localStorage.setItem("gazto_token", data.token);
    setUser({ name: regName, email: regEmail });
    router.push("/dashboard");
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-8 w-full max-w-sm shadow-sm">
      <p className="text-xs font-medium text-gray-400 tracking-widest uppercase text-center mb-6">
        Gazto Tracker
      </p>

      <h2 className="text-xl font-medium text-gray-900 text-center mb-1">
        {tab === "login" ? "Welcome back" : "Create account"}
      </h2>
      <p className="text-xs text-gray-400 text-center mb-6">
        {tab === "login" ? "Sign in to your account" : "Start tracking your finances"}
      </p>

      <div className="flex border border-gray-200 rounded-lg overflow-hidden mb-5">
        {(["login", "register"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => { setTab(t); setError(""); router.push(t === "login" ? "/login" : "/register"); }}
            className={cn(
              "flex-1 py-2 text-xs font-medium transition-colors",
              tab === t ? "bg-primary text-white" : "text-gray-500 hover:bg-gray-50"
            )}
          >
            {t === "login" ? "Sign In" : "Register"}
          </button>
        ))}
      </div>

      {error && (
        <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      {tab === "login" && (
        <div className="flex flex-col gap-3">
          <div>
            <label className="form-label">Email</label>
            <input className="form-input" type="email" placeholder="you@example.com" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
          </div>
          <div>
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleLogin()} />
          </div>
          <button onClick={handleLogin} disabled={loading} className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors mt-1 disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </div>
      )}

      {tab === "register" && (
        <div className="flex flex-col gap-3">
          <div>
            <label className="form-label">Full Name</label>
            <input className="form-input" type="text" placeholder="Juan dela Cruz" value={regName} onChange={(e) => setRegName(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Email</label>
            <input className="form-input" type="email" placeholder="you@example.com" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={regPass} onChange={(e) => setRegPass(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Confirm Password</label>
            <input className="form-input" type="password" placeholder="••••••••" value={regPass2} onChange={(e) => setRegPass2(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleRegister()} />
          </div>
          <button onClick={handleRegister} disabled={loading} className="w-full py-2.5 bg-primary hover:bg-primary-hover text-white text-sm font-medium rounded-lg transition-colors mt-1 disabled:opacity-60 disabled:cursor-not-allowed">
            {loading ? "Creating account..." : "Create Account"}
          </button>
        </div>
      )}

      <div className="text-center mt-5">
        <button onClick={() => router.push("/")} className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
          ← Back to home
        </button>
      </div>
    </div>
  );
}

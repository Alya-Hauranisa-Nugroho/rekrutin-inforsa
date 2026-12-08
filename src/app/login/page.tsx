"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, KeyRound, LogIn } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useRekrutin } from "@/context/RekrutinContext";

const DEMO_ACCOUNTS = [
  {
    label: "Pendaftar (Farhan)",
    email: "farhan@student.unmul.ac.id",
    password: "password123",
    role: "Pendaftar",
  },
  {
    label: "Admin / BPI",
    email: "admin@inforsa.id",
    password: "password123",
    role: "Admin",
  },
  {
    label: "BPH COMINFO",
    email: "bph.cominfo@inforsa.id",
    password: "password123",
    role: "BPH",
  },
  {
    label: "BPH HRD",
    email: "bph.hrd@inforsa.id",
    password: "password123",
    role: "BPH",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { currentUser, hydrated, login, resetPasswordMock } = useRekrutin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [showForgot, setShowForgot] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetPass, setResetPass] = useState("");
  const [resetFeedback, setResetFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  useEffect(() => {
    if (hydrated && currentUser) {
      const target =
        currentUser.role === "admin"
          ? "/dashboard/admin"
          : currentUser.role === "bph"
          ? "/dashboard/bph"
          : "/dashboard/pendaftar";
      router.replace(target);
    }
  }, [hydrated, currentUser, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error ?? "Login gagal.");
      return;
    }
    if (res.redirectTo) {
      router.push(res.redirectTo);
    }
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    const res = resetPasswordMock(resetEmail, resetPass);
    if (!res.ok) {
      setResetFeedback({ ok: false, text: res.error ?? "Gagal mereset." });
      return;
    }
    setResetFeedback({
      ok: true,
      text: "Password diperbarui. Silakan login dengan password baru.",
    });
    setEmail(resetEmail);
    setPassword("");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fc]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#183d82] font-semibold">
                PORTAL MASUK
              </span>
              <h1 className="text-2xl font-extrabold text-[#0b1f44] mt-1">
                Login REKRUTIN
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Satu pintu masuk untuk Pendaftar, BPH, dan Admin (BPI).
              </p>
            </div>

            {!showForgot ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-700">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@student.unmul.ac.id"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b1f44]/20 focus:border-[#0b1f44]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForgot(true);
                        setResetFeedback(null);
                      }}
                      className="text-xs font-medium text-[#183d82] hover:underline"
                    >
                      Lupa password?
                    </button>
                  </div>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#0b1f44]/20 focus:border-[#0b1f44]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0b1f44] hover:bg-[#112d63] text-white text-sm font-semibold transition"
                >
                  <LogIn className="w-4 h-4" />
                  <span>Masuk</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleReset} className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0b1f44]">
                  <KeyRound className="w-4 h-4" />
                  <span>Reset Password</span>
                </div>

                {resetFeedback && (
                  <div
                    className={`flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-xs border ${
                      resetFeedback.ok
                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                        : "bg-rose-50 border-rose-200 text-rose-700"
                    }`}
                  >
                    {resetFeedback.ok ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{resetFeedback.text}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Terdaftar
                  </label>
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Password Baru (min. 8 karakter)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    value={resetPass}
                    onChange={(e) => setResetPass(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowForgot(false)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    Kembali
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-[#0b1f44] text-white text-xs font-semibold"
                  >
                    Simpan Password
                  </button>
                </div>
              </form>
            )}

            <p className="text-center text-xs text-slate-600 pt-2 border-t border-slate-100">
              Belum punya akun pendaftar?{" "}
              <Link
                href="/daftar"
                className="font-semibold text-[#0b1f44] hover:underline"
              >
                Daftar Sekarang
              </Link>
            </p>
          </div>

          {/* Demo Accounts Helper for Testing in VS Code */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Akun Demo Uji Coba (Klik untuk Isi Otomatis)
            </p>
            <div className="grid grid-cols-2 gap-2">
              {DEMO_ACCOUNTS.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => {
                    setShowForgot(false);
                    setEmail(acc.email);
                    setPassword(acc.password);
                    setError(null);
                  }}
                  className="text-left px-3 py-2 rounded-xl border border-slate-200 hover:border-[#0b1f44] hover:bg-slate-50 transition"
                >
                  <span className="block text-xs font-bold text-[#0b1f44]">
                    {acc.label}
                  </span>
                  <span className="block text-[10px] font-mono text-slate-500 truncate">
                    {acc.email}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

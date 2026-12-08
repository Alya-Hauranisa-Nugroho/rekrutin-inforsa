"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowRight, Lock, UserPlus } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useRekrutin } from "@/context/RekrutinContext";

export default function DaftarPage() {
  const router = useRouter();
  const { currentUser, hydrated, recruitment, registerApplicant } =
    useRekrutin();

  const [namaLengkap, setNamaLengkap] = useState("");
  const [nim, setNim] = useState("");
  const [angkatan, setAngkatan] = useState("2025");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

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

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (
      !namaLengkap.trim() ||
      !nim.trim() ||
      !angkatan.trim() ||
      !email.trim()
    ) {
      setError("Nama lengkap, NIM, angkatan, dan email wajib diisi.");
      return;
    }

    const res = registerApplicant({
      namaLengkap,
      nim,
      angkatan,
      email,
      password,
      submitNow: false,
    });

    if (!res.ok) {
      setError(res.error ?? "Registrasi akun gagal.");
      return;
    }

    router.push("/dashboard/pendaftar");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-sm p-7 sm:p-9 space-y-6">
          <div className="space-y-1.5 text-center">
            <div className="w-11 h-11 rounded-2xl bg-[#0b1f44] text-white flex items-center justify-center mx-auto mb-3">
              <UserPlus className="w-5 h-5" aria-hidden="true" />
            </div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#123069] font-semibold">
              Tahun Kepengurusan {recruitment.periode}
            </p>
            <h1 className="text-2xl font-extrabold text-[#0b1f44]">
              Registrasi Akun Pendaftar
            </h1>
            <p className="text-sm text-slate-600">
              Buat akun terlebih dahulu untuk masuk ke menu rekrutmen.
            </p>
          </div>

          {!recruitment.isOpen ? (
            <div className="rounded-2xl bg-slate-100 border border-slate-200 p-6 text-center space-y-2">
              <Lock
                className="w-6 h-6 text-slate-500 mx-auto"
                aria-hidden="true"
              />
              <p className="text-sm font-bold text-slate-800">
                Pendaftaran Tahun Kepengurusan {recruitment.periode} Ditutup
              </p>
              <p className="text-xs text-slate-600">
                Registrasi akun baru belum dibuka saat ini.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700"
                >
                  <AlertCircle
                    className="w-4 h-4 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="reg-nama"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Nama Lengkap
                </label>
                <input
                  id="reg-nama"
                  type="text"
                  required
                  value={namaLengkap}
                  onChange={(e) => setNamaLengkap(e.target.value)}
                  placeholder="Nama lengkap mahasiswa"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-nim"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    NIM
                  </label>
                  <input
                    id="reg-nim"
                    type="text"
                    required
                    value={nim}
                    onChange={(e) => setNim(e.target.value)}
                    placeholder="2509116xxx"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-angkatan"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Angkatan
                  </label>
                  <select
                    id="reg-angkatan"
                    value={angkatan}
                    onChange={(e) => setAngkatan(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
                  >
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                    <option value="2023">2023</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-email"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Email Aktif
                </label>
                <input
                  id="reg-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@student.unmul.ac.id"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="reg-password"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Password (min. 8 karakter)
                </label>
                <input
                  id="reg-password"
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 8 karakter"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0b1f44] hover:bg-[#123069] text-white text-sm font-semibold transition"
              >
                <span>Buat Akun & Masuk ke Rekrutmen</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          )}

          <p className="text-center text-xs text-slate-600 pt-2 border-t border-slate-100">
            Sudah memiliki akun?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#0b1f44] hover:underline"
            >
              Login di sini
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

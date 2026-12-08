"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft, LogIn } from "lucide-react";
import { useRekrutin } from "@/context/RekrutinContext";
import { Role } from "@/types/prd";

export function RoleGuard({
  allowedRole,
  children,
}: {
  allowedRole: Role;
  children: React.ReactNode;
}) {
  const { hydrated, currentUser } = useRekrutin();

  if (!hydrated) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-sm text-slate-500">Memuat sesi...</p>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-[#0b1f44]/10 text-[#0b1f44] flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-6 h-6" />
          </div>
          <h1 className="text-lg font-bold text-slate-900">
            Autentikasi Diperlukan
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Silakan login terlebih dahulu untuk mengakses halaman dashboard.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#0b1f44] text-white text-sm font-semibold hover:bg-[#112d63] transition"
          >
            Masuk ke Akun
          </Link>
        </div>
      </div>
    );
  }

  if (currentUser.role !== allowedRole) {
    const ownDashboard =
      currentUser.role === "admin"
        ? "/dashboard/admin"
        : currentUser.role === "bph"
        ? "/dashboard/bph"
        : "/dashboard/pendaftar";

    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-rose-200 rounded-2xl p-8 text-center shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <p className="text-xs font-mono font-semibold text-rose-600 uppercase tracking-wider">
            403 · Akses Ditolak
          </p>
          <h1 className="text-lg font-bold text-slate-900 mt-1">
            Halaman Bukan untuk Role Anda
          </h1>
          <p className="text-sm text-slate-600 mt-1.5">
            Anda login sebagai{" "}
            <span className="font-semibold uppercase">{currentUser.role}</span>.
            Akses ke dashboard lain dibatasi sesuai hak akses sistem.
          </p>
          <Link
            href={ownDashboard}
            className="mt-6 inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-lg bg-[#0b1f44] text-white text-sm font-semibold hover:bg-[#112d63] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Dashboard Saya</span>
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

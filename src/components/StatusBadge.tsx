import React from "react";
import { ApplicationStatus } from "@/types/prd";

const STATUS_STYLES: Record<ApplicationStatus, string> = {
  "Belum mengisi berkas":
    "bg-slate-100 text-slate-700 border-slate-200",
  "Menunggu verifikasi":
    "bg-amber-50 text-amber-800 border-amber-200",
  "Perlu perbaikan":
    "bg-rose-50 text-rose-700 border-rose-200",
  "Berkas terverifikasi":
    "bg-sky-50 text-sky-800 border-sky-200",
  "Menunggu jadwal wawancara":
    "bg-indigo-50 text-indigo-800 border-indigo-200",
  "Wawancara dijadwalkan":
    "bg-blue-50 text-[#0b1f44] border-blue-200",
  "Wawancara selesai":
    "bg-teal-50 text-teal-800 border-teal-200",
  "Menunggu pengumuman":
    "bg-slate-100 text-slate-800 border-slate-300",
  Diterima:
    "bg-emerald-50 text-emerald-800 border-emerald-200",
  "Tidak diterima":
    "bg-rose-50 text-rose-800 border-rose-200",
};

export function StatusBadge({ status }: { status: ApplicationStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_STYLES[status]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
      {status}
    </span>
  );
}

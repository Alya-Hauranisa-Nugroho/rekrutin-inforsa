"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DepartmentFolders } from "@/components/DepartmentFolders";
import { useRekrutin } from "@/context/RekrutinContext";
import { UnitType } from "@/types/prd";

export default function KabinetPage() {
  const { units, recruitment } = useRekrutin();
  const [filter, setFilter] = useState<"Semua" | UnitType>("Semua");

  const filtered =
    filter === "Semua" ? units : units.filter((u) => u.tipe === filter);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-[#123069] font-semibold">
              Tahun Kepengurusan {recruitment.periode}
            </p>
            <h1 className="text-3xl font-extrabold text-[#0b1f44] tracking-tight mt-1">
              Kabinet Dirgawana
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {(["Semua", "Departemen", "Biro"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                  filter === tab
                    ? "bg-[#0b1f44] text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <DepartmentFolders
          units={filtered}
          tahunKepengurusan={recruitment.periode}
          showCabinetHeader
        />

        {recruitment.isOpen && (
          <div className="bg-[#0b1f44] rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold">
                Siap mendaftar untuk Tahun Kepengurusan {recruitment.periode}?
              </h2>
              <p className="text-sm text-blue-200 mt-0.5">
                Buat akun pendaftar lalu tentukan Pilihan 1, Pilihan 2, dan
                Pilihan 3 di menu rekrutmen.
              </p>
            </div>
            <Link
              href="/daftar"
              className="px-5 py-2.5 rounded-full bg-white text-[#0b1f44] text-sm font-semibold hover:bg-blue-50 transition shrink-0"
            >
              Daftar Sekarang
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

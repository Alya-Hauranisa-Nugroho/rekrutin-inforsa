"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useRekrutin } from "@/context/RekrutinContext";
import { FAQItem } from "@/types/prd";

const CATEGORIES: ("Semua" | FAQItem["kategori"])[] = [
  "Semua",
  "Persyaratan",
  "Pemilihan Departemen/Biro",
  "Portofolio COMINFO",
  "Wawancara",
  "Pengumuman",
  "Kendala Teknis",
];

export default function FaqPage() {
  const { faqs } = useRekrutin();
  const [selectedCat, setSelectedCat] = useState<"Semua" | FAQItem["kategori"]>(
    "Semua"
  );
  // Multi-open: membuka pertanyaan baru tidak menutup pertanyaan lain yang sudah dibuka
  const [openIds, setOpenIds] = useState<string[]>(() =>
    faqs[0]?.id ? [faqs[0].id] : []
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filtered =
    selectedCat === "Semua"
      ? faqs
      : faqs.filter((f) => f.kategori === selectedCat);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb]">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <ScrollReveal className="space-y-2">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#123069] font-semibold">
            PUSAT BANTUAN
          </span>
          <h1 className="text-3xl font-extrabold text-[#0b1f44] tracking-tight">
            Pertanyaan yang Sering Diajukan
          </h1>
          <p className="text-sm sm:text-base text-slate-600">
            Informasi ringkas seputar pendaftaran, berkas, wawancara, dan
            pengumuman.
          </p>
        </ScrollReveal>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                selectedCat === cat
                  ? "bg-[#0b1f44] text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Multi-open Accordion */}
        <div className="space-y-3">
          {filtered.map((item) => {
            const isOpen = openIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition"
                >
                  <div>
                    <span className="inline-block text-[11px] font-mono font-semibold text-[#123069] mb-1">
                      {item.kategori}
                    </span>
                    <p className="text-sm sm:text-base font-semibold text-slate-900">
                      {item.pertanyaan}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                    {item.jawaban}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}

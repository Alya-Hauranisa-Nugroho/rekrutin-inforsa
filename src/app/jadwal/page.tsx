"use client";

import React from "react";
import {
  CalendarClock,
  ClipboardEdit,
  Megaphone,
  MessagesSquare,
  ShieldCheck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useRekrutin } from "@/context/RekrutinContext";

const STAGE_ICONS = [ClipboardEdit, ShieldCheck, MessagesSquare, Megaphone];

/**
 * Memadatkan rentang tanggal agar selalu muat 1 baris dan mudah dibaca.
 * Contoh: ("1 Des 2026", "15 Des 2026") -> "1 - 15 Des 2026", tanggal sama -> "25 Des 2026".
 */
function formatDateRange(start: string, end: string): string {
  const s = start.trim();
  const e = end.trim();
  if (!e || s === e) return s;

  const sParts = s.split(/\s+/);
  const eParts = e.split(/\s+/);
  if (
    sParts.length === 3 &&
    eParts.length === 3 &&
    sParts[1] === eParts[1] &&
    sParts[2] === eParts[2]
  ) {
    return `${sParts[0]} - ${eParts[0]} ${eParts[1]} ${eParts[2]}`;
  }
  return `${s} - ${e}`;
}

export default function JadwalPage() {
  const { stages, recruitment } = useRekrutin();
  const sortedStages = [...stages].sort((a, b) => a.urutan - b.urutan);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        {/* Header ala referensi Roadmap */}
        <ScrollReveal className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#123069] font-semibold">
            <span className="w-8 h-px bg-[#123069]/50" aria-hidden="true" />
            <span>LINIMASA {recruitment.periode}</span>
            <span className="w-8 h-px bg-[#123069]/50" aria-hidden="true" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f44] tracking-tight">
            Jadwal Open Recruitment
          </h1>
        </ScrollReveal>

        {/* DESKTOP WAVE ROADMAP (lg ke atas) */}
        <ScrollReveal className="hidden lg:block bg-white rounded-3xl border border-slate-200 shadow-sm px-8 py-10">
          <div className="relative">
            {/* Kurva Gelombang SVG */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-[160px] h-[150px]"
            >
              <svg
                viewBox="0 0 1000 150"
                preserveAspectRatio="none"
                className="w-full h-full overflow-visible"
              >
                <defs>
                  <filter
                    id="waveShadow"
                    x="-5%"
                    y="-20%"
                    width="110%"
                    height="160%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="10"
                      stdDeviation="7"
                      floodColor="#0b1f44"
                      floodOpacity="0.12"
                    />
                  </filter>
                </defs>
                {/* Path melewati titik (125,124), (375,26), (625,124), (875,26) */}
                <path
                  d="M 20 90 C 65 110, 90 124, 125 124 C 215 124, 285 26, 375 26 C 465 26, 535 124, 625 124 C 715 124, 785 26, 875 26 C 915 26, 950 48, 980 68"
                  fill="none"
                  stroke="#123069"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#waveShadow)"
                />
              </svg>
            </div>

            {/* 4 Kolom Tahap Bergantian Atas / Bawah Kurva */}
            <div className="grid grid-cols-4 gap-5 items-stretch">
              {sortedStages.slice(0, 4).map((stage, idx) => {
                const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
                const isTopText = idx % 2 === 0;
                const dateLabel = formatDateRange(
                  stage.tanggalMulai,
                  stage.tanggalSelesai
                );

                const contentBlock = (
                  <div className="group rounded-2xl p-3.5 hover:bg-[#f8fafd] transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-2.5 min-w-0">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-[#0b1f44] text-white text-xs font-mono font-bold shadow-sm shadow-[#0b1f44]/15">
                          <CalendarClock
                            className="w-3.5 h-3.5 text-blue-200 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{dateLabel}</span>
                        </span>
                        <h2 className="text-base font-extrabold text-[#0b1f44] leading-snug">
                          {stage.namaTahap}
                        </h2>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-5xl font-black text-slate-200 leading-none select-none shrink-0 group-hover:text-[#0b1f44]/20 transition-colors"
                      >
                        {stage.urutan}
                      </span>
                    </div>
                  </div>
                );

                return (
                  <div
                    key={stage.id}
                    className="relative flex flex-col justify-between min-h-[430px]"
                  >
                    {/* Area Atas (Tinggi 160px) */}
                    <div className="h-[160px] flex flex-col justify-end pb-2">
                      {isTopText ? contentBlock : null}
                    </div>

                    {/* Area Tengah: Node Badge Ikon di Kurva (Tinggi 150px) */}
                    <div className="relative h-[150px] flex items-center justify-center">
                      <div
                        className={`relative z-10 w-14 h-14 rounded-2xl bg-white border-2 border-[#123069]/20 shadow-lg shadow-[#0b1f44]/15 flex items-center justify-center text-[#0b1f44] transition-transform duration-300 hover:scale-110 ${
                          isTopText
                            ? "translate-y-[49px]"
                            : "-translate-y-[49px]"
                        }`}
                      >
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Area Bawah (Tinggi minimal 135px) */}
                    <div className="min-h-[135px] flex flex-col justify-start pt-2">
                      {!isTopText ? contentBlock : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Tahap tambahan jika lebih dari 4 */}
            {sortedStages.length > 4 && (
              <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
                {sortedStages.slice(4).map((stage) => (
                  <div
                    key={stage.id}
                    className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-xs font-mono font-bold text-[#0b1f44]">
                        Tahap 0{stage.urutan}
                      </span>
                      <h2 className="text-sm font-bold text-[#0b1f44] mt-0.5">
                        {stage.namaTahap}
                      </h2>
                    </div>
                    <span className="whitespace-nowrap px-3 py-1 rounded-full bg-[#0b1f44] text-white text-xs font-mono font-bold shrink-0">
                      {formatDateRange(stage.tanggalMulai, stage.tanggalSelesai)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>

        {/* MOBILE & TABLET VERTICAL ROADMAP (< lg) */}
        <div className="lg:hidden relative pl-7 space-y-5 before:content-[''] before:absolute before:left-3 before:top-4 before:bottom-4 before:w-0.5 before:bg-[#123069]/25">
          {sortedStages.map((stage, idx) => {
            const Icon = STAGE_ICONS[idx % STAGE_ICONS.length];
            const dateLabel = formatDateRange(
              stage.tanggalMulai,
              stage.tanggalSelesai
            );
            return (
              <ScrollReveal key={stage.id} delayMs={idx * 70}>
                <div className="relative bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2.5">
                  <div className="absolute -left-[34px] top-5 w-9 h-9 rounded-xl bg-[#0b1f44] text-white flex items-center justify-center shadow-md">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-2 min-w-0">
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap px-3.5 py-1.5 rounded-full bg-[#0b1f44] text-white text-xs font-mono font-bold shadow-sm">
                        <CalendarClock
                          className="w-3.5 h-3.5 text-blue-200 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{dateLabel}</span>
                      </span>
                      <h2 className="text-base font-extrabold text-[#0b1f44]">
                        {stage.namaTahap}
                      </h2>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-3xl font-black text-slate-200 leading-none select-none shrink-0"
                    >
                      {stage.urutan}
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ImageSlot } from "@/components/ImageSlot";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useRekrutin } from "@/context/RekrutinContext";

export default function TentangKamiPage() {
  const { bpiMembers, recruitment } = useRekrutin();
  const slotKeys = ["bpiKetum", "bpiWaketum", "bpiBendum", "bpiSekum"];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb]">
      <Navbar />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="text-center space-y-3">
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-slate-600 font-semibold">
            STRUKTUR KEPENGURUSAN
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0b1f44] tracking-tight">
            Badan Pengurus Inti
          </h1>
          <div className="w-12 h-1 bg-[#0b1f44] rounded-full mx-auto" />

          <div className="pt-2">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-600">
              <span className="font-mono uppercase tracking-wider text-slate-500">
                Tahun Kepengurusan
              </span>
              <span className="text-[#0b1f44] font-bold">
                {recruitment.periode}
              </span>
            </span>
          </div>
        </div>

        {/* 4 Kartu Portrait BPI Navy (Tanpa Tupoksi) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {bpiMembers
            .slice()
            .sort((a, b) => a.urutan - b.urutan)
            .map((member, idx) => (
              <ScrollReveal
                key={member.id}
                delayMs={idx * 70}
                className="h-full"
              >
                <div className="relative rounded-2xl overflow-hidden bg-[#0b1f44] text-white flex flex-col justify-between shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 min-h-[360px] h-full">
                  <div className="absolute top-3.5 left-3.5 z-20 px-2.5 py-1 rounded-md bg-white text-[#0b1f44] text-[10px] font-extrabold tracking-wider">
                    INFORSA
                  </div>

                  <div className="relative h-72 w-full">
                    <ImageSlot
                      slotKey={slotKeys[idx] ?? `bpi-${idx}`}
                      src={member.foto}
                      alt={member.nama}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover object-top"
                      placeholderLabel={`Foto ${member.jabatan}`}
                      variant="portrait"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0b1f44] via-[#0b1f44]/85 to-transparent pointer-events-none" />
                  </div>

                  <div className="relative z-10 px-5 pb-6 -mt-6 space-y-1">
                    <p className="text-[11px] font-mono text-blue-200/85">
                      {member.nim}
                    </p>
                    <h2 className="text-lg font-bold text-white leading-snug">
                      {member.nama}
                    </h2>
                    <p className="text-xs font-medium text-blue-200">
                      {member.jabatan}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}

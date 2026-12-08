"use client";
/* eslint-disable @next/next/no-img-element */

import React from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { DepartmentFolders } from "@/components/DepartmentFolders";
import { ImageSlot } from "@/components/ImageSlot";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MEDIA_SLOTS } from "@/data/media";
import { useRekrutin } from "@/context/RekrutinContext";

export default function HomePage() {
  const { recruitment, units, stages, bpiMembers, currentUser } = useRekrutin();
  const sortedStages = [...stages].sort((a, b) => a.urutan - b.urutan);
  const slotKeys = ["bpiKetum", "bpiWaketum", "bpiBendum", "bpiSekum"];

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f7fb]">
      {/* HERO SECTION - Referensi Baru (Clean Light Canvas + Navy Accents + Visual Showcase) */}
      <div className="bg-gradient-to-b from-[#dce6f7] via-[#edf2fb] to-[#f4f7fb]">
        <Navbar />

        <main>
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-16">
            <div className="text-center max-w-4xl mx-auto space-y-5">
              <h1 className="flex flex-col items-center gap-3 text-center">
                <span className="inline-block whitespace-nowrap px-5 sm:px-8 py-2 sm:py-2.5 rounded-2xl bg-[#0b1f44] text-white text-2xl sm:text-5xl lg:text-[54px] font-black tracking-tight shadow-lg shadow-[#0b1f44]/20 leading-none">
                  Open Recruitment
                </span>
                <span className="inline-flex flex-wrap items-center justify-center gap-2 text-xl sm:text-3xl lg:text-[36px] font-extrabold text-[#0b1f44] tracking-tight leading-tight">
                  <span className="inline-flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-white border border-slate-200 shadow-sm p-1">
                    <img
                      src={MEDIA_SLOTS.logo.defaultPath}
                      alt="INFORSA"
                      width={40}
                      height={40}
                      className="w-full h-full object-contain"
                    />
                  </span>
                  <span>INFORSA Tahun Kepengurusan {recruitment.periode}</span>
                </span>
              </h1>

              <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto leading-relaxed">
                Daftar sebagai calon staf Kabinet Dirgawana, tentukan Pilihan 1
                hingga Pilihan 3, dan pantau jadwal wawancara dalam satu portal.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                {currentUser ? (
                  <Link
                    href={
                      currentUser.role === "admin"
                        ? "/dashboard/admin"
                        : currentUser.role === "bph"
                        ? "/dashboard/bph"
                        : "/dashboard/pendaftar"
                    }
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0b1f44] hover:bg-[#123069] text-white text-sm font-semibold shadow-lg shadow-[#0b1f44]/20 transition"
                  >
                    <span>Buka Dashboard Saya</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : recruitment.isOpen ? (
                  <Link
                    href="/daftar"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0b1f44] hover:bg-[#123069] text-white text-sm font-semibold shadow-lg shadow-[#0b1f44]/20 transition"
                  >
                    <span>Daftar Sekarang</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="inline-flex items-center px-6 py-3.5 rounded-full bg-slate-200 text-slate-600 text-sm font-semibold cursor-not-allowed">
                    Pendaftaran Ditutup
                  </span>
                )}

                <Link
                  href="/jadwal"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0b1f44] text-sm font-semibold border border-slate-300 transition"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Lihat Jadwal</span>
                </Link>
              </div>
            </div>

            {/* Dual Visual Showcase (Foto Beranda Asli + Kartu Status Dirgawana 2027) */}
            <ScrollReveal className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              {/* Foto Beranda INFORSA */}
              <div className="lg:col-span-7 lg:-rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="bg-white p-2.5 rounded-3xl border border-slate-200 shadow-xl shadow-[#0b1f44]/10">
                  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#0b1f44]">
                    <img
                      src={MEDIA_SLOTS.heroBg.defaultPath}
                      alt="Keluarga Besar INFORSA FT Universitas Mulawarman"
                      width={1280}
                      height={720}
                      fetchPriority="high"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="px-3 pt-3 pb-1 flex items-center justify-between text-xs text-slate-600">
                    <span className="font-semibold text-[#0b1f44]">
                      INFORSA FT Universitas Mulawarman
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      Tahun Kepengurusan {recruitment.periode}
                    </span>
                  </div>
                </div>
              </div>

              {/* Kartu Kabinet & Tahapan Seleksi Navy */}
              <div className="lg:col-span-5 lg:rotate-1 hover:rotate-0 transition-transform duration-300">
                <div className="bg-[#0b1f44] text-white rounded-3xl p-6 sm:p-7 border border-[#1b438e]/40 shadow-xl shadow-[#0b1f44]/15 space-y-5">
                  <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-white p-1.5 shrink-0 flex items-center justify-center">
                        <img
                          src={MEDIA_SLOTS.kabinetLogo.defaultPath}
                          alt="Logo Kabinet Dirgawana"
                          width={48}
                          height={48}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-[11px] font-mono text-blue-200">
                          TAHUN KEPENGURUSAN {recruitment.periode}
                        </p>
                        <p className="text-base font-bold text-white">
                          Kabinet Dirgawana
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
                        recruitment.isOpen
                          ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
                          : "bg-slate-500/20 text-slate-200"
                      }`}
                    >
                      {recruitment.isOpen ? "Dibuka" : "Ditutup"}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {sortedStages.map((stage) => (
                      <div
                        key={stage.id}
                        className="flex items-center justify-between gap-3 rounded-xl bg-white/8 px-3.5 py-2.5 border border-white/8"
                      >
                        <span className="text-xs font-medium text-white">
                          {stage.urutan}. {stage.namaTahap}
                        </span>
                        <span className="text-[11px] font-mono text-blue-200 shrink-0">
                          {stage.tanggalMulai}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </section>

          {/* SECTION 2: KABINET DIRGAWANA + FOLDER DEPARTEMEN & BIRO */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
            <ScrollReveal>
              <DepartmentFolders
                units={units}
                tahunKepengurusan={recruitment.periode}
                showCabinetHeader
              />
            </ScrollReveal>
          </section>

          {/* SECTION 3: BADAN PENGURUS INTI (Ringkas tanpa tupoksi) */}
          <section className="bg-white border-t border-slate-200 py-14 sm:py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-[#123069] font-semibold">
                    Tahun Kepengurusan {recruitment.periode}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f44] mt-1">
                    Badan Pengurus Inti
                  </h2>
                </div>
                <Link
                  href="/tentang-kami"
                  className="text-sm font-semibold text-[#0b1f44] hover:underline"
                >
                  Lihat halaman Tentang Kami
                </Link>
              </ScrollReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {bpiMembers
                  .slice()
                  .sort((a, b) => a.urutan - b.urutan)
                  .map((member, idx) => (
                    <ScrollReveal
                      key={member.id}
                      delayMs={idx * 70}
                      className="h-full"
                    >
                      <div className="relative rounded-2xl overflow-hidden bg-[#0b1f44] text-white shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[310px] h-full">
                        <div className="absolute top-3 left-3 z-20 px-2.5 py-1 rounded-md bg-white text-[#0b1f44] text-[10px] font-extrabold tracking-wider">
                          INFORSA
                        </div>

                        <div className="relative h-56 w-full">
                          <ImageSlot
                            slotKey={slotKeys[idx] ?? `bpi-${idx}`}
                            src={member.foto}
                            alt={member.nama}
                            className="w-full h-full"
                            imgClassName="w-full h-full object-cover object-top"
                            placeholderLabel={member.jabatan}
                            variant="portrait"
                          />
                          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0b1f44] via-[#0b1f44]/85 to-transparent" />
                        </div>

                        <div className="relative z-10 px-5 pb-5 -mt-5">
                          <p className="text-[11px] font-mono text-blue-200/85">
                            {member.nim}
                          </p>
                          <h3 className="text-base font-bold text-white leading-snug mt-0.5">
                            {member.nama}
                          </h3>
                          <p className="text-xs text-blue-200 mt-1">
                            {member.jabatan}
                          </p>
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}

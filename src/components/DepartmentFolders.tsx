"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useEffect, useState } from "react";
import { FolderOpen, X } from "lucide-react";
import { ImageSlot } from "@/components/ImageSlot";
import { ScrollReveal } from "@/components/ScrollReveal";
import { MEDIA_SLOTS, UNIT_LOGO_MAP } from "@/data/media";
import { Unit } from "@/types/prd";

interface DepartmentFoldersProps {
  units: Unit[];
  tahunKepengurusan: string;
  showCabinetHeader?: boolean;
}

export function DepartmentFolders({
  units,
  tahunKepengurusan,
  showCabinetHeader = true,
}: DepartmentFoldersProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);

  useEffect(() => {
    if (!pinnedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPinnedId(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pinnedId]);

  const activeUnit = units.find((u) => u.id === pinnedId) ?? null;

  return (
    <div className="space-y-12">
      {/* Bagian Atas: Logo & Judul Kabinet Dirgawana */}
      {showCabinetHeader && (
        <div className="bg-white rounded-3xl border border-slate-200 px-6 py-8 sm:px-10 sm:py-10 flex flex-col items-center text-center shadow-xs">
          <div className="w-36 h-24 sm:w-44 sm:h-28 flex items-center justify-center mb-4">
            <ImageSlot
              slotKey="kabinetLogo"
              src={MEDIA_SLOTS.kabinetLogo.defaultPath}
              alt="Logo Kabinet Dirgawana"
              className="w-full h-full"
              imgClassName="w-full h-full object-contain"
              variant="light"
            />
          </div>
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#123069]">
            Tahun Kepengurusan {tahunKepengurusan}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0b1f44] mt-1">
            Kabinet Dirgawana
          </h2>
          <p className="text-sm text-slate-600 max-w-2xl mt-2.5 leading-relaxed">
            Melambangkan keseimbangan antara visi besar dan kerja nyata, terbang
            tinggi dengan arah yang jelas, namun tetap membumi melalui nilai,
            pengabdian, dan kebermanfaatan bagi sekitar.
          </p>
        </div>
      )}

      {/* Grid 6 Folder Departemen & Biro */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12 pt-4">
        {units.map((unit, unitIdx) => {
          const isOpen = hoveredId === unit.id || pinnedId === unit.id;
          const unitLogo = UNIT_LOGO_MAP[unit.kode];
          const prokerSlots = [1, 2, 3].map((num) => ({
            slotKey: `proker-${unit.kode.toLowerCase()}-${num}`,
            src: `/images/proker/${unit.kode.toLowerCase()}-${num}.jpg`,
            label: `Proker ${num}`,
          }));

          return (
            <ScrollReveal
              key={unit.id}
              delayMs={(unitIdx % 3) * 80}
              className="h-full"
            >
              <div
                onMouseEnter={() => setHoveredId(unit.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative pt-10"
              >
              {/* Komponen Terbang Divisi (Hanya muncul saat hover/klik pada unit yang punya divisi) */}
              {unit.divisions.length > 0 && (
                <div
                  className={`pointer-events-none absolute -top-2 inset-x-0 z-30 flex flex-wrap justify-between gap-2 px-1 transition-all duration-300 ${
                    isOpen
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-3"
                  }`}
                >
                  {unit.divisions.map((div, idx) => (
                    <span
                      key={div.nama}
                      className={`inline-flex items-center px-3 py-1.5 rounded-xl bg-white text-[#0b1f44] border border-[#0b1f44]/20 shadow-lg text-xs font-bold whitespace-nowrap ${
                        idx === 0 ? "-rotate-2" : "rotate-2"
                      }`}
                    >
                      {div.nama}
                    </span>
                  ))}
                </div>
              )}

              {/* Folder Container */}
              <div className="relative">
                {/* Folder Ear Tab (Kiri Atas) */}
                <div className="w-32 h-5 rounded-t-xl bg-[#091a3a] border-t border-x border-[#1b438e]/40 ml-0.5" />

                {/* Folder Back Body */}
                <div className="relative rounded-b-2xl rounded-tr-2xl bg-[#091a3a] border border-[#1b438e]/40 pt-4 pb-0 px-3 shadow-md">
                  {/* 3 Lembar Foto Proker di Dalam Folder (Mengintip saat diam, naik saat dibuka) */}
                  <div
                    className={`relative z-10 grid grid-cols-3 gap-2 px-1 transition-all duration-300 ${
                      isOpen ? "-translate-y-7 pb-2" : "translate-y-2"
                    }`}
                  >
                    {prokerSlots.map((slot, idx) => (
                      <div
                        key={slot.slotKey}
                        className={`aspect-[4/3] rounded-lg overflow-hidden bg-white border-2 border-white shadow-md transition-transform duration-300 ${
                          isOpen
                            ? idx === 0
                              ? "-rotate-3"
                              : idx === 2
                              ? "rotate-3"
                              : "-translate-y-1.5"
                            : ""
                        }`}
                      >
                        <ImageSlot
                          slotKey={slot.slotKey}
                          src={slot.src}
                          alt={`${unit.kode} ${slot.label}`}
                          className="w-full h-full"
                          placeholderLabel={slot.label}
                          variant="light"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Folder Front Pocket (Warna Navy + Logo Besar saat dibuka) */}
                  <button
                    type="button"
                    aria-expanded={pinnedId === unit.id}
                    onClick={() =>
                      setPinnedId(pinnedId === unit.id ? null : unit.id)
                    }
                    className="relative z-20 w-full text-left rounded-2xl bg-gradient-to-b from-[#123069] to-[#081736] border-t border-white/20 p-5 text-white transition-all duration-300 hover:from-[#163a7d] hover:to-[#0a1d44]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-white text-[#0b1f44]">
                            {unit.kode}
                          </span>
                          <span className="text-[11px] font-medium text-blue-200">
                            {unit.tipe}
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-white leading-snug">
                          {unit.nama}
                        </h3>
                        <p className="text-xs text-blue-100/90 mt-1.5 leading-relaxed">
                          {unit.fokus}
                        </p>
                      </div>

                      {/* Logo Departemen (membesar saat hover/klik) */}
                      {unitLogo && (
                        <div
                          className={`shrink-0 rounded-xl bg-[#071329]/70 border border-white/15 flex items-center justify-center p-2 transition-all duration-300 ${
                            isOpen ? "w-20 h-20 scale-105" : "w-12 h-12"
                          }`}
                        >
                          <img
                            src={unitLogo}
                            alt={`Logo ${unit.kode}`}
                            width={80}
                            height={80}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-blue-200">
                      <span>
                        {unit.divisions.length > 0
                          ? `${unit.divisions.length} Divisi · ${unit.proker.length} Proker`
                          : `${unit.proker.length} Program Kerja`}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-white">
                        <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" />
                        {pinnedId === unit.id ? "Tutup Detail" : "Lihat Detail"}
                      </span>
                    </div>
                  </button>
                </div>
              </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Modal Detail Unit yang Diklik (Untuk melihat Logo Besar + Upload/Preview 3 Foto Proker) */}
      {activeUnit && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unit-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061126]/75 backdrop-blur-xs"
        >
          <div className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-200">
            {/* Navy Header dengan Logo Besar */}
            <div className="bg-[#0b1f44] text-white p-6 sm:p-7 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {UNIT_LOGO_MAP[activeUnit.kode] && (
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-[#071329] border border-white/15 p-3 shrink-0 flex items-center justify-center">
                    <img
                      src={UNIT_LOGO_MAP[activeUnit.kode]}
                      alt={`Logo ${activeUnit.kode}`}
                      width={96}
                      height={96}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-blue-200">
                    {activeUnit.tipe} {activeUnit.kode}
                  </span>
                  <h3
                    id="unit-modal-title"
                    className="text-xl sm:text-2xl font-extrabold text-white mt-0.5"
                  >
                    {activeUnit.nama}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="Tutup detail departemen"
                onClick={() => setPinnedId(null)}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-6 max-h-[75vh] overflow-y-auto">
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeUnit.deskripsi}
              </p>

              {/* Divisi Chips */}
              {activeUnit.divisions.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b1f44]">
                    Divisi
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeUnit.divisions.map((div) => (
                      <div
                        key={div.nama}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
                      >
                        <p className="text-xs font-bold text-[#0b1f44]">
                          {div.nama}
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          {div.deskripsi}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Program Kerja sebagai Komponen Terbang */}
              {activeUnit.proker && activeUnit.proker.length > 0 && (
                <div className="space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b1f44]">
                    Program Kerja
                  </p>
                  <div className="flex flex-wrap gap-3 py-1">
                    {activeUnit.proker.map((item, idx) => (
                      <div
                        key={item}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-white border border-[#0b1f44]/20 shadow-md hover:-translate-y-1 hover:rotate-0 hover:shadow-lg transition-all duration-200 ${
                          idx % 2 === 0 ? "-rotate-1" : "rotate-1"
                        }`}
                      >
                        <span className="w-5 h-5 rounded-full bg-[#0b1f44] text-white text-[10px] font-mono font-bold flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-bold text-[#0b1f44]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3 Slot Foto Proker */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0b1f44]">
                    Dokumentasi Program Kerja (3 Slot Foto)
                  </p>
                  <span className="text-[11px] font-mono text-slate-500">
                    public/images/proker/{activeUnit.kode.toLowerCase()}-1..3.jpg
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[1, 2, 3].map((num) => (
                    <div
                      key={num}
                      className="h-36 rounded-xl overflow-hidden border border-slate-200"
                    >
                      <ImageSlot
                        slotKey={`proker-${activeUnit.kode.toLowerCase()}-${num}`}
                        src={`/images/proker/${activeUnit.kode.toLowerCase()}-${num}.jpg`}
                        alt={`${activeUnit.kode} Proker ${num}`}
                        className="w-full h-full"
                        placeholderLabel={`Foto Proker ${num}`}
                        variant="light"
                        allowInlineUpload
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

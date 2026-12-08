"use client";

import React from "react";
import { FileUp, CheckCircle2, AlertCircle } from "lucide-react";
import { PortfolioData, Unit, UnitCode } from "@/types/prd";

interface PriorityChoicesFormProps {
  units: Unit[];
  unit1: UnitCode | "";
  setUnit1: (v: UnitCode | "") => void;
  alasan1: string;
  setAlasan1: (v: string) => void;
  unit2: UnitCode | "";
  setUnit2: (v: UnitCode | "") => void;
  alasan2: string;
  setAlasan2: (v: string) => void;
  unit3: UnitCode | "";
  setUnit3: (v: UnitCode | "") => void;
  alasan3: string;
  setAlasan3: (v: string) => void;
  portfolio?: PortfolioData;
  onPortfolioChange: (p: PortfolioData | undefined) => void;
  onPortfolioError?: (msg: string) => void;
  disabled?: boolean;
}

export function PriorityChoicesForm({
  units,
  unit1,
  setUnit1,
  alasan1,
  setAlasan1,
  unit2,
  setUnit2,
  alasan2,
  setAlasan2,
  unit3,
  setUnit3,
  alasan3,
  setAlasan3,
  portfolio,
  onPortfolioChange,
  onPortfolioError,
  disabled = false,
}: PriorityChoicesFormProps) {
  const rows = [
    {
      prio: 1 as const,
      unit: unit1,
      setUnit: setUnit1,
      alasan: alasan1,
      setAlasan: setAlasan1,
      otherUnits: [unit2, unit3],
    },
    {
      prio: 2 as const,
      unit: unit2,
      setUnit: setUnit2,
      alasan: alasan2,
      setAlasan: setAlasan2,
      otherUnits: [unit1, unit3],
    },
    {
      prio: 3 as const,
      unit: unit3,
      setUnit: setUnit3,
      alasan: alasan3,
      setAlasan: setAlasan3,
      otherUnits: [unit1, unit2],
    },
  ];

  const handlePdfSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== "application/pdf") {
      onPortfolioError?.("Format portofolio harus berupa file PDF.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      onPortfolioError?.("Ukuran file PDF maksimal 10 MB.");
      return;
    }
    onPortfolioChange({
      tipe: "file",
      namaFile: file.name,
      ukuranLabel: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
      url: `local-pdf://${file.name}`,
      uploadedAt: new Date().toISOString().slice(0, 16).replace("T", " "),
    });
  };

  return (
    <div className="space-y-4">
      {rows.map((row) => {
        const selectedUnit = units.find((u) => u.id === row.unit);
        const selectId = `pilihan-unit-${row.prio}`;
        const reasonId = `alasan-unit-${row.prio}`;
        const pdfId = `portofolio-pdf-${row.prio}`;

        return (
          <div
            key={row.prio}
            className="rounded-2xl border border-slate-200 bg-[#f8fafd] p-4 sm:p-5 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label
                htmlFor={selectId}
                className="text-xs font-bold uppercase tracking-wider text-[#0b1f44]"
              >
                Pilihan {row.prio}
              </label>

              <select
                id={selectId}
                disabled={disabled}
                value={row.unit}
                onChange={(e) =>
                  row.setUnit(e.target.value as UnitCode | "")
                }
                className="sm:w-80 px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white disabled:bg-slate-100 text-slate-900"
              >
                <option value="">-- Pilih Departemen / Biro --</option>
                {units.map((u) => {
                  const alreadyPicked = row.otherUnits.includes(u.id);
                  return (
                    <option
                      key={u.id}
                      value={u.id}
                      disabled={alreadyPicked}
                    >
                      {u.kode} - {u.nama}
                      {alreadyPicked ? " (Sudah dipilih)" : ""}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Form Alasan & PDF COMINFO langsung muncul setelah memilih departemen */}
            {selectedUnit && (
              <div className="space-y-4 pt-2 border-t border-slate-200/80">
                <p className="text-xs text-slate-600">{selectedUnit.fokus}</p>

                <div>
                  <label
                    htmlFor={reasonId}
                    className="block text-xs font-semibold text-slate-800 mb-1.5"
                  >
                    Alasan memilih {selectedUnit.kode}
                  </label>
                  <textarea
                    id={reasonId}
                    disabled={disabled}
                    rows={3}
                    value={row.alasan}
                    onChange={(e) => row.setAlasan(e.target.value)}
                    placeholder={`Jelaskan alasan dan rencana kontribusi Anda di ${selectedUnit.kode} (50-1000 karakter)...`}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white disabled:bg-slate-100 text-slate-900"
                  />
                  <p className="text-[11px] font-mono text-slate-600 mt-1 text-right">
                    {row.alasan.trim().length} / 1000 karakter (min. 50)
                  </p>
                </div>

                {selectedUnit.id === "COMINFO" && (
                  <div className="rounded-xl border border-[#0b1f44]/25 bg-white p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <label
                          htmlFor={pdfId}
                          className="block text-xs font-bold text-[#0b1f44]"
                        >
                          Portofolio Wajib COMINFO (PDF, Maks. 10 MB)
                        </label>
                        <p className="text-xs text-slate-600 mt-0.5">
                          Unggah kumpulan karya desain, foto, video, atau tulisan
                          dalam satu file PDF.
                        </p>
                      </div>
                      {portfolio?.namaFile ? (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600 shrink-0"
                          aria-hidden="true"
                        />
                      ) : (
                        <AlertCircle
                          className="w-4 h-4 text-amber-600 shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <label
                        htmlFor={pdfId}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#0b1f44]/30 bg-[#0b1f44] text-white text-xs font-semibold ${
                          disabled
                            ? "opacity-50 cursor-not-allowed"
                            : "hover:bg-[#123069] cursor-pointer"
                        }`}
                      >
                        <FileUp className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {portfolio?.namaFile ? "Ganti File PDF" : "Pilih File PDF"}
                        </span>
                      </label>
                      <input
                        id={pdfId}
                        type="file"
                        accept="application/pdf"
                        disabled={disabled}
                        onChange={handlePdfSelect}
                        className="sr-only"
                      />
                      {portfolio?.namaFile ? (
                        <span className="text-xs font-mono text-[#0b1f44]">
                          {portfolio.namaFile}{" "}
                          {portfolio.ukuranLabel
                            ? `(${portfolio.ukuranLabel})`
                            : ""}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-500">
                          Belum ada file PDF dipilih
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

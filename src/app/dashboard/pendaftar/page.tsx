"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  FileText,
  Lock,
  Save,
  Send,
  ShieldCheck,
} from "lucide-react";
import { RoleGuard } from "@/components/RoleGuard";
import { DashboardShell, DashboardNavItem } from "@/components/DashboardShell";
import { StatusBadge } from "@/components/StatusBadge";
import { PriorityChoicesForm } from "@/components/PriorityChoicesForm";
import { useRekrutin } from "@/context/RekrutinContext";
import { ApplicationChoice, PortfolioData, UnitCode } from "@/types/prd";

const NAV_ITEMS: DashboardNavItem[] = [
  { id: "pendaftaran", label: "Pendaftaran", icon: ClipboardList },
  { id: "berkas", label: "Berkas", icon: FileText },
  { id: "jadwal", label: "Jadwal Wawancara", icon: CalendarClock },
  { id: "status", label: "Status", icon: ShieldCheck },
];

export default function DashboardPendaftarPage() {
  return (
    <RoleGuard allowedRole="pendaftar">
      <PendaftarContent />
    </RoleGuard>
  );
}

function PendaftarContent() {
  const {
    currentUser,
    units,
    recruitment,
    applications,
    interviewSlots,
    announcement,
    saveDraft,
    submitApplication,
  } = useRekrutin();

  const myApp = useMemo(
    () =>
      applications.find(
        (a) =>
          a.userId === currentUser?.id && a.recruitmentId === recruitment.id
      ),
    [applications, currentUser?.id, recruitment.id]
  );

  const [activeTab, setActiveTab] = useState(() =>
    !myApp || myApp.status === "Belum mengisi berkas"
      ? "berkas"
      : "pendaftaran"
  );

  const mySlots = useMemo(
    () => (myApp ? interviewSlots.filter((s) => s.applicationId === myApp.id) : []),
    [interviewSlots, myApp]
  );

  const [unit1, setUnit1] = useState<UnitCode | "">(
    () => myApp?.choices.find((c) => c.prioritas === 1)?.unitId ?? ""
  );
  const [alasan1, setAlasan1] = useState(
    () => myApp?.choices.find((c) => c.prioritas === 1)?.alasan ?? ""
  );
  const [unit2, setUnit2] = useState<UnitCode | "">(
    () => myApp?.choices.find((c) => c.prioritas === 2)?.unitId ?? ""
  );
  const [alasan2, setAlasan2] = useState(
    () => myApp?.choices.find((c) => c.prioritas === 2)?.alasan ?? ""
  );
  const [unit3, setUnit3] = useState<UnitCode | "">(
    () => myApp?.choices.find((c) => c.prioritas === 3)?.unitId ?? ""
  );
  const [alasan3, setAlasan3] = useState(
    () => myApp?.choices.find((c) => c.prioritas === 3)?.alasan ?? ""
  );
  const [portfolio, setPortfolio] = useState<PortfolioData | undefined>(
    () => myApp?.portfolio
  );

  const [reviewMode, setReviewMode] = useState(false);
  const [feedback, setFeedback] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const isEditable =
    recruitment.isOpen &&
    (!myApp ||
      myApp.status === "Belum mengisi berkas" ||
      myApp.status === "Perlu perbaikan");

  const hasCominfo =
    unit1 === "COMINFO" || unit2 === "COMINFO" || unit3 === "COMINFO";

  const buildChoices = (): ApplicationChoice[] => {
    const choices: ApplicationChoice[] = [];
    if (unit1) {
      choices.push({ id: "ch-1", unitId: unit1, prioritas: 1, alasan: alasan1 });
    }
    if (unit2) {
      choices.push({ id: "ch-2", unitId: unit2, prioritas: 2, alasan: alasan2 });
    }
    if (unit3) {
      choices.push({ id: "ch-3", unitId: unit3, prioritas: 3, alasan: alasan3 });
    }
    return choices;
  };

  const handleSaveDraft = () => {
    if (!currentUser) return;
    saveDraft(currentUser.id, buildChoices(), hasCominfo ? portfolio : undefined);
    setFeedback({ ok: true, text: "Draf berkas berhasil disimpan." });
  };

  const handleValidateAndReview = () => {
    setFeedback(null);
    if (!unit1 || !unit2 || !unit3) {
      setFeedback({
        ok: false,
        text: "Pilih Pilihan 1, Pilihan 2, dan Pilihan 3 terlebih dahulu.",
      });
      return;
    }
    if (new Set([unit1, unit2, unit3]).size !== 3) {
      setFeedback({
        ok: false,
        text: "Pilihan 1, 2, dan 3 harus merupakan departemen atau biro yang berbeda.",
      });
      return;
    }
    const reasons = [
      { idx: 1, val: alasan1.trim() },
      { idx: 2, val: alasan2.trim() },
      { idx: 3, val: alasan3.trim() },
    ];
    for (const r of reasons) {
      if (r.val.length < 50 || r.val.length > 1000) {
        setFeedback({
          ok: false,
          text: `Alasan Pilihan ${r.idx} harus 50-1000 karakter (saat ini ${r.val.length} karakter).`,
        });
        return;
      }
    }
    if (hasCominfo && (!portfolio || !portfolio.url.trim())) {
      setFeedback({
        ok: false,
        text: "Portofolio PDF wajib diunggah karena Anda memilih COMINFO.",
      });
      return;
    }
    setReviewMode(true);
  };

  const handleFinalSubmit = () => {
    if (!currentUser) return;
    const res = submitApplication(
      currentUser.id,
      buildChoices(),
      hasCominfo ? portfolio : undefined
    );
    if (!res.ok) {
      setFeedback({ ok: false, text: res.error ?? "Gagal mengirim berkas." });
      setReviewMode(false);
      return;
    }
    setReviewMode(false);
    setFeedback({
      ok: true,
      text: "Berkas berhasil dikirim dan menunggu verifikasi BPI.",
    });
    setActiveTab("pendaftaran");
  };

  const currentStatus = myApp?.status ?? "Belum mengisi berkas";

  const stepIndex = (() => {
    switch (currentStatus) {
      case "Belum mengisi berkas":
      case "Perlu perbaikan":
        return 1;
      case "Menunggu verifikasi":
        return 2;
      case "Berkas terverifikasi":
      case "Menunggu jadwal wawancara":
        return 3;
      case "Wawancara dijadwalkan":
      case "Wawancara selesai":
        return 4;
      case "Menunggu pengumuman":
      case "Diterima":
      case "Tidak diterima":
        return 5;
      default:
        return 1;
    }
  })();

  const stepperItems = [
    { step: 1, title: "Akun & Berkas" },
    { step: 2, title: "Verifikasi BPI" },
    { step: 3, title: "Penjadwalan" },
    { step: 4, title: "Wawancara" },
    { step: 5, title: "Pengumuman" },
  ];

  return (
    <DashboardShell
      title="Dashboard Pendaftar"
      roleLabel={`Tahun Kepengurusan ${recruitment.periode}`}
      navItems={NAV_ITEMS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* TAB 1: PENDAFTARAN */}
      {activeTab === "pendaftaran" && (
        <div className="space-y-6">
          {currentStatus === "Perlu perbaikan" && myApp?.catatanVerifikasi && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 flex items-start gap-3.5">
              <AlertTriangle
                className="w-5 h-5 text-rose-600 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="space-y-2">
                <p className="text-sm font-bold text-rose-900">
                  Berkas Perlu Perbaikan
                </p>
                <p className="text-sm text-rose-800">
                  Catatan Admin: {myApp.catatanVerifikasi}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("berkas")}
                  className="px-3.5 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 transition"
                >
                  Perbaiki Berkas
                </button>
              </div>
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-mono text-slate-600">
                NIM {currentUser?.nim} · Angkatan {currentUser?.angkatan}
              </p>
              <h2 className="text-xl font-bold text-[#0b1f44]">
                {currentUser?.namaLengkap}
              </h2>
              <p className="text-xs text-slate-500">{currentUser?.email}</p>
            </div>
            <div className="flex flex-col sm:items-end gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Status Saat Ini
              </span>
              <StatusBadge status={currentStatus} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <h3 className="text-sm font-bold text-[#0b1f44]">
              Progres Tahapan Seleksi
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {stepperItems.map((item) => {
                const done = stepIndex > item.step;
                const active = stepIndex === item.step;
                return (
                  <div
                    key={item.step}
                    className={`rounded-xl border p-3.5 transition ${
                      active
                        ? "border-[#0b1f44] bg-[#0b1f44]/5"
                        : done
                        ? "border-emerald-200 bg-emerald-50/60"
                        : "border-slate-200 bg-slate-50/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span
                        className={`text-xs font-mono font-bold ${
                          active
                            ? "text-[#0b1f44]"
                            : done
                            ? "text-emerald-700"
                            : "text-slate-500"
                        }`}
                      >
                        0{item.step}
                      </span>
                      {done && (
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-600"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p
                      className={`text-xs font-semibold ${
                        active || done ? "text-slate-900" : "text-slate-600"
                      }`}
                    >
                      {item.title}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActiveTab("berkas")}
                className="px-4 py-2 rounded-xl bg-[#0b1f44] text-white text-xs font-semibold hover:bg-[#123069] transition"
              >
                {isEditable ? "Isi atau Lengkapi Berkas" : "Lihat Berkas Saya"}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("jadwal")}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
              >
                Jadwal Wawancara ({mySlots.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BERKAS */}
      {activeTab === "berkas" && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-[#0b1f44]">
                Menu Rekrutmen: Pilihan 1, 2, dan 3
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Pilih departemen atau biro dari dropdown untuk mengisi alasan
                serta mengunggah PDF jika memilih COMINFO.
              </p>
            </div>
            {!isEditable && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                Berkas Terkunci
              </span>
            )}
          </div>

          {feedback && (
            <div
              role="alert"
              className={`rounded-xl px-4 py-3 text-xs font-medium border ${
                feedback.ok
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-rose-50 border-rose-200 text-rose-700"
              }`}
            >
              {feedback.text}
            </div>
          )}

          {reviewMode ? (
            <div className="bg-white rounded-2xl border border-[#0b1f44]/30 p-6 space-y-5">
              <h3 className="text-base font-bold text-[#0b1f44]">
                Tinjau Data Sebelum Mengirim
              </h3>
              <div className="space-y-3">
                {[
                  { prio: 1, unit: unit1, alasan: alasan1 },
                  { prio: 2, unit: unit2, alasan: alasan2 },
                  { prio: 3, unit: unit3, alasan: alasan3 },
                ].map((item) => (
                  <div
                    key={item.prio}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4"
                  >
                    <p className="text-xs font-mono font-bold text-[#0b1f44]">
                      Pilihan {item.prio}: {item.unit}
                    </p>
                    <p className="text-sm text-slate-700 mt-1">{item.alasan}</p>
                  </div>
                ))}
                {hasCominfo && portfolio && (
                  <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4">
                    <p className="text-xs font-bold text-[#0b1f44]">
                      Portofolio PDF COMINFO
                    </p>
                    <p className="text-xs text-slate-700 mt-1">
                      {portfolio.namaFile} ({portfolio.ukuranLabel})
                    </p>
                  </div>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setReviewMode(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700"
                >
                  Kembali Edit
                </button>
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0b1f44] text-white text-xs font-semibold hover:bg-[#123069]"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Konfirmasi & Kirim Berkas</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
              <PriorityChoicesForm
                units={units}
                unit1={unit1}
                setUnit1={setUnit1}
                alasan1={alasan1}
                setAlasan1={setAlasan1}
                unit2={unit2}
                setUnit2={setUnit2}
                alasan2={alasan2}
                setAlasan2={setAlasan2}
                unit3={unit3}
                setUnit3={setUnit3}
                alasan3={alasan3}
                setAlasan3={setAlasan3}
                portfolio={portfolio}
                onPortfolioChange={setPortfolio}
                onPortfolioError={(msg) => setFeedback({ ok: false, text: msg })}
                disabled={!isEditable}
              />

              {isEditable && (
                <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleSaveDraft}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Save className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Simpan Draf</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleValidateAndReview}
                    className="px-5 py-2.5 rounded-xl bg-[#0b1f44] text-white text-xs font-semibold hover:bg-[#123069]"
                  >
                    Tinjau & Kirim
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: JADWAL WAWANCARA */}
      {activeTab === "jadwal" && (
        <div className="space-y-5">
          <div>
            <h2 className="text-lg font-bold text-[#0b1f44]">
              Jadwal Wawancara Anda
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              Anda dijadwalkan oleh masing-masing departemen atau biro pilihan.
              Hadir 10 menit sebelum sesi dimulai.
            </p>
          </div>

          {mySlots.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
              <CalendarClock
                className="w-8 h-8 text-slate-400 mx-auto mb-2"
                aria-hidden="true"
              />
              <p className="text-sm font-semibold text-slate-800">
                Belum Ada Jadwal Wawancara
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Jadwal akan muncul setelah berkas Anda diverifikasi Admin (BPI).
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mySlots.map((slot) => {
                const slotUnit = units.find((u) => u.id === slot.unitId);
                return (
                <div
                  key={slot.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#0b1f44] text-white font-mono text-xs font-bold">
                      {slotUnit?.tipe ?? "Departemen"} {slot.unitId}
                    </span>
                    <div className="flex items-center gap-2">
                      {slot.isChanged && (
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                          Jadwal Diperbarui
                        </span>
                      )}
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          slot.status === "Selesai"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-blue-50 text-[#0b1f44]"
                        }`}
                      >
                        {slot.status}
                      </span>
                    </div>
                  </div>
                  <div className="text-sm space-y-1 text-slate-700">
                    <p>
                      <span className="font-semibold">Tanggal:</span>{" "}
                      {slot.tanggal}
                    </p>
                    <p>
                      <span className="font-semibold">Waktu:</span>{" "}
                      {slot.jamMulai} - {slot.jamSelesai} WITA
                    </p>
                    <p>
                      <span className="font-semibold">Lokasi / Media:</span>{" "}
                      {slot.lokasiAtauMedia}
                    </p>
                  </div>
                </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: STATUS & PENGUMUMAN */}
      {activeTab === "status" && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#0b1f44]">
              Status Seleksi & Pengumuman
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs text-slate-600">Status Berkas:</span>
              <StatusBadge status={currentStatus} />
            </div>

            {myApp?.portfolio && (
              <div className="pt-2 text-xs text-slate-600 flex items-center gap-2">
                <span className="font-semibold">Portofolio Terlampir:</span>
                <span>{myApp.portfolio.namaFile || myApp.portfolio.url}</span>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
            {!announcement.isOpen ? (
              <div className="text-center max-w-md mx-auto space-y-2">
                <Lock
                  className="w-7 h-7 text-slate-400 mx-auto"
                  aria-hidden="true"
                />
                <h3 className="text-base font-bold text-slate-900">
                  Pengumuman Hasil Belum Dibuka
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Hasil akhir dan penempatan departemen/biro baru dapat dilihat
                  setelah Admin (BPI) membuka pengumuman resmi.
                </p>
              </div>
            ) : myApp?.finalResult ? (
              <div
                className={`rounded-2xl p-6 border text-center space-y-2 ${
                  myApp.finalResult.hasil === "Diterima"
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-slate-50 border-slate-200"
                }`}
              >
                <p className="text-xs font-mono uppercase tracking-widest text-slate-600">
                  HASIL RESMI SELEKSI
                </p>
                <h3
                  className={`text-2xl font-extrabold ${
                    myApp.finalResult.hasil === "Diterima"
                      ? "text-emerald-800"
                      : "text-slate-800"
                  }`}
                >
                  {myApp.finalResult.hasil === "Diterima"
                    ? "Anda Dinyatakan Diterima"
                    : "Anda Belum Lolos Tahun Kepengurusan Ini"}
                </h3>
                {myApp.finalResult.hasil === "Diterima" &&
                  myApp.finalResult.unitPenempatanId && (
                    <p className="text-sm font-semibold text-emerald-900">
                      Penempatan:{" "}
                      <span className="font-mono bg-white px-2.5 py-1 rounded-md border border-emerald-200">
                        {units.find(
                          (u) => u.id === myApp.finalResult?.unitPenempatanId
                        )?.tipe ?? "Departemen"}{" "}
                        {myApp.finalResult.unitPenempatanId}
                      </span>
                    </p>
                  )}
              </div>
            ) : (
              <p className="text-sm text-slate-600 text-center">
                Pengumuman telah dibuka, namun hasil Anda belum ditetapkan.
              </p>
            )}
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

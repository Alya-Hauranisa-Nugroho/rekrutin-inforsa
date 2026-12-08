"use client";

import React, { useMemo, useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Layers,
  LayoutDashboard,
  Plus,
  Trash2,
  Users,
} from "lucide-react";
import { RoleGuard } from "@/components/RoleGuard";
import { DashboardShell, DashboardNavItem } from "@/components/DashboardShell";
import { StatusBadge } from "@/components/StatusBadge";
import { useRekrutin } from "@/context/RekrutinContext";

const NAV_ITEMS: DashboardNavItem[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "pendaftar", label: "Data Pendaftar", icon: Users },
  { id: "jadwal", label: "Jadwal Wawancara", icon: CalendarClock },
  { id: "plottingan", label: "Plottingan", icon: Layers },
];

export default function DashboardBphPage() {
  return (
    <RoleGuard allowedRole="bph">
      <BphContent />
    </RoleGuard>
  );
}

function BphContent() {
  const {
    currentUser,
    recruitment,
    units,
    users,
    applications,
    interviewSlots,
    interviewPlots,
    markSlotDone,
    upsertPlot,
    deletePlot,
  } = useRekrutin();

  const myUnit = currentUser?.unitId;
  const myUnitType =
    units.find((u) => u.id === myUnit)?.tipe ?? "Departemen/Biro";
  const myUnitLabel = myUnit ? `${myUnitType} ${myUnit}` : "Departemen/Biro";
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);

  // Plottingan form state
  const [groupName, setGroupName] = useState("");
  const [plotDate, setPlotDate] = useState("2026-12-18");
  const [plotSession, setPlotSession] = useState("10:00 - 11:30 WITA");
  const [interviewersText, setInterviewersText] = useState("");
  const [selectedApplicants, setSelectedApplicants] = useState<string[]>([]);
  const [plotMsg, setPlotMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  // Filter strictly to own unit (PRD BR-06 & Q10)
  const unitApplications = useMemo(() => {
    if (!myUnit) return [];
    return applications.filter((app) =>
      app.choices.some((c) => c.unitId === myUnit)
    );
  }, [applications, myUnit]);

  const unitSlots = useMemo(() => {
    if (!myUnit) return [];
    return interviewSlots.filter((s) => s.unitId === myUnit);
  }, [interviewSlots, myUnit]);

  const unitPlots = useMemo(() => {
    if (!myUnit) return [];
    return interviewPlots.filter((p) => p.unitId === myUnit);
  }, [interviewPlots, myUnit]);

  const getApplicantUser = (userId: string) =>
    users.find((u) => u.id === userId);

  const selectedApp = unitApplications.find((a) => a.id === selectedAppId);

  const handleToggleApplicant = (appId: string) => {
    setSelectedApplicants((prev) =>
      prev.includes(appId) ? prev.filter((x) => x !== appId) : [...prev, appId]
    );
  };

  const handleCreatePlot = (e: React.FormEvent) => {
    e.preventDefault();
    setPlotMsg(null);
    if (!myUnit) return;
    if (!groupName.trim() || !interviewersText.trim()) {
      setPlotMsg({
        ok: false,
        text: "Nama kelompok dan daftar pewawancara wajib diisi.",
      });
      return;
    }
    if (selectedApplicants.length === 0) {
      setPlotMsg({ ok: false, text: "Pilih minimal 1 pendaftar." });
      return;
    }

    const res = upsertPlot({
      unitId: myUnit,
      recruitmentId: recruitment.id,
      namaKelompok: groupName.trim(),
      tanggal: plotDate,
      sesiJam: plotSession.trim(),
      pewawancara: interviewersText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      applicantIds: selectedApplicants,
    });

    if (!res.ok) {
      setPlotMsg({ ok: false, text: res.error ?? "Gagal menyimpan plottingan." });
      return;
    }

    setGroupName("");
    setInterviewersText("");
    setSelectedApplicants([]);
    setPlotMsg({ ok: true, text: "Kelompok plottingan berhasil disimpan." });
  };

  return (
    <DashboardShell
      title={`Dashboard BPH - ${myUnitLabel}`}
      roleLabel={`BPH ${myUnit ?? ""}`}
      navItems={NAV_ITEMS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-semibold text-slate-500">
                Pendaftar Memilih {myUnit}
              </p>
              <p className="text-3xl font-extrabold text-[#0b1f44] mt-1">
                {unitApplications.length}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-semibold text-slate-500">
                Jadwal Sesi Wawancara
              </p>
              <p className="text-3xl font-extrabold text-[#0b1f44] mt-1">
                {unitSlots.length}
              </p>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <p className="text-xs font-semibold text-slate-500">
                Kelompok Plottingan
              </p>
              <p className="text-3xl font-extrabold text-[#0b1f44] mt-1">
                {unitPlots.length}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <h2 className="text-sm font-bold text-[#0b1f44] mb-3">
              Catatan Hak Akses BPH
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              Demi objektivitas seleksi, Anda hanya melihat identitas, alasan,
              dan portofolio pendaftar yang memilih{" "}
              <span className="font-mono font-bold text-[#0b1f44]">
                {myUnitLabel}
              </span>
              . Pilihan departemen/biro lain serta hasil akhir kelulusan
              dikelola oleh BPI (Admin).
            </p>
          </div>
        </div>
      )}

      {/* DATA PENDAFTAR (UNIT SENDIRI) */}
      {activeTab === "pendaftar" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200">
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Daftar Pendaftar {myUnitLabel}
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {unitApplications.map((app) => {
                const user = getApplicantUser(app.userId);
                const ownChoice = app.choices.find((c) => c.unitId === myUnit);
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedAppId(app.id)}
                    className={`w-full px-5 py-4 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition ${
                      selectedAppId === app.id ? "bg-blue-50/60" : ""
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {user?.namaLengkap}
                      </p>
                      <p className="text-xs font-mono text-slate-500 mt-0.5">
                        NIM {user?.nim} · Prioritas {ownChoice?.prioritas} di{" "}
                        {myUnit}
                      </p>
                    </div>
                    <StatusBadge status={app.status} />
                  </button>
                );
              })}
              {unitApplications.length === 0 && (
                <p className="p-6 text-xs text-slate-500 text-center">
                  Belum ada pendaftar pada {myUnitType.toLowerCase()} ini.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5">
            {selectedApp ? (
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-mono text-slate-500">
                    NIM {getApplicantUser(selectedApp.userId)?.nim}
                  </p>
                  <h3 className="text-base font-bold text-[#0b1f44]">
                    {getApplicantUser(selectedApp.userId)?.namaLengkap}
                  </h3>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                  <p className="text-xs font-bold text-[#0b1f44]">
                    Alasan Memilih {myUnit} (Prioritas{" "}
                    {
                      selectedApp.choices.find((c) => c.unitId === myUnit)
                        ?.prioritas
                    }
                    )
                  </p>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {
                      selectedApp.choices.find((c) => c.unitId === myUnit)
                        ?.alasan
                    }
                  </p>
                </div>
                {myUnit === "COMINFO" && selectedApp.portfolio && (
                  <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-4 space-y-1">
                    <p className="text-xs font-bold text-[#0b1f44]">
                      Portofolio COMINFO
                    </p>
                    <p className="text-xs text-slate-700">
                      {selectedApp.portfolio.namaFile ||
                        selectedApp.portfolio.url}
                    </p>
                    {selectedApp.portfolio.tipe === "link" && (
                      <a
                        href={selectedApp.portfolio.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#183d82] hover:underline"
                      >
                        Buka Tautan <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-500 text-center py-8">
                Pilih salah satu pendaftar untuk melihat detail alasan dan
                portofolio.
              </p>
            )}
          </div>
        </div>
      )}

      {/* JADWAL WAWANCARA */}
      {activeTab === "jadwal" && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-[#0b1f44]">
            Jadwal Wawancara {myUnitLabel}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {unitSlots.map((slot) => {
              const app = applications.find((a) => a.id === slot.applicationId);
              const applicant = app ? getApplicantUser(app.userId) : undefined;
              return (
                <div
                  key={slot.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-slate-900">
                        {applicant?.namaLengkap ?? "Pendaftar"}
                      </p>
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
                    <p className="text-xs text-slate-600">
                      {slot.tanggal} · {slot.jamMulai}–{slot.jamSelesai} WITA
                    </p>
                    <p className="text-xs text-slate-600">
                      Lokasi: {slot.lokasiAtauMedia}
                    </p>
                  </div>
                  {slot.status !== "Selesai" && (
                    <button
                      type="button"
                      onClick={() => markSlotDone(slot.id)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0b1f44] text-white text-xs font-semibold hover:bg-[#112d63]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Tandai Sesi Selesai</span>
                    </button>
                  )}
                </div>
              );
            })}
            {unitSlots.length === 0 && (
              <p className="text-xs text-slate-500">
                Belum ada jadwal wawancara yang ditetapkan Admin untuk{" "}
                {myUnitType.toLowerCase()} ini.
              </p>
            )}
          </div>
        </div>
      )}

      {/* PLOTTINGAN */}
      {activeTab === "plottingan" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Form Plottingan */}
          <form
            onSubmit={handleCreatePlot}
            className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 h-fit"
          >
            <h2 className="text-sm font-bold text-[#0b1f44]">
              Buat Kelompok Plottingan
            </h2>
            {plotMsg && (
              <div
                className={`rounded-xl px-3.5 py-2.5 text-xs border ${
                  plotMsg.ok
                    ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                    : "bg-rose-50 border-rose-200 text-rose-700"
                }`}
              >
                {plotMsg.text}
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Kelompok / Sesi
              </label>
              <input
                type="text"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                placeholder="Misal: Kelompok Siang 1"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tanggal
                </label>
                <input
                  type="date"
                  value={plotDate}
                  onChange={(e) => setPlotDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Sesi Jam
                </label>
                <input
                  type="text"
                  value={plotSession}
                  onChange={(e) => setPlotSession(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pewawancara BPH (pisahkan koma)
              </label>
              <input
                type="text"
                value={interviewersText}
                onChange={(e) => setInterviewersText(e.target.value)}
                placeholder="Daffa Pratama, Rania Kusuma"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Pilih Pendaftar {myUnitLabel}
              </label>
              <div className="space-y-1.5 max-h-40 overflow-y-auto border border-slate-200 rounded-xl p-2.5">
                {unitApplications.map((app) => {
                  const u = getApplicantUser(app.userId);
                  return (
                    <label
                      key={app.id}
                      className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedApplicants.includes(app.id)}
                        onChange={() => handleToggleApplicant(app.id)}
                      />
                      <span>
                        {u?.namaLengkap} ({u?.nim})
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0b1f44] text-white text-xs font-semibold hover:bg-[#112d63]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Simpan Plottingan</span>
            </button>
          </form>

          {/* Daftar Plottingan */}
          <div className="lg:col-span-7 space-y-4">
            {unitPlots.map((plot) => (
              <div
                key={plot.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-[#0b1f44]">
                      {plot.namaKelompok}
                    </h3>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">
                      {plot.tanggal} · {plot.sesiJam}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deletePlot(plot.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                    title="Hapus plottingan"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-600">
                  <span className="font-semibold">Pewawancara:</span>{" "}
                  {plot.pewawancara.join(", ")}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {plot.applicantIds.map((aid) => {
                    const app = applications.find((a) => a.id === aid);
                    const u = app ? getApplicantUser(app.userId) : undefined;
                    return (
                      <span
                        key={aid}
                        className="text-xs px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 font-medium"
                      >
                        {u?.namaLengkap ?? aid}
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
            {unitPlots.length === 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                Belum ada kelompok plottingan untuk {myUnitLabel}.
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  FileEdit,
  LayoutDashboard,
  Megaphone,
  Plus,
  Search,
  Settings,
  Trash2,
  UserCog,
  Users,
  XCircle,
} from "lucide-react";
import { RoleGuard } from "@/components/RoleGuard";
import { DashboardShell, DashboardNavItem } from "@/components/DashboardShell";
import { StatusBadge } from "@/components/StatusBadge";
import { ImageSlot } from "@/components/ImageSlot";
import { MEDIA_SLOTS } from "@/data/media";
import { useRekrutin } from "@/context/RekrutinContext";
import {
  ApplicationStatus,
  FAQItem,
  Role,
  UnitCode,
} from "@/types/prd";

const NAV_ITEMS: DashboardNavItem[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "pendaftar", label: "Pendaftar & Verifikasi", icon: Users },
  { id: "jadwal", label: "Manajemen Jadwal", icon: CalendarClock },
  { id: "hasil", label: "Status & Pengumuman", icon: Award },
  { id: "konten", label: "Manajemen Konten", icon: FileEdit },
  { id: "periode", label: "Kepengurusan & Akun", icon: Settings },
];

const STATUS_OPTIONS: ApplicationStatus[] = [
  "Belum mengisi berkas",
  "Menunggu verifikasi",
  "Perlu perbaikan",
  "Berkas terverifikasi",
  "Menunggu jadwal wawancara",
  "Wawancara dijadwalkan",
  "Wawancara selesai",
  "Menunggu pengumuman",
];

export default function DashboardAdminPage() {
  return (
    <RoleGuard allowedRole="admin">
      <AdminContent />
    </RoleGuard>
  );
}

function AdminContent() {
  const {
    recruitment,
    stages,
    units,
    bpiMembers,
    faqs,
    socialLinks,
    users,
    applications,
    interviewSlots,
    announcement,
    statusLogs,
    verifyApplication,
    upsertInterviewSlot,
    updateApplicationStatus,
    setFinalResult,
    toggleAnnouncement,
    updateRecruitment,
    upsertStage,
    updateUnit,
    upsertFaq,
    deleteFaq,
    updateBpiMember,
    updateSocialLinks,
    upsertInternalUser,
    toggleUserActive,
    setMediaOverride,
  } = useRekrutin();

  const [activeTab, setActiveTab] = useState("overview");

  // Pendaftar filter & detail
  const [searchQuery, setSearchQuery] = useState("");
  const [filterUnit, setFilterUnit] = useState<"ALL" | UnitCode>("ALL");
  const [filterStatus, setFilterStatus] = useState<"ALL" | ApplicationStatus>(
    "ALL"
  );
  const [selectedAppId, setSelectedAppId] = useState<string | null>(
    applications[0]?.id ?? null
  );
  const [revisionNote, setRevisionNote] = useState("");

  // Schedule form state
  const [slotAppId, setSlotAppId] = useState(applications[0]?.id ?? "");
  const [slotUnitId, setSlotUnitId] = useState<UnitCode>("COMINFO");
  const [slotDate, setSlotDate] = useState("2026-12-18");
  const [slotStart, setSlotStart] = useState("09:00");
  const [slotEnd, setSlotEnd] = useState("09:30");
  const [slotLocation, setSlotLocation] = useState("Ruang Rapat FT Unmul");

  // Announcement confirmation
  const [confirmAnnounce, setConfirmAnnounce] = useState(false);

  // Content FAQ form
  const [faqCat, setFaqCat] = useState<FAQItem["kategori"]>("Persyaratan");
  const [faqQ, setFaqQ] = useState("");
  const [faqA, setFaqA] = useState("");

  // Internal Account form
  const [accName, setAccName] = useState("");
  const [accEmail, setAccEmail] = useState("");
  const [accPassword, setAccPassword] = useState("password123");
  const [accRole, setAccRole] = useState<Role>("bph");
  const [accUnit, setAccUnit] = useState<UnitCode>("HRD");
  const [accMsg, setAccMsg] = useState<string | null>(null);

  const getApplicantUser = (userId: string) =>
    users.find((u) => u.id === userId);

  const filteredApps = useMemo(() => {
    return applications.filter((app) => {
      const u = users.find((usr) => usr.id === app.userId);
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        u?.namaLengkap.toLowerCase().includes(q) ||
        u?.nim?.toLowerCase().includes(q);
      const matchUnit =
        filterUnit === "ALL" ||
        app.choices.some((c) => c.unitId === filterUnit);
      const matchStatus =
        filterStatus === "ALL" || app.status === filterStatus;
      return matchSearch && matchUnit && matchStatus;
    });
  }, [applications, users, searchQuery, filterUnit, filterStatus]);

  const selectedApp = applications.find((a) => a.id === selectedAppId);

  const stats = useMemo(() => {
    const total = applications.length;
    const verified = applications.filter((a) =>
      [
        "Berkas terverifikasi",
        "Menunggu jadwal wawancara",
        "Wawancara dijadwalkan",
        "Wawancara selesai",
        "Menunggu pengumuman",
        "Diterima",
        "Tidak diterima",
      ].includes(a.status)
    ).length;
    const pending = applications.filter(
      (a) => a.status === "Menunggu verifikasi"
    ).length;
    const scheduled = applications.filter(
      (a) => a.status === "Wawancara dijadwalkan"
    ).length;
    return { total, verified, pending, scheduled };
  }, [applications]);

  const handleAddFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqQ.trim() || !faqA.trim()) return;
    upsertFaq({
      id: `faq-${Date.now()}`,
      kategori: faqCat,
      pertanyaan: faqQ.trim(),
      jawaban: faqA.trim(),
    });
    setFaqQ("");
    setFaqA("");
  };

  const handleAddInternalUser = (e: React.FormEvent) => {
    e.preventDefault();
    setAccMsg(null);
    if (!accName.trim() || !accEmail.trim() || accPassword.length < 8) {
      setAccMsg("Nama, email, dan password min. 8 karakter wajib diisi.");
      return;
    }
    const res = upsertInternalUser({
      namaLengkap: accName.trim(),
      email: accEmail.trim(),
      password: accPassword,
      role: accRole,
      unitId: accRole === "bph" ? accUnit : undefined,
      isActive: true,
    });
    if (!res.ok) {
      setAccMsg(res.error ?? "Gagal membuat akun.");
      return;
    }
    setAccName("");
    setAccEmail("");
    setAccMsg("Akun internal berhasil ditambahkan.");
  };

  return (
    <DashboardShell
      title="Dashboard Admin (BPI)"
      roleLabel="Admin · BPI"
      navItems={NAV_ITEMS}
      activeTab={activeTab}
      onTabChange={setActiveTab}
    >
      {/* 1. OVERVIEW */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Pendaftar", value: stats.total },
              { label: "Berkas Terverifikasi", value: stats.verified },
              { label: "Menunggu Verifikasi", value: stats.pending },
              { label: "Wawancara Dijadwalkan", value: stats.scheduled },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white rounded-2xl border border-slate-200 p-5"
              >
                <p className="text-xs font-semibold text-slate-500">
                  {kpi.label}
                </p>
                <p className="text-3xl font-extrabold text-[#0b1f44] mt-1">
                  {kpi.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Peminat per Unit */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Pendaftar per Departemen/Biro Pilihan
              </h2>
              <div className="space-y-2.5">
                {units.map((u) => {
                  const count = applications.filter((a) =>
                    a.choices.some((c) => c.unitId === u.id)
                  ).length;
                  const pct =
                    applications.length > 0
                      ? Math.round((count / applications.length) * 100)
                      : 0;
                  return (
                    <div key={u.id} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-slate-800">
                          {u.kode} - {u.nama}
                        </span>
                        <span className="font-mono text-slate-600">
                          {count} pendaftar
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-[#0b1f44] rounded-full"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Audit Log Perubahan Status */}
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Riwayat Perubahan Status Terbaru
              </h2>
              <div className="space-y-2.5 max-h-64 overflow-y-auto">
                {statusLogs.map((log) => (
                  <div
                    key={log.id}
                    className="rounded-xl border border-slate-100 bg-slate-50 px-3.5 py-2.5 text-xs space-y-0.5"
                  >
                    <p className="font-semibold text-slate-900">
                      {log.namaPendaftar}:{" "}
                      <span className="text-slate-500">{log.nilaiLama}</span> →{" "}
                      <span className="text-[#0b1f44]">{log.nilaiBaru}</span>
                    </p>
                    <p className="text-[11px] font-mono text-slate-500">
                      {log.diubahOleh} · {log.waktu}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. PENDAFTAR & VERIFIKASI */}
      {activeTab === "pendaftar" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama atau NIM..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <select
              value={filterUnit}
              onChange={(e) =>
                setFilterUnit(e.target.value as "ALL" | UnitCode)
              }
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
            >
              <option value="ALL">Semua Departemen/Biro</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.kode}
                </option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) =>
                setFilterStatus(e.target.value as "ALL" | ApplicationStatus)
              }
              className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-semibold bg-white"
            >
              <option value="ALL">Semua Status</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden h-fit">
              {filteredApps.map((app) => {
                const u = getApplicantUser(app.userId);
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => {
                      setSelectedAppId(app.id);
                      setRevisionNote(app.catatanVerifikasi ?? "");
                    }}
                    className={`w-full px-5 py-4 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition ${
                      selectedAppId === app.id ? "bg-blue-50/60" : ""
                    }`}
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {u?.namaLengkap}
                      </p>
                      <p className="text-xs font-mono text-slate-500 mt-0.5">
                        {u?.nim} ·{" "}
                        {app.choices.map((c) => c.unitId).join(", ") ||
                          "Belum pilih"}
                      </p>
                    </div>
                    <StatusBadge status={app.status} />
                  </button>
                );
              })}
              {filteredApps.length === 0 && (
                <p className="p-6 text-xs text-slate-500 text-center">
                  Tidak ada pendaftar sesuai filter.
                </p>
              )}
            </div>

            <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
              {selectedApp ? (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono text-slate-500">
                        NIM {getApplicantUser(selectedApp.userId)?.nim} ·
                        Angkatan{" "}
                        {getApplicantUser(selectedApp.userId)?.angkatan}
                      </p>
                      <h3 className="text-lg font-bold text-[#0b1f44]">
                        {getApplicantUser(selectedApp.userId)?.namaLengkap}
                      </h3>
                    </div>
                    <StatusBadge status={selectedApp.status} />
                  </div>

                  <div className="space-y-2.5">
                    {selectedApp.choices.map((c) => (
                      <div
                        key={c.id}
                        className="rounded-xl bg-slate-50 border border-slate-200 p-3.5"
                      >
                        <p className="text-xs font-mono font-bold text-[#0b1f44]">
                          Pilihan {c.prioritas} - {c.unitId}
                        </p>
                        <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                          {c.alasan}
                        </p>
                      </div>
                    ))}
                  </div>

                  {selectedApp.portfolio && (
                    <div className="rounded-xl bg-blue-50/70 border border-blue-200 p-3.5 flex items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-bold text-[#0b1f44]">
                          Portofolio COMINFO
                        </p>
                        <p className="text-xs text-slate-700">
                          {selectedApp.portfolio.namaFile ||
                            selectedApp.portfolio.url}
                        </p>
                      </div>
                      {selectedApp.portfolio.tipe === "link" && (
                        <a
                          href={selectedApp.portfolio.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#183d82]"
                        >
                          Buka <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}

                  {/* Verifikasi Berkas */}
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <p className="text-xs font-bold text-[#0b1f44]">
                      Verifikasi Berkas
                    </p>
                    <textarea
                      rows={2}
                      value={revisionNote}
                      onChange={(e) => setRevisionNote(e.target.value)}
                      placeholder="Catatan jika perlu perbaikan (wajib diisi saat menolak)..."
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                    />
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => verifyApplication(selectedApp.id, true)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Setujui Berkas</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!revisionNote.trim()) return;
                          verifyApplication(
                            selectedApp.id,
                            false,
                            revisionNote
                          );
                        }}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Tandai Perlu Perbaikan</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <p className="text-xs text-slate-500 text-center py-10">
                  Pilih pendaftar untuk memverifikasi berkas.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. MANAJEMEN JADWAL */}
      {activeTab === "jadwal" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tambah Slot Wawancara */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-4 h-fit">
            <h2 className="text-sm font-bold text-[#0b1f44]">
              Tetapkan Jadwal Wawancara Pendaftar
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Pendaftar
              </label>
              <select
                value={slotAppId}
                onChange={(e) => setSlotAppId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              >
                {applications.map((a) => (
                  <option key={a.id} value={a.id}>
                    {getApplicantUser(a.userId)?.namaLengkap}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Departemen / Biro Pewawancara
              </label>
              <select
                value={slotUnitId}
                onChange={(e) => setSlotUnitId(e.target.value as UnitCode)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
              >
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.kode} - {u.nama}
                  </option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-1">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tanggal
                </label>
                <input
                  type="date"
                  value={slotDate}
                  onChange={(e) => setSlotDate(e.target.value)}
                  className="w-full px-2 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mulai
                </label>
                <input
                  type="time"
                  value={slotStart}
                  onChange={(e) => setSlotStart(e.target.value)}
                  className="w-full px-2 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Selesai
                </label>
                <input
                  type="time"
                  value={slotEnd}
                  onChange={(e) => setSlotEnd(e.target.value)}
                  className="w-full px-2 py-2 rounded-lg border border-slate-300 text-xs"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Lokasi / Media
              </label>
              <input
                type="text"
                value={slotLocation}
                onChange={(e) => setSlotLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                upsertInterviewSlot({
                  applicationId: slotAppId,
                  unitId: slotUnitId,
                  tanggal: slotDate,
                  jamMulai: slotStart,
                  jamSelesai: slotEnd,
                  lokasiAtauMedia: slotLocation,
                  status: "Dijadwalkan",
                })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-[#0b1f44] text-white text-xs font-semibold hover:bg-[#112d63]"
            >
              Simpan Jadwal Wawancara
            </button>
          </div>

          {/* Daftar Slot & Edit Timeline Publik */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Daftar Slot Wawancara ({interviewSlots.length})
              </h2>
              <div className="space-y-2.5">
                {interviewSlots.map((slot) => {
                  const app = applications.find(
                    (a) => a.id === slot.applicationId
                  );
                  const u = app ? getApplicantUser(app.userId) : undefined;
                  return (
                    <div
                      key={slot.id}
                      className="rounded-xl border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div>
                        <p className="font-bold text-slate-900">
                          {u?.namaLengkap} ·{" "}
                          {units.find((x) => x.id === slot.unitId)?.tipe ??
                            "Departemen"}{" "}
                          {slot.unitId}
                        </p>
                        <p className="text-slate-600 mt-0.5">
                          {slot.tanggal} ({slot.jamMulai}–{slot.jamSelesai}) ·{" "}
                          {slot.lokasiAtauMedia}
                        </p>
                      </div>
                      <span className="font-mono px-2 py-0.5 rounded bg-slate-100 text-[#0b1f44]">
                        {slot.status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Catatan Perubahan Timeline Publik
              </h2>
              {stages.map((st) => (
                <div
                  key={st.id}
                  className="rounded-xl border border-slate-200 p-3 space-y-2"
                >
                  <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                    <span>{st.namaTahap}</span>
                    <span className="font-mono text-slate-500">
                      {st.tanggalMulai} – {st.tanggalSelesai}
                    </span>
                  </div>
                  <input
                    type="text"
                    value={st.catatanPerubahan ?? ""}
                    onChange={(e) =>
                      upsertStage({ ...st, catatanPerubahan: e.target.value })
                    }
                    placeholder="Opsional: catatan perubahan jadwal yang tampil di halaman Jadwal..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. STATUS & PENGUMUMAN */}
      {activeTab === "hasil" && (
        <div className="space-y-6">
          {/* Announcement Control */}
          <div className="bg-[#0b1f44] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-blue-300" />
                <span className="text-xs font-mono uppercase tracking-wider text-blue-200">
                  Kontrol Pengumuman Resmi
                </span>
              </div>
              <p className="text-base font-bold">
                Status Saat Ini:{" "}
                {announcement.isOpen ? "PENGUMUMAN DIBUKA" : "MASIH TERTUTUP"}
              </p>
              <p className="text-xs text-blue-200">
                Selama tertutup, pendaftar maupun BPH tidak dapat melihat hasil
                akhir.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setConfirmAnnounce(true)}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition shrink-0 ${
                announcement.isOpen
                  ? "bg-rose-500 hover:bg-rose-600 text-white"
                  : "bg-white text-[#0b1f44] hover:bg-blue-50"
              }`}
            >
              {announcement.isOpen ? "Tutup Pengumuman" : "Buka Pengumuman"}
            </button>
          </div>

          {confirmAnnounce && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold text-amber-900">
                Konfirmasi: {announcement.isOpen ? "Tutup kembali" : "Buka"}{" "}
                pengumuman hasil seleksi untuk semua pendaftar?
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmAnnounce(false)}
                  className="px-3 py-1.5 rounded-lg border border-amber-300 text-xs font-semibold text-amber-900"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toggleAnnouncement(!announcement.isOpen);
                    setConfirmAnnounce(false);
                  }}
                  className="px-4 py-1.5 rounded-lg bg-[#0b1f44] text-white text-xs font-semibold"
                >
                  Ya, Lanjutkan
                </button>
              </div>
            </div>
          )}

          {/* Per-Applicant Status & Placement */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200">
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Penetapan Status, Hasil Akhir & Penempatan Departemen/Biro
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {applications.map((app) => {
                const u = getApplicantUser(app.userId);
                return (
                  <div
                    key={app.id}
                    className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {u?.namaLengkap}{" "}
                        <span className="font-mono text-xs text-slate-500">
                          ({u?.nim})
                        </span>
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Pilihan:{" "}
                        {app.choices
                          .map((c) => `${c.prioritas}.${c.unitId}`)
                          .join(" · ")}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <select
                        value={app.status}
                        onChange={(e) =>
                          updateApplicationStatus(
                            app.id,
                            e.target.value as ApplicationStatus
                          )
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                        <option value="Diterima">Diterima</option>
                        <option value="Tidak diterima">Tidak diterima</option>
                      </select>

                      <select
                        value={
                          app.finalResult?.hasil === "Diterima"
                            ? app.finalResult.unitPenempatanId ?? ""
                            : app.finalResult?.hasil === "Tidak diterima"
                            ? "TIDAK"
                            : ""
                        }
                        onChange={(e) => {
                          const val = e.target.value;
                          if (!val) return;
                          if (val === "TIDAK") {
                            setFinalResult(app.id, "Tidak diterima");
                          } else {
                            setFinalResult(
                              app.id,
                              "Diterima",
                              val as UnitCode
                            );
                          }
                        }}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white font-semibold"
                      >
                        <option value="">-- Tetapkan Hasil --</option>
                        {units.map((unit) => (
                          <option key={unit.id} value={unit.id}>
                            Diterima → {unit.kode}
                          </option>
                        ))}
                        <option value="TIDAK">Tidak diterima</option>
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 5. MANAJEMEN KONTEN & TEMPAT GAMBAR */}
      {activeTab === "konten" && (
        <div className="space-y-6">
          {/* Slot Gambar Visual */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div>
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Pengelola Tempat Gambar (Hero, Logo, Banner & BPI)
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                Unggah gambar langsung di sini untuk pratinjau cepat, atau
                letakkan file permanen di folder{" "}
                <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded">
                  public/images/
                </code>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.values(MEDIA_SLOTS).map((slot) => (
                <div
                  key={slot.key}
                  className="rounded-xl border border-slate-200 p-3.5 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-900">
                      {slot.label}
                    </p>
                    <button
                      type="button"
                      onClick={() => setMediaOverride(slot.key, null)}
                      className="text-[11px] text-slate-500 hover:text-rose-600"
                    >
                      Reset
                    </button>
                  </div>
                  <div className="h-32 rounded-lg overflow-hidden">
                    <ImageSlot
                      slotKey={slot.key}
                      src={slot.defaultPath}
                      alt={slot.label}
                      className="w-full h-full"
                      placeholderLabel={slot.label}
                      placeholderHint={slot.recommendedSize}
                      allowInlineUpload
                    />
                  </div>
                  <p className="text-[11px] font-mono text-slate-500 truncate">
                    public{slot.defaultPath}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Edit BPI */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-sm font-bold text-[#0b1f44]">
              Edit Data Pengurus Inti (Tentang Kami)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bpiMembers.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border border-slate-200 p-4 space-y-2.5"
                >
                  <p className="text-xs font-mono font-bold text-[#183d82]">
                    {m.jabatan}
                  </p>
                  <input
                    type="text"
                    value={m.nama}
                    onChange={(e) =>
                      updateBpiMember({ ...m, nama: e.target.value })
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-semibold"
                  />
                  <input
                    type="text"
                    value={m.nim}
                    onChange={(e) =>
                      updateBpiMember({ ...m, nim: e.target.value })
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-mono"
                  />
                  <textarea
                    rows={2}
                    value={m.deskripsi}
                    onChange={(e) =>
                      updateBpiMember({ ...m, deskripsi: e.target.value })
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Edit Kabinet Units */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="text-sm font-bold text-[#0b1f44]">
              Edit Deskripsi Departemen & Biro Kabinet
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {units.map((u) => (
                <div
                  key={u.id}
                  className="rounded-xl border border-slate-200 p-4 space-y-2"
                >
                  <p className="text-xs font-mono font-bold text-[#0b1f44]">
                    {u.kode} - {u.nama}
                  </p>
                  <input
                    type="text"
                    value={u.fokus}
                    onChange={(e) =>
                      updateUnit({ ...u, fokus: e.target.value })
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Edit FAQ & Sosmed */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
              <h2 className="text-sm font-bold text-[#0b1f44]">Kelola FAQ</h2>
              <form onSubmit={handleAddFaq} className="space-y-2.5">
                <select
                  value={faqCat}
                  onChange={(e) =>
                    setFaqCat(e.target.value as FAQItem["kategori"])
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  <option value="Persyaratan">Persyaratan</option>
                  <option value="Pemilihan Departemen/Biro">
                    Pemilihan Departemen/Biro
                  </option>
                  <option value="Portofolio COMINFO">Portofolio COMINFO</option>
                  <option value="Wawancara">Wawancara</option>
                  <option value="Pengumuman">Pengumuman</option>
                  <option value="Kendala Teknis">Kendala Teknis</option>
                </select>
                <input
                  type="text"
                  value={faqQ}
                  onChange={(e) => setFaqQ(e.target.value)}
                  placeholder="Pertanyaan baru..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
                <textarea
                  rows={2}
                  value={faqA}
                  onChange={(e) => setFaqA(e.target.value)}
                  placeholder="Jawaban..."
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-xs"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0b1f44] text-white text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah FAQ</span>
                </button>
              </form>
              <div className="space-y-2 max-h-56 overflow-y-auto pt-2">
                {faqs.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-start justify-between gap-2 rounded-lg bg-slate-50 p-2.5 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-slate-900">
                        {f.pertanyaan}
                      </p>
                      <p className="text-slate-500 mt-0.5">{f.kategori}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteFaq(f.id)}
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3 h-fit">
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Tautan Media Sosial & Kontak
              </h2>
              {(
                [
                  ["instagram", "Instagram URL"],
                  ["tiktok", "TikTok URL"],
                  ["youtube", "YouTube URL"],
                  ["spotify", "Spotify URL"],
                  ["email", "Email Resmi"],
                  ["sekretariat", "Alamat Sekretariat"],
                ] as const
              ).map(([field, label]) => (
                <div key={field}>
                  <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                    {label}
                  </label>
                  <input
                    type="text"
                    value={socialLinks[field]}
                    onChange={(e) =>
                      updateSocialLinks({
                        ...socialLinks,
                        [field]: e.target.value,
                      })
                    }
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. TAHUN KEPENGURUSAN & AKUN */}
      {activeTab === "periode" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tahun Kepengurusan */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4 h-fit">
            <h2 className="text-sm font-bold text-[#0b1f44]">
              Pengaturan Tahun Kepengurusan
            </h2>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Kegiatan
              </label>
              <input
                type="text"
                value={recruitment.namaKegiatan}
                onChange={(e) =>
                  updateRecruitment({
                    ...recruitment,
                    namaKegiatan: e.target.value,
                  })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Tahun Kepengurusan
              </label>
              <input
                type="text"
                value={recruitment.periode}
                onChange={(e) =>
                  updateRecruitment({ ...recruitment, periode: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <div>
                <p className="text-xs font-bold text-slate-900">
                  Status Pendaftaran
                </p>
                <p className="text-[11px] text-slate-500">
                  Jika ditutup, tombol Daftar Sekarang dinonaktifkan.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  updateRecruitment({
                    ...recruitment,
                    isOpen: !recruitment.isOpen,
                  })
                }
                className={`px-4 py-2 rounded-xl text-xs font-bold text-white ${
                  recruitment.isOpen ? "bg-emerald-600" : "bg-slate-600"
                }`}
              >
                {recruitment.isOpen ? "Dibuka" : "Ditutup"}
              </button>
            </div>
          </div>

          {/* Manajemen Akun BPH & Admin */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <div className="flex items-center gap-2">
              <UserCog className="w-4 h-4 text-[#0b1f44]" />
              <h2 className="text-sm font-bold text-[#0b1f44]">
                Manajemen Akun Admin & BPH
              </h2>
            </div>

            <form
              onSubmit={handleAddInternalUser}
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200"
            >
              {accMsg && (
                <p className="sm:col-span-2 text-xs font-semibold text-[#0b1f44]">
                  {accMsg}
                </p>
              )}
              <input
                type="text"
                placeholder="Nama lengkap"
                value={accName}
                onChange={(e) => setAccName(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
              <input
                type="email"
                placeholder="Email akun"
                value={accEmail}
                onChange={(e) => setAccEmail(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
              <select
                value={accRole}
                onChange={(e) => setAccRole(e.target.value as Role)}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              >
                <option value="bph">BPH</option>
                <option value="admin">Admin (BPI)</option>
              </select>
              {accRole === "bph" ? (
                <select
                  value={accUnit}
                  onChange={(e) => setAccUnit(e.target.value as UnitCode)}
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                >
                  {units.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.tipe} {u.kode}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={accPassword}
                  onChange={(e) => setAccPassword(e.target.value)}
                  placeholder="Password awal"
                  className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
                />
              )}
              <button
                type="submit"
                className="sm:col-span-2 px-4 py-2 rounded-lg bg-[#0b1f44] text-white text-xs font-semibold"
              >
                Tambah Akun Internal
              </button>
            </form>

            <div className="divide-y divide-slate-100">
              {users
                .filter((u) => u.role === "admin" || u.role === "bph")
                .map((u) => (
                  <div
                    key={u.id}
                    className="py-3 flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">
                        {u.namaLengkap}
                      </p>
                      <p className="font-mono text-slate-500">
                        {u.email} · {u.role.toUpperCase()}
                        {u.unitId ? ` (${u.unitId})` : ""}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleUserActive(u.id)}
                      className={`px-3 py-1 rounded-lg font-semibold ${
                        u.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {u.isActive ? "Aktif" : "Nonaktif"}
                    </button>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  );
}

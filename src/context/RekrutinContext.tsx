"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  INITIAL_ANNOUNCEMENT,
  INITIAL_APPLICATIONS,
  INITIAL_BPI,
  INITIAL_FAQS,
  INITIAL_INTERVIEW_PLOTS,
  INITIAL_INTERVIEW_SLOTS,
  INITIAL_RECRUITMENT,
  INITIAL_SOCIAL_LINKS,
  INITIAL_STAGES,
  INITIAL_UNITS,
  INITIAL_USERS,
  INITIAL_STATUS_LOGS,
} from "@/data/seed";
import {
  Announcement,
  Application,
  ApplicationChoice,
  ApplicationStatus,
  BPIMember,
  FAQItem,
  InterviewPlot,
  InterviewSlot,
  PortfolioData,
  Recruitment,
  RecruitmentStage,
  SocialLinks,
  StatusLog,
  Unit,
  UnitCode,
  User,
} from "@/types/prd";

interface RekrutinState {
  recruitment: Recruitment;
  stages: RecruitmentStage[];
  units: Unit[];
  bpiMembers: BPIMember[];
  faqs: FAQItem[];
  socialLinks: SocialLinks;
  users: User[];
  applications: Application[];
  interviewSlots: InterviewSlot[];
  interviewPlots: InterviewPlot[];
  announcement: Announcement;
  statusLogs: StatusLog[];
  currentUserId: string | null;
  mediaOverrides: Record<string, string>;
}

const STORAGE_KEY = "rekrutin_inforsa_2027_v2";

const DEFAULT_STATE: RekrutinState = {
  recruitment: INITIAL_RECRUITMENT,
  stages: INITIAL_STAGES,
  units: INITIAL_UNITS,
  bpiMembers: INITIAL_BPI,
  faqs: INITIAL_FAQS,
  socialLinks: INITIAL_SOCIAL_LINKS,
  users: INITIAL_USERS,
  applications: INITIAL_APPLICATIONS,
  interviewSlots: INITIAL_INTERVIEW_SLOTS,
  interviewPlots: INITIAL_INTERVIEW_PLOTS,
  announcement: INITIAL_ANNOUNCEMENT,
  statusLogs: INITIAL_STATUS_LOGS,
  currentUserId: null,
  mediaOverrides: {},
};

interface RekrutinContextValue extends RekrutinState {
  hydrated: boolean;
  currentUser: User | null;
  login: (
    email: string,
    password: string
  ) => { ok: boolean; error?: string; redirectTo?: string };
  logout: () => void;
  registerApplicant: (payload: {
    namaLengkap: string;
    nim: string;
    angkatan: string;
    email: string;
    password: string;
    choices?: ApplicationChoice[];
    portfolio?: PortfolioData;
    submitNow?: boolean;
  }) => { ok: boolean; error?: string };
  resetPasswordMock: (
    email: string,
    newPassword: string
  ) => { ok: boolean; error?: string };
  saveDraft: (
    userId: string,
    choices: ApplicationChoice[],
    portfolio?: PortfolioData
  ) => void;
  submitApplication: (
    userId: string,
    choices: ApplicationChoice[],
    portfolio?: PortfolioData
  ) => { ok: boolean; error?: string };
  verifyApplication: (
    appId: string,
    approved: boolean,
    note?: string
  ) => void;
  upsertInterviewSlot: (slot: Omit<InterviewSlot, "id"> & { id?: string }) => void;
  markSlotDone: (slotId: string) => void;
  updateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  setFinalResult: (
    appId: string,
    hasil: "Diterima" | "Tidak diterima",
    unitPenempatanId?: UnitCode
  ) => void;
  toggleAnnouncement: (isOpen: boolean) => void;
  updateRecruitment: (rec: Recruitment) => void;
  upsertStage: (stage: RecruitmentStage) => void;
  updateUnit: (unit: Unit) => void;
  upsertFaq: (faq: FAQItem) => void;
  deleteFaq: (id: string) => void;
  updateBpiMember: (member: BPIMember) => void;
  updateSocialLinks: (links: SocialLinks) => void;
  upsertInternalUser: (user: Omit<User, "id"> & { id?: string }) => {
    ok: boolean;
    error?: string;
  };
  toggleUserActive: (userId: string) => void;
  upsertPlot: (plot: Omit<InterviewPlot, "id"> & { id?: string }) => {
    ok: boolean;
    error?: string;
  };
  deletePlot: (plotId: string) => void;
  setMediaOverride: (slotKey: string, dataUrl: string | null) => void;
  resetDemoData: () => void;
}

const RekrutinContext = createContext<RekrutinContextValue | null>(null);

function nowLabel() {
  const d = new Date();
  return d.toISOString().slice(0, 16).replace("T", " ");
}

export function RekrutinProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<RekrutinState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<RekrutinState>;
          const mergedUnits = (parsed.units ?? DEFAULT_STATE.units).map((u) => {
            const seedUnit = DEFAULT_STATE.units.find((s) => s.id === u.id);
            return {
              ...seedUnit,
              ...u,
              proker:
                u.proker && u.proker.length > 0
                  ? u.proker
                  : seedUnit?.proker ?? [],
            };
          });
          const mergedBpi = (parsed.bpiMembers ?? DEFAULT_STATE.bpiMembers).map(
            (m) => {
              const seedMember = DEFAULT_STATE.bpiMembers.find(
                (s) => s.id === m.id
              );
              const usesLegacyJpg =
                !m.foto || m.foto.endsWith(".jpg");
              return {
                ...seedMember,
                ...m,
                foto:
                  usesLegacyJpg && seedMember?.foto
                    ? seedMember.foto
                    : m.foto,
              };
            }
          );
          const mergedStages = (parsed.stages ?? DEFAULT_STATE.stages).map(
            (st) => {
              const seedStage = DEFAULT_STATE.stages.find(
                (s) => s.id === st.id
              );
              const legacyTitle =
                st.namaTahap.includes("Unit") && seedStage?.namaTahap;
              const legacyWarning =
                st.id === "stg-3" &&
                st.catatanPerubahan?.includes("pukul 15.30 WITA");
              return {
                ...seedStage,
                ...st,
                namaTahap: legacyTitle ? seedStage.namaTahap : st.namaTahap,
                catatanPerubahan: legacyWarning
                  ? undefined
                  : st.catatanPerubahan,
              };
            }
          );
          const mergedFaqs = (parsed.faqs ?? DEFAULT_STATE.faqs).map((f) => {
            const seedFaq = DEFAULT_STATE.faqs.find((s) => s.id === f.id);
            const hasLegacyCategory =
              (f.kategori as string) === "Pemilihan Unit" ||
              f.pertanyaan.includes("unit") ||
              f.jawaban.includes("unit");
            return hasLegacyCategory && seedFaq ? seedFaq : f;
          });
          setState({
            ...DEFAULT_STATE,
            ...parsed,
            units: mergedUnits,
            bpiMembers: mergedBpi,
            stages: mergedStages,
            faqs: mergedFaqs,
          });
        }
      } catch {
        // Fallback to default seed data if storage is unavailable
      } finally {
        setHydrated(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors on large local image previews
    }
  }, [state, hydrated]);

  const currentUser =
    state.users.find((u) => u.id === state.currentUserId && u.isActive) ?? null;

  const login: RekrutinContextValue["login"] = (email, password) => {
    const normalized = email.trim().toLowerCase();
    const user = state.users.find(
      (u) => u.email.toLowerCase() === normalized
    );
    if (!user) {
      return { ok: false, error: "Email tidak terdaftar dalam sistem." };
    }
    if (!user.isActive) {
      return { ok: false, error: "Akun Anda dinonaktifkan oleh pengelola." };
    }
    if (user.password !== password) {
      return { ok: false, error: "Password yang Anda masukkan salah." };
    }
    setState((prev) => ({ ...prev, currentUserId: user.id }));
    const redirectTo =
      user.role === "admin"
        ? "/dashboard/admin"
        : user.role === "bph"
        ? "/dashboard/bph"
        : "/dashboard/pendaftar";
    return { ok: true, redirectTo };
  };

  const logout = () => {
    setState((prev) => ({ ...prev, currentUserId: null }));
  };

  const registerApplicant: RekrutinContextValue["registerApplicant"] = ({
    namaLengkap,
    nim,
    angkatan,
    email,
    password,
    choices = [],
    portfolio,
    submitNow = false,
  }) => {
    if (!state.recruitment.isOpen) {
      return {
        ok: false,
        error: "Pendaftaran Tahun Kepengurusan saat ini sedang ditutup.",
      };
    }
    const cleanEmail = email.trim().toLowerCase();
    const cleanNim = nim.trim();

    if (state.users.some((u) => u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: "Email sudah digunakan oleh akun lain." };
    }
    if (state.users.some((u) => u.nim && u.nim === cleanNim)) {
      return { ok: false, error: "NIM sudah terdaftar pada sistem." };
    }
    if (password.length < 8) {
      return { ok: false, error: "Password minimal 8 karakter." };
    }

    if (submitNow) {
      if (choices.length !== 3) {
        return {
          ok: false,
          error: "Wajib memilih Pilihan 1, Pilihan 2, dan Pilihan 3.",
        };
      }
      if (new Set(choices.map((c) => c.unitId)).size !== 3) {
        return {
          ok: false,
          error: "Pilihan 1, Pilihan 2, dan Pilihan 3 harus berbeda.",
        };
      }
      for (const ch of choices) {
        const len = ch.alasan.trim().length;
        if (len < 50 || len > 1000) {
          return {
            ok: false,
            error: `Alasan Pilihan ${ch.prioritas} (${ch.unitId}) harus 50-1000 karakter.`,
          };
        }
      }
      if (
        choices.some((c) => c.unitId === "COMINFO") &&
        (!portfolio || !portfolio.url.trim())
      ) {
        return {
          ok: false,
          error: "Portofolio PDF wajib diunggah karena Anda memilih COMINFO.",
        };
      }
    }

    const newUserId = `usr-${Date.now()}`;
    const newAppId = `app-${Date.now()}`;
    const newUser: User = {
      id: newUserId,
      namaLengkap: namaLengkap.trim(),
      nim: cleanNim,
      angkatan: angkatan.trim(),
      email: cleanEmail,
      password,
      role: "pendaftar",
      isActive: true,
    };

    const newApp: Application = {
      id: newAppId,
      recruitmentId: state.recruitment.id,
      userId: newUserId,
      status: submitNow ? "Menunggu verifikasi" : "Belum mengisi berkas",
      submittedAt: submitNow ? nowLabel() : undefined,
      choices,
      portfolio,
    };

    const newLog: StatusLog | null = submitNow
      ? {
          id: `log-${Date.now()}`,
          applicationId: newAppId,
          namaPendaftar: newUser.namaLengkap,
          nilaiLama: "Belum mengisi berkas",
          nilaiBaru: "Menunggu verifikasi",
          diubahOleh: newUser.namaLengkap,
          waktu: nowLabel(),
        }
      : null;

    setState((prev) => ({
      ...prev,
      users: [...prev.users, newUser],
      applications: [...prev.applications, newApp],
      statusLogs: newLog ? [newLog, ...prev.statusLogs] : prev.statusLogs,
      currentUserId: newUserId,
    }));

    return { ok: true };
  };

  const resetPasswordMock: RekrutinContextValue["resetPasswordMock"] = (
    email,
    newPassword
  ) => {
    const cleanEmail = email.trim().toLowerCase();
    const exists = state.users.some((u) => u.email.toLowerCase() === cleanEmail);
    if (!exists) {
      return { ok: false, error: "Email tidak ditemukan." };
    }
    if (newPassword.length < 8) {
      return { ok: false, error: "Password baru minimal 8 karakter." };
    }
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.email.toLowerCase() === cleanEmail
          ? { ...u, password: newPassword }
          : u
      ),
    }));
    return { ok: true };
  };

  const saveDraft: RekrutinContextValue["saveDraft"] = (
    userId,
    choices,
    portfolio
  ) => {
    setState((prev) => {
      const existing = prev.applications.find(
        (a) => a.userId === userId && a.recruitmentId === prev.recruitment.id
      );
      if (existing) {
        return {
          ...prev,
          applications: prev.applications.map((a) =>
            a.id === existing.id ? { ...a, choices, portfolio } : a
          ),
        };
      }
      const created: Application = {
        id: `app-${Date.now()}`,
        recruitmentId: prev.recruitment.id,
        userId,
        status: "Belum mengisi berkas",
        choices,
        portfolio,
      };
      return { ...prev, applications: [...prev.applications, created] };
    });
  };

  const submitApplication: RekrutinContextValue["submitApplication"] = (
    userId,
    choices,
    portfolio
  ) => {
    if (!state.recruitment.isOpen) {
      return { ok: false, error: "Pendaftaran tahun kepengurusan ini telah ditutup." };
    }
    if (choices.length !== 3) {
      return {
        ok: false,
        error: "Wajib memilih 3 departemen atau biro prioritas berbeda.",
      };
    }
    const unitIds = new Set(choices.map((c) => c.unitId));
    if (unitIds.size !== 3) {
      return { ok: false, error: "Pilihan 1, 2, dan 3 tidak boleh sama." };
    }
    for (const ch of choices) {
      const len = ch.alasan.trim().length;
      if (len < 50 || len > 1000) {
        return {
          ok: false,
          error: `Alasan pilihan ${ch.prioritas} (${ch.unitId}) harus 50–1000 karakter.`,
        };
      }
    }
    const hasCominfo = choices.some((c) => c.unitId === "COMINFO");
    if (hasCominfo && (!portfolio || !portfolio.url.trim())) {
      return {
        ok: false,
        error: "Portofolio wajib diisi karena Anda memilih COMINFO.",
      };
    }

    const actor = state.users.find((u) => u.id === userId);
    setState((prev) => {
      const existing = prev.applications.find(
        (a) => a.userId === userId && a.recruitmentId === prev.recruitment.id
      );
      const oldStatus = existing?.status ?? "Belum mengisi berkas";
      const targetId = existing?.id ?? `app-${Date.now()}`;
      const nextApp: Application = existing
        ? {
            ...existing,
            choices,
            portfolio,
            status: "Menunggu verifikasi",
            submittedAt: nowLabel(),
            catatanVerifikasi: undefined,
          }
        : {
            id: targetId,
            recruitmentId: prev.recruitment.id,
            userId,
            choices,
            portfolio,
            status: "Menunggu verifikasi",
            submittedAt: nowLabel(),
          };

      const log: StatusLog = {
        id: `log-${Date.now()}`,
        applicationId: targetId,
        namaPendaftar: actor?.namaLengkap ?? "Pendaftar",
        nilaiLama: oldStatus,
        nilaiBaru: "Menunggu verifikasi",
        diubahOleh: actor?.namaLengkap ?? "Pendaftar",
        waktu: nowLabel(),
      };

      return {
        ...prev,
        applications: existing
          ? prev.applications.map((a) => (a.id === existing.id ? nextApp : a))
          : [...prev.applications, nextApp],
        statusLogs: [log, ...prev.statusLogs],
      };
    });

    return { ok: true };
  };

  const verifyApplication: RekrutinContextValue["verifyApplication"] = (
    appId,
    approved,
    note
  ) => {
    setState((prev) => {
      const app = prev.applications.find((a) => a.id === appId);
      if (!app) return prev;
      const applicant = prev.users.find((u) => u.id === app.userId);
      const nextStatus: ApplicationStatus = approved
        ? "Berkas terverifikasi"
        : "Perlu perbaikan";
      const log: StatusLog = {
        id: `log-${Date.now()}`,
        applicationId: appId,
        namaPendaftar: applicant?.namaLengkap ?? "Pendaftar",
        nilaiLama: app.status,
        nilaiBaru: nextStatus,
        diubahOleh: currentUser?.namaLengkap ?? "Admin BPI",
        waktu: nowLabel(),
      };
      return {
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === appId
            ? {
                ...a,
                status: nextStatus,
                catatanVerifikasi: approved ? undefined : note?.trim(),
              }
            : a
        ),
        statusLogs: [log, ...prev.statusLogs],
      };
    });
  };

  const upsertInterviewSlot: RekrutinContextValue["upsertInterviewSlot"] = (
    slot
  ) => {
    setState((prev) => {
      const isEdit = Boolean(slot.id);
      const slotId = slot.id ?? `slot-${Date.now()}`;
      const nextSlot: InterviewSlot = {
        ...slot,
        id: slotId,
        isChanged: isEdit ? true : slot.isChanged,
      };
      const nextSlots = isEdit
        ? prev.interviewSlots.map((s) => (s.id === slotId ? nextSlot : s))
        : [...prev.interviewSlots, nextSlot];

      const app = prev.applications.find((a) => a.id === slot.applicationId);
      const applicant = prev.users.find((u) => u.id === app?.userId);
      const shouldPromote =
        app &&
        (app.status === "Berkas terverifikasi" ||
          app.status === "Menunggu jadwal wawancara");

      const nextLogs = shouldPromote
        ? [
            {
              id: `log-${Date.now()}`,
              applicationId: app.id,
              namaPendaftar: applicant?.namaLengkap ?? "Pendaftar",
              nilaiLama: app.status,
              nilaiBaru: "Wawancara dijadwalkan",
              diubahOleh: currentUser?.namaLengkap ?? "Admin BPI",
              waktu: nowLabel(),
            },
            ...prev.statusLogs,
          ]
        : prev.statusLogs;

      return {
        ...prev,
        interviewSlots: nextSlots,
        applications: shouldPromote
          ? prev.applications.map((a) =>
              a.id === app.id ? { ...a, status: "Wawancara dijadwalkan" } : a
            )
          : prev.applications,
        statusLogs: nextLogs,
      };
    });
  };

  const markSlotDone: RekrutinContextValue["markSlotDone"] = (slotId) => {
    setState((prev) => ({
      ...prev,
      interviewSlots: prev.interviewSlots.map((s) =>
        s.id === slotId ? { ...s, status: "Selesai" } : s
      ),
    }));
  };

  const updateApplicationStatus: RekrutinContextValue["updateApplicationStatus"] =
    (appId, status) => {
      setState((prev) => {
        const app = prev.applications.find((a) => a.id === appId);
        if (!app) return prev;
        const applicant = prev.users.find((u) => u.id === app.userId);
        const log: StatusLog = {
          id: `log-${Date.now()}`,
          applicationId: appId,
          namaPendaftar: applicant?.namaLengkap ?? "Pendaftar",
          nilaiLama: app.status,
          nilaiBaru: status,
          diubahOleh: currentUser?.namaLengkap ?? "Admin BPI",
          waktu: nowLabel(),
        };
        return {
          ...prev,
          applications: prev.applications.map((a) =>
            a.id === appId ? { ...a, status } : a
          ),
          statusLogs: [log, ...prev.statusLogs],
        };
      });
    };

  const setFinalResult: RekrutinContextValue["setFinalResult"] = (
    appId,
    hasil,
    unitPenempatanId
  ) => {
    setState((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === appId
          ? {
              ...a,
              status:
                prev.announcement.isOpen ? hasil : "Menunggu pengumuman",
              finalResult: {
                hasil,
                unitPenempatanId:
                  hasil === "Diterima" ? unitPenempatanId : undefined,
                decidedAt: nowLabel(),
              },
            }
          : a
      ),
    }));
  };

  const toggleAnnouncement: RekrutinContextValue["toggleAnnouncement"] = (
    isOpen
  ) => {
    setState((prev) => ({
      ...prev,
      announcement: {
        recruitmentId: prev.recruitment.id,
        isOpen,
        openedAt: isOpen ? nowLabel() : prev.announcement.openedAt,
      },
      applications: prev.applications.map((app) => {
        if (!app.finalResult) return app;
        return {
          ...app,
          status: isOpen ? app.finalResult.hasil : "Menunggu pengumuman",
        };
      }),
    }));
  };

  const updateRecruitment = (recruitment: Recruitment) => {
    setState((prev) => ({ ...prev, recruitment }));
  };

  const upsertStage = (stage: RecruitmentStage) => {
    setState((prev) => {
      const exists = prev.stages.some((s) => s.id === stage.id);
      return {
        ...prev,
        stages: exists
          ? prev.stages.map((s) => (s.id === stage.id ? stage : s))
          : [...prev.stages, stage],
      };
    });
  };

  const updateUnit = (unit: Unit) => {
    setState((prev) => ({
      ...prev,
      units: prev.units.map((u) => (u.id === unit.id ? unit : u)),
    }));
  };

  const upsertFaq = (faq: FAQItem) => {
    setState((prev) => {
      const exists = prev.faqs.some((f) => f.id === faq.id);
      return {
        ...prev,
        faqs: exists
          ? prev.faqs.map((f) => (f.id === faq.id ? faq : f))
          : [...prev.faqs, faq],
      };
    });
  };

  const deleteFaq = (id: string) => {
    setState((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((f) => f.id !== id),
    }));
  };

  const updateBpiMember = (member: BPIMember) => {
    setState((prev) => ({
      ...prev,
      bpiMembers: prev.bpiMembers.map((m) =>
        m.id === member.id ? member : m
      ),
    }));
  };

  const updateSocialLinks = (socialLinks: SocialLinks) => {
    setState((prev) => ({ ...prev, socialLinks }));
  };

  const upsertInternalUser: RekrutinContextValue["upsertInternalUser"] = (
    user
  ) => {
    const cleanEmail = user.email.trim().toLowerCase();
    const duplicate = state.users.some(
      (u) => u.email.toLowerCase() === cleanEmail && u.id !== user.id
    );
    if (duplicate) {
      return { ok: false, error: "Email sudah dipakai akun lain." };
    }
    setState((prev) => {
      if (user.id) {
        return {
          ...prev,
          users: prev.users.map((u) =>
            u.id === user.id ? { ...u, ...user, email: cleanEmail } : u
          ),
        };
      }
      const created: User = {
        ...user,
        id: `usr-${Date.now()}`,
        email: cleanEmail,
      };
      return { ...prev, users: [...prev.users, created] };
    });
    return { ok: true };
  };

  const toggleUserActive = (userId: string) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u.id === userId ? { ...u, isActive: !u.isActive } : u
      ),
    }));
  };

  const upsertPlot: RekrutinContextValue["upsertPlot"] = (plot) => {
    // Prevent applicant being placed in two groups on the same date & session
    const conflicting = state.interviewPlots.find(
      (p) =>
        p.id !== plot.id &&
        p.unitId === plot.unitId &&
        p.tanggal === plot.tanggal &&
        p.sesiJam === plot.sesiJam &&
        p.applicantIds.some((id) => plot.applicantIds.includes(id))
    );
    if (conflicting) {
      return {
        ok: false,
        error: `Salah satu pendaftar sudah berada di "${conflicting.namaKelompok}" pada sesi yang sama.`,
      };
    }

    setState((prev) => {
      if (plot.id) {
        return {
          ...prev,
          interviewPlots: prev.interviewPlots.map((p) =>
            p.id === plot.id ? { ...plot, id: plot.id } : p
          ),
        };
      }
      const created: InterviewPlot = { ...plot, id: `plot-${Date.now()}` };
      return { ...prev, interviewPlots: [...prev.interviewPlots, created] };
    });
    return { ok: true };
  };

  const deletePlot = (plotId: string) => {
    setState((prev) => ({
      ...prev,
      interviewPlots: prev.interviewPlots.filter((p) => p.id !== plotId),
    }));
  };

  const setMediaOverride = (slotKey: string, dataUrl: string | null) => {
    setState((prev) => {
      const next = { ...prev.mediaOverrides };
      if (!dataUrl) {
        delete next[slotKey];
      } else {
        next[slotKey] = dataUrl;
      }
      return { ...prev, mediaOverrides: next };
    });
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
  };

  return (
    <RekrutinContext.Provider
      value={{
        ...state,
        hydrated,
        currentUser,
        login,
        logout,
        registerApplicant,
        resetPasswordMock,
        saveDraft,
        submitApplication,
        verifyApplication,
        upsertInterviewSlot,
        markSlotDone,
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
        upsertPlot,
        deletePlot,
        setMediaOverride,
        resetDemoData,
      }}
    >
      {children}
    </RekrutinContext.Provider>
  );
}

export function useRekrutin() {
  const ctx = useContext(RekrutinContext);
  if (!ctx) {
    throw new Error("useRekrutin must be used within RekrutinProvider");
  }
  return ctx;
}

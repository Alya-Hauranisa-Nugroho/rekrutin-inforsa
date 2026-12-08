export type Role = "pendaftar" | "bph" | "admin";

export type UnitCode = "HRD" | "RELACS" | "PSD" | "ADWEL" | "COMINFO" | "EDEN";

export type UnitType = "Departemen" | "Biro";

export type ApplicationStatus =
  | "Belum mengisi berkas"
  | "Menunggu verifikasi"
  | "Perlu perbaikan"
  | "Berkas terverifikasi"
  | "Menunggu jadwal wawancara"
  | "Wawancara dijadwalkan"
  | "Wawancara selesai"
  | "Menunggu pengumuman"
  | "Diterima"
  | "Tidak diterima";

export interface User {
  id: string;
  namaLengkap: string;
  email: string;
  password?: string;
  role: Role;
  unitId?: UnitCode;
  isActive: boolean;
  nim?: string;
  angkatan?: string;
}

export interface Recruitment {
  id: string;
  namaKegiatan: string;
  periode: string;
  deskripsi: string;
  tanggalBuka: string;
  tanggalTutup: string;
  isOpen: boolean;
  penanggungJawab: string;
}

export interface RecruitmentStage {
  id: string;
  recruitmentId: string;
  namaTahap: string;
  tanggalMulai: string;
  tanggalSelesai: string;
  deskripsi: string;
  catatanPerubahan?: string;
  urutan: number;
}

export interface Unit {
  id: UnitCode;
  kode: UnitCode;
  nama: string;
  tipe: UnitType;
  fokus: string;
  deskripsi: string;
  bphStructure: string[];
  divisions: { nama: string; deskripsi: string }[];
  proker: string[];
  wajibPortofolio: boolean;
}

export interface ApplicationChoice {
  id: string;
  unitId: UnitCode;
  prioritas: 1 | 2 | 3;
  alasan: string;
}

export interface PortfolioData {
  tipe: "file" | "link";
  namaFile?: string;
  ukuranLabel?: string;
  url: string;
  uploadedAt: string;
}

export interface InterviewSlot {
  id: string;
  applicationId: string;
  unitId: UnitCode;
  tanggal: string;
  jamMulai: string;
  jamSelesai: string;
  lokasiAtauMedia: string;
  status: "Dijadwalkan" | "Selesai";
  isChanged?: boolean;
}

export interface Application {
  id: string;
  recruitmentId: string;
  userId: string;
  status: ApplicationStatus;
  submittedAt?: string;
  catatanVerifikasi?: string;
  choices: ApplicationChoice[];
  portfolio?: PortfolioData;
  finalResult?: {
    hasil: "Diterima" | "Tidak diterima";
    unitPenempatanId?: UnitCode;
    decidedAt: string;
  };
}

export interface InterviewPlot {
  id: string;
  unitId: UnitCode;
  recruitmentId: string;
  namaKelompok: string;
  tanggal: string;
  sesiJam: string;
  pewawancara: string[];
  applicantIds: string[];
}

export interface Announcement {
  recruitmentId: string;
  isOpen: boolean;
  openedAt?: string;
}

export interface FAQItem {
  id: string;
  kategori:
    | "Persyaratan"
    | "Pemilihan Departemen/Biro"
    | "Portofolio COMINFO"
    | "Wawancara"
    | "Pengumuman"
    | "Kendala Teknis";
  pertanyaan: string;
  jawaban: string;
}

export interface BPIMember {
  id: string;
  nim: string;
  nama: string;
  jabatan: string;
  foto: string;
  deskripsi: string;
  urutan: number;
}

export interface SocialLinks {
  instagram: string;
  tiktok: string;
  youtube: string;
  spotify: string;
  sekretariat: string;
  email: string;
}

export interface StatusLog {
  id: string;
  applicationId: string;
  namaPendaftar: string;
  nilaiLama: string;
  nilaiBaru: string;
  diubahOleh: string;
  waktu: string;
}

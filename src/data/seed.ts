import {
  Announcement,
  Application,
  BPIMember,
  FAQItem,
  InterviewPlot,
  InterviewSlot,
  Recruitment,
  RecruitmentStage,
  SocialLinks,
  StatusLog,
  Unit,
  User,
} from "@/types/prd";

export const INITIAL_RECRUITMENT: Recruitment = {
  id: "rec-2027",
  namaKegiatan: "Open Recruitment INFORSA",
  periode: "2027",
  deskripsi:
    "Seleksi pengurus Himpunan Mahasiswa Program Studi Sistem Informasi FT Universitas Mulawarman Tahun Kepengurusan 2027.",
  tanggalBuka: "2026-12-01",
  tanggalTutup: "2026-12-20",
  isOpen: true,
  penanggungJawab: "Wakil Ketua Umum INFORSA",
};

export const INITIAL_STAGES: RecruitmentStage[] = [
  {
    id: "stg-1",
    recruitmentId: "rec-2027",
    namaTahap: "Pendaftaran Akun & Pemilihan Departemen/Biro",
    tanggalMulai: "1 Des 2026",
    tanggalSelesai: "15 Des 2026",
    deskripsi:
      "Pendaftar membuat akun lalu mengisi Pilihan 1, Pilihan 2, Pilihan 3, alasan, dan portofolio PDF jika memilih COMINFO.",
    urutan: 1,
  },
  {
    id: "stg-2",
    recruitmentId: "rec-2027",
    namaTahap: "Verifikasi Berkas oleh BPI",
    tanggalMulai: "15 Des 2026",
    tanggalSelesai: "17 Des 2026",
    deskripsi: "Pemeriksaan kelengkapan berkas serta penetapan jadwal wawancara.",
    urutan: 2,
  },
  {
    id: "stg-3",
    recruitmentId: "rec-2027",
    namaTahap: "Sesi Wawancara Departemen/Biro",
    tanggalMulai: "18 Des 2026",
    tanggalSelesai: "22 Des 2026",
    deskripsi: "Wawancara bersama BPH dari masing-masing departemen/biro yang dipilih.",
    urutan: 3,
  },
  {
    id: "stg-4",
    recruitmentId: "rec-2027",
    namaTahap: "Pengumuman Hasil Seleksi",
    tanggalMulai: "25 Des 2026",
    tanggalSelesai: "25 Des 2026",
    deskripsi:
      "Hasil kelulusan dan penempatan departemen/biro diumumkan di dashboard pendaftar.",
    urutan: 4,
  },
];

export const INITIAL_UNITS: Unit[] = [
  {
    id: "HRD",
    kode: "HRD",
    nama: "Human Resources Development",
    tipe: "Departemen",
    fokus: "Mengelola kaderisasi dan pengembangan kapasitas internal pengurus.",
    deskripsi:
      "Departemen yang mengawal kaderisasi mahasiswa Sistem Informasi serta menjaga kebersamaan pengurus.",
    bphStructure: ["Kepala Departemen", "Ketua Divisi"],
    divisions: [
      {
        nama: "Divisi Cadre Formation",
        deskripsi: "Menangani alur pengenalan dan pembentukan kader baru.",
      },
      {
        nama: "Divisi Cadre Development",
        deskripsi: "Mengawal pengembangan kapasitas dan evaluasi pengurus.",
      },
    ],
    proker: [
      "APLIKASI",
      "Upgrading Kepengurusan",
      "Malam Keakraban",
      "Ceremony Graduation (CG)",
      "INFELLAS",
      "INFORSA Reading Movement (IRM)",
    ],
    wajibPortofolio: false,
  },
  {
    id: "RELACS",
    kode: "RELACS",
    nama: "Relations and Community Services",
    tipe: "Departemen",
    fokus: "Menghubungkan INFORSA dengan mitra luar, alumni, dan masyarakat.",
    deskripsi:
      "Departemen yang membangun kerja sama eksternal serta menjalankan kegiatan pengabdian masyarakat.",
    bphStructure: ["Kepala Departemen", "Ketua Divisi", "Sekretaris Divisi"],
    divisions: [
      {
        nama: "Divisi External Affairs",
        deskripsi: "Menjalin komunikasi dan relasi dengan mitra serta alumni.",
      },
      {
        nama: "Divisi Civic Affairs",
        deskripsi: "Menyelenggarakan program sosial dan pengabdian masyarakat.",
      },
    ],
    proker: [
      "INFORSA Peduli",
      "INFORSA Safari Ramadhan (INSAN)",
      "INFORSA Mengabdi",
      "INFORSA Goes to Agency",
      "INFORSA Goes to School",
      "INFORSA Door to Door",
    ],
    wajibPortofolio: false,
  },
  {
    id: "PSD",
    kode: "PSD",
    nama: "Professional Skill Development",
    tipe: "Departemen",
    fokus: "Mendorong keahlian teknis, riset ilmiah, serta minat dan bakat.",
    deskripsi:
      "Departemen yang memfasilitasi pelatihan keprofesian TI, lomba akademik, dan komunitas minat bakat.",
    bphStructure: [
      "Kepala Departemen",
      "Ketua Divisi",
      "Sekretaris Divisi (Passion and Talent Center)",
    ],
    divisions: [
      {
        nama: "Divisi Passion and Talent Center",
        deskripsi: "Wadah penyaluran minat seni, olahraga, dan komunitas.",
      },
      {
        nama: "Divisi Scientific and Expertise",
        deskripsi: "Pelatihan keprofesian TI dan pendampingan kompetisi.",
      },
    ],
    proker: [
      "INFORSA Community (I-COM)",
      "Funmatch",
      "Information System Competition (ISC)",
      "Independence Competition (IC)",
      "Knowledge Center (KC)",
      "Study Club (SC)",
    ],
    wajibPortofolio: false,
  },
  {
    id: "ADWEL",
    kode: "ADWEL",
    nama: "Advocacy and Welfare",
    tipe: "Departemen",
    fokus: "Menampung aspirasi dan mengawal kesejahteraan mahasiswa SI.",
    deskripsi:
      "Departemen yang menjembatani kebutuhan serta keluhan akademik mahasiswa Sistem Informasi ke pihak prodi.",
    bphStructure: ["Kepala Departemen", "Wakil Kepala"],
    divisions: [],
    proker: [
      "Advocacy Center (ACCENT)",
      "ADVANCE",
      "INFORSA Gathering",
      "INFORSA Connect (INCONNECT)",
      "Information and Response Center (INFORM)",
    ],
    wajibPortofolio: false,
  },
  {
    id: "COMINFO",
    kode: "COMINFO",
    nama: "Communication and Media Information",
    tipe: "Departemen",
    fokus: "Mengelola visual, publikasi media sosial, dokumentasi, dan berita.",
    deskripsi:
      "Departemen yang memproduksi desain grafis, dokumentasi kegiatan, serta informasi resmi INFORSA.",
    bphStructure: ["Kepala Departemen", "Ketua Divisi"],
    divisions: [
      {
        nama: "Divisi Visual Creative",
        deskripsi: "Produksi desain grafis, video, dan dokumentasi kegiatan.",
      },
      {
        nama: "Divisi Journalistic",
        deskripsi: "Peliputan acara, penulisan berita, dan pengelolaan konten.",
      },
    ],
    proker: [
      "UPSYSTEM",
      "Public Digital",
      "Media Sosial INFORSA (MSI)",
      "Booklet",
      "INPODCAST",
      "Bulletin",
    ],
    wajibPortofolio: true,
  },
  {
    id: "EDEN",
    kode: "EDEN",
    nama: "Entrepreneurship Development",
    tipe: "Biro",
    fokus: "Mengembangkan unit usaha kreatif dan pendanaan mandiri himpunan.",
    deskripsi:
      "Biro yang mengelola merchandise, kolaborasi usaha, dan program kewirausahaan mahasiswa.",
    bphStructure: ["Kepala Biro", "Wakil Kepala"],
    divisions: [],
    proker: [
      "INFORSA Store (INSTORE)",
      "INFORSA Stand (INSTAND)",
      "Akselerasi Karir (AKSA)",
      "INFORSA Inventory (INVENT)",
    ],
    wajibPortofolio: false,
  },
];

export const INITIAL_BPI: BPIMember[] = [
  {
    id: "bpi-1",
    nim: "2509116037",
    nama: "Muhammad Dylan Al Furqon",
    jabatan: "Ketua Umum",
    foto: "/images/bpi/ketum.png",
    deskripsi: "",
    urutan: 1,
  },
  {
    id: "bpi-2",
    nim: "2509116005",
    nama: "Alya Hauranisa Nugroho",
    jabatan: "Wakil Ketua Umum",
    foto: "/images/bpi/waketum.png",
    deskripsi: "",
    urutan: 2,
  },
  {
    id: "bpi-3",
    nim: "2509116009",
    nama: "Kardila Varani Barutu",
    jabatan: "Bendahara Umum",
    foto: "/images/bpi/bendum.png",
    deskripsi: "",
    urutan: 3,
  },
  {
    id: "bpi-4",
    nim: "2509116010",
    nama: "Putri Anggita Melasari",
    jabatan: "Sekretaris Umum",
    foto: "/images/bpi/sekum.png",
    deskripsi: "",
    urutan: 4,
  },
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: "faq-1",
    kategori: "Persyaratan",
    pertanyaan: "Siapa saja yang boleh mendaftar Open Recruitment INFORSA?",
    jawaban:
      "Mahasiswa aktif Program Studi Sistem Informasi FT Universitas Mulawarman.",
  },
  {
    id: "faq-2",
    kategori: "Pemilihan Departemen/Biro",
    pertanyaan: "Berapa departemen atau biro yang wajib dipilih?",
    jawaban:
      "Pendaftar memilih tiga departemen atau biro berbeda sesuai urutan Pilihan 1, Pilihan 2, dan Pilihan 3 beserta alasannya.",
  },
  {
    id: "faq-3",
    kategori: "Pemilihan Departemen/Biro",
    pertanyaan: "Apakah pendaftar memilih langsung divisi di dalam departemen?",
    jawaban:
      "Tidak. Pilihan diisi pada tingkat departemen atau biro. Penempatan divisi ditentukan setelah diterima.",
  },
  {
    id: "faq-4",
    kategori: "Portofolio COMINFO",
    pertanyaan: "Apa syarat portofolio jika memilih COMINFO?",
    jawaban:
      "Jika COMINFO masuk ke salah satu dari tiga pilihan, Anda wajib mengunggah file portofolio berformat PDF maksimal 10 MB.",
  },
  {
    id: "faq-5",
    kategori: "Wawancara",
    pertanyaan: "Apakah saya diwawancarai oleh ketiga departemen/biro yang dipilih?",
    jawaban:
      "Ya. Jadwal wawancara masing-masing departemen atau biro akan muncul di menu Jadwal Wawancara pada dashboard pendaftar.",
  },
  {
    id: "faq-6",
    kategori: "Pengumuman",
    pertanyaan: "Di mana hasil akhir seleksi bisa dilihat?",
    jawaban:
      "Hasil kelulusan dan penempatan departemen/biro muncul di menu Status Dashboard Pendaftar setelah Admin membuka pengumuman.",
  },
  {
    id: "faq-7",
    kategori: "Kendala Teknis",
    pertanyaan: "Bagaimana jika data yang sudah dikirim perlu diperbaiki?",
    jawaban:
      "Formulir terkunci setelah dikirim. Hubungi panitia atau BPI jika berkas perlu ditandai Perlu perbaikan.",
  },
];

export const INITIAL_SOCIAL_LINKS: SocialLinks = {
  instagram: "https://instagram.com/inforsa_unmul",
  tiktok: "https://tiktok.com/@inforsa_unmul",
  youtube: "https://youtube.com/@inforsaunmul",
  spotify: "https://open.spotify.com",
  sekretariat: "Gedung Fakultas Teknik, Universitas Mulawarman, Samarinda",
  email: "inforsa@ft.unmul.ac.id",
};

export const INITIAL_USERS: User[] = [
  {
    id: "usr-admin-1",
    namaLengkap: "Alya Hauranisa Nugroho (BPI)",
    email: "admin@inforsa.id",
    password: "password123",
    role: "admin",
    isActive: true,
  },
  {
    id: "usr-bph-cominfo",
    namaLengkap: "Daffa Pratama (BPH COMINFO)",
    email: "bph.cominfo@inforsa.id",
    password: "password123",
    role: "bph",
    unitId: "COMINFO",
    isActive: true,
  },
  {
    id: "usr-bph-hrd",
    namaLengkap: "Aulia Rahman (BPH HRD)",
    email: "bph.hrd@inforsa.id",
    password: "password123",
    role: "bph",
    unitId: "HRD",
    isActive: true,
  },
  {
    id: "usr-pendaftar-1",
    namaLengkap: "Farhan Maulana",
    email: "farhan@student.unmul.ac.id",
    password: "password123",
    role: "pendaftar",
    nim: "2509116042",
    angkatan: "2025",
    isActive: true,
  },
  {
    id: "usr-pendaftar-2",
    namaLengkap: "Clarissa Wijaya",
    email: "clarissa@student.unmul.ac.id",
    password: "password123",
    role: "pendaftar",
    nim: "2509116019",
    angkatan: "2025",
    isActive: true,
  },
  {
    id: "usr-pendaftar-3",
    namaLengkap: "Bagas Setiawan",
    email: "bagas@student.unmul.ac.id",
    password: "password123",
    role: "pendaftar",
    nim: "2509116088",
    angkatan: "2025",
    isActive: true,
  },
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: "app-1",
    recruitmentId: "rec-2027",
    userId: "usr-pendaftar-1",
    status: "Wawancara dijadwalkan",
    submittedAt: "2026-12-04 14:20",
    choices: [
      {
        id: "ch-1a",
        unitId: "COMINFO",
        prioritas: 1,
        alasan:
          "Saya aktif mendesain publikasi acara kampus sejak semester 1 dan terbiasa menggunakan Figma serta Premiere Pro untuk kebutuhan dokumentasi.",
      },
      {
        id: "ch-1b",
        unitId: "PSD",
        prioritas: 2,
        alasan:
          "Tertarik mendampingi teman-teman angkatan dalam pelatihan UI/UX dan mengikuti perlombaan karya ilmiah maupun pengembangan produk digital.",
      },
      {
        id: "ch-1c",
        unitId: "RELACS",
        prioritas: 3,
        alasan:
          "Ingin mengasah kemampuan komunikasi eksternal dan berkontribusi dalam kegiatan pengabdian masyarakat Program Studi Sistem Informasi.",
      },
    ],
    portfolio: {
      tipe: "file",
      namaFile: "Portofolio-Visual-Farhan.pdf",
      ukuranLabel: "3.1 MB",
      url: "local-pdf://Portofolio-Visual-Farhan.pdf",
      uploadedAt: "2026-12-04 14:18",
    },
  },
  {
    id: "app-2",
    recruitmentId: "rec-2027",
    userId: "usr-pendaftar-2",
    status: "Menunggu verifikasi",
    submittedAt: "2026-12-06 09:45",
    choices: [
      {
        id: "ch-2a",
        unitId: "HRD",
        prioritas: 1,
        alasan:
          "Saya senang merancang kegiatan pengakraban dan memantau perkembangan anggota baru agar merasa nyaman berorganisasi di INFORSA.",
      },
      {
        id: "ch-2b",
        unitId: "ADWEL",
        prioritas: 2,
        alasan:
          "Ingin menjembatani aspirasi mahasiswa Sistem Informasi terkait perkuliahan maupun fasilitas akademik dengan pihak prodi.",
      },
      {
        id: "ch-2c",
        unitId: "EDEN",
        prioritas: 3,
        alasan:
          "Memiliki pengalaman mengelola pre-order merchandise angkatan dan tertarik mengembangkan unit bisnis kreatif himpunan.",
      },
    ],
  },
  {
    id: "app-3",
    recruitmentId: "rec-2027",
    userId: "usr-pendaftar-3",
    status: "Berkas terverifikasi",
    submittedAt: "2026-12-05 19:10",
    choices: [
      {
        id: "ch-3a",
        unitId: "COMINFO",
        prioritas: 1,
        alasan:
          "Saya memiliki ketertarikan pada jurnalistik kampus, penulisan rilis acara, serta fotografi dokumenter untuk kegiatan mahasiswa.",
      },
      {
        id: "ch-3b",
        unitId: "HRD",
        prioritas: 2,
        alasan:
          "Ingin belajar langsung mengelola kaderisasi mahasiswa baru dan menjaga budaya kerja yang kolaboratif di lingkungan himpunan.",
      },
      {
        id: "ch-3c",
        unitId: "PSD",
        prioritas: 3,
        alasan:
          "Tertarik mengikuti kepanitiaan workshop teknologi dan mendukung komunitas minat bakat mahasiswa Sistem Informasi.",
      },
    ],
    portfolio: {
      tipe: "file",
      namaFile: "Portofolio-Jurnalistik-Bagas.pdf",
      ukuranLabel: "2.4 MB",
      url: "local-pdf://Portofolio-Jurnalistik-Bagas.pdf",
      uploadedAt: "2026-12-05 19:08",
    },
  },
];

export const INITIAL_INTERVIEW_SLOTS: InterviewSlot[] = [
  {
    id: "slot-1",
    applicationId: "app-1",
    unitId: "COMINFO",
    tanggal: "2026-12-18",
    jamMulai: "10:00",
    jamSelesai: "10:30",
    lokasiAtauMedia: "Ruang Rapat C204 FT Unmul",
    status: "Dijadwalkan",
  },
  {
    id: "slot-2",
    applicationId: "app-1",
    unitId: "PSD",
    tanggal: "2026-12-19",
    jamMulai: "13:30",
    jamSelesai: "14:00",
    lokasiAtauMedia: "Google Meet (Link di grup resmi)",
    status: "Dijadwalkan",
    isChanged: true,
  },
];

export const INITIAL_INTERVIEW_PLOTS: InterviewPlot[] = [
  {
    id: "plot-1",
    unitId: "COMINFO",
    recruitmentId: "rec-2027",
    namaKelompok: "Kelompok Pagi 1 (Visual & Jurnalistik)",
    tanggal: "2026-12-18",
    sesiJam: "10:00 - 11:30 WITA",
    pewawancara: ["Daffa Pratama", "Rania Kusuma"],
    applicantIds: ["app-1"],
  },
];

export const INITIAL_ANNOUNCEMENT: Announcement = {
  recruitmentId: "rec-2027",
  isOpen: false,
};

export const INITIAL_STATUS_LOGS: StatusLog[] = [
  {
    id: "log-1",
    applicationId: "app-1",
    namaPendaftar: "Farhan Maulana",
    nilaiLama: "Menunggu jadwal wawancara",
    nilaiBaru: "Wawancara dijadwalkan",
    diubahOleh: "Alya Hauranisa Nugroho (BPI)",
    waktu: "2026-12-05 11:05",
  },
  {
    id: "log-2",
    applicationId: "app-3",
    namaPendaftar: "Bagas Setiawan",
    nilaiLama: "Menunggu verifikasi",
    nilaiBaru: "Berkas terverifikasi",
    diubahOleh: "Alya Hauranisa Nugroho (BPI)",
    waktu: "2026-12-06 08:30",
  },
];

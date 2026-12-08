export interface MediaSlotConfig {
  key: string;
  label: string;
  defaultPath: string;
  recommendedSize: string;
  aspectHint: string;
}

/**
 * Pusat konfigurasi path gambar yang dapat diganti langsung di `public/images/`.
 */
export const MEDIA_SLOTS: Record<string, MediaSlotConfig> = {
  logo: {
    key: "logo",
    label: "Logo INFORSA",
    defaultPath: "/images/logos/inforsa.png",
    recommendedSize: "400 x 400 px (PNG)",
    aspectHint: "1:1",
  },
  kabinetLogo: {
    key: "kabinetLogo",
    label: "Logo Kabinet Dirgawana",
    defaultPath: "/images/logos/kabinet-dirgawana.png",
    recommendedSize: "600 x 400 px (PNG)",
    aspectHint: "3:2",
  },
  heroBg: {
    key: "heroBg",
    label: "Foto Beranda INFORSA",
    defaultPath: "/images/hero-bg.jpg",
    recommendedSize: "1600 x 900 px (Landscape)",
    aspectHint: "16:9",
  },
  kabinetBanner: {
    key: "kabinetBanner",
    label: "Banner Foto Kabinet",
    defaultPath: "/images/kabinet-banner.jpg",
    recommendedSize: "1400 x 560 px (Landscape)",
    aspectHint: "21:9",
  },
  bpiKetum: {
    key: "bpiKetum",
    label: "Foto Ketua Umum",
    defaultPath: "/images/bpi/ketum.png",
    recommendedSize: "600 x 800 px (Portrait)",
    aspectHint: "3:4",
  },
  bpiWaketum: {
    key: "bpiWaketum",
    label: "Foto Wakil Ketua Umum",
    defaultPath: "/images/bpi/waketum.png",
    recommendedSize: "600 x 800 px (Portrait)",
    aspectHint: "3:4",
  },
  bpiBendum: {
    key: "bpiBendum",
    label: "Foto Bendahara Umum",
    defaultPath: "/images/bpi/bendum.png",
    recommendedSize: "600 x 800 px (Portrait)",
    aspectHint: "3:4",
  },
  bpiSekum: {
    key: "bpiSekum",
    label: "Foto Sekretaris Umum",
    defaultPath: "/images/bpi/sekum.png",
    recommendedSize: "600 x 800 px (Portrait)",
    aspectHint: "3:4",
  },
};

export const UNIT_LOGO_MAP: Record<string, string> = {
  HRD: "/images/logos/hrd.png",
  RELACS: "/images/logos/relacs.png",
  PSD: "/images/logos/psd.png",
  ADWEL: "/images/logos/adwel.png",
  COMINFO: "/images/logos/cominfo.png",
  EDEN: "/images/logos/eden.png",
};

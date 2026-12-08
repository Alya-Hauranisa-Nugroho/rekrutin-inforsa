"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LayoutDashboard } from "lucide-react";
import { useRekrutin } from "@/context/RekrutinContext";
import { ImageSlot } from "@/components/ImageSlot";
import { ScrollProgressBar } from "@/components/ScrollReveal";
import { MEDIA_SLOTS } from "@/data/media";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/kabinet", label: "Kabinet" },
  { href: "/jadwal", label: "Jadwal" },
  { href: "/faq", label: "FAQ" },
  { href: "/kontak", label: "Kontak" },
  { href: "/tentang-kami", label: "Tentang Kami" },
];

export function Navbar() {
  const pathname = usePathname();
  const { currentUser, recruitment } = useRekrutin();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const dashboardHref =
    currentUser?.role === "admin"
      ? "/dashboard/admin"
      : currentUser?.role === "bph"
      ? "/dashboard/bph"
      : "/dashboard/pendaftar";

  return (
    <>
      <ScrollProgressBar />
      <header className="sticky top-0 z-40 w-full px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-5xl mx-auto pointer-events-auto">
        <div className="bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-md shadow-[#0b1f44]/8 rounded-full px-3.5 sm:px-5 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-200 bg-white shrink-0">
              <ImageSlot
                slotKey="logo"
                src={MEDIA_SLOTS.logo.defaultPath}
                alt="Logo INFORSA"
                variant="logo"
                className="w-9 h-9"
                imgClassName="w-9 h-9 object-contain p-0.5"
              />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-[#0b1f44]">
                REKRUTIN
              </span>
              <span className="block text-[10px] font-medium text-slate-500">
                INFORSA {recruitment.periode}
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-5 lg:gap-6">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-1.5 text-xs lg:text-sm font-medium transition-colors ${
                    active
                      ? "text-[#0b1f44] font-semibold"
                      : "text-slate-600 hover:text-[#0b1f44]"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#0b1f44]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            {currentUser ? (
              <Link
                href={dashboardHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0b1f44] text-white text-xs font-semibold hover:bg-[#123069] transition"
              >
                <LayoutDashboard className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dashboard</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-3.5 py-2 rounded-full text-xs font-semibold text-[#0b1f44] hover:bg-slate-100 transition"
                >
                  Login
                </Link>
                {recruitment.isOpen ? (
                  <Link
                    href="/daftar"
                    className="px-4 py-2 rounded-full bg-[#0b1f44] text-white text-xs font-semibold hover:bg-[#123069] transition"
                  >
                    Daftar Sekarang
                  </Link>
                ) : (
                  <span className="px-3.5 py-2 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
                    Ditutup
                  </span>
                )}
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-full text-slate-700 hover:bg-slate-100 transition"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-2 bg-white text-slate-900 border border-slate-200 rounded-2xl p-4 space-y-2 shadow-xl">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                    active
                      ? "bg-[#0b1f44]/8 text-[#0b1f44] font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              {currentUser ? (
                <Link
                  href={dashboardHref}
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-xl bg-[#0b1f44] text-white text-sm font-semibold"
                >
                  Buka Dashboard
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center px-4 py-2.5 rounded-xl border border-slate-200 text-[#0b1f44] text-sm font-semibold"
                  >
                    Login
                  </Link>
                  {recruitment.isOpen && (
                    <Link
                      href="/daftar"
                      onClick={() => setMobileOpen(false)}
                      className="w-full text-center px-4 py-2.5 rounded-xl bg-[#0b1f44] text-white text-sm font-semibold"
                    >
                      Daftar Sekarang
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
    </>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  LogOut,
  Menu,
  RotateCcw,
  X,
  Home,
  LucideIcon,
} from "lucide-react";
import { useRekrutin } from "@/context/RekrutinContext";
import { ImageSlot } from "@/components/ImageSlot";
import { MEDIA_SLOTS } from "@/data/media";

export interface DashboardNavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}

export function DashboardShell({
  title,
  roleLabel,
  navItems,
  activeTab,
  onTabChange,
  children,
}: {
  title: string;
  roleLabel: string;
  navItems: DashboardNavItem[];
  activeTab: string;
  onTabChange: (id: string) => void;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { currentUser, logout, resetDemoData } = useRekrutin();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="min-h-screen flex bg-[#f7f9fc]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0b1f44] text-white">
        <div className="h-20 px-5 flex items-center gap-3 border-b border-white/10">
          <div className="w-9 h-9 rounded-lg overflow-hidden shrink-0">
            <ImageSlot
              slotKey="logo"
              src={MEDIA_SLOTS.logo.defaultPath}
              alt="Logo INFORSA"
              variant="logo"
              className="w-9 h-9"
              imgClassName="w-9 h-9 object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold tracking-wide truncate">
              REKRUTIN
            </p>
            <p className="text-[11px] font-mono text-blue-200/80 truncate">
              {roleLabel}
            </p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition text-left ${
                  active
                    ? "bg-white text-[#0b1f44] font-semibold shadow-sm"
                    : "text-blue-100/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="px-2 pb-2">
            <p className="text-xs font-semibold text-white truncate">
              {currentUser?.namaLengkap}
            </p>
            <p className="text-[11px] font-mono text-blue-200/75 truncate">
              {currentUser?.email}
            </p>
          </div>
          <Link
            href="/"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-blue-100 hover:bg-white/10 transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Halaman Publik</span>
          </Link>
          <button
            type="button"
            onClick={resetDemoData}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-blue-200/80 hover:bg-white/10 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Data Demo</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-rose-200 hover:bg-rose-500/20 transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Menu Dashboard"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-base sm:text-lg font-bold text-[#0b1f44] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block text-xs font-mono px-2.5 py-1 rounded-md bg-slate-100 text-[#0b1f44] font-semibold">
              {roleLabel}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </header>

        {/* Mobile Bottom-Quick Tabs */}
        <div className="lg:hidden bg-white border-b border-slate-200 px-3 py-2 flex gap-1.5 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  active
                    ? "bg-[#0b1f44] text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-slate-900/50"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-64 bg-[#0b1f44] text-white flex flex-col p-4 z-10">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-bold text-sm">REKRUTIN</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="flex-1 py-4 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onTabChange(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-left ${
                        active ? "bg-white text-[#0b1f44]" : "text-blue-100"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
              <div className="pt-3 border-t border-white/10 space-y-2">
                <Link
                  href="/"
                  className="flex items-center gap-2 px-3 py-2 text-xs text-blue-100"
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Halaman Publik</span>
                </Link>
                <button
                  type="button"
                  onClick={resetDemoData}
                  className="flex items-center gap-2 px-3 py-2 text-xs text-blue-200"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Data Demo</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

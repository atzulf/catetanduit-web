"use client";

import React, { useState } from "react";
import { Smartphone, Layers, CheckCircle2, AlertTriangle } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { COPY_BY_LOCALE } from "@/content/copy";
import { useLanguage } from "@/components/providers/language-provider";

const CONFIGURED_GITHUB = process.env.NEXT_PUBLIC_GITHUB_URL;
const HAS_CUSTOM_GITHUB =
  Boolean(CONFIGURED_GITHUB) && CONFIGURED_GITHUB !== "https://github.com";

export function Footer() {
  const { locale } = useLanguage();
  const copy = COPY_BY_LOCALE[locale].footer;
  const [showOverBudgetMode, setShowOverBudgetMode] = useState(false);

  return (
    <footer className="relative bg-zinc-950 py-16 sm:py-20 text-zinc-400">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-zinc-800 items-start">
          {/* App Summary & Quick Section Links (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="text-lg font-bold text-white tracking-tight">
                Catetan Duit
              </span>
              <span className="text-xs font-mono text-[#38BDF8]">
                {locale === "id"
                  ? "/ Dompet Utama & Dompet Kecil Terhubung"
                  : "/ Connected Main & Sub-Wallets"}
              </span>
            </div>

            <p className="text-sm text-zinc-300 max-w-[60ch] leading-relaxed">
              {copy.bio}
            </p>

            {/* Quick In-Page Navigation Links (>= 44px tap targets) */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href="#features"
                className="min-h-11 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-200 hover:text-white hover:border-zinc-700 transition-colors"
              >
                <Layers className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                <span>
                  {locale === "id"
                    ? "Simulasi Fitur Aplikasi"
                    : "App Feature Simulators"}
                </span>
              </a>

              <a
                href="#screens"
                className="min-h-11 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-200 hover:text-white hover:border-zinc-700 transition-colors"
              >
                <Smartphone className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                <span>
                  {locale === "id"
                    ? "Galeri 5 Layar Asli"
                    : "5 Production App Screens"}
                </span>
              </a>

              {HAS_CUSTOM_GITHUB && (
                <a
                  href={CONFIGURED_GITHUB}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-200 hover:text-white hover:border-zinc-700 transition-colors"
                >
                  <GithubIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Card: Ringkasan Rumus Saldo Catetan Duit (5 cols) */}
          <div className="lg:col-span-5 p-5 rounded-lg bg-zinc-900 border border-zinc-800 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2 h-2 rounded-xs ${
                    showOverBudgetMode ? "bg-[#F43F5E]" : "bg-[#10B981]"
                  }`}
                  aria-hidden="true"
                />
                <span className="text-white font-bold">{copy.statusLive}</span>
              </div>
              <span className="text-[11px] text-[#38BDF8]">
                {showOverBudgetMode
                  ? locale === "id"
                    ? "MELEBIHI PLAFON"
                    : "OVER CEILING"
                  : locale === "id"
                  ? "TERHUBUNG"
                  : "CONNECTED"}
              </span>
            </div>

            {showOverBudgetMode ? (
              <div
                role="alert"
                className="p-3 rounded-lg bg-[#F43F5E]/10 border border-[#F43F5E]/40 text-[#F43F5E] flex items-start gap-2 text-[11px]"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-bold">
                    {locale === "id"
                      ? "STATUS: MELEBIHI PLAFON ANGGARAN"
                      : "STATUS: BUDGET CEILING EXCEEDED"}
                  </p>
                  <p className="text-zinc-300">
                    {locale === "id"
                      ? "Ketika belanja Dompet Kecil melampaui Plafon Target, kartu dompet memberi peringatan merah dan Pacing Harian menjadi Rp 0/hari."
                      : "When Sub-Wallet spending exceeds Target Ceiling, the wallet card triggers a red alert and Daily Pacing drops to Rp 0/day."}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-1.5 text-[11px] text-zinc-300 border-t border-zinc-800 pt-2.5 tabular-nums">
                <div className="flex justify-between">
                  <span className="text-zinc-400">
                    {locale === "id" ? "Dompet Utama:" : "Main Wallet:"}
                  </span>
                  <span className="text-white font-bold">
                    {locale === "id"
                      ? "Teralokasi + Kas Bebas"
                      : "Allocated + Free Cash"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">
                    {locale === "id" ? "Alur Kuota Plafon:" : "Ceiling Quota Flow:"}
                  </span>
                  <span className="text-[#10B981] font-bold">
                    {locale === "id"
                      ? "Plafon - Belanja = Sisa"
                      : "Ceiling - Spent = Remaining"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">
                    {locale === "id" ? "Aksi Dompet Kecil:" : "Sub-Wallet Actions:"}
                  </span>
                  <span className="text-[#38BDF8] font-bold">
                    {locale === "id"
                      ? "Belanja | Isi Saldo | Pindah"
                      : "Spend | Top-Up | Move"}
                  </span>
                </div>
              </div>
            )}

            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowOverBudgetMode(false)}
                className="min-h-11 px-3 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-200 inline-flex items-center gap-1.5 text-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                <span>{locale === "id" ? "Mode Normal" : "Normal Mode"}</span>
              </button>
              <button
                type="button"
                onClick={() => setShowOverBudgetMode(true)}
                className="min-h-11 px-3 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200 text-[11px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {locale === "id" ? "Contoh Lewat Plafon" : "Over-Ceiling Example"}
              </button>
            </div>
          </div>
        </div>

        {/* Clean Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <p>
            © {new Date().getFullYear()} Catetan Duit.{" "}
            {locale === "id" ? "Dibuat oleh" : "Built by"}{" "}
            <a
              href={copy.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-300 hover:text-white underline underline-offset-4 decoration-zinc-700 hover:decoration-zinc-400 transition-colors"
            >
              {copy.authorName}
            </a>
          </p>

          <p className="text-zinc-600 text-[11px]">
            {copy.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import React, { useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { EnvelopeDemo } from "./envelope-demo";
import { PacingDemo } from "./pacing-demo";
import { TransferDemo } from "./transfer-demo";
import { AnalyticsDemo } from "./analytics-demo";
import { COPY_BY_LOCALE } from "@/content/copy";
import { FEATURES_LIST } from "@/content/features";
import { useLanguage } from "@/components/providers/language-provider";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
  Wallet,
  Gauge,
  ArrowRightLeft,
  PieChart,
  ChevronRight,
  ChevronLeft,
  LayoutList,
  Layers,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS = [Wallet, Gauge, ArrowRightLeft, PieChart];

const ENGINEERING_PROOFS_ID = [
  "Arus Alokasi Saldo Kas otomatis memisahkan Total Saldo Dompet Utama menjadi dana Teralokasi dan Kas Bebas.",
  "Rumus Pacing Harian: Sisa Plafon Anggaran Bulan Ini dibagi Sisa Hari di Bulan Berjalan.",
  "Belanja memotong Dompet Kecil sekaligus Dompet Utama, sedangkan Pindah menggeser saldo antar dompet kecil.",
  "Kalender menandai tanggal aktif (hijau pemasukan, merah pengeluaran) dan mendukung filter instan per dompet.",
];

const ENGINEERING_PROOFS_EN = [
  "Cash Allocation Flow automatically splits Main Wallet balance into Allocated funds and Free Cash.",
  "Daily Pacing Formula: Remaining Monthly Ceiling divided by Remaining Days in the Active Month.",
  "Spending deducts from both Sub-Wallet and Main Wallet, while Move shifts balance between Sub-Wallets.",
  "Monthly calendar marks active dates (green for income, red for expense) with instant per-wallet filtering.",
];

const FEATURES_EN = [
  {
    id: "envelope",
    title: "Connected Sub-Wallets & Ceiling",
    tagline: "Linked to Main Wallet with Monthly Ceiling or Free Mode",
    description:
      "Every Sub-Wallet (such as Dompet Jajan, Dompet Transportation, and Dompet Bonus) connects directly to the Main Wallet. Shows the explicit Quota Flow formula (Target Ceiling minus Spent equals Remaining Quota) and warns when over ceiling.",
  },
  {
    id: "pacing",
    title: "Daily Spending Pacing",
    tagline: "Automatic daily spending limit for the remaining days of the month",
    description:
      "Computes a safe daily allowance from remaining monthly ceiling divided by remaining calendar days. Alerts immediately when the monthly ceiling has been exceeded.",
  },
  {
    id: "impact-simulator",
    title: "Balance Impact & Wallet Actions",
    tagline: "Preview Target Wallet and Main Wallet balances before saving",
    description:
      "Test the 3 quick wallet actions (Spend, Top-Up, and Move between wallets). Before saving, the Balance Impact Simulation box compares before-and-after balances on both the Sub-Wallet and Main Wallet.",
  },
  {
    id: "analytics",
    title: "Calendar & Cashflow Filter",
    tagline: "Interactive monthly calendar with per-wallet transaction filtering",
    description:
      "Track your Positive Cashflow ratio, inspect the monthly calendar with green (income) and red (expense) date markers, and filter transactions across All Wallets, Dompet Jajan, or Dompet Transportation.",
  },
];

export function FeaturesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(25);
  const [forceStackMode, setForceStackMode] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const pinAreaRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const specCardRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const activeTabRef = useRef(0);
  const reducedMotion = useReducedMotion();
  const { locale } = useLanguage();
  const copy = COPY_BY_LOCALE[locale].features;

  const featuresData = locale === "id" ? FEATURES_LIST : FEATURES_EN;
  const proofs = locale === "id" ? ENGINEERING_PROOFS_ID : ENGINEERING_PROOFS_EN;
  const isStackMode = reducedMotion || forceStackMode;

  // Animate workbench panel transition whenever activeTab changes (#12, #13)
  useGSAP(
    () => {
      if (reducedMotion) return;
      if (stageRef.current) {
        gsap.fromTo(
          stageRef.current,
          { y: 14, opacity: 0.25 },
          { y: 0, opacity: 1, duration: 0.38, ease: "power3.out", clearProps: "transform,opacity" }
        );
      }
      if (specCardRef.current) {
        gsap.fromTo(
          specCardRef.current,
          { x: -10, opacity: 0.35 },
          { x: 0, opacity: 1, duration: 0.32, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    },
    { dependencies: [activeTab, reducedMotion] }
  );

  // Scroll-linked progress bar & entrance animation without trapping page scroll (#13)
  useGSAP(
    () => {
      if (isStackMode) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!pinAreaRef.current) return;

        const st = ScrollTrigger.create({
          trigger: pinAreaRef.current,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 0.35,
          onUpdate: (self) => {
            setScrollProgress(Math.max(25, Math.round(self.progress * 100)));
          },
        });

        stRef.current = st;

        return () => {
          st.kill();
          stRef.current = null;
        };
      });
    },
    { scope: rootRef, dependencies: [isStackMode] }
  );

  const selectStep = (idx: number) => {
    activeTabRef.current = idx;
    setActiveTab(idx);
    setScrollProgress(Math.round(((idx + 1) / FEATURES_LIST.length) * 100));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectStep(Math.min(FEATURES_LIST.length - 1, activeTab + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectStep(Math.max(0, activeTab - 1));
    }
  };

  return (
    <section
      id="features"
      ref={rootRef}
      aria-labelledby="features-heading"
      className="relative py-20 sm:py-28 border-b border-zinc-800"
    >
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
        {/* Workbench Ledger Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 mb-10 border-b border-zinc-800">
          <div className="max-w-2xl">
            <div className="text-xs font-mono text-[#38BDF8] mb-3">
              {copy.indexCode}
            </div>
            <h2
              id="features-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight mb-3"
            >
              {copy.title}
            </h2>
            <p className="text-base text-zinc-300 leading-relaxed max-w-[62ch]">
              {copy.subtitle}
            </p>
          </div>

          {/* Mode Toggle for Pinned Walkthrough vs Full Vertical List */}
          {!reducedMotion && (
            <div className="hidden lg:flex items-center gap-3 text-xs font-mono">
              <button
                type="button"
                onClick={() => setForceStackMode((prev) => !prev)}
                className="min-h-11 px-3.5 rounded-lg bg-zinc-900 border border-zinc-800 inline-flex items-center gap-2 text-zinc-200 hover:text-white hover:border-[#38BDF8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                {isStackMode ? (
                  <>
                    <Layers className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>
                      {locale === "id"
                        ? "Mode Fokus Interaktif"
                        : "Interactive Focus Mode"}
                    </span>
                  </>
                ) : (
                  <>
                    <LayoutList className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                    <span>
                      {locale === "id"
                        ? "Tampilkan Semua Sekaligus"
                        : "Show All Stacked"}
                    </span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Single Unified Interactive Workbench (No duplicate hidden DOM instances, #25) */}
        {!isStackMode ? (
          <div ref={pinAreaRef}>
            {/* Scrubbed Step Progress Rail */}
            <div className="mb-6">
              <div className="w-full h-1 bg-zinc-900 rounded-xs overflow-hidden">
                <div
                  className="h-full bg-[#38BDF8] transition-all duration-150"
                  style={{
                    width: `${Math.max(
                      ((activeTab + 1) / FEATURES_LIST.length) * 100,
                      scrollProgress
                    )}%`,
                  }}
                />
              </div>
            </div>

            {/* Step Tabs & Keyboard Controls with visible focus ring (#7) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8">
              <div
                role="tablist"
                aria-label={
                  locale === "id" ? "Pilih Instrumen Fitur" : "Select Feature Instrument"
                }
                onKeyDown={handleKeyDown}
                className="flex items-center gap-1.5 p-1 rounded-lg bg-zinc-900 border border-zinc-800 overflow-x-auto"
              >
                {featuresData.map((feat, idx) => {
                  const Icon = ICONS[idx];
                  const isActive = activeTab === idx;
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`feature-panel-${idx}`}
                      id={`feature-tab-${idx}`}
                      onClick={() => selectStep(idx)}
                      className={cn(
                        "min-h-11 flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono transition-colors whitespace-nowrap cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]",
                        isActive
                          ? "bg-zinc-950 text-white border border-[#38BDF8] font-semibold"
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 border border-transparent"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-4 h-4",
                          isActive ? "text-[#38BDF8]" : "text-zinc-500"
                        )}
                        aria-hidden="true"
                      />
                      <span>
                        0{idx + 1}. {feat.title.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-end gap-1.5">
                <button
                  type="button"
                  disabled={activeTab === 0}
                  onClick={() => selectStep(Math.max(0, activeTab - 1))}
                  aria-label={locale === "id" ? "Fitur Sebelumnya" : "Previous Feature"}
                  className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white disabled:opacity-40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-mono text-zinc-300 px-2 tabular-nums">
                  0{activeTab + 1} / 0{featuresData.length}
                </span>
                <button
                  type="button"
                  disabled={activeTab === featuresData.length - 1}
                  onClick={() =>
                    selectStep(Math.min(featuresData.length - 1, activeTab + 1))
                  }
                  aria-label={locale === "id" ? "Fitur Selanjutnya" : "Next Feature"}
                  className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white disabled:opacity-40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Active Feature Detail & Persistent Interactive Simulators (#13, #19) */}
            <div
              role="tabpanel"
              id={`feature-panel-${activeTab}`}
              aria-labelledby={`feature-tab-${activeTab}`}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left: Clean Editorial Specification without box-in-box nesting (#19) */}
              <div
                ref={specCardRef}
                className="lg:col-span-5 flex flex-col justify-between border-l-2 border-[#38BDF8] pl-5 py-1 space-y-5"
              >
                <div>
                  <div className="text-xs font-mono text-[#38BDF8] mb-2">
                    0{activeTab + 1} / {featuresData[activeTab].tagline}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">
                    {featuresData[activeTab].title}
                  </h3>

                  <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                    {featuresData[activeTab].description}
                  </p>

                  <div className="pt-4 border-t border-zinc-800">
                    <span className="text-xs font-mono text-[#10B981] block mb-1 font-semibold">
                      {locale === "id" ? "Cara Kerja di Aplikasi:" : "How It Works in the App:"}
                    </span>
                    <p className="text-xs font-mono text-zinc-300 leading-relaxed">
                      {proofs[activeTab]}
                    </p>
                  </div>
                </div>

                {/* Quick Step Ledger Index */}
                <div className="pt-4 border-t border-zinc-800 space-y-1">
                  {featuresData.map((feat, i) => (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => selectStep(i)}
                      className={cn(
                        "w-full min-h-11 text-left px-3 py-2 rounded-lg text-xs font-mono transition-colors flex items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]",
                        activeTab === i
                          ? "bg-zinc-900 text-[#38BDF8] font-semibold"
                          : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/50"
                      )}
                    >
                      <span>
                        0{i + 1}. {feat.title}
                      </span>
                      <span className="text-[11px] tabular-nums">
                        {activeTab === i ? "AKTIF" : `0${i + 1}`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: Persistent Mounted Simulators (preserves state across tab switches, #13) */}
              <div ref={stageRef} className="lg:col-span-7">
                <div className={activeTab === 0 ? "block" : "hidden"}>
                  <EnvelopeDemo />
                </div>
                <div className={activeTab === 1 ? "block" : "hidden"}>
                  <PacingDemo />
                </div>
                <div className={activeTab === 2 ? "block" : "hidden"}>
                  <TransferDemo />
                </div>
                <div className={activeTab === 3 ? "block" : "hidden"}>
                  <AnalyticsDemo />
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Vertical Stack Mode (Reduced Motion or User-Toggled Stack View) */
          <div className="space-y-10">
            {featuresData.map((feat, idx) => {
              const Icon = ICONS[idx];
              return (
                <div
                  key={feat.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-8 first:pt-0 border-t first:border-t-0 border-zinc-800"
                >
                  <div className="lg:col-span-5 space-y-3 border-l-2 border-[#38BDF8] pl-5">
                    <div className="inline-flex items-center gap-2 text-xs font-mono text-[#38BDF8]">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                      <span>0{idx + 1}</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      {feat.title}
                    </h3>
                    <p className="text-xs font-mono text-zinc-400">{feat.tagline}</p>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {feat.description}
                    </p>
                    <p className="text-xs font-mono text-[#10B981] pt-2 border-t border-zinc-800">
                      {proofs[idx]}
                    </p>
                  </div>
                  <div className="lg:col-span-7">
                    {idx === 0 && <EnvelopeDemo />}
                    {idx === 1 && <PacingDemo />}
                    {idx === 2 && <TransferDemo />}
                    {idx === 3 && <AnalyticsDemo />}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

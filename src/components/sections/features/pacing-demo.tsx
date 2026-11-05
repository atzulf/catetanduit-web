"use client";

import React, { useEffect, useRef, useState } from "react";
import { formatRupiah } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Calendar, Gauge } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useLanguage } from "@/components/providers/language-provider";

export function PacingDemo() {
  const [budgetLeft, setBudgetLeft] = useState<number>(250000);
  const [daysLeft, setDaysLeft] = useState<number>(5);
  const { locale } = useLanguage();

  const dailyQuota =
    budgetLeft <= 0 ? 0 : Math.round(budgetLeft / Math.max(1, daysLeft));

  const quotaNumRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef({ val: dailyQuota });

  // GSAP Smooth rolling number interpolation on daily quota changes
  useEffect(() => {
    gsap.to(counterRef.current, {
      val: dailyQuota,
      duration: 0.35,
      ease: "power2.out",
      onUpdate: () => {
        if (quotaNumRef.current) {
          quotaNumRef.current.textContent = formatRupiah(
            Math.round(counterRef.current.val)
          );
        }
      },
    });
  }, [dailyQuota]);

  let pacingStatus: {
    label: string;
    variant: "income" | "warning" | "expense";
    desc: string;
  } = {
    label: locale === "id" ? "RITME AMAN" : "SAFE PACE",
    variant: "income",
    desc:
      locale === "id"
        ? `Otomatis Plafon • Sisa ${daysLeft} hari di bulan ini. Kuota harian masih longgar.`
        : `Auto Ceiling • ${daysLeft} days remaining this month. Safe daily spending pace.`,
  };

  if (budgetLeft <= 0) {
    pacingStatus = {
      label: locale === "id" ? "PLAFON LEWAT" : "OVER CEILING",
      variant: "expense",
      desc:
        locale === "id"
          ? `Otomatis Plafon • Sisa ${daysLeft} hari di bulan ini. Plafon anggaran telah terlampaui.`
          : `Auto Ceiling • ${daysLeft} days remaining this month. Budget ceiling has been exceeded.`,
    };
  } else if (dailyQuota < 45000) {
    pacingStatus = {
      label: locale === "id" ? "KONTROL KETAT" : "TIGHT CONTROL",
      variant: "warning",
      desc:
        locale === "id"
          ? `Otomatis Plafon • Sisa ${daysLeft} hari di bulan ini. Batasi belanja harian agar plafon cukup.`
          : `Auto Ceiling • ${daysLeft} days remaining this month. Limit daily spending to preserve quota.`,
    };
  }

  return (
    <div className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-zinc-800">
          <div>
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <span>
                {locale === "id"
                  ? "Widget Pacing Belanja Harian"
                  : "Daily Spending Pacing Widget"}
              </span>
              <Badge variant="brand" size="sm">
                {locale === "id" ? "OTOMATIS PLAFON" : "AUTO CEILING"}
              </Badge>
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              {locale === "id"
                ? "Geser sisa plafon anggaran dan sisa hari di bulan ini untuk menguji batas aman harian."
                : "Slide remaining budget ceiling and calendar days to test safe daily spending limits."}
            </p>
          </div>
          <Badge variant={pacingStatus.variant} size="sm">
            {pacingStatus.label}
          </Badge>
        </div>

        {/* Live Readout Box */}
        <div
          role="status"
          aria-atomic="true"
          className="p-5 rounded-lg bg-zinc-950 border border-zinc-800 mb-6 text-center"
        >
          <p className="text-xs font-mono uppercase text-zinc-400 mb-1 flex items-center justify-center gap-1.5">
            <Gauge className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
            <span>
              {locale === "id"
                ? "REKOMENDASI PACING BELANJA HARIAN"
                : "RECOMMENDED DAILY SPENDING LIMIT"}
            </span>
          </p>
          <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tabular-nums tracking-tight my-2">
            <span ref={quotaNumRef}>{formatRupiah(dailyQuota)}</span>
            <span className="text-sm sm:text-base font-normal text-zinc-400">
              {locale === "id" ? "/hari" : "/day"}
            </span>
          </div>
          <p className="text-xs text-zinc-300 font-mono">{pacingStatus.desc}</p>
        </div>

        {/* Interactive Sliders with Explicit Labels */}
        <div className="space-y-5">
          <div>
            <div className="flex justify-between items-center text-xs font-mono mb-2">
              <label htmlFor="pacing-budget-input" className="text-zinc-200 font-medium">
                {locale === "id"
                  ? "Sisa Plafon Anggaran Bulan Ini"
                  : "Remaining Monthly Budget Ceiling"}
              </label>
              <span className="text-white font-bold tabular-nums bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                {formatRupiah(budgetLeft)}
              </span>
            </div>
            <input
              id="pacing-budget-input"
              type="range"
              min={0}
              max={2500000}
              step={50000}
              value={budgetLeft}
              onChange={(e) => setBudgetLeft(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#38BDF8]"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-1 tabular-nums">
              <span>{locale === "id" ? "Rp 0 (Plafon Lewat)" : "Rp 0 (Over Ceiling)"}</span>
              <span>Rp 1.250.000</span>
              <span>Rp 2.500.000</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center text-xs font-mono mb-2">
              <label
                htmlFor="pacing-days-input"
                className="text-zinc-200 font-medium flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
                <span>
                  {locale === "id" ? "Sisa Hari di Bulan Ini" : "Remaining Days This Month"}
                </span>
              </label>
              <span className="text-white font-bold tabular-nums bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                {daysLeft} {locale === "id" ? "Hari" : "Days"}
              </span>
            </div>
            <input
              id="pacing-days-input"
              type="range"
              min={1}
              max={30}
              step={1}
              value={daysLeft}
              onChange={(e) => setDaysLeft(Number(e.target.value))}
              className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-[#10B981]"
            />
            <div className="flex justify-between text-[10px] font-mono text-zinc-500 mt-1 tabular-nums">
              <span>{locale === "id" ? "1 Hari (Akhir Bulan)" : "1 Day (Month End)"}</span>
              <span>{locale === "id" ? "15 Hari (Tengah Bulan)" : "15 Days (Mid Month)"}</span>
              <span>{locale === "id" ? "30 Hari (Awal Bulan)" : "30 Days (Start Month)"}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-400 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[#38BDF8] mr-2">
            {locale === "id" ? "RUMUS:" : "FORMULA:"}
          </span>
          <code className="text-zinc-200">
            {locale === "id"
              ? "PacingHarian = SisaPlafon / SisaHariBulanIni"
              : "DailyPacing = RemainingCeiling / DaysLeftInMonth"}
          </code>
        </div>
        <span className="text-[#10B981]">
          {locale === "id" ? "OTOMATIS PLAFON" : "AUTO CEILING"}
        </span>
      </div>
    </div>
  );
}

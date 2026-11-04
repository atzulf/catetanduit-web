"use client";

import React, { useState } from "react";
import { formatRupiah } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Calendar, Gauge } from "lucide-react";

export function PacingDemo() {
  const [budgetLeft, setBudgetLeft] = useState<number>(250000);
  const [daysLeft, setDaysLeft] = useState<number>(5);

  const dailyQuota =
    budgetLeft <= 0 ? 0 : Math.round(budgetLeft / Math.max(1, daysLeft));

  let pacingStatus: {
    label: string;
    variant: "income" | "warning" | "expense";
    desc: string;
  } = {
    label: "RITME AMAN",
    variant: "income",
    desc: `Otomatis Plafon • Sisa ${daysLeft} hari di bulan ini. Kuota harian masih longgar.`,
  };

  if (budgetLeft <= 0) {
    pacingStatus = {
      label: "PLAFON LEWAT",
      variant: "expense",
      desc: `Otomatis Plafon • Sisa ${daysLeft} hari di bulan ini. Plafon anggaran telah terlampaui.`,
    };
  } else if (dailyQuota < 45000) {
    pacingStatus = {
      label: "KONTROL KETAT",
      variant: "warning",
      desc: `Otomatis Plafon • Sisa ${daysLeft} hari di bulan ini. Batasi belanja harian agar plafon cukup.`,
    };
  }

  return (
    <div className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-zinc-800">
          <div>
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <span>Widget Pacing Belanja Harian</span>
              <Badge variant="brand" size="sm">
                OTOMATIS PLAFON
              </Badge>
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Geser sisa plafon anggaran dan sisa hari di bulan ini untuk menguji batas aman harian.
            </p>
          </div>
          <Badge variant={pacingStatus.variant} size="sm">
            {pacingStatus.label}
          </Badge>
        </div>

        {/* Live Readout Box matching public/a.jpg Pacing Belanja Harian card */}
        <div
          role="status"
          aria-atomic="true"
          className="p-5 rounded-lg bg-zinc-950 border border-zinc-800 mb-6 text-center"
        >
          <p className="text-xs font-mono uppercase text-zinc-400 mb-1 flex items-center justify-center gap-1.5">
            <Gauge className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
            <span>REKOMENDASI PACING BELANJA HARIAN</span>
          </p>
          <div className="text-3xl sm:text-4xl font-extrabold text-white font-mono tabular-nums tracking-tight my-2">
            {formatRupiah(dailyQuota)}
            <span className="text-sm sm:text-base font-normal text-zinc-400">/hari</span>
          </div>
          <p className="text-xs text-zinc-300 font-mono">{pacingStatus.desc}</p>
        </div>

        {/* Interactive Sliders with Explicit Labels */}
        <div className="space-y-5">
          <div>
            <div className="flex justify-between items-center text-xs font-mono mb-2">
              <label htmlFor="pacing-budget-input" className="text-zinc-200 font-medium">
                Sisa Plafon Anggaran Bulan Ini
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
              <span>Rp 0 (Plafon Lewat)</span>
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
                <span>Sisa Hari di Bulan Ini</span>
              </label>
              <span className="text-white font-bold tabular-nums bg-zinc-950 px-2.5 py-1 rounded border border-zinc-800">
                {daysLeft} Hari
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
              <span>1 Hari (Akhir Bulan)</span>
              <span>15 Hari (Tengah Bulan)</span>
              <span>30 Hari (Awal Bulan)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-400 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[#38BDF8] mr-2">RUMUS:</span>
          <code className="text-zinc-200">PacingHarian = SisaPlafon / SisaHariBulanIni</code>
        </div>
        <span className="text-[#10B981]">OTOMATIS PLAFON</span>
      </div>
    </div>
  );
}

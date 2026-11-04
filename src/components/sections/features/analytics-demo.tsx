"use client";

import React, { useState } from "react";
import { formatRupiah } from "@/lib/utils";
import { Calendar, CheckCircle2, Wallet } from "lucide-react";

type WalletFilter = "ALL" | "JAJAN" | "TRANSPORT";

interface CalendarTx {
  id: string;
  date: number;
  title: string;
  wallet: string;
  walletKey: "JAJAN" | "TRANSPORT";
  amount: number;
  type: "INCOME" | "EXPENSE";
}

const SAMPLE_TRANSACTIONS: CalendarTx[] = [
  {
    id: "t-29",
    date: 29,
    title: "Gaji & Pemasukan Bulanan",
    wallet: "Dompet Utama",
    walletKey: "JAJAN",
    amount: 11550000,
    type: "INCOME",
  },
  {
    id: "t-26",
    date: 26,
    title: "Servis & Operasional Kendaraan",
    wallet: "Dompet Transportation",
    walletKey: "TRANSPORT",
    amount: 7010000,
    type: "EXPENSE",
  },
  {
    id: "t-06",
    date: 6,
    title: "Kopi & Camilan Sore",
    wallet: "Dompet Jajan",
    walletKey: "JAJAN",
    amount: 30000,
    type: "EXPENSE",
  },
  {
    id: "t-05",
    date: 5,
    title: "Makan Siang Kantin",
    wallet: "Dompet Jajan",
    walletKey: "JAJAN",
    amount: 20000,
    type: "EXPENSE",
  },
];

const ACTIVE_CALENDAR_DAYS: Array<{
  day: number;
  type?: "INCOME" | "EXPENSE" | "BOTH";
}> = [
  { day: 1 },
  { day: 2 },
  { day: 3 },
  { day: 4 },
  { day: 5, type: "EXPENSE" },
  { day: 6, type: "EXPENSE" },
  { day: 7 },
  { day: 23 },
  { day: 24 },
  { day: 25 },
  { day: 26, type: "EXPENSE" },
  { day: 27 },
  { day: 28 },
  { day: 29, type: "INCOME" },
];

export function AnalyticsDemo() {
  const [selectedWallet, setSelectedWallet] = useState<WalletFilter>("ALL");

  const filteredTx =
    selectedWallet === "ALL"
      ? SAMPLE_TRANSACTIONS
      : SAMPLE_TRANSACTIONS.filter((t) => t.walletKey === selectedWallet);

  const totalIncome = 11550000;
  const totalExpense =
    selectedWallet === "ALL"
      ? 7060000
      : selectedWallet === "JAJAN"
      ? 50000
      : 7010000;
  const netCashflow = totalIncome - totalExpense;
  const positiveRatio = Math.round((netCashflow / totalIncome) * 100);

  return (
    <div className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-4 border-b border-zinc-800">
          <div>
            <h4 className="text-base font-bold text-white">
              Kalender Transaksi & Filter Multi-Dompet
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Saring transaksi per Dompet Kecil dan pantau tanggal aktif di kalender bulanan.
            </p>
          </div>

          {/* Wallet Filter Pills matching public/b.jpg (min 8px gap-2 touch spacing) */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { key: "ALL" as const, label: "Semua Dompet" },
              { key: "JAJAN" as const, label: "Dompet Jajan" },
              { key: "TRANSPORT" as const, label: "Dompet Transportation" },
            ].map((pill) => (
              <button
                key={pill.key}
                type="button"
                onClick={() => setSelectedWallet(pill.key)}
                className={`min-h-11 px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors cursor-pointer ${
                  selectedWallet === pill.key
                    ? "bg-[#38BDF8] text-zinc-950 border-[#38BDF8] font-bold"
                    : "bg-zinc-950 border-zinc-800 text-zinc-300 hover:text-white"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary Metrics matching public/a.jpg & public/b.jpg */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5 font-mono tabular-nums">
          <div className="p-3.5 bg-zinc-950 rounded-lg border border-zinc-800">
            <span className="text-[10px] text-zinc-400 block uppercase">PEMASUKAN</span>
            <span className="text-base font-bold text-[#10B981]">
              {formatRupiah(totalIncome)}
            </span>
          </div>

          <div className="p-3.5 bg-zinc-950 rounded-lg border border-zinc-800">
            <span className="text-[10px] text-zinc-400 block uppercase">PENGELUARAN</span>
            <span className="text-base font-bold text-[#F43F5E]">
              {formatRupiah(totalExpense)}
            </span>
          </div>

          <div className="p-3.5 bg-zinc-950 rounded-lg border border-zinc-800">
            <span className="text-[10px] text-zinc-400 block uppercase">
              ARUS KEUANGAN POSITIF
            </span>
            <span className="text-base font-extrabold text-[#38BDF8]">
              +{positiveRatio}% ({formatRupiah(netCashflow)})
            </span>
          </div>
        </div>

        {/* Monthly Calendar Strip with Green/Red Active Date Markers (matching public/b.jpg) */}
        <div className="mb-5 p-4 rounded-lg bg-zinc-950 border border-zinc-800">
          <div className="flex justify-between items-center text-xs font-mono text-zinc-400 mb-3">
            <span className="flex items-center gap-1.5 text-zinc-200 font-semibold">
              <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>KALENDER TRANSAKSI OKTOBER</span>
            </span>
            <div className="flex items-center gap-3 text-[11px]">
              <span className="inline-flex items-center gap-1 text-[#10B981]">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                Pemasukan
              </span>
              <span className="inline-flex items-center gap-1 text-[#F43F5E]">
                <span className="w-2 h-2 rounded-full bg-[#F43F5E]" />
                Pengeluaran
              </span>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center font-mono text-xs tabular-nums">
            {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((d) => (
              <span key={d} className="text-[10px] text-zinc-500 pb-1">
                {d}
              </span>
            ))}
            {ACTIVE_CALENDAR_DAYS.map((item) => {
              let badgeClass = "bg-zinc-900 text-zinc-400 border-zinc-800";
              if (item.type === "INCOME") {
                badgeClass =
                  "bg-[#10B981]/20 text-[#10B981] border-[#10B981] font-bold";
              } else if (item.type === "EXPENSE") {
                badgeClass =
                  "bg-[#F43F5E]/20 text-[#F43F5E] border-[#F43F5E] font-bold";
              }
              return (
                <div
                  key={item.day}
                  className={`py-2 rounded-lg border ${badgeClass}`}
                >
                  {item.day}
                </div>
              );
            })}
          </div>
        </div>

        {/* Filtered Transactions List */}
        <div className="space-y-2 font-mono text-xs tabular-nums">
          {filteredTx.map((tx) => (
            <div
              key={tx.id}
              className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2 py-1 rounded bg-zinc-900 border border-zinc-800 text-[10px] text-zinc-300 shrink-0">
                  {tx.date} Okt
                </span>
                <div className="min-w-0">
                  <p className="text-zinc-100 font-semibold truncate">{tx.title}</p>
                  <p className="text-[10px] text-zinc-400 flex items-center gap-1">
                    <Wallet className="w-3 h-3 text-[#38BDF8]" aria-hidden="true" />
                    <span>{tx.wallet}</span>
                  </p>
                </div>
              </div>
              <span
                className={`font-bold shrink-0 ${
                  tx.type === "INCOME" ? "text-[#10B981]" : "text-[#F43F5E]"
                }`}
              >
                {tx.type === "INCOME" ? "+" : "-"}
                {formatRupiah(tx.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[#10B981] flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Arus Keuangan Positif 39% dari pemasukan (+Rp 4.490.000).</span>
        </span>
        <span className="text-zinc-400">FILTER DOMPET AKTIF</span>
      </div>
    </div>
  );
}

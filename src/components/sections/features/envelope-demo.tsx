"use client";

import React, { useState } from "react";
import { RotateCcw, AlertTriangle, CheckCircle2, AlertOctagon, Inbox, Link2 } from "lucide-react";
import { formatRupiah } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

interface DemoEnvelope {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  mode: "PLAFON" | "BEBAS";
}

const INITIAL_MAIN_BALANCE = 4490000;

const INITIAL_DEMO: DemoEnvelope[] = [
  { id: "jajan", name: "Dompet Jajan", allocated: 250000, spent: 50000, mode: "PLAFON" },
  { id: "transport", name: "Dompet Transportation", allocated: 500000, spent: 420000, mode: "PLAFON" },
  { id: "bonus", name: "Dompet Bonus", allocated: 8500000, spent: 0, mode: "BEBAS" },
];

export function EnvelopeDemo() {
  const [envelopes, setEnvelopes] = useState<DemoEnvelope[]>(INITIAL_DEMO);
  const { locale } = useLanguage();

  const extraSpent = envelopes.reduce((acc, env, i) => {
    const initialSpent = INITIAL_DEMO[i]?.spent ?? 0;
    return acc + (env.spent - initialSpent);
  }, 0);

  const mainWalletBalance = Math.max(0, INITIAL_MAIN_BALANCE - extraSpent);
  const totalAllocatedPlafon = envelopes
    .filter((e) => e.mode === "PLAFON")
    .reduce((acc, e) => acc + Math.max(0, e.allocated - e.spent), 0);
  const freeCash = Math.max(0, mainWalletBalance - totalAllocatedPlafon);

  const addExpense = (id: string, amount: number) => {
    setEnvelopes((prev) =>
      prev.map((env) =>
        env.id === id ? { ...env, spent: Math.max(0, env.spent + amount) } : env
      )
    );
  };

  const resetAll = () => {
    setEnvelopes(INITIAL_DEMO);
  };

  const clearEnvelopes = () => {
    setEnvelopes([]);
  };

  return (
    <div className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-zinc-800">
          <div>
            <h4 className="text-base font-bold text-white">
              {locale === "id"
                ? "Simulator Dompet Kecil Terhubung"
                : "Connected Sub-Wallet Simulator"}
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              {locale === "id"
                ? "Tiap transaksi di Dompet Kecil otomatis memotong saldo Dompet Utama."
                : "Every transaction in a Sub-Wallet automatically deducts from the Main Wallet."}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={envelopes.length === 0 ? resetAll : clearEnvelopes}
              className="min-h-11 px-3 rounded-lg border border-zinc-800 bg-zinc-950 text-xs font-mono text-zinc-300 hover:text-white hover:border-zinc-700 transition-colors cursor-pointer"
            >
              {locale === "id"
                ? envelopes.length === 0
                  ? "Pulihkan Sampel"
                  : "Uji Status Kosong"
                : envelopes.length === 0
                ? "Restore Samples"
                : "Test Empty State"}
            </button>
            <button
              type="button"
              onClick={resetAll}
              className="min-h-11 px-3 flex items-center gap-1.5 text-xs font-mono text-zinc-300 hover:text-white rounded-lg bg-zinc-950 border border-zinc-800 hover:border-zinc-700 transition-colors cursor-pointer"
              title={locale === "id" ? "Reset Simulator" : "Reset Simulator"}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Arus Alokasi Saldo Kas Bar with Contextual Live Status */}
        <div
          role="status"
          aria-atomic="true"
          className="grid grid-cols-3 gap-2 mb-4 p-3 rounded-lg bg-zinc-950 border border-zinc-800 font-mono tabular-nums text-xs"
        >
          <div>
            <span className="text-[10px] text-zinc-400 block">
              {locale === "id" ? "DOMPET UTAMA" : "MAIN WALLET"}
            </span>
            <span className="font-bold text-white">{formatRupiah(mainWalletBalance)}</span>
          </div>
          <div className="border-l border-zinc-800 pl-2.5">
            <span className="text-[10px] text-zinc-400 block">
              {locale === "id" ? "TERALOKASI (PLAFON)" : "ALLOCATED (CEILING)"}
            </span>
            <span className="font-bold text-[#38BDF8]">
              {formatRupiah(totalAllocatedPlafon)}
            </span>
          </div>
          <div className="border-l border-zinc-800 pl-2.5">
            <span className="text-[10px] text-zinc-400 block">
              {locale === "id" ? "KAS BEBAS" : "FREE CASH"}
            </span>
            <span className="font-bold text-[#10B981]">{formatRupiah(freeCash)}</span>
          </div>
        </div>

        {/* Empty State */}
        {envelopes.length === 0 ? (
          <div className="py-12 px-4 rounded-lg bg-zinc-950 border border-zinc-800 text-center space-y-3">
            <Inbox className="w-8 h-8 text-zinc-500 mx-auto" aria-hidden="true" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-zinc-200">
                {locale === "id"
                  ? "Belum Ada Dompet Kecil Kategori"
                  : "No Sub-Wallets Configured"}
              </p>
              <p className="text-xs font-mono text-zinc-400 max-w-md mx-auto">
                {locale === "id"
                  ? `Seluruh saldo Dompet Utama (${formatRupiah(
                      mainWalletBalance
                    )}) saat ini berstatus Kas Bebas. Buat pos Dompet Kecil baru atau muat ulang sampel.`
                  : `The entire Main Wallet balance (${formatRupiah(
                      mainWalletBalance
                    )}) is currently unallocated Free Cash. Add a new sub-wallet or reload sample data.`}
              </p>
            </div>
            <Button type="button" variant="primary" size="sm" onClick={resetAll}>
              {locale === "id"
                ? "Muat Sampel Dompet Kecil"
                : "Load Sub-Wallet Samples"}
            </Button>
          </div>
        ) : (
          <div className="space-y-3.5">
            {envelopes.map((env) => {
              const percentage = Math.round((env.spent / env.allocated) * 100);
              const remaining = env.allocated - env.spent;

              let statusVariant: "income" | "warning" | "expense" | "brand" = "income";
              let statusLabel = locale === "id" ? "AMAN" : "SAFE";
              let statusIcon = CheckCircle2;
              let barColor = "bg-[#10B981]";
              let borderColor = "border-zinc-800";

              if (env.mode === "BEBAS") {
                statusVariant = "brand";
                statusLabel = locale === "id" ? "PLAFON: BEBAS" : "CEILING: FREE";
                barColor = "bg-[#38BDF8]";
              } else if (percentage >= 100) {
                statusVariant = "expense";
                statusLabel = locale === "id" ? "MELEBIHI PLAFON" : "OVER CEILING";
                statusIcon = AlertOctagon;
                barColor = "bg-[#F43F5E]";
                borderColor = "border-[#F43F5E]/50";
              } else if (percentage >= 75) {
                statusVariant = "warning";
                statusLabel = locale === "id" ? "MENDEKATI PLAFON" : "NEAR CEILING";
                statusIcon = AlertTriangle;
                barColor = "bg-[#F59E0B]";
                borderColor = "border-[#F59E0B]/50";
              }

              const StatusIcon = statusIcon;

              return (
                <div
                  key={env.id}
                  className={`p-4 rounded-lg bg-zinc-950 border ${borderColor} transition-colors`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-zinc-100">
                        {env.name}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#10B981] bg-[#10B981]/10 px-1.5 py-0.5 rounded">
                        <Link2 className="w-2.5 h-2.5" aria-hidden="true" />
                        {locale === "id" ? "Terhubung" : "Connected"}
                      </span>
                    </div>
                    <Badge variant={statusVariant} size="sm" className="gap-1">
                      <StatusIcon className="w-3 h-3" aria-hidden="true" />
                      <span>
                        {env.mode === "BEBAS"
                          ? statusLabel
                          : `${statusLabel} (${percentage}%)`}
                      </span>
                    </Badge>
                  </div>

                  {/* Progress bar */}
                  <div className="relative w-full bg-zinc-800 h-2 rounded-xs overflow-hidden mb-2.5">
                    <div
                      className={`${barColor} h-full transition-all duration-200 ease-out`}
                      style={{
                        width: `${
                          env.mode === "BEBAS"
                            ? Math.min(100, Math.max(8, percentage))
                            : Math.min(100, percentage)
                        }%`,
                      }}
                    />
                  </div>

                  {/* Formula Quota Flow & Action Buttons */}
                  <div className="flex flex-wrap items-center justify-between text-xs font-mono gap-2">
                    <div className="flex flex-wrap items-center gap-2 tabular-nums">
                      <span className="text-zinc-400">
                        {env.mode === "BEBAS"
                          ? locale === "id"
                            ? "Saldo Dompet:"
                            : "Balance:"
                          : locale === "id"
                          ? "Plafon:"
                          : "Ceiling:"}{" "}
                        <span className="text-zinc-200 font-semibold">
                          {formatRupiah(env.allocated)}
                        </span>
                      </span>
                      <span className="text-zinc-600">-</span>
                      <span className="text-zinc-400">
                        {locale === "id" ? "Belanja:" : "Spent:"}{" "}
                        <span className="text-zinc-100 font-semibold">
                          {formatRupiah(env.spent)}
                        </span>
                      </span>
                      <span className="text-zinc-600">=</span>
                      <span className="text-zinc-400">
                        {locale === "id" ? "Sisa:" : "Remaining:"}{" "}
                        <span
                          className={
                            remaining < 0
                              ? "text-[#F43F5E] font-bold"
                              : "text-[#10B981] font-semibold"
                          }
                        >
                          {formatRupiah(remaining)}
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => addExpense(env.id, 50000)}
                        className="min-h-11 px-3 bg-zinc-900 hover:bg-zinc-800 active:scale-[0.98] text-zinc-200 rounded-lg text-xs font-mono border border-zinc-800 transition-all cursor-pointer"
                      >
                        {locale === "id" ? "+Belanja 50rb" : "+Spend 50k"}
                      </button>
                      <button
                        type="button"
                        onClick={() => addExpense(env.id, 150000)}
                        className="min-h-11 px-3 bg-zinc-900 hover:bg-zinc-800 active:scale-[0.98] text-zinc-200 rounded-lg text-xs font-mono border border-zinc-800 transition-all cursor-pointer"
                      >
                        {locale === "id" ? "+150rb" : "+150k"}
                      </button>
                      <button
                        type="button"
                        onClick={() => addExpense(env.id, -50000)}
                        className="min-h-11 px-2.5 bg-zinc-950 hover:bg-zinc-900 active:scale-[0.98] text-zinc-400 hover:text-zinc-200 rounded-lg text-xs font-mono transition-all cursor-pointer border border-zinc-800"
                        title={locale === "id" ? "Kurangi Belanja 50rb" : "Revert 50k"}
                      >
                        -50k
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-5 p-3 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400 flex flex-wrap items-center justify-between gap-2">
        <span>
          {locale === "id"
            ? "RUMUS KUOTA: Plafon Target - Belanja Bulan Ini = Sisa Kuota"
            : "QUOTA FORMULA: Target Ceiling - Monthly Spending = Remaining Quota"}
        </span>
        <span className="text-[#38BDF8]">
          {locale === "id" ? "SINKRON DOMPET UTAMA" : "MAIN WALLET SYNC"}
        </span>
      </div>
    </div>
  );
}

"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  X,
  Plus,
  ArrowRightLeft,
  Download,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Inbox,
  Undo2,
} from "lucide-react";
import { LedgerMarkIcon } from "@/components/ui/icons";
import { formatRupiah } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface SandboxEnvelope {
  id: string;
  name: string;
  allocated: number;
  spent: number;
}

interface SandboxTx {
  id: string;
  envelopeId: string;
  envelopeName: string;
  amount: number;
  type: "EXPENSE" | "TRANSFER";
  note: string;
  time: string;
}

const DEFAULT_ENVELOPES: SandboxEnvelope[] = [
  { id: "makan", name: "Dompet Jajan", allocated: 250000, spent: 50000 },
  { id: "transport", name: "Dompet Transportation", allocated: 500000, spent: 420000 },
  { id: "hobi", name: "Dompet Bonus", allocated: 1200000, spent: 300000 },
];

export function AppSandboxModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [envelopes, setEnvelopes] = useState<SandboxEnvelope[]>(DEFAULT_ENVELOPES);
  const [transactions, setTransactions] = useState<SandboxTx[]>([
    {
      id: "tx-1",
      envelopeId: "makan",
      envelopeName: "Dompet Jajan",
      amount: 30000,
      type: "EXPENSE",
      note: "Kopi & camilan sore",
      time: "15:20",
    },
    {
      id: "tx-2",
      envelopeId: "transport",
      envelopeName: "Dompet Transportation",
      amount: 50000,
      type: "EXPENSE",
      note: "Isi BBM motor",
      time: "08:15",
    },
  ]);

  const [selectedEnvId, setSelectedEnvId] = useState("makan");
  const [quickAmount, setQuickAmount] = useState(50000);
  const [note, setNote] = useState("");
  const [daysLeft] = useState(14);
  const [transferError, setTransferError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [lastUndoTx, setLastUndoTx] = useState<SandboxTx | null>(null);
  const [isTransferring, setIsTransferring] = useState(false);

  // UI/UX Pro Max: Focus management & Escape route on modal open
  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const totalAllocated = envelopes.reduce((acc, e) => acc + e.allocated, 0);
  const totalSpent = envelopes.reduce((acc, e) => acc + e.spent, 0);
  const totalRemaining = Math.max(0, totalAllocated - totalSpent);
  const dailyQuota = Math.round(totalRemaining / daysLeft);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    setTransferError(null);
    const target = envelopes.find((env) => env.id === selectedEnvId);
    if (!target) return;

    setEnvelopes((prev) =>
      prev.map((env) =>
        env.id === selectedEnvId ? { ...env, spent: env.spent + quickAmount } : env
      )
    );

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    const newTx: SandboxTx = {
      id: `tx-${Date.now()}`,
      envelopeId: target.id,
      envelopeName: target.name,
      amount: quickAmount,
      type: "EXPENSE",
      note: note.trim() || `Belanja ${target.name}`,
      time: timeStr,
    };

    setTransactions((prev) => [newTx, ...prev.slice(0, 7)]);
    setLastUndoTx(newTx);
    setSuccessMsg(`Tersimpan: -${formatRupiah(quickAmount)} pada ${target.name}`);
    setNote("");
  };

  const handleUndoLast = () => {
    if (!lastUndoTx) return;
    if (lastUndoTx.type === "EXPENSE") {
      setEnvelopes((prev) =>
        prev.map((env) =>
          env.id === lastUndoTx.envelopeId
            ? { ...env, spent: Math.max(0, env.spent - lastUndoTx.amount) }
            : env
        )
      );
    }
    setTransactions((prev) => prev.filter((t) => t.id !== lastUndoTx.id));
    setLastUndoTx(null);
    setSuccessMsg("Transaksi terakhir berhasil diurungkan.");
  };

  const handleQuickTransfer = () => {
    setTransferError(null);
    setSuccessMsg(null);
    setIsTransferring(true);

    setTimeout(() => {
      const hobi = envelopes.find((e) => e.id === "hobi");
      if (!hobi || hobi.allocated - hobi.spent < 100000) {
        setTransferError(
          "Peringatan Saldo: Sisa saldo Dompet Bonus kurang dari Rp 100.000 untuk dipindahkan."
        );
        setIsTransferring(false);
        return;
      }

      setEnvelopes((prev) =>
        prev.map((env) => {
          if (env.id === "hobi") return { ...env, allocated: env.allocated - 100000 };
          if (env.id === "makan") return { ...env, allocated: env.allocated + 100000 };
          return env;
        })
      );

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(
        now.getMinutes()
      ).padStart(2, "0")}`;

      setTransactions((prev) => [
        {
          id: `tx-${Date.now()}`,
          envelopeId: "makan",
          envelopeName: "Dompet Bonus -> Dompet Jajan",
          amount: 100000,
          type: "TRANSFER",
          note: "Pindah saldo antar dompet kecil",
          time: timeStr,
        },
        ...prev.slice(0, 7),
      ]);
      setSuccessMsg("Berhasil memindahkan Rp 100.000 dari Dompet Bonus ke Dompet Jajan.");
      setIsTransferring(false);
    }, 240);
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      app: "Catetan Duit Sandbox",
      summary: {
        totalAllocated,
        totalSpent,
        totalRemaining,
        dailyQuota,
      },
      envelopes,
      transactions,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "catetan-duit-sandbox.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setEnvelopes(DEFAULT_ENVELOPES);
    setTransferError(null);
    setSuccessMsg(null);
    setLastUndoTx(null);
    setTransactions([
      {
        id: "tx-reset",
        envelopeId: "makan",
        envelopeName: "Dompet Utama",
        amount: 0,
        type: "TRANSFER",
        note: "Simulasi direset ke kondisi awal",
        time: "09:41",
      },
    ]);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sandbox-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-4 bg-black/85"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-zinc-950 border border-zinc-800 shadow-2xl p-5 sm:p-7">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-5 border-b border-zinc-800 mb-6 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#38BDF8] flex items-center justify-center text-zinc-950 shrink-0">
              <LedgerMarkIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="sandbox-modal-title"
                className="text-lg sm:text-xl font-bold text-white"
              >
                Catetan Duit: Simulasi Langsung Aplikasi
              </h2>
              <p className="text-xs text-zinc-400 font-mono">
                Uji langsung pencatatan transaksi, Pacing Belanja Harian, dan Pindah Saldo antar dompet.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              title="Reset Simulasi"
              aria-label="Reset Simulasi"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup Simulasi"
              className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Pacing & Envelopes (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div
              role="status"
              aria-atomic="true"
              className="p-4 rounded-lg bg-zinc-900 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono tabular-nums"
            >
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#38BDF8] block">
                  PACING BELANJA HARIAN ({daysLeft} HARI TERSISA)
                </span>
                <div className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                  {formatRupiah(dailyQuota)}
                  <span className="text-xs font-normal text-zinc-400"> / hari</span>
                </div>
              </div>
              <div className="text-left sm:text-right">
                <span className="text-[10px] text-zinc-400 block">TOTAL SISA KUOTA</span>
                <span className="text-sm font-bold text-[#10B981]">
                  {formatRupiah(totalRemaining)}
                </span>
              </div>
            </div>

            {/* Envelopes List */}
            <div className="space-y-3">
              {envelopes.map((env) => {
                const pct = Math.round((env.spent / env.allocated) * 100);
                const rem = env.allocated - env.spent;
                let badgeVariant: "income" | "warning" | "expense" = "income";
                let label = "AMAN";
                let barColor = "bg-[#10B981]";
                let Icon = CheckCircle2;

                if (pct >= 100) {
                  badgeVariant = "expense";
                  label = "MELEBIHI PLAFON";
                  barColor = "bg-[#F43F5E]";
                  Icon = AlertOctagon;
                } else if (pct >= 75) {
                  badgeVariant = "warning";
                  label = "MENDEKATI PLAFON";
                  barColor = "bg-[#F59E0B]";
                  Icon = AlertTriangle;
                }

                return (
                  <div
                    key={env.id}
                    className="p-3.5 rounded-lg bg-zinc-900 border border-zinc-800"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-white">{env.name}</span>
                      <Badge variant={badgeVariant} size="sm" className="gap-1">
                        <Icon className="w-3 h-3" aria-hidden="true" />
                        <span>
                          {label} ({pct}%)
                        </span>
                      </Badge>
                    </div>
                    <div className="w-full h-2 bg-zinc-800 rounded-xs overflow-hidden mb-2">
                      <div
                        className={`${barColor} h-full transition-all duration-200`}
                        style={{ width: `${Math.min(100, pct)}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs font-mono tabular-nums text-zinc-400">
                      <span>Belanja: {formatRupiah(env.spent)}</span>
                      <span className={rem < 0 ? "text-[#F43F5E] font-bold" : "text-zinc-200"}>
                        Sisa: {formatRupiah(rem)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Quick Input & Live Ledger (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <form
              onSubmit={handleAddExpense}
              className="p-4 rounded-lg bg-zinc-900 border border-zinc-800 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-white uppercase">
                  Catat Transaksi Dompet
                </span>
                <span className="text-[10px] font-mono text-[#38BDF8]">
                  TERHUBUNG KE INDUK
                </span>
              </div>

              <div>
                <span className="text-[11px] font-mono text-zinc-300 block mb-1.5">
                  Pilih Dompet Kecil Tujuan:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {envelopes.map((env) => (
                    <button
                      key={env.id}
                      type="button"
                      onClick={() => setSelectedEnvId(env.id)}
                      className={`min-h-11 px-2 py-1.5 rounded-lg text-xs font-mono border truncate cursor-pointer transition-colors ${
                        selectedEnvId === env.id
                          ? "bg-[#38BDF8]/20 border-[#38BDF8] text-white font-bold"
                          : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {env.name.replace("Dompet ", "")}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-mono text-zinc-300 block mb-1.5">
                  Nominal Transaksi:
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {[25000, 50000, 125000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setQuickAmount(amt)}
                      className={`min-h-11 px-2 py-1.5 rounded-lg text-xs font-mono tabular-nums border cursor-pointer transition-colors ${
                        quickAmount === amt
                          ? "bg-[#10B981]/20 border-[#10B981] text-[#10B981] font-bold"
                          : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200"
                      }`}
                    >
                      {formatRupiah(amt)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sandbox-note-input"
                  className="text-[11px] font-mono text-zinc-300 block mb-1"
                >
                  Catatan Transaksi (Opsional):
                </label>
                <input
                  id="sandbox-note-input"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  aria-describedby="sandbox-note-helper"
                  placeholder="Misal: Kemeja, bensin, kopi"
                  className="w-full min-h-11 px-3 py-2 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#38BDF8]"
                />
                <p id="sandbox-note-helper" className="text-[10px] font-mono text-zinc-400 mt-1">
                  Catatan memudahkan pencarian mikro di riwayat dompet.
                </p>
              </div>

              {transferError && (
                <div
                  role="alert"
                  className="p-2.5 rounded-lg bg-[#F43F5E]/10 border border-[#F43F5E]/40 text-[11px] font-mono text-[#F43F5E]"
                >
                  {transferError}
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-2.5 rounded-lg bg-[#10B981]/10 border border-[#10B981]/40 text-[11px] font-mono text-[#10B981] flex items-center justify-between gap-2"
                >
                  <span className="truncate">{successMsg}</span>
                  {lastUndoTx && (
                    <button
                      type="button"
                      onClick={handleUndoLast}
                      className="px-2 py-1 rounded bg-zinc-950 border border-zinc-800 text-white hover:border-[#38BDF8] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Undo2 className="w-3 h-3" aria-hidden="true" />
                      <span>Urungkan</span>
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <Button type="submit" variant="primary" size="sm" className="flex-1 gap-1.5">
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Simpan Transaksi</span>
                </Button>
                <Button
                  type="button"
                  onClick={handleQuickTransfer}
                  disabled={isTransferring}
                  variant="outline"
                  size="sm"
                  className="gap-1.5"
                  title="Pindah Saldo Rp 100rb Bonus -> Jajan"
                >
                  <ArrowRightLeft
                    className={`w-3.5 h-3.5 text-[#38BDF8] ${
                      isTransferring ? "animate-spin" : ""
                    }`}
                    aria-hidden="true"
                  />
                  <span>{isTransferring ? "Memproses..." : "Pindah Saldo"}</span>
                </Button>
              </div>
            </form>

            {/* Recent Transactions Stream with Empty State */}
            <div className="p-4 rounded-lg bg-zinc-900 border border-zinc-800">
              <div className="flex items-center justify-between mb-2.5 gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-300">
                  Riwayat Transaksi ({transactions.length})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setTransactions([])}
                    className="min-h-11 px-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-zinc-400 hover:text-white cursor-pointer"
                  >
                    Kosongkan
                  </button>
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="min-h-11 px-2.5 rounded-lg bg-zinc-950 border border-zinc-800 inline-flex items-center gap-1 text-[11px] font-mono text-[#38BDF8] hover:text-white cursor-pointer"
                  >
                    <Download className="w-3 h-3" aria-hidden="true" />
                    <span>Ekspor JSON</span>
                  </button>
                </div>
              </div>

              {transactions.length === 0 ? (
                <div className="py-6 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-center space-y-1.5">
                  <Inbox className="w-5 h-5 text-zinc-500 mx-auto" aria-hidden="true" />
                  <p className="text-xs font-mono text-zinc-400">
                    Belum ada transaksi pada sesi ini. Tambahkan transaksi di atas.
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5 max-h-36 overflow-y-auto font-mono text-xs tabular-nums">
                  {transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="p-2 rounded-lg bg-zinc-950 border border-zinc-800 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-zinc-200 truncate text-[11px]">{tx.note}</p>
                        <span className="text-[10px] text-zinc-500">
                          {tx.envelopeName} | {tx.time}
                        </span>
                      </div>
                      <span
                        className={`shrink-0 font-bold text-[11px] ${
                          tx.type === "TRANSFER" ? "text-[#38BDF8]" : "text-[#F43F5E]"
                        }`}
                      >
                        {tx.type === "TRANSFER" ? "" : "-"}
                        {formatRupiah(tx.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

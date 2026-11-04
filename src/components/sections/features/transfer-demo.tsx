"use client";

import React, { useState } from "react";
import {
  ArrowRightLeft,
  AlertOctagon,
  ShoppingBag,
  PlusCircle,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { formatRupiah } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type WalletAction = "BELANJA" | "ISI_SALDO" | "PINDAH";

export function TransferDemo() {
  const [actionType, setActionType] = useState<WalletAction>("BELANJA");
  const [jajanBalance, setJajanBalance] = useState(250000);
  const [bonusBalance, setBonusBalance] = useState(8500000);
  const [mainBalance, setMainBalance] = useState(4490000);
  const [amount, setAmount] = useState(100000);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [history, setHistory] = useState<
    Array<{ id: string; text: string; time: string; type: WalletAction }>
  >([
    {
      id: "tx-init",
      text: "Dompet Jajan & Dompet Bonus terhubung ke Dompet Utama (Rp 4.490.000)",
      time: "09:41",
      type: "ISI_SALDO",
    },
  ]);

  // Projected balances for the "Simulasi & Dampak Saldo" box (matching public/e.jpg)
  const projectedJajan =
    actionType === "BELANJA"
      ? jajanBalance - amount
      : actionType === "ISI_SALDO"
      ? jajanBalance + amount
      : jajanBalance + amount;

  const projectedMain =
    actionType === "BELANJA"
      ? mainBalance - amount
      : actionType === "ISI_SALDO"
      ? mainBalance + amount
      : mainBalance; // Pindah antar dompet tidak mengubah Total Saldo Dompet Utama

  const executeWalletAction = () => {
    setErrorMsg(null);
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes()
    ).padStart(2, "0")}`;

    if (actionType === "BELANJA") {
      if (jajanBalance < amount) {
        setErrorMsg(
          `Peringatan Plafon: Sisa kuota Dompet Jajan (${formatRupiah(
            jajanBalance
          )}) kurang dari nominal belanja (${formatRupiah(
            amount
          )}). Gunakan aksi Pindah atau Isi Saldo terlebih dahulu.`
        );
        return;
      }
      setJajanBalance((prev) => prev - amount);
      setMainBalance((prev) => prev - amount);
      setHistory((prev) => [
        {
          id: `tx-${Date.now()}`,
          text: `[BELANJA] -${formatRupiah(
            amount
          )} dari Dompet Jajan (Dompet Utama ikut terpotong)`,
          time: timeStr,
          type: "BELANJA",
        },
        ...prev.slice(0, 3),
      ]);
    } else if (actionType === "ISI_SALDO") {
      setJajanBalance((prev) => prev + amount);
      setMainBalance((prev) => prev + amount);
      setHistory((prev) => [
        {
          id: `tx-${Date.now()}`,
          text: `[ISI SALDO] +${formatRupiah(
            amount
          )} masuk ke Dompet Jajan & Dompet Utama`,
          time: timeStr,
          type: "ISI_SALDO",
        },
        ...prev.slice(0, 3),
      ]);
    } else {
      if (bonusBalance < amount) {
        setErrorMsg(
          `Saldo Dompet Bonus (${formatRupiah(
            bonusBalance
          )}) tidak mencukupi untuk dipindahkan.`
        );
        return;
      }
      setBonusBalance((prev) => prev - amount);
      setJajanBalance((prev) => prev + amount);
      setHistory((prev) => [
        {
          id: `tx-${Date.now()}`,
          text: `[PINDAH] Geser ${formatRupiah(
            amount
          )} dari Dompet Bonus ke Dompet Jajan (Saldo Utama tetap)`,
          time: timeStr,
          type: "PINDAH",
        },
        ...prev.slice(0, 3),
      ]);
    }
  };

  const resetDemo = () => {
    setJajanBalance(250000);
    setBonusBalance(8500000);
    setMainBalance(4490000);
    setErrorMsg(null);
  };

  return (
    <div className="w-full rounded-xl bg-zinc-900 border border-zinc-800 p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-4 border-b border-zinc-800">
          <div>
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <span>Simulasi & Dampak Saldo (3 Aksi Dompet)</span>
              <Badge variant="brand" size="sm">
                LIVE PREVIEW
              </Badge>
            </h4>
            <p className="text-xs text-zinc-400 mt-0.5">
              Pilih aksi Belanja, Isi Saldo, atau Pindah dan lihat pratinjau dampaknya ke Dompet Utama.
            </p>
          </div>
          <button
            type="button"
            onClick={resetDemo}
            className="min-h-11 px-3 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>

        {/* 3 Action Buttons from public/c.jpg: Belanja | Isi Saldo | Pindah */}
        <div className="grid grid-cols-3 gap-2 mb-5">
          <button
            type="button"
            onClick={() => {
              setActionType("BELANJA");
              setErrorMsg(null);
            }}
            className={`min-h-11 px-3 py-2 rounded-lg text-xs font-mono border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              actionType === "BELANJA"
                ? "bg-[#F43F5E]/15 border-[#F43F5E] text-white font-bold"
                : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#F43F5E]" aria-hidden="true" />
            <span>Belanja</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActionType("ISI_SALDO");
              setErrorMsg(null);
            }}
            className={`min-h-11 px-3 py-2 rounded-lg text-xs font-mono border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              actionType === "ISI_SALDO"
                ? "bg-[#10B981]/15 border-[#10B981] text-white font-bold"
                : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <PlusCircle className="w-3.5 h-3.5 text-[#10B981]" aria-hidden="true" />
            <span>Isi Saldo</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActionType("PINDAH");
              setErrorMsg(null);
            }}
            className={`min-h-11 px-3 py-2 rounded-lg text-xs font-mono border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              actionType === "PINDAH"
                ? "bg-[#38BDF8]/15 border-[#38BDF8] text-white font-bold"
                : "bg-zinc-950 border-zinc-800 text-zinc-400 hover:text-zinc-200"
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
            <span>Pindah</span>
          </button>
        </div>

        {/* Nominal Selector */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4 p-3 rounded-lg bg-zinc-950 border border-zinc-800">
          <span className="text-xs font-mono text-zinc-300">Nominal Transaksi:</span>
          <div className="flex items-center gap-1.5">
            {[50000, 100000, 200000].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => {
                  setAmount(val);
                  setErrorMsg(null);
                }}
                className={`min-h-11 px-3 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  amount === val
                    ? "bg-[#38BDF8] text-zinc-950 font-bold"
                    : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800"
                }`}
              >
                {formatRupiah(val)}
              </button>
            ))}
          </div>
        </div>

        {/* Kotak Simulasi & Dampak Saldo (Matching public/e.jpg side-by-side preview) */}
        <div
          role="status"
          aria-atomic="true"
          className="p-4 rounded-lg bg-zinc-950 border border-zinc-800 mb-4"
        >
          <div className="flex items-center justify-between text-xs font-mono text-zinc-300 mb-3">
            <span className="font-bold text-white">
              Simulasi & Dampak Saldo (Sebelum Disimpan)
            </span>
            <span className="text-[11px] text-[#38BDF8]">
              {actionType === "BELANJA"
                ? "Potong Dompet & Induk"
                : actionType === "ISI_SALDO"
                ? "Tambah Dompet & Induk"
                : "Geser Antar Dompet"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono tabular-nums text-xs">
            {/* Target Sub-Wallet Card */}
            <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 uppercase block mb-1">
                DOMPET JAJAN (DOMPET TUJUAN)
              </span>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">{formatRupiah(jajanBalance)}</span>
                <span className="text-zinc-500">-&gt;</span>
                <span
                  className={`font-bold ${
                    projectedJajan < 0
                      ? "text-[#F43F5E]"
                      : actionType === "BELANJA"
                      ? "text-[#F59E0B]"
                      : "text-[#10B981]"
                  }`}
                >
                  {formatRupiah(projectedJajan)}
                </span>
              </div>
            </div>

            {/* Main Wallet Card */}
            <div className="p-3 rounded-lg bg-zinc-900 border border-zinc-800">
              <span className="text-[10px] text-zinc-400 uppercase block mb-1">
                DOMPET UTAMA (SALDO INDUK)
              </span>
              <div className="flex items-center justify-between">
                <span className="text-zinc-400">{formatRupiah(mainBalance)}</span>
                <span className="text-zinc-500">-&gt;</span>
                <span
                  className={`font-bold ${
                    actionType === "BELANJA"
                      ? "text-[#F59E0B]"
                      : actionType === "ISI_SALDO"
                      ? "text-[#10B981]"
                      : "text-[#38BDF8]"
                  }`}
                >
                  {formatRupiah(projectedMain)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Warning Alert if Insufficient */}
        {errorMsg && (
          <div
            role="alert"
            className="mb-4 p-3.5 rounded-lg bg-[#F43F5E]/10 border border-[#F43F5E]/40 text-xs font-mono text-[#F43F5E] flex items-start gap-2.5"
          >
            <AlertOctagon className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold">SALDO DOMPET TIDAK CUKUP</p>
              <p className="text-zinc-200 mt-0.5">{errorMsg}</p>
            </div>
          </div>
        )}

        <Button
          type="button"
          onClick={executeWalletAction}
          variant="primary"
          size="md"
          className="w-full mb-4"
        >
          <span>
            Simpan Transaksi (
            {actionType === "BELANJA"
              ? "Belanja"
              : actionType === "ISI_SALDO"
              ? "Isi Saldo"
              : "Pindah Saldo"}
            )
          </span>
        </Button>
      </div>

      {/* Activity Feed */}
      <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800 font-mono text-[11px] space-y-1.5">
        <div className="text-zinc-400 flex justify-between border-b border-zinc-800 pb-1.5 mb-1">
          <span>RIWAYAT SIMULASI DOMPET</span>
          <span className="text-[#10B981] flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
            TERHUBUNG KE INDUK
          </span>
        </div>
        {history.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between gap-2 text-zinc-300"
          >
            <span className="truncate">{item.text}</span>
            <span className="text-zinc-500 shrink-0 tabular-nums">{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

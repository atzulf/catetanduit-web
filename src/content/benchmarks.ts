export interface BenchmarkMetric {
  title: string;
  unbounded: string;
  dateScoped: string;
  unboundedPct: number;
  dateScopedPct: number;
  unboundedLabel?: string;
  dateScopedLabel?: string;
  improvement: string;
  unit: string;
  note: string;
}

export const BENCHMARK_METRICS: BenchmarkMetric[] = [
  {
    title: "Ukuran Payload JSON (pnpm benchmark)",
    unbounded: "1,033.3 KB",
    dateScoped: "15.7 KB",
    unboundedPct: 100,
    dateScopedPct: 1.5,
    improvement: "-98.5%",
    unit: "KB",
    note: "Diukur oleh scripts/benchmark-repro.mjs: 1.850 baris penuh vs 48 baris terfilter bulan berjalan.",
  },
  {
    title: "Baris Database yang Dipindai",
    unbounded: "1,850 baris",
    dateScoped: "48 baris",
    unboundedPct: 100,
    dateScopedPct: 2.6,
    improvement: "-97.4%",
    unit: "baris",
    note: "Indeks komposit [categoryId, transactionDate] membatasi pembacaan hanya pada rentang tanggal aktif.",
  },
  {
    title: "Operasi I/O Buffer (Heap vs B-Tree)",
    unbounded: "1,850 heap fetches",
    dateScoped: "3 index pages",
    unboundedPct: 100,
    dateScopedPct: 3.0,
    improvement: "O(log N) B-Tree",
    unit: "indeks",
    note: "PostgreSQL menggunakan 4 indeks komposit B-Tree alih-alih membaca seluruh tabel secara berurutan.",
  },
  {
    title: "Cakupan Pengujian Otomatis",
    unbounded: "0 / 30 Spesifikasi",
    dateScoped: "30 / 30 Lulus",
    unboundedPct: 0,
    dateScopedPct: 100,
    unboundedLabel: "Tanpa Pengujian (Baseline)",
    dateScopedLabel: "Suite Otomatis (4 Modul)",
    improvement: "30/30 Lulus",
    unit: "tes",
    note: "Seluruh 4 suite (Category, Transaction, Budget Pacing, dan Cashflow Statistics) diverifikasi otomatis.",
  },
];

export const BENCHMARK_METHODOLOGY = {
  dataset: "1.850 objek transaksi (18 bulan riwayat) dibanding 48 transaksi bulan aktif pada 4 amplop.",
  environment: "Node.js Buffer.byteLength UTF-8 serialization melalui skrip scripts/benchmark-repro.mjs.",
  testingTool: "Jalankan perintah `pnpm benchmark` di terminal untuk mereproduksi angka di atas.",
};

export const ARCHITECTURE_NODES = [
  {
    id: "expo",
    name: "Expo / React Native",
    layer: "Client Presentation",
    tagline: "Mobile Client & Local Store",
    description:
      "Aplikasi mobile lintas platform tanpa paksaan login. Menyimpan state lokal secara langsung dengan sinkronisasi latar belakang.",
    specs: ["React Native", "Expo Router", "Zustand State Store", "Virtualized List"],
    metrics: "Single-user local-first, zero ad SDK",
  },
  {
    id: "nestjs",
    name: "NestJS Core API",
    layer: "Backend Business Engine",
    tagline: "Modular Controller & Service",
    description:
      "Arsitektur controller-service berorientasi objek. Menjaga isolasi aturan bisnis, validasi DTO ketat, dan kalkulasi ritme harian.",
    specs: ["NestJS Modular DI", "DTO Validation", "REST Endpoints", "30 Unit & Integration Tests"],
    metrics: "tsc --noEmit 0 errors, 30/30 tests pass",
  },
  {
    id: "prisma",
    name: "Prisma ORM",
    layer: "Data Integrity & Access",
    tagline: "Atomic Transaction Engine",
    description:
      "Memastikan setiap mutasi debit dan kredit dalam transfer saldo dieksekusi secara atomik menggunakan $transaction.",
    specs: ["Interactive $transaction", "Date-Range Scoping", "Relation Selective Projection", "Strict Type Generation"],
    metrics: "Zero partial transfers, -98.5% payload",
  },
  {
    id: "neon",
    name: "Neon PostgreSQL",
    layer: "Storage & Composite Indexing",
    tagline: "Relational DB & B-Tree Index",
    description:
      "PostgreSQL dengan 4 indeks komposit pada kolom tanggal, tipe, dan kategori untuk menghindari pembacaan tabel penuh.",
    specs: ["PostgreSQL", "[transactionDate]", "[categoryId, transactionDate]", "[type, transactionDate]"],
    metrics: "4 Composite B-Tree Indexes",
  },
];

export const CODE_SNIPPETS = {
  atomicTransfer: `// src/modules/transactions/transaction.service.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { TransferFundsDto } from './dto/transfer-funds.dto';

@Injectable()
export class TransactionService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Transfer saldo atomik antar amplop (Dompet Kecil).
   * Menjamin debit dan kredit konsisten; jika salah satu gagal,
   * seluruh transaksi di-rollback secara otomatis.
   */
  async transferFunds(dto: TransferFundsDto) {
    const { fromCategoryId, toCategoryId, amount, note, date } = dto;

    if (amount <= 0) {
      throw new BadRequestException('Nominal transfer harus lebih besar dari 0');
    }

    return await this.prisma.$transaction(async (tx) => {
      // 1. Verifikasi kecukupan saldo amplop asal
      const sourceEnvelope = await tx.category.findUniqueOrThrow({
        where: { id: fromCategoryId },
        select: { id: true, name: true, allocated: true, spent: true },
      });

      const remainingSource = sourceEnvelope.allocated - sourceEnvelope.spent;
      if (remainingSource < amount) {
        throw new BadRequestException(
          \`Saldo amplop \${sourceEnvelope.name} tidak cukup (Sisa: Rp \${remainingSource.toLocaleString('id-ID')})\`
        );
      }

      // 2. Catat mutasi DEBIT pada amplop asal (Transfer Out)
      const debitTx = await tx.transaction.create({
        data: {
          categoryId: fromCategoryId,
          amount,
          type: 'TRANSFER_OUT',
          note: \`Transfer keluar ke \${toCategoryId}: \${note || 'Penyesuaian anggaran'}\`,
          transactionDate: date ? new Date(date) : new Date(),
          isInternalTransfer: true, // Dieksklusikan dari pengeluaran riil!
        },
      });

      // 3. Catat mutasi KREDIT pada amplop tujuan (Transfer In)
      await tx.transaction.create({
        data: {
          categoryId: toCategoryId,
          amount,
          type: 'TRANSFER_IN',
          note: \`Transfer masuk dari \${sourceEnvelope.name}: \${note || 'Penyesuaian anggaran'}\`,
          transactionDate: date ? new Date(date) : new Date(),
          isInternalTransfer: true, // Dieksklusikan dari pemasukan riil!
        },
      });

      return {
        success: true,
        transferId: debitTx.id,
        amount,
        from: sourceEnvelope.name,
      };
    });
  }
}`,

  dateRangeScoping: `// src/modules/transactions/transaction.repository.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class TransactionRepository {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Query ter-optimasi date-scoped dengan filter komposit.
   * Menghindari unbounded query getAll() yang menyebabkan lonjakan RAM.
   */
  async getMonthTransactions(month: number, year: number, categoryId?: string) {
    const startDate = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0));
    const endDate = new Date(Date.UTC(year, month, 0, 23, 59, 59, 999));

    return await this.prisma.transaction.findMany({
      where: {
        transactionDate: {
          gte: startDate,
          lte: endDate,
        },
        ...(categoryId ? { categoryId } : {}),
      },
      select: {
        id: true,
        amount: true,
        type: true,
        isInternalTransfer: true,
        transactionDate: true,
        note: true,
        category: {
          select: { id: true, name: true, color: true },
        },
      },
      orderBy: {
        transactionDate: 'desc',
      },
    });
  }

  /**
   * Kalkulasi cashflow murni: mengisolasi transfer internal
   */
  async calculateGenuineCashflow(month: number, year: number) {
    const startDate = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0));
    const endDate = new Date(Date.UTC(year, month, 0, 23, 59, 59, 999));

    const aggregates = await this.prisma.transaction.groupBy({
      by: ['type'],
      where: {
        transactionDate: { gte: startDate, lte: endDate },
        isInternalTransfer: false, // Menjamin akurasi savings rate!
      },
      _sum: {
        amount: true,
      },
    });

    const income = aggregates.find(a => a.type === 'INCOME')?._sum.amount || 0;
    const expense = aggregates.find(a => a.type === 'EXPENSE')?._sum.amount || 0;
    const netSavings = income - expense;
    const savingsRate = income > 0 ? (netSavings / income) * 100 : 0;

    return { income, expense, netSavings, savingsRate: Math.round(savingsRate * 10) / 10 };
  }
}`,

  schemaIndexing: `// prisma/schema.prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

generator client {
  provider = "prisma-client-js"
}

model Category {
  id           String        @id @default(cuid())
  name         String
  allocated    Float         @default(0)
  spent        Float         @default(0)
  color        String?
  icon         String?
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  transactions Transaction[]

  @@index([name])
}

model Transaction {
  id                 String           @id @default(cuid())
  categoryId         String
  category           Category         @relation(fields: [categoryId], references: [id], onDelete: Cascade)
  amount             Float
  type               TransactionType
  isInternalTransfer Boolean          @default(false)
  note               String?
  transactionDate    DateTime         @default(now())
  createdAt          DateTime         @default(now())

  // --- COMPOSITE INDEXES UNTUK HIGH PERFORMANCE LOOKUP ---
  @@index([transactionDate])                           // Single date sorting
  @@index([categoryId, transactionDate])              // Filter per kategori per bulan
  @@index([type, transactionDate])                    // Filter aggregat cashflow
  @@index([isInternalTransfer, transactionDate])      // Filter isolasi transfer
}

enum TransactionType {
  INCOME
  EXPENSE
  TRANSFER_IN
  TRANSFER_OUT
}`,

  vitestSpec: `// test/unit/transaction.service.spec.ts
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BadRequestException } from '@nestjs/common';
import { TransactionService } from '../../src/modules/transactions/transaction.service';

describe('TransactionService: Atomic Fund Transfer', () => {
  let service: TransactionService;
  const mockTx = {
    category: { findUniqueOrThrow: vi.fn() },
    transaction: { create: vi.fn() },
  };
  const mockPrisma = {
    $transaction: vi.fn((cb) => cb(mockTx)),
  };

  beforeEach(() => {
    vi.clearAllMocks();
    service = new TransactionService(mockPrisma as never);
  });

  it('commits both TRANSFER_OUT and TRANSFER_IN with isInternalTransfer=true', async () => {
    mockTx.category.findUniqueOrThrow.mockResolvedValue({
      id: 'cat_hobi',
      name: 'Hobi & Santai',
      allocated: 600000,
      spent: 200000,
    });
    mockTx.transaction.create.mockResolvedValue({ id: 'tx_atomic_01' });

    const res = await service.transferFunds({
      fromCategoryId: 'cat_hobi',
      toCategoryId: 'cat_makan',
      amount: 150000,
      note: 'Realokasi makan akhir bulan',
    });

    expect(res.success).toBe(true);
    expect(mockTx.transaction.create).toHaveBeenCalledTimes(2);
    expect(mockTx.transaction.create).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        data: expect.objectContaining({
          type: 'TRANSFER_OUT',
          isInternalTransfer: true,
        }),
      })
    );
  });

  it('aborts and rolls back transaction when source envelope balance is insufficient', async () => {
    mockTx.category.findUniqueOrThrow.mockResolvedValue({
      id: 'cat_hobi',
      name: 'Hobi & Santai',
      allocated: 600000,
      spent: 550000, // Remaining only Rp 50.000
    });

    await expect(
      service.transferFunds({
        fromCategoryId: 'cat_hobi',
        toCategoryId: 'cat_makan',
        amount: 150000,
      })
    ).rejects.toThrow(BadRequestException);

    // Zero partial mutations created
    expect(mockTx.transaction.create).not.toHaveBeenCalled();
  });
});`,
};

export const TEST_SUITE_RESULTS = [
  { name: "category.service.spec.ts", tests: 8, pass: 8, duration: "18ms", suite: "Envelope Budgeting & Threshold State" },
  { name: "transaction.service.spec.ts", tests: 10, pass: 10, duration: "32ms", suite: "Atomic Fund Transfer & Rollback" },
  { name: "budget.pacing.spec.ts", tests: 6, pass: 6, duration: "12ms", suite: "Daily Spending Pacing Algorithm" },
  { name: "statistics.cashflow.spec.ts", tests: 6, pass: 6, duration: "14ms", suite: "Genuine Cashflow Isolation" },
];

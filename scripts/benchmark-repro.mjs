/**
 * Catetan Duit — Reproducible Benchmark Script
 * Compares Unbounded Query (1,850 historical transactions) vs
 * Date-Scoped Query (48 current month transactions) for payload size and serialization cost.
 *
 * Run: node scripts/benchmark-repro.mjs
 */

const TOTAL_ROWS = 1850;
const SCOPED_ROWS = 48;

function generateDataset(count) {
  const rows = [];
  const categories = [
    { id: "cat_makan", name: "Makan & Kebutuhan Harian", color: "#10B981" },
    { id: "cat_transport", name: "Transport & BBM", color: "#F59E0B" },
    { id: "cat_hiburan", name: "Hiburan & Hobi", color: "#F43F5E" },
    { id: "cat_darurat", name: "Dana Cadangan Darurat", color: "#38BDF8" },
  ];

  for (let i = 0; i < count; i++) {
    const cat = categories[i % categories.length];
    rows.push({
      id: `clx_tx_${String(i).padStart(6, "0")}_${ "a".repeat(16) }`,
      categoryId: cat.id,
      amount: 25000 + (i % 20) * 15000,
      type: i % 15 === 0 ? "TRANSFER_OUT" : "EXPENSE",
      isInternalTransfer: i % 15 === 0,
      note: `Transaksi pengeluaran harian simulasi pengguna aktif #${i} dengan deskripsi lengkap serta metadata audit`,
      transactionDate: new Date(Date.UTC(2026, i % 12, (i % 28) + 1, 12, 30, 0)).toISOString(),
      createdAt: new Date(Date.UTC(2026, i % 12, (i % 28) + 1, 12, 30, 5)).toISOString(),
      updatedAt: new Date(Date.UTC(2026, i % 12, (i % 28) + 1, 12, 30, 5)).toISOString(),
      category: {
        id: cat.id,
        name: cat.name,
        allocated: 2500000,
        spent: 1200000,
        color: cat.color,
        icon: "Wallet",
        createdAt: "2025-01-01T00:00:00.000Z",
        updatedAt: "2026-11-01T00:00:00.000Z",
      },
    });
  }
  return rows;
}

const fullDataset = generateDataset(TOTAL_ROWS);
const scopedDataset = fullDataset.slice(0, SCOPED_ROWS).map((tx) => ({
  id: tx.id,
  amount: tx.amount,
  type: tx.type,
  isInternalTransfer: tx.isInternalTransfer,
  transactionDate: tx.transactionDate,
  note: tx.note,
  category: {
    id: tx.category.id,
    name: tx.category.name,
    color: tx.category.color,
  },
}));

const unboundedPayload = Buffer.byteLength(JSON.stringify(fullDataset), "utf8");
const scopedPayload = Buffer.byteLength(JSON.stringify(scopedDataset), "utf8");
const reductionPct = (((unboundedPayload - scopedPayload) / unboundedPayload) * 100).toFixed(1);

console.log("=== Catetan Duit Query Payload Benchmark ===");
console.log(`Unbounded (getAll, ${TOTAL_ROWS} rows): ${(unboundedPayload / 1024).toFixed(1)} KB`);
console.log(`Date-Scoped (getMonthRange, ${SCOPED_ROWS} rows): ${(scopedPayload / 1024).toFixed(1)} KB`);
console.log(`Payload Reduction: -${reductionPct}%`);

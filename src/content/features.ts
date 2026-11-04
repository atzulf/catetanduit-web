export interface Envelope {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  icon: string;
  color: string;
}

export const INITIAL_ENVELOPES: Envelope[] = [
  {
    id: "jajan",
    name: "Dompet Jajan",
    allocated: 250000,
    spent: 0,
    icon: "Utensils",
    color: "#10B981",
  },
  {
    id: "transport",
    name: "Dompet Transportation",
    allocated: 500000,
    spent: 420000,
    icon: "Car",
    color: "#F59E0B",
  },
  {
    id: "bonus",
    name: "Dompet Bonus (Mode Bebas)",
    allocated: 8500000,
    spent: 1200000,
    icon: "Wallet",
    color: "#38BDF8",
  },
];

export const FEATURES_LIST = [
  {
    id: "envelope",
    title: "Dompet Kecil & Alur Plafon",
    tagline: "Terhubung ke Dompet Utama dengan pilihan Plafon Bulanan atau Bebas",
    description:
      "Setiap Dompet Kecil (seperti Dompet Jajan, Dompet Transportation, dan Dompet Bonus) terhubung langsung ke Dompet Utama. Dilengkapi rumus Alur Kuota Plafon (Plafon Target dikurangi Belanja sama dengan Sisa Kuota) serta peringatan otomatis saat Melebihi Plafon.",
  },
  {
    id: "pacing",
    title: "Pacing Belanja Harian",
    tagline: "Panduan batas belanja harian di sisa hari bulan berjalan",
    description:
      "Menghitung rekomendasi belanja harian otomatis dari sisa plafon anggaran dibagi sisa hari di bulan berjalan. Jika plafon sudah terlampaui, widget otomatis memberi peringatan Plafon Lewat.",
  },
  {
    id: "impact-simulator",
    title: "Simulasi Dampak & Pindah Saldo",
    tagline: "Pratinjau saldo Dompet Tujuan dan Dompet Utama sebelum disimpan",
    description:
      "Uji 3 aksi cepat dompet (Belanja, Isi Saldo, dan Pindah antar dompet). Sebelum transaksi disimpan, kotak Simulasi & Dampak Saldo menampilkan perbandingan saldo awal dan saldo akhir pada Dompet Kecil maupun Dompet Utama.",
  },
  {
    id: "analytics",
    title: "Kalender & Filter Arus Kas",
    tagline: "Kalender bulanan interaktif dengan filter per Dompet Kecil",
    description:
      "Pantau persentase Arus Keuangan Positif, kalender bulanan dengan penanda tanggal hijau (pemasukan) dan merah (pengeluaran), serta saring transaksi berdasarkan Semua Dompet, Dompet Jajan, atau Dompet Transportation.",
  },
];

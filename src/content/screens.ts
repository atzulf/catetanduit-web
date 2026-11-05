import type { Locale } from "@/components/providers/language-provider";

export interface Hotspot {
  id: string;
  top: string;
  left: string;
  title: string;
  explanation: string;
  tag: string;
}

export interface ScreenItem {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  badge: string;
  imageSrc: string;
  description: string;
  hotspots: Hotspot[];
}

export const APP_SCREENS_ID: ScreenItem[] = [
  {
    id: "dashboard",
    tabLabel: "Beranda",
    title: "Beranda & Pacing Belanja Harian",
    subtitle: "Ringkasan Dompet Utama, Pacing Harian, dan Alokasi Saldo Kas",
    badge: "Beranda Utama",
    imageSrc: "/a.jpg",
    description:
      "Menampilkan Dompet Utama (Total Saldo Rp 4.490.000), rasio Arus Keuangan Positif (+39%), widget Pacing Belanja Harian, serta Arus Alokasi Saldo Kas yang memisahkan dana Teralokasi (Rp 250.000) dan Kas Bebas (Rp 4.240.000).",
    hotspots: [
      {
        id: "h-main-wallet",
        top: "20%",
        left: "88%",
        title: "Kartu Dompet Utama & Rasio Arus Kas",
        explanation:
          "Menyajikan saldo bersih bulan berjalan (Rp 4.490.000) beserta persentase arus keuangan positif (39% dari pemasukan Rp 11.550.000).",
        tag: "Cashflow Clarity",
      },
      {
        id: "h-pacing",
        top: "39%",
        left: "88%",
        title: "Widget Pacing Belanja Harian",
        explanation:
          "Menghitung batas aman belanja harian secara otomatis dari sisa plafon dibagi sisa hari kalender dalam bulan aktif.",
        tag: "Daily Pacing",
      },
      {
        id: "h-allocation-flow",
        top: "53%",
        left: "88%",
        title: "Arus Alokasi Saldo Kas",
        explanation:
          "Memisahkan Dompet Utama menjadi dana Teralokasi pada dompet plafon (Rp 250.000) dan Kas Bebas yang belum dibagi (Rp 4.240.000).",
        tag: "Envelope Sync",
      },
    ],
  },
  {
    id: "transactions",
    tabLabel: "Transaksi",
    title: "Kalender Bulanan & Riwayat Transaksi",
    subtitle: "Navigasi kalender interaktif dengan filter per Dompet Kecil",
    badge: "Kalender Transaksi",
    imageSrc: "/b.jpg",
    description:
      "Dilengkapi kalender interaktif bulanan yang menandai tanggal transaksi aktif (hijau untuk pemasukan, merah untuk pengeluaran) serta filter cepat per kategori Dompet Kecil (Semua Dompet, Dompet Jajan, atau Dompet Transportation).",
    hotspots: [
      {
        id: "h-calendar-index",
        top: "25%",
        left: "88%",
        title: "Kalender Bulanan Penanda Pemasukan & Pengeluaran",
        explanation:
          "Menandai tanggal aktif di bulan berjalan (5, 6, 26, dan 29 Oktober) dengan lingkaran hijau untuk pemasukan dan merah untuk pengeluaran.",
        tag: "Kalender Bulanan",
      },
      {
        id: "h-wallet-filter",
        top: "56%",
        left: "88%",
        title: "Filter Multi-Dompet & Jenis Transaksi",
        explanation:
          "Memudahkan penyaringan instan antara Semua Dompet, Dompet Jajan, atau Dompet Transportation beserta filter Pemasukan dan Pengeluaran.",
        tag: "Filter Dompet",
      },
    ],
  },
  {
    id: "envelope-detail",
    tabLabel: "Detail Dompet",
    title: "Detail Dompet Kecil & Alur Kuota Plafon",
    subtitle: "Transparansi rumus plafon, belanja, dan sisa kuota kategori",
    badge: "Detail Dompet",
    imageSrc: "/c.jpg",
    description:
      "Menampilkan rincian Dompet Jajan yang terhubung langsung ke Dompet Utama. Menyediakan visualisasi rumus Alur Kuota Plafon (Plafon Target dikurangi Belanja sama dengan Sisa Kuota), tiga aksi cepat (Belanja, Isi Saldo, Pindah), serta pencarian catatan mikro.",
    hotspots: [
      {
        id: "h-quota-formula",
        top: "42%",
        left: "88%",
        title: "Rumus Alur Kuota Plafon Bulan Ini",
        explanation:
          "Menjabarkan secara jelas Plafon Target (Rp 250.000) dikurangi Belanja (-Rp 0) sama dengan Sisa Kuota (Rp 250.000).",
        tag: "Alur Kuota",
      },
      {
        id: "h-atomic-actions",
        top: "57%",
        left: "88%",
        title: "3 Aksi Cepat: Belanja, Isi Saldo, dan Pindah",
        explanation:
          "Tiga tombol khusus untuk langsung mencatat pengeluaran, menambah saldo dompet, atau memindahkan saldo antar dompet kecil.",
        tag: "3 Aksi Dompet",
      },
    ],
  },
  {
    id: "create-wallet",
    tabLabel: "Buat Dompet",
    title: "Kustomisasi & Pembuatan Dompet Kecil Baru",
    subtitle: "Konfigurasi pos anggaran dengan target plafon opsional",
    badge: "Wallet Builder",
    imageSrc: "/d.jpg",
    description:
      "Antarmuka pembuatan pos dompet baru dengan pemilihan ikon visual dan pengaturan Plafon Anggaran Bulanan. Di latar belakang terlihat deteksi otomatis status Melebihi Plafon (Lebih Rp 7.010.000) pada Dompet Transportation.",
    hotspots: [
      {
        id: "h-modal-builder",
        top: "48%",
        left: "88%",
        title: "Modal Buat Dompet Baru & Pemilih Ikon",
        explanation:
          "Formulir ringkas untuk membuat pos dompet spesifik (misal: Skincare, Kucing, Hobi, Liburan) lengkap dengan plafon anggaran bulanan.",
        tag: "Zero-Friction UX",
      },
      {
        id: "h-exceeded-guard",
        top: "85%",
        left: "88%",
        title: "Indikator Melebihi Plafon Anggaran",
        explanation:
          "Memberikan peringatan merah (Melebihi budget target awal: Lebih Rp 7.010.000) ketika pengeluaran dompet melampaui target.",
        tag: "Threshold Guard",
      },
    ],
  },
  {
    id: "record-tx",
    tabLabel: "Catat Transaksi",
    title: "Pencatatan Transaksi & Simulasi Dampak Saldo",
    subtitle: "Pratinjau perubahan saldo dompet dan kas utama sebelum disimpan",
    badge: "Real-Time Impact",
    imageSrc: "/e.jpg",
    description:
      "Halaman pencatatan pengeluaran dan pemasukan yang menampilkan sisa saldo real-time pada setiap kartu pilihan dompet, dilengkapi kotak Simulasi & Dampak Saldo sebelum pengguna menekan tombol Simpan Transaksi.",
    hotspots: [
      {
        id: "h-wallet-selector",
        top: "46%",
        left: "88%",
        title: "Pemilih Dompet dengan Status Real-Time",
        explanation:
          "Setiap kartu dompet menampilkan sisa saldo terkini (misal Dompet Bonus: Sisa Rp 8.500.000) atau peringatan plafon sebelum dipilih.",
        tag: "Live Balance",
      },
      {
        id: "h-impact-preview",
        top: "64%",
        left: "88%",
        title: "Kotak Simulasi & Dampak Saldo",
        explanation:
          "Menampilkan perbandingan saldo awal dan proyeksi perubahan pada Dompet Bonus serta Dompet Utama secara berdampingan.",
        tag: "Impact Preview",
      },
    ],
  },
];

export const APP_SCREENS_EN: ScreenItem[] = [
  {
    id: "dashboard",
    tabLabel: "Home",
    title: "Home & Daily Spending Pacing",
    subtitle: "Main Wallet overview, daily pacing allowance, and cash allocation flow",
    badge: "Main Home",
    imageSrc: "/a.jpg",
    description:
      "Displays Main Wallet (Total Balance Rp 4,490,000), Positive Cashflow ratio (+39%), Daily Spending Pacing widget, and Cash Allocation Flow separating Allocated ceiling funds (Rp 250,000) from unallocated Free Cash (Rp 4,240,000).",
    hotspots: [
      {
        id: "h-main-wallet",
        top: "20%",
        left: "88%",
        title: "Main Wallet Card & Cashflow Ratio",
        explanation:
          "Shows current net balance (Rp 4,490,000) alongside positive cashflow ratio (39% of total income Rp 11,550,000).",
        tag: "Cashflow Clarity",
      },
      {
        id: "h-pacing",
        top: "39%",
        left: "88%",
        title: "Daily Spending Pacing Widget",
        explanation:
          "Automatically calculates safe daily spending limit from remaining ceiling divided by remaining days in the month.",
        tag: "Daily Pacing",
      },
      {
        id: "h-allocation-flow",
        top: "53%",
        left: "88%",
        title: "Cash Allocation Flow",
        explanation:
          "Separates Main Wallet into Allocated ceiling funds (Rp 250,000) and unallocated Free Cash (Rp 4,240,000).",
        tag: "Envelope Sync",
      },
    ],
  },
  {
    id: "transactions",
    tabLabel: "Transactions",
    title: "Monthly Calendar & Cashflow History",
    subtitle: "Interactive calendar navigation with category sub-wallet filtering",
    badge: "Transaction Calendar",
    imageSrc: "/b.jpg",
    description:
      "Features an interactive monthly calendar marking active transaction dates (green for income, red for expense) and quick filters for category Sub-Wallets (All Wallets, Dompet Jajan, or Dompet Transportation).",
    hotspots: [
      {
        id: "h-calendar-index",
        top: "25%",
        left: "88%",
        title: "Monthly Calendar with Income & Expense Markers",
        explanation:
          "Marks active dates in the current month (Oct 5, 6, 26, and 29) with green circles for income and red for expenses.",
        tag: "Monthly Calendar",
      },
      {
        id: "h-wallet-filter",
        top: "56%",
        left: "88%",
        title: "Multi-Wallet & Transaction Type Filters",
        explanation:
          "Enables instant filtering across All Wallets, Dompet Jajan, or Dompet Transportation alongside Income and Expense toggles.",
        tag: "Wallet Filter",
      },
    ],
  },
  {
    id: "envelope-detail",
    tabLabel: "Sub-Wallet Detail",
    title: "Sub-Wallet Detail & Quota Flow Formula",
    subtitle: "Clear transparency for budget ceiling, spending, and category balance",
    badge: "Wallet Details",
    imageSrc: "/c.jpg",
    description:
      "Displays the connected Dompet Jajan detail view. Shows the explicit Quota Flow formula (Target Ceiling minus Spent equals Remaining Quota), 3 quick action buttons (Spend, Top-Up, Move), and micro-note search.",
    hotspots: [
      {
        id: "h-quota-formula",
        top: "42%",
        left: "88%",
        title: "Monthly Quota Flow Formula",
        explanation:
          "Explicitly details Target Ceiling (Rp 250,000) minus Spent (-Rp 0) equals Remaining Quota (Rp 250,000).",
        tag: "Quota Flow",
      },
      {
        id: "h-atomic-actions",
        top: "57%",
        left: "88%",
        title: "3 Quick Actions: Spend, Top-Up, and Move",
        explanation:
          "Dedicated action buttons to quickly log an expense, add wallet funds, or transfer balance between sub-wallets.",
        tag: "3 Quick Actions",
      },
    ],
  },
  {
    id: "create-wallet",
    tabLabel: "New Wallet",
    title: "Customization & New Sub-Wallet Builder",
    subtitle: "Configure budget categories with optional monthly spending ceilings",
    badge: "Wallet Builder",
    imageSrc: "/d.jpg",
    description:
      "Interface for creating new sub-wallet categories with visual icon selection and optional monthly budget ceilings. Background highlights automatic Over-Ceiling alert (Exceeded by Rp 7,010,000) on Dompet Transportation.",
    hotspots: [
      {
        id: "h-modal-builder",
        top: "48%",
        left: "88%",
        title: "New Wallet Modal & Icon Selector",
        explanation:
          "Quick form to create custom sub-wallets (e.g., Skincare, Pets, Hobbies, Vacation) complete with optional monthly ceiling.",
        tag: "Zero-Friction UX",
      },
      {
        id: "h-exceeded-guard",
        top: "85%",
        left: "88%",
        title: "Budget Ceiling Threshold Guard",
        explanation:
          "Displays a prominent red badge (Over initial target budget by Rp 7,010,000) when expenses exceed the set ceiling.",
        tag: "Threshold Guard",
      },
    ],
  },
  {
    id: "record-tx",
    tabLabel: "Log Transaction",
    title: "Transaction Logging & Balance Impact Simulation",
    subtitle: "Preview projected wallet and main cash balances before saving",
    badge: "Real-Time Impact",
    imageSrc: "/e.jpg",
    description:
      "Expense and income logging interface showing live balances on each wallet selection card, complete with a Balance Impact Simulation box before confirming the transaction.",
    hotspots: [
      {
        id: "h-wallet-selector",
        top: "46%",
        left: "88%",
        title: "Wallet Selector with Live Balances",
        explanation:
          "Each wallet card displays its current balance (e.g. Dompet Bonus: Rp 8,500,000) or ceiling warning before being selected.",
        tag: "Live Balance",
      },
      {
        id: "h-impact-preview",
        top: "64%",
        left: "88%",
        title: "Balance Impact Simulation Box",
        explanation:
          "Displays side-by-side comparison of initial balances versus projected changes for both Dompet Bonus and the Main Wallet.",
        tag: "Impact Preview",
      },
    ],
  },
];

export const APP_SCREENS_BY_LOCALE: Record<Locale, ScreenItem[]> = {
  id: APP_SCREENS_ID,
  en: APP_SCREENS_EN,
};

// Default export for backward compatibility
export const APP_SCREENS = APP_SCREENS_ID;

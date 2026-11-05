import type { Locale } from "@/components/providers/language-provider";

export const HERO_COPY = {
  indexCode: "BUKU KAS DOMPET TERHUBUNG / RILIS v1.0",
  titleLine1: "Satu Dompet Utama.",
  titleLine2: "Banyak Dompet Kecil.",
  titleLine3: "Jatah Belanja Terpantau.",
  description:
    "Aplikasi pencatatan keuangan pribadi dengan sistem Dompet Kecil yang terhubung langsung ke Dompet Utama. Pantau Kas Bebas yang belum dibagi, atur Plafon Anggaran Bulanan atau mode Bebas, dan lihat Simulasi Dampak Saldo sebelum menyimpan transaksi.",
  proofLine:
    "Ringkasan Beranda: Pemasukan Rp 11.550.000 | Pengeluaran Rp 7.060.000 | Arus Keuangan Positif +39% (+Rp 4.490.000).",
  ctaPrimary: "Coba Simulasi Fitur",
  ctaSecondary: "Inspeksi 5 Layar Aplikasi",
  ctaSandbox: "Buka Simulasi App",
  ctaGithub: "Lihat Galeri Layar",
  techStackLabel: "5 fitur inti di dalam aplikasi (pilih untuk detail):",
  techStack: [
    {
      name: "Dompet Utama & Kas Bebas",
      role: "Memisahkan Total Saldo menjadi dana Teralokasi (dompet berplafon) dan Kas Bebas yang belum dibagi.",
    },
    {
      name: "Dompet Kecil Terhubung",
      role: "Setiap transaksi Belanja atau Isi Saldo pada Dompet Kecil otomatis terhitung di saldo Dompet Utama.",
    },
    {
      name: "Plafon vs Mode Bebas",
      role: "Dompet kecil bisa diberi target Plafon Anggaran Bulanan (dengan peringatan Melebihi Plafon) atau mode Bebas.",
    },
    {
      name: "Pacing Belanja Harian",
      role: "Menghitung jatah belanja harian otomatis dari sisa plafon anggaran dibagi sisa hari di bulan berjalan.",
    },
    {
      name: "Simulasi Dampak Saldo",
      role: "Menampilkan pratinjau perubahan saldo Dompet Tujuan dan Dompet Utama sebelum tombol Simpan ditekan.",
    },
    {
      name: "Kalender & Filter Mikro",
      role: "Kalender bulanan interaktif dengan penanda tanggal pemasukan/pengeluaran dan pencarian catatan mikro.",
    },
  ],
};

export const PHILOSOPHY_COPY = {
  indexCode: "01 / MASALAH UMUM & PENDEKATAN CATETAN DUIT",
  title: "Mengapa Mencatat Keuangan Sering Terasa Membingungkan?",
  subtitle:
    "Banyak aplikasi keuangan memisahkan saldo dompet tanpa memberi tahu berapa uang bebas yang sebenarnya bisa dipakai, atau baru memberi peringatan saat anggaran sudah terlanjur habis di akhir bulan.",
  conventionalTitle: "Pencatat Keuangan Biasa",
  conventionalSub: "Kendala yang Sering Terjadi",
  conventionalPoints: [
    "Saldo terpecah di banyak dompet tanpa kejelasan berapa sisa Kas Bebas yang belum dialokasikan.",
    "Hanya menampilkan total pengeluaran tanpa merinci alur Plafon Target dikurangi Belanja bulan berjalan.",
    "Tidak ada panduan batas belanja harian di sisa hari bulan aktif sehingga plafon cepat jebol.",
    "Menyimpan transaksi secara langsung tanpa pratinjau dampaknya terhadap Dompet Kecil dan Dompet Utama.",
    "Riwayat transaksi menumpuk dalam daftar panjang tanpa kalender bulanan dan pencarian catatan mikro.",
  ],
  conventionalOutcome:
    "Dampak: Pengguna bingung menghitung sisa uang bebas dan anggaran bulanan sering terlewat.",
  catetanTitle: "Pendekatan Catetan Duit",
  catetanSub: "Alur Dompet Terhubung & Transparan",
  catetanPoints: [
    "Arus Alokasi Saldo Kas memisahkan Dompet Utama menjadi dana Teralokasi dan Kas Bebas secara otomatis.",
    "Setiap Dompet Kecil menampilkan rumus Alur Kuota Plafon (Plafon Target dikurangi Belanja sama dengan Sisa Kuota).",
    "Widget Pacing Belanja Harian memberi tahu batas aman belanja per hari sesuai sisa hari di bulan ini.",
    "Kotak Simulasi & Dampak Saldo menampilkan perbandingan saldo sebelum dan sesudah transaksi disimpan.",
    "Dilengkapi Kalender Transaksi bulanan (penanda hijau/merah), filter dompet, dan pencarian catatan mikro.",
  ],
  catetanOutcome:
    "Dampak: Sisa kuota plafon, kas bebas, dan dampak tiap transaksi langsung terlihat dalam sekali pandang.",
};

export const FEATURES_COPY = {
  indexCode: "02 / SIMULATOR FITUR UTAMA APLIKASI",
  title: "Empat Mekanisme Pengatur Dompet & Arus Kas",
  subtitle:
    "Coba langsung cara kerja Catetan Duit di bawah ini. Uji alokasi Dompet Kecil, atur Pacing Belanja Harian, jalankan Simulasi Dampak Saldo, atau saring riwayat transaksi bulanan.",
};

export const SCREENS_COPY = {
  indexCode: "03 / INSPEKSI 5 LAYAR ASLI APLIKASI",
  title: "Tampilan Aplikasi Mobile yang Jelas & Terstruktur",
  subtitle:
    "Mulai dari Beranda Dompet Utama, Kalender Transaksi, Detail Dompet Kecil, Pembuatan Pos Baru, hingga Simulasi Dampak Saldo. Klik titik angka atau baris anotasi untuk melihat fungsi tiap bagian.",
};

export const FOOTER_COPY = {
  bio: "Aplikasi pencatatan keuangan pribadi dengan sistem Dompet Utama dan Dompet Kecil Terhubung, dirancang agar alokasi anggaran bulanan dan kas bebas selalu jelas.",
  statusLive: "Ringkasan Alur Dompet Terhubung",
  statusSub: "Prinsip Perhitungan Saldo Catetan Duit",
  builtWith: "Dibuat oleh at_zulf",
  authorName: "at_zulf",
  authorUrl: "https://github.com/atzulf",
  authorRole: "Arsitek & Rekayasa Sistem",
  tagline: "Sistem Pembukuan Dompet Terhubung",
  links: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    demo: "#features",
  },
};

export const COPY_BY_LOCALE: Record<
  Locale,
  {
    nav: {
      philosophy: string;
      features: string;
      screens: string;
      sandbox: string;
      tryDemo: string;
    };
    hero: typeof HERO_COPY;
    philosophy: typeof PHILOSOPHY_COPY;
    features: typeof FEATURES_COPY;
    screens: typeof SCREENS_COPY;
    footer: typeof FOOTER_COPY;
  }
> = {
  id: {
    nav: {
      philosophy: "Konsep",
      features: "Simulasi Fitur",
      screens: "Layar Aplikasi",
      sandbox: "Coba App",
      tryDemo: "Uji Simulasi",
    },
    hero: HERO_COPY,
    philosophy: PHILOSOPHY_COPY,
    features: FEATURES_COPY,
    screens: SCREENS_COPY,
    footer: FOOTER_COPY,
  },
  en: {
    nav: {
      philosophy: "Concept",
      features: "Feature Simulators",
      screens: "App Screens",
      sandbox: "Try App",
      tryDemo: "Test Simulator",
    },
    hero: {
      indexCode: "CONNECTED WALLET LEDGER / RELEASE v1.0",
      titleLine1: "One Main Wallet.",
      titleLine2: "Connected Sub-Wallets.",
      titleLine3: "Clear Daily Spending Limit.",
      description:
        "A personal finance app built around a Main Wallet connected to category Sub-Wallets (Dompet Kecil). Track unallocated Free Cash, set optional monthly budget ceilings, and preview balance impact before saving any transaction.",
      proofLine:
        "Home Summary: Income Rp 11,550,000 | Expense Rp 7,060,000 | Positive Cashflow +39% (+Rp 4,490,000).",
      ctaPrimary: "Try Feature Simulators",
      ctaSecondary: "Inspect 5 App Screens",
      ctaSandbox: "Open App Simulator",
      ctaGithub: "View Screen Gallery",
      techStackLabel: "5 core capabilities inside the app (select to inspect):",
      techStack: [
        {
          name: "Main Wallet & Free Cash",
          role: "Automatically splits Total Balance into Allocated ceiling funds and unallocated Free Cash (Kas Bebas).",
        },
        {
          name: "Connected Sub-Wallets",
          role: "Every expense or top-up in a Sub-Wallet automatically syncs with the Main Wallet balance.",
        },
        {
          name: "Ceiling vs Free Mode",
          role: "Assign an optional Monthly Budget Ceiling (with over-budget alerts) or keep a wallet in Free Mode.",
        },
        {
          name: "Daily Spending Pacing",
          role: "Calculates a safe daily spending allowance from remaining ceiling divided by remaining days in the month.",
        },
        {
          name: "Balance Impact Preview",
          role: "Shows side-by-side projected balance changes on both Target Wallet and Main Wallet before saving.",
        },
        {
          name: "Calendar & Micro Search",
          role: "Interactive monthly calendar with income/expense date markers and instant micro-note search.",
        },
      ],
    },
    philosophy: {
      indexCode: "01 / COMMON PAIN POINTS & THE CATETAN DUIT APPROACH",
      title: "Why Managing Multiple Wallets Often Feels Confusing",
      subtitle:
        "Many finance trackers split balances across accounts without showing how much unallocated cash you truly have left, or warn you only after your monthly budget is already blown.",
      conventionalTitle: "Typical Finance Trackers",
      conventionalSub: "Common Everyday Friction",
      conventionalPoints: [
        "Balances are scattered across wallets without showing how much unallocated Free Cash remains.",
        "Displays raw expense totals without breaking down Target Ceiling minus Monthly Spending.",
        "Offers no daily spending guidance for the remaining days of the active month.",
        "Saves transactions blindly without previewing how they affect both the Sub-Wallet and Main Wallet.",
        "Lists transactions in endless feeds without an interactive monthly calendar or micro-note search.",
      ],
      conventionalOutcome:
        "Outcome: Users lose track of free cash and accidentally exceed monthly category budgets.",
      catetanTitle: "The Catetan Duit Approach",
      catetanSub: "Connected Wallets & Transparent Quota Flow",
      catetanPoints: [
        "Cash Allocation Flow splits Main Wallet balance into Allocated funds and unallocated Free Cash.",
        "Every Sub-Wallet displays the explicit Quota Flow formula (Target Ceiling minus Spent equals Remaining Quota).",
        "Daily Spending Pacing calculates a safe daily limit across the remaining days of the month.",
        "Balance Impact Simulation previews before-and-after balances on both Target and Main Wallets before saving.",
        "Includes an interactive Monthly Calendar (green/red date markers), wallet filters, and micro-note search.",
      ],
      catetanOutcome:
        "Outcome: Remaining ceiling quota, free cash, and transaction impact are clear at a glance.",
    },
    features: {
      indexCode: "02 / INTERACTIVE CORE FEATURE SIMULATORS",
      title: "Four Instruments for Connected Wallet Control",
      subtitle:
        "Test how Catetan Duit works below. Adjust Sub-Wallet allocations, slide Daily Spending Pacing, run the Balance Impact Simulator, or filter monthly calendar cashflow.",
    },
    screens: {
      indexCode: "03 / 5 PRODUCTION APP SCREENS INSPECTION",
      title: "Clear, Ergonomic Mobile Interface",
      subtitle:
        "From the Main Wallet Home and Monthly Transaction Calendar to Sub-Wallet Details, New Wallet Builder, and Balance Impact Simulation. Select any pin or row to inspect its role.",
    },
    footer: {
      bio: "Personal finance application built with a Connected Main Wallet and Category Sub-Wallets so monthly budget ceilings and free cash stay crystal clear.",
      statusLive: "Connected Wallet Flow Summary",
      statusSub: "Catetan Duit Balance Rules",
      builtWith: "Crafted by at_zulf",
      authorName: "at_zulf",
      authorUrl: "https://github.com/atzulf",
      authorRole: "System Architecture & Engineering",
      tagline: "Connected Precision Ledger Architecture",
      links: FOOTER_COPY.links,
    },
  },
};

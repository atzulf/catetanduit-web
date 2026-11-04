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

export const APP_SCREENS: ScreenItem[] = [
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

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const ledgerSans = localFont({
  src: "./fonts/ledger-sans.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
});

const ledgerMono = localFont({
  src: "./fonts/ledger-mono.woff2",
  weight: "100 900",
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://catetan-duit.vercel.app"),
  title: "Catetan Duit: Aplikasi Pencatat Keuangan & Dompet Kecil Terhubung",
  description:
    "Showcase aplikasi Catetan Duit: kelola Dompet Utama, Dompet Kecil Terhubung (Plafon & Bebas), Pacing Belanja Harian, dan Simulasi Dampak Saldo.",
  keywords: [
    "Catetan Duit",
    "Aplikasi Keuangan Pribadi",
    "Dompet Kecil Terhubung",
    "Pacing Belanja Harian",
    "Simulasi Dampak Saldo",
    "Alokasi Kas Bebas",
  ],
  authors: [{ name: "Catetan Duit" }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Catetan Duit: Dompet Utama & Dompet Kecil Terhubung",
    description:
      "Kelola Dompet Utama, alokasi Kas Bebas, kuota Plafon Bulanan, Pacing Belanja Harian, dan Simulasi Dampak Saldo sebelum menyimpan transaksi.",
    type: "website",
    locale: "id_ID",
    url: "https://catetan-duit.vercel.app",
    siteName: "Catetan Duit",
  },
  twitter: {
    card: "summary_large_image",
    title: "Catetan Duit: Dompet Utama & Dompet Kecil Terhubung",
    description:
      "Aplikasi pencatat keuangan dengan Dompet Kecil Terhubung, Pacing Belanja Harian, dan Simulasi Dampak Saldo.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Catetan Duit",
      applicationCategory: "FinanceApplication",
      operatingSystem: "Android, iOS",
      description:
        "Aplikasi pencatatan keuangan pribadi dengan sistem Dompet Utama, Dompet Kecil Terhubung, Pacing Belanja Harian, dan Simulasi Dampak Saldo.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IDR",
      },
      featureList: [
        "Dompet Utama dengan Arus Alokasi Saldo Kas (Teralokasi dan Kas Bebas)",
        "Dompet Kecil Terhubung dengan pilihan Plafon Bulanan atau Mode Bebas",
        "3 Aksi Cepat Dompet: Belanja, Isi Saldo, dan Pindah",
        "Pacing Belanja Harian berdasarkan sisa plafon dan sisa hari di bulan ini",
        "Simulasi dan Dampak Saldo sebelum menyimpan transaksi",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`dark h-full antialiased ${ledgerSans.variable} ${ledgerMono.variable}`}
    >
      <body className="min-h-full flex flex-col bg-[#09090B] text-[#FAFAFA] font-sans selection:bg-[#38BDF8]/30 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "SBM Kontraktor (CV. Singo Bangun Mandiri) | Jasa Bangun & Renovasi Rumah Malang Raya",
  description:
    "Partner wujudkan rumah impian sesuai budget di Malang Raya & Kota Batu. Layanan jasa desain bangunan, pembangunan rumah baru, dan renovasi oleh CV. Singo Bangun Mandiri. Gratis survey lokasi, RAB transparan, laporan progres rutin, legalitas CV resmi.",
  keywords: [
    "kontraktor malang",
    "jasa bangun rumah malang",
    "jasa renovasi rumah malang",
    "jasa desain rumah malang",
    "kontraktor batu",
    "SBM Kontraktor",
    "CV Singo Bangun Mandiri",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "SBM Kontraktor (CV. Singo Bangun Mandiri)",
    title:
      "SBM Kontraktor | Partner Wujudkan Rumah Impian Sesuai Budget di Malang Raya",
    description:
      "Jasa desain bangunan, bangun rumah baru, dan renovasi di Malang Raya & Kota Batu. Gratis survey lokasi, transparan soal budget, legalitas CV jelas.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${poppins.variable} ${plusJakartaSans.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white font-sans text-[#111827] antialiased selection:bg-[#E11D2E]/15 selection:text-[#E11D2E]">
        {children}
      </body>
    </html>
  );
}

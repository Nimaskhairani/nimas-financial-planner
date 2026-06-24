import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Nimas Rochma Khairani, AWP, QWP — Financial Planner untuk Keluarga Muda & Profesional",
  description:
    "Financial Planner bersertifikat AWP & QWP untuk keluarga muda dan profesional yang ingin membangun fondasi keuangan yang sehat dan mencapai tujuan finansial secara terencana.",
  openGraph: {
    title: "Nimas Rochma Khairani, AWP, QWP — Financial Planner",
    description:
      "Membangun Keputusan Keuangan yang Lebih Baik untuk Masa Depan Anda.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nimas Rochma Khairani, AWP, QWP — Financial Planner",
    description:
      "Membangun Keputusan Keuangan yang Lebih Baik untuk Masa Depan Anda.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen antialiased font-[var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}

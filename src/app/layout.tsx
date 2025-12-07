import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sistem Management CPL - Universitas Muhammadiyah Makassar",
  description: "Capaian Pembelajaran Lulusan",
  icons: {
    icon: "https://www.unismuh.ac.id/wp-content/uploads/2022/09/cropped-logo-unismuh-official-32x32.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

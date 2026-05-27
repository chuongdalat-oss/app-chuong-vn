import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "App.Chuong.vn — Kho Web App của Chương",
  description: "Khám phá các web app được xây dựng bởi Chương. Công cụ AI, phong thủy, tài chính, kinh doanh và nhiều hơn nữa.",
  openGraph: {
    title: "App.Chuong.vn — Kho Web App của Chương",
    description: "Khám phá các web app được xây dựng bởi Chương.",
    url: "https://app.chuong.vn",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-[#0a0a0f] text-white">
        <Header />
        <main className="pt-16">{children}</main>
      </body>
    </html>
  );
}

import Navbar from "@/components/geral/Navbar";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Footer from "@/components/geral/Footer";
import Reviews from "@/components/geral/Reviews";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NP-Advocacia",
  description: "Sempre prestanto a melhor serviço",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Reviews />
        <Footer />
      </body>
    </html>
  );
}

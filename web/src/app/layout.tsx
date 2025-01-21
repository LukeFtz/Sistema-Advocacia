import Navbar from "@/components/geral/Navbar";
import "./globals.css";
import type { Metadata } from "next";
import {
  Bai_Jamjuree,
  Raleway,
  Cinzel,
  Playfair_Display,
  Bebas_Neue,
  Noto_Sans,
  Noto_Sans_Display,
} from "next/font/google";
import Footer from "@/components/geral/Footer";
import logo from "public/geral/logo.jpg";
import ReviewsReq from "@/components/geral/ReviewsReq";

const bai_jamjuree = Bai_Jamjuree({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  variable: "--font-bai_jamjuree",
});
const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
  variable: "--font-raleway",
});
const cinzel = Cinzel({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600"],
  variable: "--font-cinzel",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  variable: "--font-playfair",
});
const bebas_neue = Bebas_Neue({
  subsets: ["latin"],
  display: "swap",
  weight: ["400"],
  variable: "--font-bebas_neue",
});
const noto_sans = Noto_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "600", "900"],
  style: ["normal", "italic"],
  variable: "--font-noto_sans",
});
const noto_sans_display = Noto_Sans_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["600"],
  variable: "--font-noto_sans_display",
});

export const metadata: Metadata = {
  title: "NP Advocacia",
  description: "Sempre prestanto a melhor serviço",
  openGraph: {
    images: logo.src,
    title: "NP Advocacia",
    description: "Sempre prestanto a melhor serviço",
  },
  verification: {
    google: "6qwhqSmhLG592YlPv7y2bGN8aK0ujXPdnBSGC_rg74g",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        className={`${bai_jamjuree.variable} ${raleway.variable} ${cinzel.variable} ${playfair.variable} 
          ${bebas_neue.variable} ${noto_sans.variable} ${noto_sans_display.variable}`}
      >
        <Navbar />
        {children}
        {/* <ReviewsReq /> */}
        <Footer />
      </body>
    </html>
  );
}

import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: "Zekipia | Pubs Ads, vidéos IA et tunnels de vente automatisés",
  description:
    "Des pubs Ads, des vidéos IA et des tunnels de vente automatisés, prêts à lancer. Et 45 outils IA et marketing à récupérer gratuitement.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${inter.variable} ${archivo.variable}`}>{children}</body>
    </html>
  );
}

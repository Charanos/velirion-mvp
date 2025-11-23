import type { Metadata } from "next";
import { Nunito, Montserrat, Inter, JetBrains_Mono } from "next/font/google";
import "../globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "900"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Velirion | Multi-Chain DeFi Ecosystem with Staking & Governance",
  description: "Earn by participating, not just holding. Decentralized token platform with 25% APR staking, community DAO, and presale phases. Built on Ethereum & Solana. Audited & secure.",
  keywords: "DeFi, staking, DAO, presale, Ethereum token, Solana token, crypto governance",
  openGraph: {
    title: "Velirion | Multi-Chain DeFi Ecosystem",
    description: "Earn by participating, not just holding. Join 12,000+ holders earning passive income through Africa's fastest-growing Web3 community.",
    type: "website",
    url: "https://velirion.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velirion | Multi-Chain DeFi Ecosystem",
    description: "Earn by participating, not just holding. Join 12,000+ holders earning passive income.",
  },
  robots: "index, follow",
};

export default function SiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${nunito.variable} ${montserrat.variable} ${inter.variable} ${jetbrainsMono.variable} antialiased bg-velirion-void text-white min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}

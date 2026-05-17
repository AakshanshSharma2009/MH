import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Web3Provider } from "@/context/Web3Provider";
import { UGFWrapper } from "@/context/UGFWrapper";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "GiveChain — Web3 Donation & Reward Portal",
  description: "Donate to global causes using gasless Mock USD transactions on Base Sepolia. Earn NFT badges as proof of impact.",
  keywords: ["Web3", "donation", "NFT", "Base Sepolia", "gasless", "UGF", "crypto charity"],
  openGraph: {
    title: "GiveChain — Web3 Donation Portal",
    description: "Gasless donations powered by the Universal Gas Framework on Base Sepolia.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen flex flex-col">
        <Web3Provider>
          <UGFWrapper>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </UGFWrapper>
        </Web3Provider>
      </body>
    </html>
  );
}

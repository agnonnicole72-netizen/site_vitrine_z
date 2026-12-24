import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import TopTicker from "@/components/TopTicker";
import PatnersSection from "@/components/PartnersSection";
import Accueil from "@/components/accueil"
import About from "@/components/About"
import { Inter } from "next/font/google"
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css";


const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
})

const inters = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZIBO FINANCES — Inclusion & Solutions Financières",
  description:
    "Services financiers, éducation financière, formations et accompagnement pour un impact durable.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={jakarta.variable}
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <Navigation />
        <main className="flex-1">{children}
          <Accueil />
          <About />
        </main>
        <Footer />
      </body>
    </html>
  );
}
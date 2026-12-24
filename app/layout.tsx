import type { Metadata, Viewport } from "next"
import { Poppins } from "next/font/google"
import Decoupes from "@/components/decoupes"
import BarreContact from "@/components/barre-contact"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import { site, urlSite } from "@/lib/site"
import "./globals.css"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
})

const titre = "ZIBO FINANCES | Conseil, épargne et formation financière au Bénin"
const description =
  "Conseil financier, épargne, financement et formations à la Bourse au Bénin. ZIBO FINANCES accompagne particuliers, entrepreneurs et organisations, pas à pas."

export const metadata: Metadata = {
  metadataBase: new URL(urlSite),
  title: { default: titre, template: `%s | ${site.nom}` },
  description,
  applicationName: site.nom,
  openGraph: { type: "website", locale: "fr_BJ", siteName: site.nom, title: titre, description },
  twitter: { card: "summary_large_image", title: titre, description },
}

export const viewport: Viewport = { themeColor: "#0074bd" }

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={poppins.variable}>
      <body className="flex min-h-dvh flex-col bg-white text-nuit antialiased">
        <Decoupes />
        <BarreContact />
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}

"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Inter } from "next/font/google"
import Image from "next/image"


const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Formations", href: "#formations" },
  { label: "Réalisations & Impact", href: "#impact" },
  { label: "Partenaires", href: "#partenaires" },
  { label: "À propos", href: "#apropos" },
]

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState("#accueil")

  useEffect(() => {
    const handleScroll = () => {
      setHasScrolled(window.scrollY > 10)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Ferme automatiquement le menu mobile si on agrandit la fenêtre vers desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return (
    <nav
      className={`${inter.className} sticky top-0 z-50 bg-white border-b transition-all duration-200 ${
        hasScrolled || isMenuOpen
          ? "border-gray-200 shadow-xs"
          : "border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-25 gap-4">
          <div className="flex-shrink-0">
            <Link
              href="/"
              onClick={() => setActiveHref("#accueil")}
              className="flex items-center rounded-xl p-1"
            >
              <Image
                src="/images/logo.jpg"
                alt="Logo ZIBO FINANCES"
                width={80}
                height={80}
                priority
                unoptimized
                className="h-13 w-13 sm:h-15 sm:w-15 object-contain scale-125"
              />
            </Link>
          </div>

          {/* Navigation Desktop avec indicateur actif & trait animé */}
          <div className="hidden lg:flex items-center justify-center flex-1">
            <div className="flex items-center lg:space-x-6 xl:space-x-8">
              {navLinks.map((item) => {
                const isActive = activeHref === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setActiveHref(item.href)}
                    className={`group relative py-2.5 lg:text-[14px] xl:text-[15px] font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive
                        ? "text-[#0074BD] font-medium"
                        : "text-gray-900 hover:text-[#0074BD]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-[2.5px] rounded-full bg-[#0074BD] transition-all duration-300 ease-out ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Boutons d'action Desktop */}
          <div className="hidden lg:flex items-center flex-shrink-0 lg:space-x-2.5 xl:space-x-3">
            <Link href="/consultation">
              <Button
                variant="outline"
                className="border-[#0074BD] text-[#0074BD] hover:bg-[#0074BD]/10 bg-transparent lg:px-3.5 xl:px-4 h-10 lg:text-[13px] xl:text-[14px] font-medium whitespace-nowrap"
              >
                Prendre rendez-vous
              </Button>
            </Link>
            <Link href="/login">
              <Button className="bg-[#0074BD] hover:bg-[#234d8c] text-white lg:px-4 xl:px-5 h-10 lg:text-[13px] xl:text-[14px] font-medium whitespace-nowrap">
                Créer un compte
              </Button>
            </Link>
          </div>

          {/* Bouton Menu Mobile & Tablette (< 1024px) */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link href="/consultation" className="hidden sm:block">
              <Button
                size="sm"
                variant="outline"
                className="border-[#0074BD] text-[#0074BD] hover:bg-[#0074BD]/10 bg-transparent text-xs whitespace-nowrap"
              >
                Rendez-vous
              </Button>
            </Link>

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-[#0074BD] p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0074BD]/30"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu Mobile & Tablette déroulant */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-3 pb-5 space-y-1">
            {navLinks.map((item) => {
              const isActive = activeHref === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`block rounded-lg px-3 py-2.5 text-[16px] sm:text-[17px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#0074BD]/10 text-[#0074BD] font-semibold border-l-4 border-[#0074BD]"
                      : "text-gray-700 hover:bg-[#0074BD]/5 hover:text-[#0074BD]"
                  }`}
                  onClick={() => {
                    setActiveHref(item.href)
                    setIsMenuOpen(false)
                  }}
                >
                  {item.label}
                </Link>
              )
            })}

            <div className="pt-4 mt-3 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 px-1">
              <Link href="/consultation" onClick={() => setIsMenuOpen(false)}>
                <Button
                  variant="outline"
                  className="w-full border-[#0074BD] text-[#0074BD] hover:bg-[#0074BD]/10 bg-transparent text-[15px] h-11"
                >
                  Prendre rendez-vous
                </Button>
              </Link>
              <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-[#0074BD] hover:bg-[#234d8c] text-white text-[15px] h-11">
                  Créer un compte
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { liens } from "@/lib/site"

export default function Navigation() {
  const [ouvert, setOuvert] = useState(false)

  useEffect(() => {
    if (!ouvert) return
    const surTouche = (e: KeyboardEvent) => e.key === "Escape" && setOuvert(false)
    window.addEventListener("keydown", surTouche)
    return () => window.removeEventListener("keydown", surTouche)
  }, [ouvert])

  return (
    <header className="sticky top-0 z-50 border-b border-trait bg-white">
      <nav aria-label="Navigation principale" className="mx-auto flex h-20 max-w-[1360px] items-center gap-2 pl-5 lg:gap-8 pr-3 sm:px-8">
        <Link href="/#accueil" onClick={() => setOuvert(false)} className="shrink-0">
          <Image src="/images/logo-zibo.png" alt="ZIBO FINANCES, accueil" width={492} height={386} loading="eager" sizes="76px" className="h-14 w-auto" />
        </Link>
        <ul className="ml-auto hidden items-center gap-8 lg:flex">
          {liens.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} className="py-2 font-medium decoration-soleil decoration-[3px] underline-offset-8 hover:underline">{label}</Link>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <Button asChild className="h-12 bg-soleil px-3 text-sm min-[360px]:px-5 min-[360px]:text-base font-semibold text-nuit shadow-none hover:bg-nuit hover:text-white">
            <Link href="/#contact" onClick={() => setOuvert(false)}>Rendez-vous</Link>
          </Button>
          <button
            type="button"
            onClick={() => setOuvert(!ouvert)}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
            className="grid size-12 place-items-center lg:hidden"
          >
            {ouvert ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>
      </nav>
      <ul id="menu-mobile" hidden={!ouvert} className="menu-mobile absolute inset-x-0 top-full rounded-b-3xl border-b border-trait bg-white px-5 py-4 sm:px-8 lg:hidden">
        {liens.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} onClick={() => setOuvert(false)} className="titre block py-3.5 text-2xl">{label}</Link>
          </li>
        ))}
      </ul>
    </header>
  )
}

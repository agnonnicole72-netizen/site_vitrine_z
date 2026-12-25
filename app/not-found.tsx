import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = { title: "Page introuvable" }

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1360px] px-5 py-20 sm:px-8 lg:py-32">
      <h1 className="titre text-4xl sm:text-6xl">Page introuvable</h1>
      <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-texte">
        Cette page n’existe pas ou a été déplacée. Revenez à l’accueil pour retrouver nos services et nos formations.
      </p>
      <Button asChild className="mt-8 h-14 px-7 text-base font-semibold shadow-none hover:bg-nuit">
        <Link href="/">Retour à l’accueil</Link>
      </Button>
    </section>
  )
}

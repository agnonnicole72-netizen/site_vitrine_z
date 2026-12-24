import Link from "next/link"
import Diaporama from "@/components/diaporama"
import { Button } from "@/components/ui/button"

export default function Accueil() {
  return (
    <section id="accueil" className="scroll-mt-20 border-b-[12px] border-bleu">
      <div className="mx-auto grid max-w-[1360px] px-5 pt-12 sm:px-8 md:grid-cols-[1fr_minmax(0,44%)] md:gap-6 lg:pt-6">
        <div className="self-center pb-10 md:pb-16 lg:py-16">
          <h1 className="titre text-[clamp(2.4rem,11vw,3.6rem)] md:text-[clamp(3rem,6.3vw,5.6rem)]">
            <span className="block whitespace-nowrap">Votre argent,</span>{" "}
            <span className="block whitespace-nowrap pl-[0.75em] pas [--recul:-0.75em]">plus clair,</span>{" "}
            <span className="block whitespace-nowrap pl-[1.5em] text-bleu pas [--recul:-1.5em] [animation-delay:150ms]">pas à pas.</span>
          </h1>
          <p className="mt-8 max-w-[35rem] text-lg leading-relaxed text-texte lg:text-xl lg:leading-relaxed">
            Conseil et éducation financière : épargnez, gérez votre budget et préparez vos
            projets avec un accompagnement adapté à votre situation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-14 bg-soleil px-7 text-base font-semibold text-nuit shadow-none hover:bg-nuit hover:text-white">
              <Link href="/#services">Découvrir nos services</Link>
            </Button>
            <Button asChild variant="outline" className="h-14 border-2 border-nuit bg-transparent px-7 text-base font-semibold shadow-none hover:bg-nuit hover:text-white">
              <Link href="/#formations">Voir les formations</Link>
            </Button>
          </div>
        </div>
        <Diaporama />
      </div>
    </section>
  )
}

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { LienDemande } from "@/components/demande"
import { formations } from "@/lib/site"

export default function Formations() {
  return (
    <section id="formations" aria-labelledby="formations-titre" className="scroll-mt-20 bg-ciel">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div className="apparition lg:pb-12">
            <h2 id="formations-titre" className="titre text-4xl sm:text-5xl lg:text-6xl">Nos formations</h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-texte">
              Des séances pratiques, sans jargon. Choisissez un thème : nous vous répondons avec
              les prochaines dates et le tarif.
            </p>
          </div>
          <Image
            src="/images/marchande-pagnes.jpg"
            alt="Une commerçante range des pagnes colorés sur son étal"
            width={1500}
            height={833}
            sizes="(min-width: 1024px) 620px, calc(100vw - 40px)"
            className="aspect-[2/1] w-full rounded-3xl object-cover lg:rounded-b-none lg:rounded-t-[32px] object-[50%_20%]"
          />
        </div>
        <ul className="mt-6 grid gap-px overflow-clip rounded-3xl bg-trait md:grid-cols-2 lg:mt-0 lg:rounded-[32px] lg:rounded-tr-none">
          {formations.map(({ id, titre, texte, cible }) => (
            <li key={id} id={id} className="scroll-mt-24 bg-white">
              <div className="apparition flex h-full flex-col items-start p-6 sm:p-10">
                <h3 className="titre max-w-[22rem] text-2xl leading-[1.1] sm:text-[1.75rem]">{titre}</h3>
                <p className="mt-4 max-w-[30rem] text-lg leading-relaxed text-texte">{texte}</p>
                <p className="mb-7 mt-4 font-semibold">Pour : {cible.toLowerCase()}</p>
                <Button asChild className="mt-auto h-12 px-6 text-base font-semibold shadow-none hover:bg-nuit">
                  <LienDemande sujet={`Formation : ${titre}`} aria-label={`S’inscrire : ${titre}`}>S’inscrire</LienDemande>
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

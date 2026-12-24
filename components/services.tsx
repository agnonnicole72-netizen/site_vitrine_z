import Link from "next/link"
import { cn } from "@/lib/utils"
import { LienDemande } from "@/components/demande"
import { services } from "@/lib/site"

/* Each service is one step higher than the previous one */
const marches = [
  "bg-ciel rounded-tr-3xl lg:rounded-tr-none lg:pb-10",
  "bg-azur lg:pb-28",
  "fond-fonce bg-bleu text-white lg:pb-46",
  "fond-fonce bg-nuit text-white lg:rounded-tr-[32px] lg:pb-64",
]
const retraits = ["min-[360px]:ml-[18%]", "min-[360px]:ml-[12%]", "min-[360px]:ml-[6%]", "ml-0"]
const lien = "mt-6 inline-block border-b-2 border-current py-1 font-semibold hover:border-transparent"

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-titre" className="scroll-mt-20">
      <div className="mx-auto max-w-[1360px] px-5 pt-16 sm:px-8 lg:pt-24">
        <div className="lg:w-[48%]">
          <h2 id="services-titre" className="titre text-4xl sm:text-5xl lg:text-6xl">Nos services</h2>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-texte">
            Quatre façons d’avancer. Commencez par celle qui correspond à votre besoin.
          </p>
        </div>
        <div className="escalier mt-10 grid lg:-mt-16 lg:grid-cols-4 lg:items-end">
          {services.map(({ id, titre, texte, points }, i) => (
            <article key={id} id={id} className={cn("marche scroll-mt-24 rounded-tl-3xl p-6 sm:p-8 lg:rounded-tl-[32px] min-[360px]:lg:ml-0 lg:px-7", marches[i], retraits[i])}>
              <h3 className="titre text-[1.75rem]">{titre}</h3>
              <p className="mt-4 leading-relaxed lg:min-h-[6.6rem]">{texte}</p>
              <ul className="mt-5 space-y-1.5 font-semibold">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {titre === "Formation" ? (
                <Link href="/#formations" className={lien}>Voir les formations</Link>
              ) : (
                <LienDemande sujet={`Service : ${titre}`} aria-label={`Prendre rendez-vous : ${titre}`} className={lien}>
                  Prendre rendez-vous
                </LienDemande>
              )}
            </article>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="h-3 bg-nuit" />
    </section>
  )
}

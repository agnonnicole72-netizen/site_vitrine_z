import Image from "next/image"
import Link from "next/link"
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react"
import { formations, services, site } from "@/lib/site"

const colonnes = [
  { titre: "Services", entrees: services.map(({ id, titre }) => ({ label: titre, href: `/#${id}` })) },
  { titre: "Formations", entrees: formations.map(({ id, titre, titreCourt }) => ({ label: titreCourt ?? titre, href: `/#${id}` })) },
]

const contacts = [
  { Icone: Phone, valeur: site.telephoneAffiche, href: `tel:${site.telephone}` },
  { Icone: Mail, valeur: site.email, href: `mailto:${site.email}` },
  { Icone: MapPin, valeur: site.adresse },
]

const titreColonne = "text-lg font-semibold text-bleu"
const liste = "mt-4 space-y-1"
const lien = "inline-block whitespace-nowrap py-1.5 leading-6 decoration-soleil decoration-2 underline-offset-[6px] hover:underline"

export default function Footer() {
  return (
    <footer className="bg-white text-nuit">
      <div className="mx-auto grid max-w-[1360px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[repeat(3,auto)] md:justify-between lg:grid-cols-[repeat(4,auto)] lg:py-20">
        <Image src="/images/logo-zibo.png" alt="ZIBO FINANCES" width={492} height={386} sizes="165px" className="h-28 w-auto md:col-span-full lg:col-span-1 lg:h-32" />
        <nav aria-label="Pied de page" className="contents">
          {colonnes.map(({ titre, entrees }) => (
            <div key={titre}>
              <h2 className={titreColonne}>{titre}</h2>
              <ul className={liste}>
                {entrees.map(({ label, href }) => (
                  <li key={href}><Link href={href} className={lien}>{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <address className="not-italic">
          <h2 className={titreColonne}>Contact</h2>
          <ul className={liste}>
            {contacts.map(({ Icone, valeur, href }) => (
              <li key={valeur} className="flex items-center gap-3">
                <Icone aria-hidden="true" className="size-5 shrink-0 text-bleu" />
                {href ? <a href={href} className={lien}>{valeur}</a> : <span className="whitespace-nowrap py-1.5 leading-6">{valeur}</span>}
              </li>
            ))}
          </ul>
        </address>
      </div>
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-trait py-5">
          <p>© 2026 {site.nom}. Tous droits réservés.</p>
          <a href="#" className="inline-flex items-center gap-2 py-1.5 font-medium underline-offset-4 hover:underline">
            Retour en haut <ArrowUp aria-hidden="true" className="size-5 text-bleu" />
          </a>
        </div>
      </div>
    </footer>
  )
}

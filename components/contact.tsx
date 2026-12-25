import { Mail, MapPin, Phone } from "lucide-react"
import FormulaireDiffere from "@/components/formulaire-differe"
import { site } from "@/lib/site"

const coordonnees = [
  {
    Icone: MapPin,
    nom: "Notre adresse",
    valeur: site.adresse,
    href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.adresse)}`,
    lien: "Voir sur la carte",
  },
  { Icone: Phone, nom: "Téléphone", valeur: site.telephoneAffiche, href: `tel:${site.telephone}` },
  { Icone: Mail, nom: "E-mail", valeur: site.email, href: `mailto:${site.email}` },
]

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-titre" className="scroll-mt-20 bg-bleu text-white">
      <div className="mx-auto grid max-w-[1360px] grid-cols-[minmax(0,1fr)] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28">
        <div className="fond-fonce apparition">
          <h2 id="contact-titre" className="titre whitespace-nowrap text-[clamp(1.7rem,10.5vw,2.25rem)] sm:text-5xl lg:text-[2.4rem] xl:text-[3.2rem]">Contactez-nous</h2>
          <p className="mt-6 max-w-[27rem] text-lg leading-relaxed">
            Passez nous voir, appelez-nous ou remplissez le formulaire pour prendre rendez-vous.
          </p>
          <dl className="mt-10 border-b border-white/35">
            {coordonnees.map(({ Icone, nom, valeur, href, lien }) => (
              <div key={nom} className="grid grid-cols-[auto_1fr] gap-x-4 border-t border-white/35 py-5">
                <Icone aria-hidden="true" className="row-span-2 mt-0.5 size-6 text-soleil" />
                <dt>{nom}</dt>
                <dd className="mt-1 text-lg font-semibold min-[360px]:text-xl sm:text-2xl">
                  {lien ? valeur : <a href={href} className="underline-offset-4 hover:underline">{valeur}</a>}
                  {lien && (
                    <a href={href} target="_blank" rel="noreferrer" className="mt-2 block w-fit text-base font-medium underline underline-offset-4 hover:text-soleil">{lien}</a>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <FormulaireDiffere />
      </div>
    </section>
  )
}

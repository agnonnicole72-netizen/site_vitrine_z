import { Mail, MapPin, Phone } from "lucide-react"
import { site } from "@/lib/site"

const lien = "flex items-center gap-1.5 sm:gap-2 py-2.5 underline-offset-4 hover:underline"

export default function BarreContact() {
  return (
    <address className="fond-fonce bg-bleu text-[13px] font-medium sm:text-sm not-italic text-white">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-2 whitespace-nowrap px-5 sm:justify-start sm:gap-8 sm:px-8">
        <a href={`tel:${site.telephone}`} aria-label={`Appeler le ${site.telephoneAffiche}`} className={lien}>
          <Phone aria-hidden="true" className="size-4 text-soleil" />
          {site.telephoneAffiche}
        </a>
        <a href={`mailto:${site.email}`} className={`${lien} max-sm:hidden`}>
          <Mail aria-hidden="true" className="size-4 text-soleil" />
          {site.email}
        </a>
        <span className="flex items-center gap-1.5 py-2.5 max-[359px]:hidden sm:ml-auto sm:gap-2">
          <MapPin aria-hidden="true" className="size-4 text-soleil" />
          {site.adresse}
        </span>
      </div>
    </address>
  )
}

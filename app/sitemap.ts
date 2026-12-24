import type { MetadataRoute } from "next"
import { urlSite } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${urlSite}/`, images: [`${urlSite}/images/accueil-conseiller.jpg`] }]
}

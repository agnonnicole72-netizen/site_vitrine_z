import { Suspense } from "react"
import type { Metadata } from "next"
import DonneesStructurees from "@/components/donnees-structurees"
import Accueil from "@/components/accueil"
import About from "@/components/About"
import Services from "@/components/services"
import Resultats from "@/components/resultats"
import Formations from "@/components/formations"
import Profils from "@/components/profils"
import Engagements from "@/components/engagements"
import Questions from "@/components/questions"
import Contact from "@/components/contact"
import { DemandeProvider } from "@/components/demande"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  return (
    /* Each Suspense boundary hydrates on its own, which keeps the main thread responsive */
    <DemandeProvider>
      <DonneesStructurees />
      <Accueil />
      <Suspense><Services /></Suspense>
      <Suspense><About /></Suspense>
      <Suspense><Resultats /></Suspense>
      <Suspense><Formations /></Suspense>
      <Suspense><Profils /></Suspense>
      <Suspense><Engagements /></Suspense>
      <Suspense><Questions /></Suspense>
      <Suspense><Contact /></Suspense>
    </DemandeProvider>
  )
}

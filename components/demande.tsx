"use client"

import { createContext, useContext, useState } from "react"
import Link from "next/link"

type Demande = { sujet: string; setSujet: (sujet: string) => void }

const DemandeContext = createContext<Demande>({ sujet: "", setSujet: () => {} })

export const useDemande = () => useContext(DemandeContext)

export function DemandeProvider({ children }: { children: React.ReactNode }) {
  const [sujet, setSujet] = useState("")
  return <DemandeContext.Provider value={{ sujet, setSujet }}>{children}</DemandeContext.Provider>
}

/* Goes to the contact form with the subject already selected */
export function LienDemande({ sujet, ...props }: { sujet: string } & Omit<React.ComponentProps<typeof Link>, "href">) {
  const { setSujet } = useDemande()
  return <Link {...props} href="/#contact" onClick={() => setSujet(sujet)} />
}

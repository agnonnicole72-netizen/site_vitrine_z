"use client"

import { useEffect, useRef, useState } from "react"
import dynamic from "next/dynamic"

const FormulaireContact = dynamic(() => import("@/components/formulaire-contact"), { ssr: false })

/*
 * The form carries most of the page's script, so it only loads when the visitor gets near it.
 * The minimum heights match the rendered form and prevent any layout shift.
 */
export default function FormulaireDiffere() {
  const ref = useRef<HTMLDivElement>(null)
  const [proche, setProche] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const observateur = new IntersectionObserver(
      ([entree]) => entree.isIntersecting && setProche(true),
      { rootMargin: "1500px" },
    )
    observateur.observe(ref.current)
    return () => observateur.disconnect()
  }, [])

  return (
    <div ref={ref} className="min-h-[980px] rounded-3xl bg-white sm:min-h-[658px] lg:min-h-[684px] lg:self-start lg:rounded-[32px] xl:min-h-[658px]">
      {proche && <FormulaireContact />}
    </div>
  )
}

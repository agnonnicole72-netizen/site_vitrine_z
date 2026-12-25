"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

const DUREE = 6000

const photos = [
  { src: "/images/accueil-conseiller.jpg", alt: "Un homme souriant en costume bleu" },
  { src: "/images/accueil-formatrice.jpg", alt: "Une femme souriante, bras croisés, devant un tableau blanc" },
  { src: "/images/accueil-commercant.jpg", alt: "Un commerçant assis dans sa boutique d’artisanat" },
  { src: "/images/accueil-reunion.jpg", alt: "Une équipe en réunion autour d’une grande table" },
]

const bouton = "grid size-10 place-items-center rounded-full transition-colors hover:bg-ciel"

export default function Diaporama() {
  const piste = useRef<HTMLUListElement>(null)
  const [actif, setActif] = useState(0)
  const [lecture, setLecture] = useState(true)
  const [survol, setSurvol] = useState(false)

  const aller = (index: number) => {
    const el = piste.current
    if (el) el.scrollTo({ left: ((index + photos.length) % photos.length) * el.clientWidth })
  }

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setLecture(false)
  }, [])

  // Restarts on every slide change so a manual move always gets its full duration
  useEffect(() => {
    if (!lecture || survol) return
    const minuteur = setTimeout(() => aller(actif + 1), DUREE)
    return () => clearTimeout(minuteur)
  }, [lecture, survol, actif])

  return (
    <div
      role="region"
      aria-roledescription="carrousel"
      aria-label="Photos de présentation"
      onMouseEnter={() => setSurvol(true)}
      onMouseLeave={() => setSurvol(false)}
      onFocusCapture={() => setSurvol(true)}
      onBlurCapture={() => setSurvol(false)}
      className="relative ml-auto w-full min-w-0 self-end"
    >
      <div className="marches-montantes">
        <ul
          ref={piste}
          onScroll={({ currentTarget: el }) => setActif(Math.round(el.scrollLeft / el.clientWidth))}
          className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
        >
          {photos.map(({ src, alt }, i) => (
            <li key={src} aria-hidden={i !== actif} data-photo className="w-full shrink-0 snap-start snap-always">
              <Image
                src={src}
                alt={alt}
                width={1200}
                height={1260}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                sizes="(min-width: 1360px) 580px, (min-width: 768px) 44vw, calc(100vw - 40px)"
                className="aspect-[1200/1260] w-full object-cover"
              />
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute bottom-4 right-4 flex items-center rounded-full bg-white p-1 text-nuit sm:bottom-6 sm:right-6">
        <button type="button" onClick={() => aller(actif - 1)} aria-label="Photo précédente" className={bouton}>
          <ChevronLeft className="size-5" />
        </button>
        <span aria-hidden="true" className="flex gap-1.5 px-1">
          {photos.map(({ src }, i) => (
            <span key={src} className={cn("h-2 rounded-full transition-all duration-300", i === actif ? "w-6 bg-bleu" : "w-2 bg-azur")} />
          ))}
        </span>
        <button type="button" onClick={() => aller(actif + 1)} aria-label="Photo suivante" className={bouton}>
          <ChevronRight className="size-5" />
        </button>
        <button type="button" onClick={() => setLecture(!lecture)} aria-label={lecture ? "Arrêter le défilement" : "Lancer le défilement"} className={bouton}>
          {lecture ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      </div>
    </div>
  )
}

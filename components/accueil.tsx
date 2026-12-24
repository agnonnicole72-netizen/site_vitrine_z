"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Bricolage_Grotesque, Figtree } from "next/font/google"
import { CalendarCheck, GraduationCap, Handshake, MessagesSquare, PiggyBank } from "lucide-react"

const police = Figtree({ subsets: ["latin"] })
const policeTitre = Bricolage_Grotesque({ subsets: ["latin"] })

// Photo ronde au centre du cercle, par exemple "/images/atelier.jpg".
// Tant qu’elle est vide, le nom de l’entreprise s’affiche.
const photoCentre = ""

// Portraits : placez vos fichiers dans public/images puis indiquez leur chemin,
// par exemple photo: "/images/conseil.jpg". Sans photo, une icône s’affiche.
// Les positions placent chaque carte sur le cercle.
const cartes = [
  { titre: "Conseil", texte: "Des choix éclairés", photo: "", Icone: MessagesSquare, position: "left-[75%] top-[17%]" },
  { titre: "Épargne", texte: "Préparer vos projets", photo: "", Icone: PiggyBank, position: "left-[81%] top-[69%]" },
  { titre: "Accompagnement", texte: "Un suivi sur mesure", photo: "", Icone: Handshake, position: "left-[31%] top-[88%]" },
  { titre: "Formation", texte: "Comprendre vos finances", photo: "", Icone: GraduationCap, position: "left-[19%] top-[33%]" },
]

const animations = `
  @keyframes tourner { to { transform: rotate(360deg); } }
  .orbite { transform-origin: 50px 50px; animation: tourner 60s linear infinite; }
  .hero-visible [data-rdv-flottant] { visibility: hidden; }
  @media (prefers-reduced-motion: reduce) { .orbite { animation: none; } }
`

export default function Accueil() {
  const hero = useRef<HTMLElement>(null)

  // Masque le bouton flottant tant que le Hero est visible
  useEffect(() => {
    if (!hero.current) return
    const observateur = new IntersectionObserver(
      ([entree]) => document.body.classList.toggle("hero-visible", entree.isIntersecting),
      { threshold: 0.3 },
    )
    observateur.observe(hero.current)
    return () => {
      observateur.disconnect()
      document.body.classList.remove("hero-visible")
    }
  }, [])

  return (
    <section ref={hero} id="accueil" className={`${police.className} overflow-hidden bg-white py-14 lg:py-24`}>
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-5 sm:px-10 lg:grid-cols-2 lg:px-20">
        <div className="max-w-2xl text-[#2F3337]">
          <h1 className={`${policeTitre.className} text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl xl:text-[54px]`}>
            <span className="block transition duration-300 hover:text-[#0876B9] motion-safe:hover:translate-x-2">Votre argent,</span>
            <span className="block transition duration-300 hover:text-[#0876B9] motion-safe:hover:translate-x-2">plus clair, pas à pas.</span>
          </h1>

          <p className="mt-6 text-lg leading-8 transition duration-300 hover:text-[#1C2126] motion-safe:hover:translate-x-1 text-[#4A5157] sm:text-xl">
            Conseil et éducation financière : épargnez, gérez votre budget et
            préparez vos projets avec un accompagnement adapté à votre situation.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/rendez-vous"
              className="inline-flex transition duration-300 motion-safe:hover:-translate-y-1 h-14 items-center justify-center gap-3 rounded-xl bg-[#0876B9] px-7 font-semibold text-white hover:bg-[#06649D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0876B9] focus-visible:ring-offset-2"
            >
              <CalendarCheck className="h-5 w-5" aria-hidden="true" />
              Prendre rendez-vous
            </Link>
            <Link
              href="/formations"
              className="inline-flex transition duration-300 motion-safe:hover:-translate-y-1 h-14 items-center justify-center rounded-xl border border-[#0876B9]/40 px-7 font-semibold text-[#0876B9] hover:bg-[#F5FAFD] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0876B9]"
            >
              Voir nos formations
            </Link>
          </div>
        </div>

        {/* Illustration : un cercle fin qui relie les quatre services */}
        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <style>{animations}</style>
          <svg viewBox="0 0 100 100" className="h-full w-full" fill="none" stroke="#0876B9" aria-hidden="true">
            {/* vectorEffect garde des traits d'un pixel à toutes les tailles */}
            <circle cx="50" cy="50" r="48" strokeOpacity=".18" vectorEffect="non-scaling-stroke" />
            <circle cx="50" cy="50" r="40" strokeOpacity=".65" vectorEffect="non-scaling-stroke" />
            <circle cx="50" cy="50" r="27" fill="#0876B9" fillOpacity=".06" stroke="none" />
            <g className="orbite">
              {/* Un seul arc et son point, pour suggérer la progression */}
              <path d="M50 2 A48 48 0 0 1 91.6 26" strokeWidth="1.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
              <circle cx="91.6" cy="26" r=".9" fill="#0876B9" stroke="none" />
            </g>
          </svg>

          <div className="absolute inset-[23%] flex items-center justify-center overflow-hidden rounded-full">
            {photoCentre ? (
              <img src={photoCentre} alt="Accompagnement chez ZIBO Finances" className="h-full w-full object-cover" />
            ) : (
              <p className="text-lg font-semibold text-[#0876B9] transition duration-300 motion-safe:hover:scale-110 sm:text-2xl">ZIBO Finances</p>
            )}
          </div>

          <ul>
            {cartes.map(({ titre, texte, photo, Icone, position }) => (
              <li key={titre} className={`absolute ${position} -translate-x-1/2 -translate-y-1/2`}>
                <div
                  className="group flex cursor-default items-center gap-3 whitespace-nowrap transition duration-300 hover:border-[#0876B9] motion-safe:hover:-translate-y-1 motion-safe:hover:scale-105 rounded-2xl border border-[#0876B9]/25 bg-white py-2 pl-2 pr-3 shadow-[0_8px_24px_-12px_rgba(8,118,185,0.35)] sm:py-3 sm:pl-3 sm:pr-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0876B9] text-white transition duration-300 motion-safe:group-hover:rotate-12 sm:h-12 sm:w-12">
                    {photo ? (
                      <img src={photo} alt="" className="h-full w-full rounded-full object-cover" />
                    ) : (
                      <Icone className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} aria-hidden="true" />
                    )}
                  </span>
                  <span className="text-[#1C2126]">
                    <span className="block text-sm font-bold transition duration-300 group-hover:text-[#0876B9] sm:text-lg">{titre}</span>
                    <span className="hidden text-base font-medium text-[#343A40] sm:block">{texte}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
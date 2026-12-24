"use client"

import Link from "next/link"
import { Poppins } from "next/font/google"

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500"],
})

const messages = [
  {
    text: "Solutions financières et accompagnement vers l'inclusion économique",
    href: "#services",
  },
  {
    text: "Formations pratiques en éducation financière et gestion budgétaire",
    href: "#formations",
  },
  {
    text: "Prenez rendez-vous avec nos conseillers pour étudier votre projet",
    href: "/consultation",
  },
]

export default function TopTicker() {
  return (
    <div
      className={`${poppins.className} bg-[#2b5ea8] text-white border-b border-white/10`}
    >
      {/* Conteneur aligné sur la largeur du site */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Zone de défilement contenue (pas sur toute la largeur de l'écran) */}
        <div className="group relative mx-auto max-w-3xl overflow-hidden py-2.5 sm:py-3">
          {/* Légers fondus sur les bords gauche/droite pour un rendu doux */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#2b5ea8] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#2b5ea8] to-transparent" />

          <div className="flex w-max items-center animate-marquee-slow group-hover:[animation-play-state:paused]">
            {[0, 1].map((loopIndex) => (
              <div key={loopIndex} className="flex items-center shrink-0">
                {messages.map((item, idx) => (
                  <Link
                    key={`${loopIndex}-${idx}`}
                    href={item.href}
                    className="inline-flex items-center mx-8 text-xs sm:text-sm font-normal text-white/95 hover:text-white whitespace-nowrap"
                  >
                    <span>{item.text}</span>
                    <span className="ml-8 text-white/35">•</span>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
"use client"

import { useState } from "react"
import Link from "next/link"
import { Figtree } from "next/font/google"
import { ArrowRight } from "lucide-react"
import AnimatedCounter from "@/components/animated-counter"

const police = Figtree({ subsets: ["latin"] })

const styles = `#about, #about * { font-family: ${police.style.fontFamily} !important; }`

// Chaque phrase : début, mots en orange, fin
const engagements = [
  ["Vous recevez une ", "grille tarifaire écrite", " avant de signer."],
  ["Nous expliquons chaque produit et chaque risque ", "simplement", "."],
  ["Chaque recommandation vous est ", "résumée par écrit", "."],
  ["Votre ", "profil de risque", " est validé ensemble, puis suivi."],
]

const profiles = {
  particulier: {
    label: "Particulier",
    photo: "", // ex. "/images/particulier.jpg"
    chronologique: true,
    intro: "Vous voulez épargner mieux et investir sans jargon.",
    steps: [
      "Un premier bilan de votre capacité d’épargne",
      "Une initiation guidée à la Bourse",
      "L’ouverture de votre compte-titres",
      "Un point régulier, en langage clair",
    ],
    cta: { label: "Voir nos formations", href: "/formations" },
  },
  entrepreneur: {
    label: "Entrepreneur",
    photo: "", // ex. "/images/entrepreneur.jpg"
    chronologique: true,
    intro: "Vous devez financer, structurer ou faire grandir votre activité.",
    steps: [
      "Un diagnostic financier de votre entreprise",
      "La préparation de votre dossier de financement",
      "Une formation aux mécanismes de levée de fonds",
      "Un accompagnement technique jusqu’à l’accès au financement",
    ],
    cta: { label: "Prendre rendez-vous", href: "/contact" },
  },
  organisation: {
    label: "Organisation",
    photo: "", // ex. "/images/organisation.jpg"
    chronologique: false,
    intro: "Vous gérez des fonds collectifs ou des projets d’intérêt général.",
    steps: [
      "Une politique de placement alignée sur vos objectifs",
      "Des ateliers de formation pour vos membres",
      "Un reporting simple pour vos instances",
      "Un accompagnement des projets d’épargne collectifs",
    ],
    cta: { label: "Nous contacter", href: "/contact" },
  },
}

type ProfileKey = keyof typeof profiles
const keys = Object.keys(profiles) as ProfileKey[]
const AGREMENT = ""

const stats = [
  { end: 2000, suffix: "+", label: "commerçants et entrepreneurs formés à la Bourse et au financement" },
  { end: 100, suffix: "+", label: "comptes-titres ouverts avec accompagnement technique" },
  { end: 10000, suffix: "+", goal: true, label: "entrepreneurs, artisans et jeunes diplômés" },
]

// Fleur décorative : un cœur, huit pétales et huit points
function Fleur({ className }: { className: string }) {
  return (
    <svg viewBox="-100 -100 200 200" fill="white" fillOpacity=".07" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      <circle r="20" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 45})`}>
          <ellipse cy="-58" rx="13" ry="24" />
          <circle cy="-90" r="6.5" transform="rotate(22.5)" />
        </g>
      ))}
    </svg>
  )
}

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"

export default function About() {
  const [active, setActive] = useState<ProfileKey>("particulier")

  return (
    <section id="about" aria-labelledby="about-titre" className="bg-white text-[#1C2126]">
      <style>{styles}</style>

      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 lg:px-20 lg:py-28">
        {/* Présentation */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-lg font-bold text-[#0876B9]">Qui sommes-nous ?</p>
            <h2 id="about-titre" className="mt-4 max-w-[14ch] text-balance text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">
              La finance, expliquée avant d’être vendue.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-[#434A50] lg:col-span-5 lg:col-start-8 lg:self-end">
            <p>
              Chez ZIBO FINANCES, nous croyons que chacun mérite un accompagnement clair,
              transparent et structuré pour bâtir son avenir financier en toute sérénité.
            </p>
            <p>
              Nous associons éducation financière, conseil personnalisé et outils pratiques pour
              aider particuliers, entrepreneurs et organisations à décider en connaissance de cause.
            </p>
            {AGREMENT && (
              <p className="text-sm leading-6">
                <strong>Cadre réglementaire :</strong> {AGREMENT} Tout investissement comporte un
                risque de perte en capital.
              </p>
            )}
            <Link href="/a-propos" className={`group inline-flex items-center gap-3 border-b-2 border-[#0876B9] pb-1 text-base font-bold text-[#0876B9] ${focus}`}>
              En savoir plus
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>

      </div>

      {/* Engagements */}
      <div className="relative flex items-center overflow-hidden bg-[#386FBA] text-white lg:min-h-[720px]">
        <Fleur className="-right-32 -top-36 h-[380px] w-[380px] lg:-right-24 lg:h-[620px] lg:w-[620px]" />
        <Fleur className="-bottom-40 -left-40 h-[340px] w-[340px] lg:h-[500px] lg:w-[500px]" />
        <div className="relative mx-auto w-full max-w-[1760px] px-5 py-20 sm:px-10 lg:px-[11%]">
          <h3 className="inline-flex items-center gap-3 rounded-xl border border-white/30 px-4 py-2 text-sm font-bold uppercase text-white/90">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/50" />
            Nos engagements
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white/50" />
          </h3>
          <ul className="mt-12 space-y-8 text-2xl font-bold leading-snug tracking-tight sm:text-3xl xl:text-[44px]">
            {engagements.map(([avant, accent, apres]) => (
              <li key={accent}>
                {avant}
                <span className="text-[#FF9F0A]">{accent}</span>
                {apres}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Profils */}
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-20 lg:py-20">
        <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">Un accompagnement qui s’adapte à vous</h3>
        <p className="mt-3 text-lg text-[#434A50]">Choisissez votre profil pour voir comment nous travaillons.</p>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="border-b border-[#D5DEE4]">
            {keys.map((key, n) => {
              const p = profiles[key]
              const ouvert = active === key
              const Liste = p.chronologique ? "ol" : "ul"
              return (
                <div key={key} className="border-t border-[#D5DEE4]">
                  <h4>
                    <button
                      type="button"
                      aria-expanded={ouvert}
                      aria-controls={`profil-${key}`}
                      onClick={() => setActive(key)}
                      onMouseEnter={() => setActive(key)}
                      onFocus={() => setActive(key)}
                      className={`flex w-full items-baseline gap-5 py-6 text-left text-2xl font-bold transition-colors hover:text-[#0876B9] ${focus} ${ouvert ? "text-[#1C2126]" : "text-[#6B737A]"}`}
                    >
                      <span aria-hidden="true" className="text-base text-[#0876B9]">0{n + 1}</span>
                      {p.label}
                    </button>
                  </h4>
                  <div id={`profil-${key}`} hidden={!ouvert} className="pb-8 sm:pl-10">
                    <p className="text-lg leading-8">{p.intro}</p>
                    <Liste className={`mt-5 space-y-3 pl-5 text-lg leading-7 text-[#434A50] marker:font-bold marker:text-[#0876B9] ${p.chronologique ? "list-decimal" : "list-disc"}`}>
                      {p.steps.map((step) => (
                        <li key={step} className="pl-2">{step}</li>
                      ))}
                    </Liste>
                    <Link href={p.cta.href} className={`mt-7 inline-flex h-14 items-center gap-3 rounded-lg bg-[#0876B9] px-7 font-bold text-white transition-colors hover:bg-[#0A5A8C] ${focus}`}>
                      {p.cta.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="relative min-h-[320px] self-start overflow-hidden rounded-2xl bg-[#EAF4FA] lg:sticky lg:top-24 lg:h-[560px]">
            {keys.map((key) => (
              <div
                key={key}
                aria-hidden={active !== key}
                className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${active === key ? "opacity-100" : "opacity-0"}`}
              >
                {profiles[key].photo ? (
                  <img src={profiles[key].photo} alt="" className="h-full w-full object-cover" />
                ) : (
                  <p className="text-[#0A5A8C]">Photo à ajouter : {profiles[key].label}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chiffres clés */}
      <dl className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-16 sm:px-10 md:grid-cols-3 lg:px-20">
        {stats.map((s) => (
          <div key={s.label} className={`flex flex-col border-t-2 pt-5 ${s.goal ? "border-dashed border-[#0876B9]" : "border-[#1C2126]"}`}>
            <dt className="order-2 mt-2 max-w-[30ch] text-lg leading-7 text-[#434A50]">
              {s.label}
            </dt>
            <dd className={`order-1 text-5xl font-bold tabular-nums tracking-tight lg:text-6xl ${s.goal ? "text-[#0876B9]" : ""}`}>
              {s.goal && <span className="mb-1 block text-lg tracking-normal">Objectif</span>}
              {s.goal ? "10 000" : <AnimatedCounter end={s.end} suffix={s.suffix} />}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
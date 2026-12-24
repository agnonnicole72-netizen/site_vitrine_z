import { ChevronDown } from "lucide-react"

export const questions = [
  { q: "Faut-il déjà connaître la Bourse ?", r: "Non. Nous proposons une initiation guidée, et chaque produit vous est expliqué simplement avant toute décision." },
  { q: "Combien coûte l’accompagnement ?", r: "Cela dépend de votre besoin. Vous recevez une grille tarifaire écrite avant de signer quoi que ce soit." },
  { q: "Puis-je perdre de l’argent en investissant ?", r: "Oui. Tout investissement comporte un risque de perte en capital. C’est pour cela que nous validons d’abord votre profil de risque avec vous." },
  { q: "Formez-vous des groupes ?", r: "Oui. Nous organisons des ateliers pour les membres des associations, groupements et institutions." },
  { q: "Pouvez-vous m’aider à obtenir un financement ?", r: "Nous préparons votre dossier et vous accompagnons sur le plan technique. La décision finale appartient à l’organisme qui finance." },
]

export default function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-titre" className="scroll-mt-20">
      <div className="mx-auto grid max-w-[1360px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-12 lg:py-28">
        <h2 id="questions-titre" className="titre text-4xl sm:text-5xl">Questions fréquentes</h2>
        <div className="apparition">
          {questions.map(({ q, r }) => (
            <details key={q} name="questions" className="group border-b border-trait last:border-b-0">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-semibold hover:text-bleu sm:text-xl [&::-webkit-details-marker]:hidden">
                {q}
                <ChevronDown aria-hidden="true" className="size-6 shrink-0 text-bleu transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="max-w-[42rem] pb-7 text-lg leading-relaxed text-texte">{r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

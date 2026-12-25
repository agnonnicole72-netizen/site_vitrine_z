const engagements = [
  { titre: "Des tarifs écrits", texte: "Vous recevez une grille tarifaire avant de signer." },
  { titre: "Des risques expliqués", texte: "Nous présentons chaque produit et chaque risque simplement." },
  { titre: "Des conseils par écrit", texte: "Chaque recommandation vous est résumée par écrit." },
  { titre: "Un profil validé ensemble", texte: "Votre profil de risque est défini avec vous, puis suivi." },
]

export default function Engagements() {
  return (
    <section aria-labelledby="engagements-titre" className="px-3 text-white sm:px-8">
      <div className="mx-auto grid max-w-[1296px] gap-12 rounded-3xl bg-nuit px-6 py-14 sm:px-10 lg:grid-cols-[5fr_7fr] lg:rounded-[32px] lg:px-14 lg:py-20">
        <h2 id="engagements-titre" className="titre text-4xl sm:text-5xl lg:text-6xl">Nos engagements</h2>
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:gap-y-14">
          {engagements.map(({ titre, texte }) => (
            <div key={titre} className="apparition">
              <dt className="titre text-2xl leading-[1.1] text-soleil">{titre}</dt>
              <dd className="mt-3 text-lg leading-relaxed text-white/85">{texte}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

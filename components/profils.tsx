const profils = [
  {
    nom: "Particulier",
    intro: "Vous voulez épargner mieux et investir sans jargon.",
    etapes: [
      "Un premier bilan de votre capacité d’épargne",
      "Une initiation guidée à la Bourse",
      "L’ouverture de votre compte-titres",
      "Un point régulier, en langage clair",
    ],
  },
  {
    nom: "Entrepreneur",
    intro: "Vous devez financer, structurer ou faire grandir votre activité.",
    etapes: [
      "Un diagnostic financier de votre entreprise",
      "La préparation de votre dossier de financement",
      "Une formation aux mécanismes de levée de fonds",
      "Un accompagnement technique jusqu’à l’accès au financement",
    ],
  },
  {
    nom: "Organisation",
    intro: "Vous gérez des fonds collectifs ou des projets d’intérêt général.",
    etapes: [
      "Une politique de placement alignée sur vos objectifs",
      "Des ateliers de formation pour vos membres",
      "Un reporting simple pour vos instances",
      "Un accompagnement des projets d’épargne collectifs",
    ],
  },
]

export default function Profils() {
  return (
    <section id="profils" aria-labelledby="profils-titre" className="scroll-mt-20">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:py-28">
        <h2 id="profils-titre" className="titre max-w-[46rem] text-[clamp(1.45rem,8vw,1.8rem)] sm:text-5xl lg:text-6xl">
          Un accompagnement qui s’adapte à vous
        </h2>
        <div className="mt-10 lg:mt-14">
          {profils.map(({ nom, intro, etapes }) => (
            <article key={nom} className="apparition grid gap-x-12 gap-y-5 border-t-2 border-nuit py-8 lg:grid-cols-[5fr_7fr] lg:py-11">
              <div>
                <h3 className="titre text-3xl text-bleu lg:text-4xl">{nom}</h3>
                <p className="mt-3 max-w-[24rem] text-lg leading-relaxed">{intro}</p>
              </div>
              <ul className="grid gap-x-10 gap-y-4 text-lg leading-snug text-texte sm:grid-cols-2">
                {etapes.map((etape) => (
                  <li key={etape} className="relative pl-6 before:absolute before:left-0 before:top-[0.4em] before:size-2.5 before:rounded-full before:bg-soleil">{etape}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

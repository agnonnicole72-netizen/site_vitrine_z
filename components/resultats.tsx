const resultats = [
  { valeur: "2 000+", texte: "commerçants et entrepreneurs formés à la Bourse et au financement" },
  { valeur: "100+", texte: "comptes-titres ouverts avec accompagnement technique" },
  { valeur: "10 000", texte: "entrepreneurs, artisans et jeunes diplômés : c’est notre objectif" },
]

export default function Resultats() {
  return (
    <section id="impact" aria-label="Nos résultats" className="scroll-mt-28 px-3 pb-16 sm:px-8 lg:pb-28">
      <dl className="mx-auto grid max-w-[1296px] gap-10 rounded-3xl bg-soleil px-6 py-12 sm:px-10 md:grid-cols-3 md:gap-8 lg:rounded-[32px] lg:px-14 lg:py-16">
        {resultats.map(({ valeur, texte }) => (
          <div key={valeur} className="apparition flex flex-col-reverse justify-end">
            <dt className="mt-3 max-w-[19rem] text-lg leading-snug">{texte}</dt>
            <dd className="titre whitespace-nowrap text-6xl md:text-5xl lg:text-7xl">{valeur}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

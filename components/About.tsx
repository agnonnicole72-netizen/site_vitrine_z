import Image from "next/image"

export default function About() {
  return (
    <section id="apropos" aria-labelledby="apropos-titre" className="scroll-mt-20">
      <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <Image
          src="/images/reunion-conseil.jpg"
          alt="Trois femmes discutent d’un projet, carnets et ordinateur à portée de main"
          width={1200}
          height={1200}
          sizes="(min-width: 1024px) 620px, calc(100vw - 40px)"
          className="apparition marches-descendantes w-full"
        />
        <div className="apparition">
          <h2 id="apropos-titre" className="titre text-4xl sm:text-5xl xl:text-6xl">
            La finance, expliquée avant d’être vendue
          </h2>
          <div className="mt-7 max-w-[36rem] space-y-5 text-lg leading-relaxed text-texte">
            <p>
              Chez ZIBO FINANCES, nous croyons que chacun mérite un accompagnement clair,
              transparent et structuré pour bâtir son avenir financier en toute sérénité.
            </p>
            <p>
              Nous associons éducation financière, conseil personnalisé et outils pratiques pour
              aider particuliers, entrepreneurs et organisations à décider en connaissance de cause.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

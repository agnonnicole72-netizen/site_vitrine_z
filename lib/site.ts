/* Public address of the site, used by canonical, sitemap and sharing tags */
export const urlSite =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")

export const site = {
  nom: "ZIBO FINANCES",
  email: "zibo@finances.com",
  // TODO: replace with the real number before going live
  telephone: "+229222222222",
  telephoneAffiche: "+229 222 222 222",
  // TODO: add the district, street and a landmark before going live
  adresse: "Abomey-Calavi, Bénin",
}

export const liens = [
  { label: "Services", href: "/#services" },
  { label: "Formations", href: "/#formations" },
  { label: "Pour qui", href: "/#profils" },
  { label: "À propos", href: "/#apropos" },
  { label: "Questions", href: "/#questions" },
]

export const services = [
  {
    id: "service-conseil",
    titre: "Conseil",
    texte: "Nous étudions votre situation et vous recommandons des solutions adaptées à votre profil.",
    points: ["Bilan financier", "Profil de risque", "Recommandations écrites"],
  },
  {
    id: "service-epargne",
    titre: "Épargne",
    texte: "Nous vous aidons à mettre de côté à votre rythme, puis à investir quand vous êtes prêt.",
    points: ["Capacité d’épargne", "Ouverture de compte-titres", "Point régulier"],
  },
  {
    id: "service-financement",
    titre: "Financement",
    texte: "Nous préparons votre dossier avec vous et vous suivons jusqu’à l’accès aux fonds.",
    points: ["Diagnostic d’entreprise", "Dossier de financement", "Accompagnement technique"],
  },
  {
    id: "service-formation",
    titre: "Formation",
    texte: "Nous rendons la finance compréhensible, pour que vous puissiez décider par vous-même.",
    points: ["Séances pratiques", "Langage simple", "Ateliers de groupe"],
  },
]

export const formations = [
  {
    id: "formation-budget",
    titre: "Éducation financière et gestion du budget",
    titreCourt: "Éducation financière",
    texte: "Suivre ses dépenses, bâtir un budget réaliste et prendre l’habitude d’épargner.",
    cible: "Particuliers",
  },
  {
    id: "formation-bourse",
    titre: "Initiation à la Bourse",
    texte: "Comprendre les titres, le rôle du compte-titres et les risques avant d’investir.",
    cible: "Particuliers et commerçants",
  },
  {
    id: "formation-levee-de-fonds",
    titre: "Mécanismes de levée de fonds",
    texte: "Connaître les sources de financement et préparer un dossier solide.",
    cible: "Entrepreneurs",
  },
  {
    id: "formation-organisations",
    titre: "Ateliers pour organisations",
    texte: "Former vos membres à l’épargne collective et à la gestion des fonds communs.",
    cible: "Associations, groupements, institutions",
  },
]

export const sujets = [
  ...services.filter((s) => s.titre !== "Formation").map((s) => `Service : ${s.titre}`),
  ...formations.map((f) => `Formation : ${f.titre}`),
  "Autre demande",
]

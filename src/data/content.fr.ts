/**
 * Tous les textes du site, mot pour mot, tels que fournis dans le cahier des
 * charges "GEORESEAUX_FRANCE_WEBSITE_V1_FINAL" (document maître, version
 * consolidée septembre 2026).
 *
 * Règle de ce fichier : aucune phrase n'est reformulée, raccourcie, complétée
 * ou inventée ici. Si un texte manque pour un bloc, le composant qui l'utilise
 * doit rester vide ou masqué plutôt que recevoir un texte de remplacement.
 * Toute correction de wording par le client se fait uniquement dans ce
 * fichier — aucun texte de contenu ne doit être écrit en dur dans un
 * composant ou une page.
 */

export interface CardItem {
  title: string;
  text: string;
}

export interface StepItem {
  number: string;
  title: string;
  text: string;
}

export const brand = {
  name: "GEORESEAUX MAURITIUS",
  tagline: "DÉTECTER • LOCALISER • CARTOGRAPHIER • MONITORER",
  signature: "Connaître aujourd'hui. Sécuriser demain.",
  signatureCaps: "CONNAÎTRE AUJOURD'HUI. SÉCURISER DEMAIN.",
  // Coordonnées communes aux sites Water Leak (Group, Expert, Academy,
  // Equipment) — header, footer et boutons d'appel.
  phone: "+230 650 0707",
  phoneHref: "tel:+2306500707",
  email: "admin@waterleakgroup.com",
  emailHref: "mailto:admin@waterleakgroup.com",
};

/** Pied de page commun aux sites Water Leak : adresse + liens vers les
 * autres entités du groupe. */
export const footer = {
  address: ["Lifestyle Boulevard, Sottise Road, Suite 31", "Grand Baie 30510, Île Maurice"],
  links: [
    { label: "Group", href: "https://waterleakgroup.com/" },
    { label: "Academy", href: "https://waterleakacademy.com/" },
    { label: "Expert", href: "https://waterleakexpert.com/" },
    { label: "Monitoring", href: "https://waterleakmonitoring.com/" },
  ],
};

/** Bloc "Plateau technique" — repris mot pour mot sur les 4 brochures
 * GEORESEAUX FRANCE (accueil, détection & localisation, relevés &
 * cartographie, monitoring) fournies par le client en septembre 2026. Absent
 * du cahier des charges initial ; ajouté sur le site à la demande explicite
 * du client pour aligner le site sur ses supports imprimés (Accueil,
 * Détection, Cartographie, Monitoring, Copropriété).
 *
 * Simplifié le 30/09 à la demande explicite du client pour coller strictement
 * à l'imprimé : uniquement "Plateau technique" / "Gestion des appels | du
 * Lundi au vendredi 8h – 19h" / le bouton "Demander un devis" — le badge
 * "Disponibilité. / Créativité. / Rapidité." et les lignes "Gestion des
 * mails" / "Gestion des RDV" (qui n'apparaissaient sur aucune des 4
 * plaquettes) ont été retirés. */
export const plateauTechnique = {
  // Bloc refait en octobre 2026 sur le modèle du plateau technique de Water
  // Leak Expert (bandeau sombre, "Nous gérons :", 3 lignes, téléphone + CTA).
  // Horaires alignés sur Water Leak Expert et la maquette : lundi → samedi.
  heading: "Notre plateau technique",
  headingAccent: "plateau technique",
  intro: "Nous gérons :",
  items: [
    { label: "Gestion des appels", detail: "du lundi au samedi 8h – 19h" },
    { label: "Gestion des mails", detail: "7/7 jours" },
    { label: "Gestion des RDV", detail: "dans la journée" },
  ],
  cta: "Demander un devis",
};

/** Adresses des agences, reprises de la capture d'écran de référence fournie
 * pour le footer (absentes du cahier des charges) — à faire confirmer par le
 * client avant mise en ligne. */
export const agences = [
  { label: "Siège social", address: "3 rue de Genève, 69006 Lyon" },
  { label: "Agence de Paris", address: "8 Bis Rue Abel 75012 Paris" },
  { label: "Agence de Nice", address: "455 promenade des Anglais 06200 Nice" },
];

/** Titre du bloc des 4 piliers sur l'accueil — repris mot pour mot de la
 * brochure GEORESEAUX_FRANCE.pdf ("DE LA CONNAISSANCE DU RÉSEAU À SA
 * SURVEILLANCE"). Remplace l'ancienne phrase de positionnement issue du
 * cahier des charges, absente de la plaquette. */
export const positioning = "De la connaissance du réseau à sa surveillance";

/** Les 4 piliers numérotés (01 → 04), repris mot pour mot de la brochure
 * GEORESEAUX_FRANCE.pdf — le 4e pilier s'appelle "SURVEILLER" sur la
 * plaquette (pas "MONITORER" comme dans le cahier des charges d'origine). */
export const pillars: CardItem[] = [
  {
    title: "DÉTECTER",
    text: "Recherche des réseaux et ouvrages enterrés.",
  },
  {
    title: "LOCALISER",
    text: "Repérage terrain des tracés et équipements.",
  },
  {
    title: "CARTOGRAPHIER",
    text: "Relevé et création de documents exploitables.",
  },
  {
    title: "SURVEILLER",
    text: "Installation de solutions de monitoring sur les points stratégiques.",
  },
];

export const nav = {
  accueil: { label: "Accueil", href: "/" },
  expertises: {
    label: "Nos expertises",
    // Réduit à 3 entrées (Détection & localisation, Relevés & cartographie,
    // GEORESEAUX Monitoring) pour refléter dans le menu principal la même
    // réduction déjà appliquée à la vitrine "Nos expertises" de l'accueil,
    // conformément à la brochure GEORESEAUX_FRANCE.pdf qui ne présente que ces
    // 3 piliers. "Cartographie patrimoniale" garde sa page dédiée (route
    // toujours active) mais n'est plus listée dans ce menu déroulant.
    items: [
      { label: "Détection et localisation", href: "/detection-reseaux-enterres/" },
      { label: "Cartographie et géoréférencement", href: "/cartographie-reseaux/" },
      // "GEORESEAUX Monitoring" retiré du menu (08/10/2026) : le monitoring
      // est désormais présenté sur le site Water Leak Equipment.
    ],
  },
  monitoring: { label: "GEORESEAUX Monitoring", href: "/monitoring/" },
  secteurs: { label: "Secteurs", href: "/secteurs/" },
  methodologie: { label: "Méthodologie", href: "/methodologie/" },
  aPropos: { label: "À propos", href: "/a-propos/" },
  // "Demander un devis" renommé "Préparer mon devis" sur les CTA principaux du
  // site (nav, hero accueil, bandeau de fin d'accueil), à la demande du
  // client — le titre de la page /demander-un-devis/ et le sous-texte suivent
  // désormais le même wording (cf. data/content.ts → devis).
  devisCta: { label: "Préparer mon devis", href: "/demander-un-devis/" },
  // Page dédiée au questionnaire court (voir devisAccueil) — distincte de
  // /demander-un-devis/ (formulaire complet à 9 sections). Le bouton du
  // bandeau de clôture de l'accueil ("Parlez-nous de votre site") pointe ici
  // plutôt que d'intégrer le formulaire directement sur la page d'accueil, à
  // la demande du client ("il faut faire une redirection de page, ne pas le
  // mettre sur la même page d'accueil").
  devisExpressCta: { href: "/devis-express/" },
};

// ---------------------------------------------------------------------------
// 2. Accueil
// ---------------------------------------------------------------------------
// Page réécrite en septembre 2026 pour reprendre mot pour mot et section par
// section la brochure GEORESEAUX_FRANCE.pdf — sur demande explicite et
// répétée du client ("EXACTEMENT COMME LE PDF, TU EFFACES CE QUI EST LÀ ET TU
// NE METS QUE ÇA"). Tout ce qui ne figure pas sur cette plaquette (bloc
// "Une meilleure connaissance de votre patrimoine", vitrine "Nos expertises"
// à 3 items avec panneau interactif, mise en avant Monitoring avec grille à
// 6 items, grille Secteurs, bloc Méthodologie) a été retiré de cette page.
export const home = {
  seo: {
    title: "Détection et cartographie des réseaux enterrés à Maurice | Georeseaux",
    description: "Détection, localisation et cartographie des réseaux enterrés à l'Île Maurice, sans travaux destructifs. GEORESEAUX MAURITIUS accompagne gestionnaires, syndics et entreprises.",
  },
  hero: {
    // Titre et texte repris mot pour mot de la brochure — la 2e phrase du
    // titre ("Cartographier. Surveiller.") est en jaune sur la plaquette, pas
    // seulement un mot isolé.
    //
    // L'ancien champ `sectors` (4 mots : "COPROPRIÉTÉS", "GOLFS", "CAMPINGS",
    // "COLLECTIVITÉS" affichés dans le hero) a été retiré : ce n'est ni le
    // bon contenu ni le bon endroit. La plaquette n'a aucune liste dans le
    // hero — la vraie liste de secteurs (11 items) est une bannière séparée,
    // juste sous les 3 cartes ; voir `audiences` ci-dessous.
    h1: "Détecter. Localiser. Cartographier.",
    // Complément du H1 lu par Google et les lecteurs d'écran (invisible à
    // l'écran : le slogan de la plaquette reste seul affiché).
    h1Seo: "Détection et cartographie des réseaux enterrés à Maurice",
    cta: "Demander un devis",
    body: "De la recherche des réseaux enterrés à leur cartographie et à leur surveillance, GEORESEAUX MAURITIUS accompagne les gestionnaires de sites dans la connaissance et le suivi de leurs infrastructures.",
  },
  // Bloc des 3 cartes juste sous le hero — pas de titre de section au-dessus
  // sur la plaquette (elle enchaîne directement après le hero).
  intro: {
    items: [
      {
        title: "DÉTECTION & LOCALISATION",
        text: "Identifier et localiser les réseaux enterrés sur le terrain, sans travaux destructifs.",
      },
      {
        title: "CARTOGRAPHIE",
        text: "Transformer les relevés terrain en plans et documents exploitables.",
      },
      {
        title: "MONITORING SYSTEM",
        text: "Surveiller à distance les consommations, niveaux et équipements stratégiques.",
      },
    ] satisfies CardItem[],
  },
  // Bannière des secteurs accompagnés, juste sous les 3 cartes sur la
  // plaquette (bandeau à coches, 4 colonnes) — absente de la version
  // précédente du site (qui n'affichait que 4 des 11 secteurs, dans le hero,
  // sans coche). Ordre et intitulés repris mot pour mot, colonne par colonne,
  // de la brochure GEORESEAUX_FRANCE.pdf.
  audiences: [
    "Syndics & copropriétés",
    "Architectes",
    "Entreprises TP/VRD",
    "Bureaux d'études",
    "Maîtres d'œuvre",
    "Promoteurs & aménageurs",
    "Collectivités",
    "Industriels",
    "Campings & villages vacances",
    "Golfs & complexes sportifs",
    "Gestionnaires de grands sites et patrimoines immobiliers",
  ],
  // "UNE RESTITUTION ADAPTÉE À CHAQUE MISSION" — section qui suit Plateau
  // technique sur la plaquette, juste avant le bandeau de clôture. Remplace
  // l'ancien bloc générique `solutionDigitale` ("Une solution digitale" /
  // rapport sous 48h) qui ne correspond à aucun texte présent sur les 4
  // brochures retransmises par le client fin septembre 2026 — chaque page a
  // en réalité sa propre section de restitution, avec un texte différent
  // (voir `detection.rapport`, `releves.cartographie`,
  // `monitoring.surveillance` plus bas).
  restitution: {
    heading: "Une restitution adaptée à chaque mission",
    intro: "Selon la prestation, GEORESEAUX fournit :",
    items: [
      "Rapport d'intervention détaillé",
      "Photographies et repérages terrain",
      "Cartographie / plan des réseaux",
      "Données de géoréférencement",
      "Suivi et alertes de consommation pour le monitoring",
    ],
    closing: "Des informations claires et exploitables pour sécuriser la gestion de vos réseaux.",
  },
  // Bandeau de fin — texte exact de la plaquette ("Parlez-nous de votre
  // site"). Le bouton "Préparer mon devis" est un ajout assumé du site (une
  // brochure imprimée n'a pas de bouton cliquable) : à confirmer avec le
  // client, voir la réponse envoyée avec ce changement.
  closing: {
    heading: "Parlez-nous de votre site",
    body: "Transmettez-nous les informations et plans disponibles. GEORESEAUX MAURITIUS étudie votre besoin et définit le périmètre d'intervention adapté.",
  },
  cta: "Préparer mon devis",
};

// ---------------------------------------------------------------------------
// 2 bis. Accueil — sections de la maquette d'octobre 2026
// ---------------------------------------------------------------------------
// Deux cartes expertises, Nos technologies (4), Nos secteurs d'intervention
// (carrousel), Notre méthodologie (étapes reprises de `methodologie`), Rapport
// technique complet (liste reprise de `detection.rapport`) et Exemples
// d'interventions. Photos des secteurs et de 2 technologies : Pexels (licence
// libre, sans attribution obligatoire) — public/img/secteurs, img/technologies.
export const accueil = {
  // Textes repris mot pour mot de la maquette (octobre 2026), sauf les
  // modifications demandées par le client (hero, bloc "Un service complet"
  // retiré, bouton "Voir un exemple de rapport" retiré).
  hero: {
    subtitle: "La connaissance de vos réseaux enterrés à Maurice et Rodrigues.",
    body: "Détection, géoréférencement et cartographie des réseaux enterrés pour sécuriser vos projets et optimiser la gestion de vos infrastructures.",
  },
  expertises: [
    {
      title: "Détection et localisation",
      accent: "des réseaux enterrés",
      text: "Identifier et localiser les réseaux existants sur le terrain, sans travaux destructifs.",
      image: "/img/accueil/detection-localisation.jpeg",
      credit: "",
      href: "/detection-reseaux-enterres/",
    },
    {
      title: "Cartographie et",
      accent: "géoréférencement",
      text: "Transformer les relevés terrain en plans numériques précis et exploitables.",
      image: "/img/accueil/patrimonial.png",
      credit: "",
      href: "/cartographie-reseaux/",
    },
  ],
  more: "En savoir plus",
  technologies: {
    title: "Nos",
    accent: "technologies",
    items: [
      {
        title: "Géoradar",
        text: "Investigation du sous-sol et recherche des réseaux et ouvrages enterrés.",
        image: "/img/technologies/georadar.jpg",
        href: "/detection-georadar/",
      },
      {
        title: "Détection électromagnétique",
        text: "Repérage et suivi des réseaux métalliques et non métalliques.",
        image: "/img/technologies/detection-electromagnetique.jpg",
        href: "/detection-electromagnetique/",
      },
      {
        title: "Sondes traçables",
        text: "Localisation des canalisations et ouvrages non détectables par méthodes électromagnétiques.",
        image: "/img/technologies/sondes-tracables.jpg",
        href: "/sondes-tracables-localisateur/",
      },
      {
        title: "Positionnement et géoréférencement",
        text: "Relevés précis GPS/GNSS et intégration dans un système de coordonnées.",
        image: "/img/technologies/positionnement-georeferencement.jpg",
        href: "/releve-gnss-topographie/",
      },
    ],
    more: {
      label: "Voir aussi :",
      links: [
        { label: "Aiguilles détectables", href: "/aiguilles-detectables/" },
        { label: "Logiciels de cartographie et topographie", href: "/logiciels-cartographie-topographie/" },
      ],
    },
  },
  secteurs: {
    title: "Nos secteurs",
    accent: "d'intervention",
    prev: "Secteurs précédents",
    next: "Secteurs suivants",
    items: [
      { title: "Syndics & copropriétés", text: "Réseaux et ouvrages des résidences", image: "/img/secteurs/syndics-coproprietes.jpg" },
      { title: "Architectes", text: "Préparation de projets et études", image: "/img/secteurs/architectes.jpg" },
      { title: "Promoteurs & aménageurs", text: "Sécurisation des chantiers et levés de réseaux", image: "/img/secteurs/promoteurs-amenageurs.jpg" },
      { title: "Entreprises TP / VRD", text: "Identification des réseaux existants", image: "/img/secteurs/entreprises-tp-vrd.jpg" },
      { title: "Collectivités", text: "Gestion et mise à jour du patrimoine", image: "/img/secteurs/collectivites.jpg" },
      { title: "Industriels", text: "Sites techniques et réseaux complexes", image: "/img/secteurs/industriels.jpg" },
      { title: "Hôtels & établissements", text: "Infrastructures et réseaux sur sites touristiques", image: "/img/secteurs/hotels-etablissements.jpg" },
      { title: "Golfs & complexes sportifs", text: "Réseaux d'arrosage et aménagements", image: "/img/secteurs/golfs-complexes-sportifs.jpg" },
    ],
  },
  methodologie: {
    title: "Notre",
    accent: "méthodologie",
    steps: [
      { number: "01", title: "Analyse", text: "Comprendre le besoin, le site et les contraintes." },
      { number: "02", title: "Préparation", text: "Collecter les informations disponibles et définir les moyens d'investigation." },
      { number: "03", title: "Investigation terrain", text: "Détecter et localiser les réseaux et ouvrages." },
      { number: "04", title: "Traitement", text: "Exploiter et structurer les données collectées." },
      { number: "05", title: "Cartographie", text: "Produire des plans clairs et géoréférencés." },
      { number: "06", title: "Restitution", text: "Remettre un rapport complet et des documents exploitables." },
    ] satisfies StepItem[],
  },
  rapport: {
    title: "Un rapport technique",
    accent: "complet",
    intro: "Chaque intervention fait l'objet d'un rapport clair et détaillé, comprenant :",
    items: [
      "Les réseaux et ouvrages détectés et localisés",
      "Les méthodes et équipements utilisés",
      "Les photos et repères terrain",
      "Les plans et cartographies géoréférencés",
      "Les profondeurs lorsque celles-ci peuvent être déterminées",
      "Les conclusions techniques et préconisations éventuelles",
    ],
    coverTitle: "RAPPORT D'INTERVENTION",
    coverFields: [] as string[],
    imageAlt: "Pages d'un rapport d'intervention GEORESEAUX MAURITIUS",
  },
  exemples: {
    title: "Exemples",
    accent: "d'interventions",
    intro: "Réalisation de détections et cartographies de réseaux à Maurice.",
    prev: "Exemples précédents",
    next: "Exemples suivants",
    items: [
      { title: "Voirie urbaine", text: "Détection et localisation", image: "/img/exemples/voirie-urbaine.jpg" },
      { title: "Chantier de construction", text: "Repérage des réseaux", image: "/img/exemples/chantier-construction.jpg" },
      { title: "Résidence", text: "Cartographie des réseaux", image: "/img/exemples/residence.jpg" },
      { title: "Site industriel", text: "Détection et relevés", image: "/img/exemples/site-industriel.jpg" },
      { title: "Golf", text: "Réseau d'arrosage", image: "/img/exemples/golf.jpg" },
      { title: "Hôtel", text: "Cartographie du site", image: "/img/exemples/hotel.jpg" },
    ],
  },
};

// ---------------------------------------------------------------------------
// Pages expertises refaites d'après les maquettes d'octobre 2026
// ---------------------------------------------------------------------------
export const pageDetection = {
  crumb: "Détection et localisation des réseaux enterrés",
  hero: {
    title: "Détection et localisation",
    accent: "des réseaux enterrés",
    body: "Identifier et localiser les réseaux existants sur le terrain, sans travaux destructifs, pour sécuriser vos projets et optimiser la gestion de vos infrastructures.",
  },
  expertise: {
    title: "Notre",
    accent: "expertise",
    text: "Nous détectons et localisons les réseaux enterrés afin de connaître leur position, leur tracé et leur profondeur. Cette information permet de sécuriser vos travaux, d'éviter les endommagements et d'optimiser la gestion de votre patrimoine.",
    items: [
      "Réseaux humides et secs",
      "Ouvrages enterrés et accessoires",
      "Tracé précis et repérage terrain",
      "Méthodes non destructives",
      "Adapté à tous types de sites",
    ],
    image: "/img/accueil/hero.png",
    imageAlt: "Opérateur GEORESEAUX MAURITIUS avec un géoradar",
  },
  technologies: {
    title: "Nos",
    accent: "technologies",
    items: [
      { title: "Géoradar", text: "Investigation du sous-sol et recherche des réseaux.", image: "/img/technologies/georadar.jpg" },
      { title: "Détection électromagnétique", text: "Repérage des réseaux conducteurs et non métalliques.", image: "/img/technologies/detection-electromagnetique.jpg" },
      { title: "Sondes traçables", text: "Localisation des canalisations non détectables.", image: "/img/technologies/sondes-tracables.jpg" },
      { title: "Positionnement et géoréférencement", text: "Relevés précis intégrés dans vos plans.", image: "/img/technologies/positionnement-georeferencement.jpg" },
    ],
  },
  reseaux: {
    title: "Types de réseaux",
    accent: "détectés",
    prev: "Réseaux précédents",
    next: "Réseaux suivants",
    items: [
      { title: "Eau potable et eaux usées", image: "/img/reseaux/eau-potable-eaux-usees.jpg" },
      { title: "Eaux pluviales", image: "/img/reseaux/eaux-pluviales.jpg" },
      { title: "Réseaux électriques et éclairage", image: "/img/reseaux/reseaux-electriques-eclairage.jpg" },
      { title: "Télécommunications", image: "/img/reseaux/telecommunications.jpg" },
      { title: "Gaz et autres réseaux", image: "/img/reseaux/gaz.jpg" },
      { title: "Ouvrages et accessoires (chambres, regards, etc.)", image: "/img/reseaux/ouvrages-accessoires.jpg" },
    ],
  },
  besoins: {
    title: "Adapter nos interventions",
    accent: "à vos besoins",
    items: [
      { icon: "projet", title: "Phase projet", text: "Reconnaissance des réseaux avant travaux." },
      { icon: "travaux", title: "Phase travaux", text: "Sécurisation et suivi du chantier." },
      { icon: "existant", title: "Existant", text: "Localisation et repérage pour la mise à jour de plans." },
    ],
  },
  livrables: {
    title: "Nos livrables",
    items: [
      "Rapport d'intervention détaillé",
      "Plans de localisation et de repérage",
      "Données géoréférencées (DWG, PDF)",
      "Photographies terrain",
      "Profondeurs relevées (selon possibilités)",
    ],
  },
};

export const pageCartographie = {
  // Exemples de livrables (PDF réels, noms de personnes masqués) — public/rapports.
  realisations: {
    title: "Exemples de",
    accent: "livrables",
    intro: "Quelques plans réels produits par notre équipe sur un chantier en France (Montauroux, Var), à consulter en ligne. Les mêmes méthodes et les mêmes livrables sont utilisés à Maurice.",
    view: "Voir le plan",
    download: "Télécharger",
    close: "Fermer",
    items: [
      {
        tag: "Géodétection",
        title: "Plan de géodétection – aménagement routier en France",
        text: "Détection des réseaux enterrés sur 4 148 m² autour d'un giratoire, avant travaux d'aménagement. Les réseaux détectés sont reportés sur le levé topographique géoréférencé.",
        image: "/img/realisations/geodetection-montauroux.jpg",
        pdf: "/rapports/plan-geodetection-montauroux.pdf",
      },
      {
        tag: "Plan de démolition",
        title: "Plan de démolition – même chantier",
        text: "Plan des ouvrages à déposer, établi sur le fond topographique et les réseaux relevés. Il permet à l'entreprise de préparer les démolitions en connaissant l'existant.",
        image: "/img/realisations/demolition-montauroux.jpg",
        pdf: "/rapports/plan-demolition-montauroux.pdf",
      },
      {
        tag: "Plan projet",
        title: "Plan projet – même chantier",
        text: "Plan de l'aménagement projeté (giratoire, bordures, revêtements, mobilier) superposé à l'existant. Le projet est conçu en tenant compte des réseaux localisés.",
        image: "/img/realisations/projet-montauroux.jpg",
        pdf: "/rapports/plan-projet-montauroux.pdf",
      },
    ],
  },
  crumb: "Cartographie et géoréférencement",
  hero: {
    title: "Cartographie et",
    accent: "géoréférencement",
    subtitle: "Transformer les relevés terrain en plans numériques précis et exploitables.",
    body: "GEORESEAUX MAURITIUS réalise la cartographie des réseaux enterrés et le géoréférencement des ouvrages pour vous fournir des documents fiables, intégrables dans vos projets et systèmes de gestion de patrimoine.",
  },
  prestations: {
    title: "Nos",
    accent: "prestations",
    text: "Toute l'information relevée sur le terrain est traitée et intégrée dans des plans clairs, géoréférencés et directement exploitables.",
    items: [
      "Relevés terrain des réseaux détectés",
      "Géoréférencement de précision (GNSS)",
      "Plans numériques (DWG, PDF)",
      "Intégration dans vos systèmes SIG",
      "Identification des ouvrages et points singuliers",
      "Adaptation aux référentiels et formats de vos projets",
    ],
    image: "/img/technologies/positionnement-georeferencement.jpg",
    imageAlt: "Relevé GNSS sur tablette de terrain",
  },
  technologies: {
    title: "Nos",
    accent: "technologies",
    after: "pour la cartographie",
    items: [
      { title: "Positionnement et géoréférencement", text: "Relevés précis intégrés dans vos plans.", image: "/img/technologies/positionnement-georeferencement.jpg" },
      { title: "Géoradar", text: "Investigation du sous-sol et localisation des réseaux.", image: "/img/technologies/georadar.jpg" },
      { title: "Détection électromagnétique", text: "Repérage des réseaux conducteurs et non métalliques.", image: "/img/technologies/detection-electromagnetique.jpg" },
      { title: "Sondes traçables", text: "Localisation des canalisations non détectables.", image: "/img/technologies/sondes-tracables.jpg" },
    ],
  },
  livrables: {
    title: "Des",
    accent: "livrables",
    after: "adaptés à vos besoins",
    text: "Nous fournissons des documents précis et exploitables, adaptés à vos projets et à vos outils de gestion.",
    items: [
      "Plans de réseaux géoréférencés (DWG, PDF)",
      "Tableaux d'attributs et fiches ouvrages",
      "Coordonnées précises des éléments relevés",
      "Formats compatibles avec vos systèmes SIG",
      "Rapport technique détaillé avec méthodologie et photos",
    ],
    imageAlt: "Exemples de plans de réseaux réalisés par GEORESEAUX MAURITIUS",
  },
};

// ---------------------------------------------------------------------------
// 3. Détection & localisation — /detection-reseaux-enterres/
// ---------------------------------------------------------------------------
// Page réécrite en septembre 2026 pour reprendre mot pour mot la brochure
// DÉTECTION_LOCALISATION_COPROPRIETE.pdf (page Détection) — plus de texte
// d'intro ni de section absente de la plaquette (cahier des charges mis de
// côté ici, sur demande explicite et répétée du client : "EXACTEMENT COMME
// LA PLAQUETTE, MÊME MOT").
export const detection = {
  seo: {
    title: "Détection de réseaux enterrés à Maurice | Georeseaux Mauritius",
    description: "Détection de réseaux enterrés à l'Île Maurice : géoradar, détection électromagnétique, sondes traçables et repérage des ouvrages, sans travaux destructifs.",
  },
  hero: {
    // Titre et découpage repris mot pour mot de la brochure — pas de eyebrow,
    // pas de texte de corps sous le titre : la plaquette n'en a pas.
    h1: "Détectez et localisez vos réseaux enterrés",
  },
  technologies: {
    heading: "Technologies",
    items: [
      {
        title: "Géoradar",
        text: "Investigation du sous-sol et recherche des réseaux et ouvrages enterrés.",
      },
      {
        title: "Détection électromagnétique",
        text: "Repérage et suivi des réseaux détectables par méthode électromagnétique.",
      },
      {
        title: "Sondes traçables",
        text: "Localisation et suivi de canalisations à l'aide de sondes adaptées.",
      },
      {
        title: "Inspection et repérage des ouvrages",
        text: "Identification terrain des regards, équipements et points accessibles.",
      },
    ] satisfies CardItem[],
  },
  // À l'issue de chaque intervention — liste du rapport technique transmis,
  // reprise mot pour mot de la brochure DÉTECTION_LOCALISATION_COPROPRIETE.pdf
  // (section sans titre, entre Plateau technique et le bandeau de clôture).
  // Absente de la page jusqu'ici. Réutilisée telle quelle par la page
  // Copropriété (voir data/content.ts → Copropriete.tsx) : la plaquette
  // "copropriété" fournie par le client est en réalité le même document que
  // celui-ci, sans aucun contenu spécifique à la copropriété.
  rapport: {
    intro:
      "À l'issue de chaque intervention, GEORESEAUX vous transmet un rapport technique complet et détaillé, comprenant :",
    items: [
      "Les réseaux et ouvrages recherchés",
      "Les méthodes et équipements utilisés",
      "Les zones investiguées",
      "Les réseaux détectés et localisés",
      "Les photographies de repérage et de matérialisation sur site",
      "Les profondeurs ou indications relevées lorsque celles-ci peuvent être déterminées",
      "Les éventuelles anomalies ou difficultés rencontrées",
      "Les conclusions techniques et préconisations éventuelles",
    ],
  },
  // Bandeau de fin — tagline exacte de la plaquette, remplace la signature de
  // marque générique utilisée par défaut sur les autres pages.
  //
  // Correction (relecture de la brochure re-transmise fin septembre 2026) :
  // le texte affiché ("Retrouvez les tracés et ouvrages présents sur votre
  // site sans travaux destructifs.") ne correspond pas à la phrase de
  // clôture de la plaquette — corrigé pour être mot pour mot.
  tagline: "Localisez vos réseaux et ouvrages enterrés sans travaux destructifs.",
  cta: "Demander une investigation",
};

// ---------------------------------------------------------------------------
// 4. Relevés & cartographie — /cartographie-reseaux/
// ---------------------------------------------------------------------------
// Page réécrite en septembre 2026 pour reprendre mot pour mot la brochure
// RELEVÉS_CARTOGRAPHIE.pdf — hero sans texte de corps, flow "Détection →
// Géoréférencement → Cartographie → Documentation", les 2 paragraphes
// d'intro, Plateau technique, Une solution digitale. Plus de bloc
// "Restitutions possibles" ni "Chaîne de valeur" (absents de la plaquette).
export const releves = {
  seo: {
    title: "Cartographie des réseaux enterrés à Maurice | Georeseaux Mauritius",
    description: "Cartographie des réseaux enterrés à l'Île Maurice : tracés, ouvrages, profondeurs relevées et géoréférencement, restitués en plans clairs et exploitables.",
  },
  hero: {
    h1: "Cartographiez vos réseaux enterrés",
  },
  flow: ["Détection", "Géoréférencement", "Cartographie", "Documentation"],
  intro: {
    left: "Transformez la connaissance terrain de vos réseaux en documents clairs et exploitables.",
    right: "Facilitez l'identification des réseaux, sécurisez vos futures interventions et optimisez la gestion technique de votre patrimoine.",
  },
  // "UNE CARTOGRAPHIE CLAIRE ET EXPLOITABLE" — section entre Plateau
  // technique et le bandeau de clôture sur la plaquette, absente de la page
  // jusqu'ici. Repris mot pour mot de RELEVÉS_CARTOGRAPHIE.pdf.
  cartographie: {
    heading: "Une cartographie claire et exploitable",
    intro:
      "À l'issue de la prestation, GEORESEAUX vous remet un plan numérique des réseaux détectés et relevés sur site, intégrant selon la mission :",
    items: ["Tracé et identification des réseaux", "Ouvrages et points singuliers", "Profondeurs relevées", "Géoréférencement des éléments"],
  },
  tagline: "Vos réseaux deviennent visibles, localisés et documentés.",
  cta: "Préparer mon devis",
};

// ---------------------------------------------------------------------------
// Cartographie patrimoniale — /cartographie-patrimoniale/
// ---------------------------------------------------------------------------
export const cartographiePatrimoniale = {
  seo: {
    title: "Cartographie patrimoniale des réseaux à Maurice | Georeseaux Mauritius",
    description: "Cartographie patrimoniale des réseaux à l'Île Maurice : reconstituer la mémoire technique de vos réseaux, par bâtiment ou par zone, et la compléter à chaque intervention.",
  },
  hero: {
    h1: "Construire la mémoire technique de vos réseaux",
    body: "Travaux successifs, modifications, extensions ou absence de plans peuvent progressivement créer un écart entre la documentation disponible et la réalité du terrain. GEORESEAUX accompagne les gestionnaires dans la constitution progressive d'une cartographie de leur patrimoine.",
  },
  evolutive: {
    heading: "Une cartographie évolutive",
    body: "Il n'est pas toujours nécessaire de cartographier immédiatement l'intégralité d'un patrimoine. GEORESEAUX peut intervenir par bâtiment, parcelle, zone ou famille de réseaux. Les nouvelles informations recueillies peuvent ensuite venir enrichir la documentation existante.",
  },
  flow: ["INVESTIGUER", "LOCALISER", "RELEVER", "CARTOGRAPHIER", "CAPITALISER"],
  cta: "Étudier mon projet de cartographie",
  details: [
    { heading: "Pourquoi cartographier son patrimoine de réseaux ?", text: "Sans plan fiable, chaque fuite, chaque extension et chaque chantier commence par une recherche. Une cartographie à jour fait gagner du temps aux équipes techniques, réduit le risque d'endommager un réseau pendant des travaux et facilite les échanges avec les entreprises et les bureaux d'études." },
    { heading: "Ce que contient la cartographie", text: "Le tracé des réseaux identifiés, les regards, vannes et autres ouvrages, les profondeurs relevées lorsqu'elles sont mesurables et le géoréférencement de l'ensemble. Le plan est remis dans un format exploitable, en SIG ou en DAO selon vos outils." },
    { heading: "Avancer étape par étape", text: "Vous pouvez commencer par la zone la plus sensible, un bâtiment ou un seul type de réseau. À chaque nouvelle intervention, les informations relevées viennent compléter le plan existant : la mémoire technique du site se construit au fil du temps, sans tout refaire." },
    { heading: "Pour quels sites ?", text: "Résidences et copropriétés, hôtels, sites industriels, golfs, domaines agricoles et collectivités : tout site de Maurice ou de Rodrigues dont les réseaux enterrés ont évolué au fil des années." },
  ],
};

// ---------------------------------------------------------------------------
// 5. GEORESEAUX Monitoring — /monitoring/
// ---------------------------------------------------------------------------
// Page réécrite en septembre 2026 pour reprendre mot pour mot la brochure
// GEORESEAUX_MONITORING.pdf — hero sans texte de corps, "Applications"
// (6 cartes, ordre et texte de la plaquette), bandeau photo, Plateau
// technique, Une solution digitale. Plus de section "Mise en œuvre" ni
// "Détecter. Cartographier. Surveiller." (absentes de la plaquette).
export const monitoring = {
  seo: {
    title: "Monitoring des réseaux et équipements à Maurice | Georeseaux Mauritius",
    description: "Surveillance à distance des réseaux d'eau à l'Île Maurice : consommations, niveaux, relevage, surpression, forages et alertes en cas d'anomalie.",
  },
  hero: {
    h1: "Surveillez vos réseaux d'eau 24 h/24",
  },
  items: [
    {
      slug: "conso",
      title: "Consommation d'eau",
      text: "Suivi des consommations.",
      href: "/monitoring-consommation-eau/",
    },
    {
      slug: "niveau",
      title: "Niveaux",
      text: "Suivi des niveaux sur les installations équipées.",
      href: "/monitoring/",
    },
    {
      slug: "reseaux",
      title: "Points stratégiques du réseau",
      text: "Surveillance des points identifiés comme essentiels.",
      href: "/monitoring/",
    },
    {
      slug: "relevage",
      title: "Relevage",
      text: "Suivi des installations de relevage.",
      href: "/monitoring/",
    },
    {
      slug: "surpression",
      title: "Surpression",
      text: "Suivi des équipements de surpression.",
      href: "/monitoring/",
    },
    {
      slug: "forage",
      title: "Forages & captages",
      text: "Surveillance des installations équipées.",
      href: "/monitoring/",
    },
  ],
  banner: "Gardez à distance une visibilité sur les points stratégiques de votre installation.",
  // "UNE SURVEILLANCE CONNECTÉE" — section entre Plateau technique et le
  // bandeau de clôture sur la plaquette, absente de la page jusqu'ici. Repris
  // mot pour mot de MONITORING.pdf.
  surveillance: {
    heading: "Une surveillance connectée",
    intro: "Suivez en continu la consommation de vos réseaux d'eau et détectez rapidement les anomalies.",
    items: [
      "Suivi à distance 24 h/24",
      "Alertes en cas de consommation anormale",
      "Historique des consommations",
      "Aide à l'identification des fuites et dérives",
    ],
  },
  // Phrase de clôture de la plaquette ("Visualisez vos consommations et
  // recevez vos alertes à distance."), non reprise jusqu'ici — le bandeau de
  // fin de la page utilisait par défaut la signature de marque générique.
  tagline: "Visualisez vos consommations et recevez vos alertes à distance.",
  cta: "Étudier mon projet monitoring",
};

// ---------------------------------------------------------------------------
// 6. Syndics & copropriétés — /cartographie-reseaux-copropriete/
// ---------------------------------------------------------------------------
export const copropriete = {
  seo: {
    title: "Plan des réseaux de copropriété à Maurice | Georeseaux Mauritius",
    description: "Plan et cartographie des réseaux de copropriété à l'Île Maurice : recherche des réseaux, localisation des tracés et des regards, création ou mise à jour des plans.",
  },
  hero: {
    h1: "Mieux connaître les réseaux de votre copropriété",
    body: [
      "Les réseaux d'une copropriété sont souvent anciens, modifiés au fil des années ou insuffisamment documentés. Plans inexistants, tracés imprécis, regards non identifiés ou canalisations difficiles à localiser compliquent les opérations de maintenance et la préparation des travaux.",
      "GEORESEAUX MAURITIUS accompagne les syndics et copropriétés dans l'identification, la localisation et la cartographie progressive de leurs réseaux.",
    ],
  },
  demarche: {
    heading: "Démarche",
    steps: [
      { number: "1", title: "Collecter", text: "Analyser les plans, documents et informations existants." },
      { number: "2", title: "Investiguer", text: "Rechercher les réseaux et ouvrages dans le périmètre étudié." },
      { number: "3", title: "Localiser", text: "Identifier les tracés et éléments détectés." },
      {
        number: "4",
        title: "Cartographier",
        text: "Créer ou enrichir les documents représentant les réseaux identifiés.",
      },
      { number: "5", title: "Actualiser", text: "Enrichir la documentation lors de nouvelles interventions." },
      {
        number: "6",
        title: "Monitorer",
        text: "Surveiller certains points stratégiques lorsque cela est pertinent.",
      },
    ] satisfies StepItem[],
  },
  anomalie: {
    heading: "De l'anomalie à l'intervention",
    flow: ["SURVEILLER", "INVESTIGUER", "LOCALISER", "CARTOGRAPHIER", "CAPITALISER"],
  },
  cta: "Étudier ma copropriété",
};

// ---------------------------------------------------------------------------
// 7. Nos secteurs — /secteurs/
// ---------------------------------------------------------------------------
export const secteurs = {
  seo: {
    title: "Secteurs : syndics, hôtels, BTP à Maurice | Georeseaux Mauritius",
    description: "Syndics, hôtels, industries, collectivités, promoteurs, entreprises de travaux : les solutions de détection et de cartographie de GEORESEAUX MAURITIUS par secteur.",
  },
  hero: { h1: "Des solutions adaptées à chaque patrimoine" },
  items: [
    {
      title: "Syndics & copropriétés",
      text: "Détection • Cartographie patrimoniale • Monitoring des consommations et équipements.",
    },
    { title: "Industries", text: "Détection • Relevés • Cartographie • Monitoring • Supervision." },
    { title: "Collectivités", text: "Investigation • Localisation • Cartographie • Documentation patrimoniale." },
    {
      title: "Hôtels & établissements",
      text: "Cartographie • Consommations • Niveaux • Pompage • Alertes.",
    },
    {
      title: "Gestionnaires de patrimoine",
      text: "Cartographie évolutive • Mise à jour • Monitoring.",
    },
    {
      title: "Entreprises de travaux",
      text: "Investigation • Localisation • Matérialisation terrain.",
    },
    {
      title: "Promoteurs & maîtres d'ouvrage",
      text: "Investigation terrain • Localisation • Relevés • Cartographie.",
    },
    {
      title: "Exploitants & gestionnaires de réseaux",
      text: "Détection • Localisation • Cartographie • Monitoring.",
    },
  ] satisfies CardItem[],
  details: [
    { heading: "Syndics, copropriétés et gestionnaires de patrimoine", text: "Les plans des réseaux d'une résidence sont souvent incomplets ou perdus au fil des travaux. Nous retrouvons le tracé des conduites et l'emplacement des regards, puis nous créons ou mettons à jour le plan, bâtiment par bâtiment si besoin." },
    { heading: "Hôtels et établissements", text: "Sur un site hôtelier, les réseaux d'eau, d'arrosage, d'électricité et de télécom se croisent sous les jardins, les allées et les abords des piscines. Une cartographie claire aide les équipes techniques à intervenir vite et à préparer les rénovations sans casse." },
    { heading: "Entreprises de travaux, promoteurs et bureaux d'études", text: "Avant un terrassement ou une tranchée, nous repérons les réseaux présents sur l'emprise du chantier et les matérialisons au sol. Les relevés peuvent être remis sous forme de plan géoréférencé, pour les études et le dossier du projet." },
    { heading: "Industries, collectivités et exploitants de réseaux", text: "Sur les sites étendus et les réseaux publics, nous intervenons par zone ou par famille de réseaux. Les informations recueillies sont structurées pour alimenter un SIG et compléter la documentation existante à chaque nouvelle intervention." },
  ],
};

// Sous-ensemble utilisé sur l'accueil : le menu principal ne liste que ces six
// secteurs (cahier des charges §1, "Menu principal") — la page /secteurs/
// affiche les huit catégories du §7 "Nos secteurs", qui en ajoute deux
// (Promoteurs & maîtres d'ouvrage, Exploitants & gestionnaires de réseaux)
// absentes du menu. Écart présent dans le document source, non résolu
// silencieusement : voir la note transmise au client.
export const secteursMenu = [
  "Syndics & copropriétés",
  "Industries",
  "Collectivités",
  "Hôtels",
  "Gestionnaires de patrimoine",
  "Entreprises de travaux",
];

// ---------------------------------------------------------------------------
// 8. Méthodologie — /methodologie/
// ---------------------------------------------------------------------------
export const methodologie = {
  seo: {
    title: "Méthode de détection des réseaux à Maurice | Georeseaux Mauritius",
    description: "La méthode GEORESEAUX MAURITIUS en 6 étapes : analyse du besoin, préparation, investigation terrain, traitement des données, cartographie et restitution.",
  },
  hero: { h1: "De l'analyse du besoin à la restitution" },
  steps: [
    {
      number: "01",
      title: "Analyse",
      text: "Comprendre le besoin, le site, le périmètre et les résultats attendus.",
    },
    {
      number: "02",
      title: "Préparation",
      text: "Analyser les informations disponibles et sélectionner les moyens d'investigation.",
    },
    {
      number: "03",
      title: "Investigation terrain",
      text: "Rechercher et localiser les réseaux et ouvrages.",
    },
    {
      number: "04",
      title: "Traitement",
      text: "Organiser et structurer les informations recueillies.",
    },
    {
      number: "05",
      title: "Cartographie",
      text: "Représenter les éléments identifiés lorsque la mission comprend cette prestation.",
    },
    {
      number: "06",
      title: "Restitution",
      text: "Transmettre les documents et informations prévus dans le cadre de la mission.",
    },
  ] satisfies StepItem[],
};

// ---------------------------------------------------------------------------
// À propos — /a-propos/
// ---------------------------------------------------------------------------
export const aPropos = {
  seo: {
    title: "À propos de Georeseaux Mauritius, réseaux enterrés à Maurice",
    description: "GEORESEAUX MAURITIUS accompagne les professionnels et gestionnaires de patrimoine à l'Île Maurice dans la connaissance de leurs réseaux et infrastructures enterrés.",
  },
  hero: {
    h1: "Connaître aujourd'hui. Sécuriser demain.",
    body: "GEORESEAUX MAURITIUS accompagne les professionnels et gestionnaires de patrimoine dans la connaissance de leurs réseaux et infrastructures. Notre approche associe investigation terrain, localisation, relevés, cartographie et monitoring afin de transformer progressivement les informations recueillies sur le terrain en une connaissance technique exploitable.",
  },
  engagements: {
    heading: "Nos engagements",
    items: [
      "Investigation non destructive",
      "Approche multi-technologies",
      "Traçabilité des informations",
      "Cartographie du patrimoine",
      "Documentation évolutive",
      "Réactivité",
    ],
  },
  details: [
    { heading: "Ce que nous faisons à Maurice et Rodrigues", text: "GEORESEAUX MAURITIUS détecte, localise et cartographie les réseaux enterrés : eau potable, eaux usées et pluviales, arrosage, électricité, télécom et fibre, éclairage extérieur. Une mission peut se limiter au repérage d'un tracé avant des travaux ou aller jusqu'au plan complet d'un site, géoréférencé et complété au fil des interventions." },
    { heading: "Plusieurs technologies, choisies selon le terrain", text: "Aucune méthode ne trouve tous les réseaux dans tous les sols. Selon la nature des conduites et des câbles, leur profondeur et l'environnement, nous combinons le géoradar, la détection électromagnétique, les sondes traçables et les aiguilles détectables. Les positions relevées sont ensuite géoréférencées par GNSS et reportées sur plan, en SIG ou en DAO." },
    { heading: "Pour qui nous travaillons", text: "Syndics et copropriétés, hôtels et établissements, industries, collectivités, promoteurs et maîtres d'ouvrage, bureaux d'études, entreprises de travaux et exploitants de réseaux. Chaque demande est étudiée au cas par cas, à partir des plans et des informations dont vous disposez." },
    { heading: "Une activité de Water Leak Group", text: "GEORESEAUX MAURITIUS fait partie de Water Leak Group, qui réunit à Maurice la recherche de fuites, la cartographie des réseaux, le suivi de l'eau et la formation technique. Quand une fuite est en cause, la recherche est confiée à Water Leak Expert, l'activité du groupe dédiée à la détection de fuites." },
  ],
};

// ---------------------------------------------------------------------------
// 9. Préparer mon devis — /demander-un-devis/
// ---------------------------------------------------------------------------
// Formulaire réécrit en septembre 2026 à partir de la structure exacte
// transmise par le client ("exactement comme ce que mon boss le dit") : 9
// sections numérotées, texte repris mot pour mot. Remplace intégralement
// l'ancien formulaire à 4 blocs (Type de besoin / Informations site /
// Documents / Coordonnées).
export const devis = {
  seo: {
    title: "Devis détection de réseaux à Maurice | Georeseaux Mauritius",
    description: "Préparez votre devis de détection ou de cartographie de réseaux à l'Île Maurice : décrivez votre site et votre besoin, GEORESEAUX MAURITIUS étudie votre demande.",
  },
  hero: {
    h1: "Préparer mon devis",
    body: "Afin de vous proposer une intervention adaptée, merci de compléter les informations ci-dessous. Ce formulaire nous permet d'analyser votre besoin et, lorsque cela est possible, d'établir votre devis sans visite préalable.",
  },
  // 1. Vos coordonnées
  coordonnees: {
    heading: "Vos coordonnées",
    fields: [
      { name: "nomPrenom", label: "Nom / Prénom", required: true, type: "text" },
      { name: "societe", label: "Société / Copropriété", required: false, type: "text" },
      { name: "telephone", label: "Téléphone", required: true, type: "tel" },
      { name: "email", label: "E-mail", required: true, type: "email" },
    ],
  },
  // 2. Adresse du site à étudier
  adresseSite: {
    heading: "Adresse du site à étudier",
    fields: [
      { name: "adresse", label: "Adresse", required: true },
      { name: "codePostal", label: "Code postal", required: true },
      { name: "ville", label: "Ville", required: true },
    ] as { name: string; label: string; required: boolean }[],
    note: "L'adresse nous permet notamment d'effectuer une première analyse de l'emprise du site et des données cadastrales disponibles.",
  },
  // 3. Votre besoin
  besoin: {
    heading: "Votre besoin",
    question: "Quelle est votre demande ?",
    options: [
      "Détection de réseaux enterrés",
      "Localisation d'un réseau précis",
      "Détection et cartographie des réseaux",
      "Cartographie / mise à jour d'un plan existant",
      "Repérage avant travaux",
      "Recherche d'un réseau inconnu",
      "Autre",
    ],
  },
  // 4. Réseaux concernés
  reseaux: {
    heading: "Réseaux concernés",
    question: "Quels réseaux souhaitez-vous rechercher ou localiser ?",
    options: [
      "Eau potable",
      "Arrosage",
      "Eaux usées",
      "Eaux pluviales",
      "Électricité",
      "Télécom / fibre",
      "Gaz",
      "Éclairage extérieur",
      "Plusieurs réseaux",
      "Je ne sais pas",
      "Autre",
    ],
  },
  // 5. Type de site
  typeSite: {
    heading: "Type de site",
    options: [
      "Maison / propriété privée",
      "Résidence / copropriété",
      "Parking",
      "Terrain",
      "Site professionnel ou industriel",
      "Voirie / espaces extérieurs",
      "Autre",
    ],
    surface: {
      label: "Surface approximative de la zone à investiguer, si connue",
      unit: "m²",
    },
  },
  // 6. Documents disponibles
  // uploadLabel/uploadButton/accept/hint (envoi direct de fichier) remplacés
  // par linkLabel/linkHint le 02/10/2026 : la migration de Web3Forms vers
  // EmailJS (demande client, pour un e-mail reçu "digne d'un formulaire")
  // perd la pièce jointe — le plan gratuit EmailJS ne supporte aucune pièce
  // jointe (choix explicite du client, qui connaît cette limite : dépôt sur
  // Drive/WeTransfer + lien collé dans le formulaire). Texte de ce champ
  // rédigé par moi, pas repris d'une plaquette — à valider par le client.
  documents: {
    heading: "Documents disponibles",
    question: "Disposez-vous de plans ou documents relatifs au site ?",
    items: ["Plan de masse", "Plan cadastral", "Plan des réseaux", "Plan de recollement", "DOE", "Ancien rapport", "Autre document"],
    linkLabel: "Lien vers vos documents (Google Drive, WeTransfer, etc.)",
    linkHint: "Déposez votre fichier sur Google Drive, WeTransfer ou un service équivalent, puis collez ici le lien de partage.",
  },
  // 7. Objet de l'intervention
  objetIntervention: {
    heading: "Objet de l'intervention",
    options: [
      "Projet de travaux",
      "Terrassement",
      "Absence ou perte des plans",
      "Mise à jour de la cartographie des réseaux",
      "Sinistre / anomalie",
      "Maintenance du site",
      "Autre",
    ],
  },
  // 8. Délai souhaité
  delai: {
    heading: "Délai souhaité",
    options: ["Pas d'urgence particulière", "Intervention souhaitée rapidement", "Travaux déjà programmés"],
    dateLabel: "Date souhaitée ou date prévue des travaux",
  },
  // 9. Informations complémentaires
  complementaire: {
    heading: "Informations complémentaires",
    label: "Vous pouvez préciser ici toute information utile concernant votre demande",
  },
  submit: "ENVOYER MA DEMANDE",
  success: {
    heading: "Merci pour votre demande.",
    body: "L'équipe GEORESEAUX va analyser les informations transmises afin de déterminer les moyens nécessaires à l'intervention et de préparer votre proposition. Nous vous contacterons uniquement si des informations complémentaires sont nécessaires.",
  },
  // Bouton CTA "Préparer mon devis" à afficher sur les pages principales du
  // site (accueil, navigation, footer), avec sa légende optionnelle — demande
  // explicite du client relayant les instructions de son responsable.
  ctaLabel: "Préparer mon devis",
  ctaSubtitle: "Quelques informations suffisent pour nous permettre d'analyser votre besoin.",
};

// Questionnaire court, intégré directement en page d'accueil — demande
// explicite du client ("est-ce que tu peux me faire ce questionnaire sur la
// demande de devis sur la page d'accueil stp"), texte transmis tel quel.
// Version réduite du formulaire de /demander-un-devis/ : 7 sections au lieu
// de 9 (pas de pièce jointe, pas de délai souhaité, pas d'objet
// d'intervention) — ne pas fusionner avec `devis` ci-dessus, ce sont deux
// formulaires distincts avec des libellés différents.
export const devisAccueil = {
  coordonnees: {
    heading: "Coordonnées du client",
    fields: [
      { name: "nomPrenom", label: "Nom / Prénom", required: true, type: "text" },
      { name: "societe", label: "Société / Copropriété", required: false, type: "text" },
      { name: "telephone", label: "Téléphone", required: true, type: "tel" },
      { name: "email", label: "E-mail", required: true, type: "email" },
    ] as { name: string; label: string; required: boolean; type?: string }[],
  },
  adresseSite: {
    heading: "Adresse du site à étudier",
    fields: [
      { name: "adresse", label: "Adresse", required: true },
      { name: "codePostalVille", label: "Code postal / Ville", required: true },
    ] as { name: string; label: string; required: boolean }[],
  },
  besoin: {
    heading: "Votre besoin",
    // "Monitoring systems" ajouté à la demande du client (30/09) — absent
    // jusqu'ici alors que c'est l'un des 3 piliers mis en avant sur
    // l'accueil (voir home.intro, "MONITORING SYSTEM").
    options: [
      "Détection de réseaux enterrés",
      "Cartographie des réseaux",
      "Détection + cartographie",
      "Monitoring systems",
      "Autre",
    ],
  },
  reseaux: {
    heading: "Réseaux concernés",
    options: ["Eau", "Électricité", "Assainissement", "Télécom", "Plusieurs réseaux", "Je ne sais pas"],
  },
  typeSite: {
    heading: "Type de site",
    options: ["Maison / propriété privée", "Résidence / copropriété", "Terrain", "Site professionnel", "Autre"],
  },
  plan: {
    heading: "Disposez-vous d'un plan du site ou des réseaux ?",
    options: ["Oui", "Non"],
  },
  complementaire: {
    heading: "Précision complémentaire éventuelle",
    label: "Précision complémentaire éventuelle",
  },
};

// ---------------------------------------------------------------------------
// Sous-pages SEO — cahier des charges SEO WATER LEAK GROUP (oct. 2026),
// fiches 14, 15, 16 et 17. Textes repris mot pour mot des fiches ; seuls le
// titre Google (celui de la fiche), la description Google et le texte alternatif des images sont rédigés pour le référencement.
// La fiche 13 (Détection de réseaux enterrés) correspond à la page qui existe
// déjà à la même adresse (/detection-reseaux-enterres/) : pas de doublon.
// ---------------------------------------------------------------------------
export interface SousPage {
  path: string;
  label: string;
  seo: { title: string; description: string };
  h1: string;
  heroImage: string;
  image: string;
  imageAlt: string;
  intro: string[];
  tags: string[];
  /** heading vide = paragraphe sans titre */
  sections: { heading: string; text: string }[];
}

export const sousPages: Record<"localisationCanalisations" | "detectionAvantTravaux" | "localisationIrrigation" | "cartographieGeoreferencement" | "detectionGeoradar" | "sondesTracables" | "detectionElectromagnetique" | "aiguillesDetectables" | "releveGnss" | "logicielsCartographie" | "detectionCables", SousPage> = {
  localisationCanalisations: {
    "path": "/localisation-canalisations/",
    "label": "Localisation de canalisations",
    "seo": {
      "title": "Localisation de canalisations enterrées à Maurice",
      "description": "Localisation de canalisations enterrées à Maurice et Rodrigues : recherche du tracé de conduites pour travaux, maintenance ou étude de réseau."
    },
    "h1": "Localisation de canalisations à Maurice et Rodrigues",
    "heroImage": "/img/accueil/detection.png",
    "image": "/img/detection/sonde.png",
    "imageAlt": "Localisation d’une canalisation enterrée avec une sonde traçable à Maurice",
    "intro": [
      "Connaître le cheminement d’une conduite peut faciliter les travaux, la maintenance ou l’étude d’un réseau existant."
    ],
    "tags": [
      "Recherche du tracé de conduites et localisation sur site"
    ],
    "sections": [
      {
        "heading": "Pourquoi réaliser cette investigation ou ce suivi ?",
        "text": "La localisation dépend de la nature de la conduite, de sa profondeur, de son environnement et des accès disponibles. Les observations sont restituées selon la mission convenue."
      },
      {
        "heading": "À qui s’adresse cette prestation ?",
        "text": "Entreprises de construction, bureaux d’études, promoteurs, gestionnaires de domaines, maîtres d’œuvre et particuliers. Le périmètre de l’intervention est déterminé au cas par cas."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Indiquez la longueur estimée, le matériau et les plans disponibles. Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  detectionAvantTravaux: {
    "path": "/detection-reseaux-avant-travaux/",
    "label": "Détection avant terrassement",
    "seo": {
      "title": "Détection de réseaux avant travaux et terrassement à Maurice",
      "description": "Détection de réseaux avant travaux et terrassement à Maurice et Rodrigues : repérage des réseaux enterrés pour préparer le chantier. GEORESEAUX MAURITIUS."
    },
    "h1": "Détection avant terrassement à Maurice et Rodrigues",
    "heroImage": "/img/accueil/hero.png",
    "image": "/img/detection/georadar.png",
    "imageAlt": "Détection de réseaux enterrés au géoradar avant terrassement",
    "intro": [
      "Une intervention de terrassement doit être préparée avec une connaissance aussi fiable que possible des réseaux présents."
    ],
    "tags": [
      "Préparation de chantier et réduction du risque d’endommagement"
    ],
    "sections": [
      {
        "heading": "Pourquoi réaliser cette investigation ou ce suivi ?",
        "text": "La détection peut contribuer au repérage sur site et à la préparation du chantier. Elle ne remplace pas les obligations réglementaires et mesures de sécurité applicables."
      },
      {
        "heading": "À qui s’adresse cette prestation ?",
        "text": "Entreprises de construction, bureaux d’études, promoteurs, gestionnaires de domaines, maîtres d’œuvre et particuliers. Le périmètre de l’intervention est déterminé au cas par cas."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Précisez l’emprise, le calendrier du chantier à titre informatif et les réseaux connus. Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  localisationIrrigation: {
    "path": "/localisation-reseaux-irrigation/",
    "label": "Localisation réseaux d’irrigation",
    "seo": {
      "title": "Localisation de réseaux d’irrigation enterrés à Maurice",
      "description": "Localisation de réseaux d’irrigation enterrés à Maurice et Rodrigues : recherche de conduites pour golfs, domaines privés et exploitations agricoles."
    },
    "h1": "Localisation réseaux d’irrigation à Maurice et Rodrigues",
    "heroImage": "/img/accueil/patrimonial.png",
    "image": "/img/detection/detection-ele.png",
    "imageAlt": "Détection électromagnétique d’un réseau d’irrigation enterré",
    "intro": [
      "Les réseaux d’irrigation peuvent couvrir de grandes surfaces sur les golfs, domaines privés et exploitations agricoles."
    ],
    "tags": [
      "Recherche de conduites d’irrigation pour golfs",
      "domaines et exploitations"
    ],
    "sections": [
      {
        "heading": "Pourquoi réaliser cette investigation ou ce suivi ?",
        "text": "Le repérage du tracé peut faciliter les interventions et la documentation du réseau. La faisabilité varie selon les matériaux, profondeurs et conditions du terrain."
      },
      {
        "heading": "À qui s’adresse cette prestation ?",
        "text": "Entreprises de construction, bureaux d’études, promoteurs, gestionnaires de domaines, maîtres d’œuvre et particuliers. Le périmètre de l’intervention est déterminé au cas par cas."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Fournissez un plan même partiel et la surface à investiguer. Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  cartographieGeoreferencement: {
    "path": "/cartographie-georeferencement-reseaux/",
    "label": "Cartographie et géoréférencement",
    "seo": {
      "title": "Cartographie et géoréférencement de réseaux à Maurice",
      "description": "Cartographie et géoréférencement de réseaux enterrés à Maurice et Rodrigues : plans, coordonnées et livrables pour la gestion patrimoniale et les travaux."
    },
    "h1": "Cartographie et géoréférencement à Maurice et Rodrigues",
    "heroImage": "/img/accueil/carto.png",
    "image": "/img/global/carto.png",
    "imageAlt": "Cartographie géoréférencée de réseaux enterrés à Maurice",
    "intro": [
      "La cartographie des réseaux enterrés permet de structurer les informations recueillies pour la gestion patrimoniale et les futurs travaux."
    ],
    "tags": [
      "Restitution cartographique et positionnement de réseaux selon les méthodes et livrables proposés"
    ],
    "sections": [
      {
        "heading": "Pourquoi réaliser cette investigation ou ce suivi ?",
        "text": "Le niveau de précision, le système de coordonnées, les formats et les livrables doivent être définis contractuellement. Les données sont qualifiées selon leur méthode d’acquisition."
      },
      {
        "heading": "À qui s’adresse cette prestation ?",
        "text": "Entreprises de construction, bureaux d’études, promoteurs, gestionnaires de domaines, maîtres d’œuvre et particuliers. Le périmètre de l’intervention est déterminé au cas par cas."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Demandez un devis en précisant les formats et la précision attendus. Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  // Pages « matériel » (décembre 2026) : géoradar, sondes, électromagnétique, aiguilles, GNSS, logiciels.
  detectionGeoradar: {
    "path": "/detection-georadar/",
    "label": "Géoradar",
    "seo": {
      "title": "Détection de réseaux au géoradar à Maurice",
      "description": "Géoradar (radar de sol) pour repérer réseaux, gaines et ouvrages enterrés, métalliques ou non, à Maurice et Rodrigues, sans terrassement. GEORESEAUX MAURITIUS."
    },
    "h1": "Détection de réseaux au géoradar à Maurice et Rodrigues",
    "heroImage": "/img/secteurs/entreprises-tp-vrd.jpg",
    "image": "/img/technologies/georadar.jpg",
    "imageAlt": "Géoradar poussé sur une voirie pour détecter des réseaux enterrés",
    "intro": [
      "Le géoradar, aussi appelé radar de sol, envoie des ondes dans le sol et enregistre leurs échos. Chaque réseau, gaine ou ouvrage enterré renvoie une partie du signal, ce qui permet de le repérer sans creuser.",
      "Il complète la détection électromagnétique : il voit aussi les conduites en PVC, en polyéthylène ou en béton, qui ne conduisent pas le courant."
    ],
    "tags": [
      "Radar de sol",
      "Réseaux métalliques et non métalliques"
    ],
    "sections": [
      {
        "heading": "Ce que le géoradar permet de repérer",
        "text": "Conduites d’eau et d’assainissement en plastique, fourreaux et gaines vides, câbles, massifs en béton, regards enfouis et cavités. Il donne une position en plan et une indication de profondeur, à confirmer selon le terrain."
      },
      {
        "heading": "Comment se déroule le relevé",
        "text": "Nous passons l’appareil en lignes parallèles et croisées sur la zone à étudier. Les échos sont lus sur place, les tracés sont marqués au sol, puis les données sont traitées pour établir le plan."
      },
      {
        "heading": "Les limites à connaître",
        "text": "La profondeur atteinte dépend du sol. Les sols argileux, très humides ou chargés en sel réduisent la portée du signal. Les remblais hétérogènes et les surfaces encombrées compliquent aussi la lecture. C’est pourquoi le géoradar est souvent combiné à d’autres méthodes."
      },
      {
        "heading": "Pour quels chantiers ?",
        "text": "Préparation de terrassements, voiries et VRD, projets de smart cities et morcellements, hôtels et domaines où les plans des réseaux sont incomplets, études avant extension d’un bâtiment."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Indiquez la surface à étudier, la nature du sol si vous la connaissez et les plans disponibles. Notre équipe précisera la faisabilité et la méthode proposée après examen des informations transmises."
      }
    ]
  },
  sondesTracables: {
    "path": "/sondes-tracables-localisateur/",
    "label": "Sondes traçables",
    "seo": {
      "title": "Sondes traçables et localisateur de sonde à Maurice",
      "description": "Sondes émettrices et localisateur pour suivre le tracé d’une canalisation non métallique ou d’une évacuation à Maurice et Rodrigues. GEORESEAUX MAURITIUS."
    },
    "h1": "Sondes traçables et localisateur de sonde à Maurice et Rodrigues",
    "heroImage": "/img/exemples/voirie-urbaine.jpg",
    "image": "/img/technologies/sondes-tracables.jpg",
    "imageAlt": "Jonc traçable sur son dévidoir, utilisé pour faire avancer la sonde dans une canalisation",
    "intro": [
      "Une sonde traçable est un petit émetteur que l’on fait avancer à l’intérieur d’une canalisation. En surface, le localisateur capte son signal et indique sa position et sa profondeur.",
      "C’est la méthode de référence pour suivre une conduite en PVC, en béton ou en grès, qu’aucun courant ne peut parcourir."
    ],
    "tags": [
      "Sonde émettrice",
      "Canalisations non métalliques"
    ],
    "sections": [
      {
        "heading": "Quand utiliser une sonde ?",
        "text": "Pour retrouver le tracé d’une évacuation d’eaux usées ou pluviales, d’un réseau d’irrigation en plastique, d’un fourreau vide ou d’une conduite dont on connaît seulement l’entrée et la sortie."
      },
      {
        "heading": "Comment la sonde est introduite",
        "text": "La sonde est poussée par un regard, un tampon de visite ou une extrémité de tuyau, au bout d’une aiguille ou fixée sur une caméra d’inspection. Elle peut aussi être entraînée par l’eau dans certains réseaux."
      },
      {
        "heading": "Le rôle du localisateur",
        "text": "Le localisateur est réglé sur la fréquence de la sonde. L’opérateur le déplace en surface jusqu’au point où le signal est le plus net, marque ce point au sol, puis recommence quelques mètres plus loin pour suivre le tracé."
      },
      {
        "heading": "Ce que vous obtenez",
        "text": "Un tracé marqué au sol, avec des profondeurs indicatives à chaque point. Les points peuvent ensuite être relevés au GNSS et reportés sur un plan."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Précisez le type de canalisation, son diamètre et les accès disponibles (regards, tampons, extrémités). Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  detectionElectromagnetique: {
    "path": "/detection-electromagnetique/",
    "label": "Détection électromagnétique",
    "seo": {
      "title": "Détection électromagnétique de réseaux à Maurice",
      "description": "Détecteur électromagnétique et générateur pour localiser câbles et conduites métalliques enterrés à Maurice et Rodrigues, avant travaux. GEORESEAUX MAURITIUS."
    },
    "h1": "Détection électromagnétique de réseaux à Maurice et Rodrigues",
    "heroImage": "/img/exemples/voirie-urbaine.jpg",
    "image": "/img/technologies/detection-electromagnetique.jpg",
    "imageAlt": "Détecteur électromagnétique utilisé le long d’une voirie",
    "intro": [
      "Le détecteur électromagnétique capte le champ magnétique qui entoure un câble ou une conduite métallique parcourus par un courant. Il permet de suivre leur tracé depuis la surface et d’estimer leur profondeur.",
      "C’est l’outil de base du repérage de réseaux avant travaux, utilisé seul ou avec le géoradar."
    ],
    "tags": [
      "Câbles et conduites métalliques",
      "Repérage avant travaux"
    ],
    "sections": [
      {
        "heading": "Mode passif et mode actif",
        "text": "En mode passif, l’appareil capte les signaux déjà présents, comme ceux des câbles électriques sous tension. En mode actif, un générateur injecte un signal sur le réseau, par connexion directe ou par induction, ce qui rend le tracé plus net et permet d’identifier un réseau précis."
      },
      {
        "heading": "Ce qu’il permet de localiser",
        "text": "Câbles électriques et d’éclairage, câbles de télécommunication, conduites d’eau en fonte ou en acier, réseaux de gaz métalliques, ainsi que les conduites non métalliques équipées d’un fil traceur."
      },
      {
        "heading": "Les limites",
        "text": "Un tuyau en PVC ou en béton sans fil traceur ne conduit pas le signal : il faut alors une sonde, une aiguille détectable ou le géoradar. Plusieurs réseaux proches peuvent aussi se perturber, d’où l’intérêt du mode actif."
      },
      {
        "heading": "Ce que vous obtenez",
        "text": "Les tracés marqués au sol à la peinture ou par piquets, avec des profondeurs indicatives, et si la mission le prévoit, un relevé GNSS et un plan des réseaux."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Indiquez l’emprise du chantier, les réseaux supposés présents et les plans dont vous disposez. Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  aiguillesDetectables: {
    "path": "/aiguilles-detectables/",
    "label": "Aiguilles détectables",
    "seo": {
      "title": "Aiguilles détectables : tracé de gaines et fourreaux à Maurice",
      "description": "Aiguille détectable (jonc traçable) pour suivre le tracé de fourreaux, gaines et petites canalisations non métalliques à Maurice et Rodrigues."
    },
    "h1": "Aiguilles détectables à Maurice et Rodrigues",
    "heroImage": "/img/exemples/residence.jpg",
    "image": "/img/reseaux/eaux-pluviales.jpg",
    "imageAlt": "Évacuation d’eaux pluviales dont le tracé peut être suivi avec une aiguille détectable",
    "intro": [
      "Une aiguille détectable est un jonc souple qui contient un conducteur. On la pousse dans un fourreau, une gaine ou une petite canalisation, puis on y injecte un signal pour suivre son trajet depuis la surface.",
      "Elle rend détectables des réseaux qui ne le sont pas : gaines vides, fourreaux en plastique, petites évacuations."
    ],
    "tags": [
      "Jonc traçable",
      "Fourreaux, gaines et petites conduites"
    ],
    "sections": [
      {
        "heading": "Quand utiliser une aiguille ?",
        "text": "Pour retrouver le passage d’une gaine électrique ou télécom, vérifier qu’un fourreau est libre et où il ressort, ou suivre une petite évacuation trop étroite pour une caméra."
      },
      {
        "heading": "Comment se déroule le repérage",
        "text": "L’aiguille est poussée depuis une chambre de tirage, un regard ou l’extrémité du tuyau. Le générateur est raccordé à l’aiguille, puis le localisateur suit le signal en surface. Une sonde peut aussi être fixée en bout d’aiguille."
      },
      {
        "heading": "Les limites",
        "text": "La longueur que l’on peut parcourir dépend du diamètre, des coudes et de l’encombrement du conduit. Un fourreau écrasé ou bouché arrête l’aiguille : ce point est alors repéré, ce qui est déjà une information utile."
      },
      {
        "heading": "Ce que vous obtenez",
        "text": "Le tracé marqué au sol, les points de blocage éventuels et des profondeurs indicatives, puis un report sur plan si la mission le prévoit."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Précisez le type de gaine ou de conduit, son diamètre approximatif et les accès disponibles. Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  releveGnss: {
    "path": "/releve-gnss-topographie/",
    "label": "Relevé GNSS et topographie",
    "seo": {
      "title": "Relevé GNSS et canne topographique à Maurice",
      "description": "Récepteur GNSS sur canne topographique pour géoréférencer réseaux enterrés, regards et ouvrages à Maurice et Rodrigues. GEORESEAUX MAURITIUS."
    },
    "h1": "Relevé GNSS et canne topographique à Maurice et Rodrigues",
    "heroImage": "/img/secteurs/collectivites.jpg",
    "image": "/img/technologies/positionnement-georeferencement.jpg",
    "imageAlt": "Contrôleur de terrain affichant un relevé de réseaux géoréférencé",
    "intro": [
      "Une fois les réseaux détectés et marqués au sol, il faut fixer leur position. Le récepteur GNSS, monté sur une canne topographique, mesure les coordonnées de chaque point relevé.",
      "C’est ce qui transforme des marques de peinture, qui s’effacent, en un plan durable et réutilisable."
    ],
    "tags": [
      "Géoréférencement",
      "Points, tracés et ouvrages"
    ],
    "sections": [
      {
        "heading": "Ce que l’on relève",
        "text": "Les points des tracés détectés, les regards, vannes, bouches et chambres, les changements de direction et les points où la profondeur a été mesurée. Chaque point reçoit un code qui indique le type de réseau."
      },
      {
        "heading": "La précision",
        "text": "Avec un service de correction en temps réel, un récepteur GNSS peut atteindre une précision centimétrique lorsque la réception satellite est bonne. Sous les arbres, près des bâtiments hauts ou en intérieur, la précision baisse : nous utilisons alors d’autres méthodes de mesure."
      },
      {
        "heading": "Le système de coordonnées",
        "text": "Les points sont fournis dans le système de coordonnées demandé par le client ou par le projet, pour pouvoir être superposés aux plans existants."
      },
      {
        "heading": "Pour quels projets ?",
        "text": "Plans de récolement, préparation de chantiers et de VRD, inventaire des réseaux d’un hôtel, d’un golf ou d’un domaine, mise à jour de plans anciens ou incomplets."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Indiquez l’emprise, le nombre approximatif de réseaux et le système de coordonnées attendu. Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  logicielsCartographie: {
    "path": "/logiciels-cartographie-topographie/",
    "label": "Logiciels de cartographie",
    "seo": {
      "title": "Cartographie SIG et DAO des réseaux à Maurice",
      "description": "Logiciels de cartographie et de topographie pour produire les plans de réseaux en DAO et SIG : DWG, DXF, SHP, KML, PDF. Maurice et Rodrigues."
    },
    "h1": "Logiciels de cartographie et de topographie",
    "heroImage": "/img/accueil/carto.png",
    "image": "/img/global/carto.png",
    "imageAlt": "Extrait de plan de réseaux produit avec un logiciel de cartographie",
    "intro": [
      "Les relevés de terrain n’ont de valeur que s’ils deviennent un plan lisible. Nos logiciels de topographie traitent les points mesurés, et nos logiciels de cartographie les transforment en plans de réseaux en DAO ou en SIG.",
      "Le plan est livré dans le format que vos équipes, votre bureau d’études ou votre architecte utilisent déjà."
    ],
    "tags": [
      "DAO et SIG",
      "Plans de réseaux"
    ],
    "sections": [
      {
        "heading": "Du terrain au plan",
        "text": "Les points GNSS et les mesures sont importés, contrôlés et reliés entre eux. Chaque réseau est dessiné avec son type, sa couleur conventionnelle, sa profondeur indicative et sa classe de précision lorsqu’elle est demandée."
      },
      {
        "heading": "Les formats livrés",
        "text": "Plans DAO en DWG ou DXF, couches SIG en SHP ou GeoPackage, fichiers KML ou KMZ pour une lecture simple sur Google Earth, et plans PDF prêts à imprimer."
      },
      {
        "heading": "Plan de récolement et mise à jour",
        "text": "Nous pouvons reprendre un plan existant, y superposer les réseaux détectés et signaler les écarts. C’est souvent le cas pour les hôtels, les golfs et les domaines dont les plans d’origine sont incomplets."
      },
      {
        "heading": "À qui s’adresse cette prestation ?",
        "text": "Bureaux d’études, architectes, promoteurs, entreprises de construction, gestionnaires de domaines et collectivités. Le contenu du plan est défini avec vous avant l’intervention."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Indiquez le format attendu, le système de coordonnées et les plans existants que vous pouvez transmettre. Notre équipe précisera le périmètre proposé après examen des informations transmises."
      }
    ]
  },
  detectionCables: {
    "path": "/detection-cables-enterres/",
    "label": "Détection de câbles enterrés",
    "seo": {
      "title": "Détection de câbles électriques et fibre enterrés à Maurice",
      "description": "Détection et localisation de câbles enterrés à Maurice et Rodrigues : électricité, éclairage extérieur, télécom et fibre, avant travaux ou pour mettre à jour vos plans."
    },
    "h1": "Détection de câbles enterrés à Maurice et Rodrigues",
    "heroImage": "/img/accueil/detection-hero.png",
    "image": "/img/technologies/detection-electromagnetique.jpg",
    "imageAlt": "Détection électromagnétique de câbles enterrés à Maurice",
    "intro": [
      "Un câble électrique ou une fibre arrachés pendant des travaux, c’est une coupure, un danger pour les équipes et une réparation coûteuse. Repérer les câbles avant de creuser réduit ce risque."
    ],
    "tags": [
      "Électricité • Éclairage extérieur • Télécom et fibre"
    ],
    "sections": [
      {
        "heading": "Quels câbles peut-on localiser ?",
        "text": "Câbles électriques, réseaux d’éclairage extérieur, câbles télécom et fourreaux de fibre optique. Les câbles métalliques se suivent par détection électromagnétique. Les fourreaux vides ou non métalliques peuvent être tracés avec une aiguille détectable, et le géoradar complète l’investigation lorsque le câble n’est pas accessible."
      },
      {
        "heading": "Comment se déroule l’intervention ?",
        "text": "Nous étudions d’abord les plans disponibles et les accès au site. Sur le terrain, les tracés repérés sont marqués au sol, puis peuvent être relevés par GNSS et reportés sur un plan géoréférencé. La détection ne remplace pas les obligations réglementaires et mesures de sécurité applicables."
      },
      {
        "heading": "À qui s’adresse cette prestation ?",
        "text": "Entreprises de travaux, électriciens, promoteurs, bureaux d’études, hôtels, gestionnaires de sites et collectivités. Le périmètre de l’intervention est déterminé au cas par cas."
      },
      {
        "heading": "Demande d’information ou de devis",
        "text": "Indiquez l’emprise concernée, les types de câbles recherchés et les plans disponibles. Notre équipe précisera la faisabilité et le périmètre proposé après examen des informations transmises."
      }
    ]
  },
};

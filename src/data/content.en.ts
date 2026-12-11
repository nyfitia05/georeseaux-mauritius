/**
 * English version of the site texts — same structure as content.fr.ts.
 * Every export is typed against its French counterpart, so a missing or
 * misnamed field is caught at build time (npm run build).
 */
import type * as FR from "./content.fr";
import type { CardItem, StepItem } from "./content.fr";

export const brand: typeof FR.brand = {
  name: "GEORESEAUX MAURITIUS",
  tagline: "DETECT • LOCATE • MAP • MONITOR",
  signature: "Know today. Secure tomorrow.",
  signatureCaps: "KNOW TODAY. SECURE TOMORROW.",
  phone: "+230 650 0707",
  phoneHref: "tel:+2306500707",
  email: "admin@waterleakgroup.com",
  emailHref: "mailto:admin@waterleakgroup.com",
};

export const footer: typeof FR.footer = {
  address: ["Lifestyle Boulevard, Sottise Road, Suite 31", "Grand Baie 30510, Mauritius"],
  links: [
    { label: "Group", href: "https://waterleakgroup.com/" },
    { label: "Academy", href: "https://waterleakacademy.com/" },
    { label: "Expert", href: "https://waterleakexpert.com/" },
    { label: "Monitoring", href: "https://waterleakmonitoring.com/" },
  ],
};

export const plateauTechnique: typeof FR.plateauTechnique = {
  heading: "Our technical support desk",
  headingAccent: "technical support desk",
  intro: "We handle:",
  items: [
    { label: "Calls", detail: "Monday to Saturday, 8am – 7pm" },
    { label: "Emails", detail: "7 days a week" },
    { label: "Appointments", detail: "same day" },
  ],
  cta: "Request a quote",
};

// Not displayed on the Mauritius site (kept for structure only).
export const agences: typeof FR.agences = [
  { label: "Head office", address: "3 rue de Genève, 69006 Lyon" },
  { label: "Paris office", address: "8 Bis Rue Abel 75012 Paris" },
  { label: "Nice office", address: "455 promenade des Anglais 06200 Nice" },
];

export const positioning: string = "From understanding your networks to monitoring them";

export const pillars: CardItem[] = [
  { title: "DETECT", text: "Search for buried networks and structures." },
  { title: "LOCATE", text: "On-site marking of routes and equipment." },
  { title: "MAP", text: "Survey and production of usable documents." },
  { title: "MONITOR", text: "Installation of monitoring solutions at strategic points." },
];

export const nav: typeof FR.nav = {
  accueil: { label: "Home", href: "/" },
  expertises: {
    label: "Our expertise",
    items: [
      { label: "Detection and location", href: "/detection-reseaux-enterres/" },
      { label: "Mapping and georeferencing", href: "/cartographie-reseaux/" },
    ],
  },
  monitoring: { label: "GEORESEAUX Monitoring", href: "/monitoring/" },
  secteurs: { label: "Sectors", href: "/secteurs/" },
  methodologie: { label: "Methodology", href: "/methodologie/" },
  aPropos: { label: "About", href: "/a-propos/" },
  devisCta: { label: "Prepare my quote", href: "/demander-un-devis/" },
  devisExpressCta: { href: "/devis-express/" },
};

export const home: typeof FR.home = {
  seo: {
    title: "Underground Utility Detection & Mapping in Mauritius | Georeseaux",
    description: "Detection, location and mapping of underground networks in Mauritius, without destructive works. GEORESEAUX MAURITIUS supports site managers, property managers and businesses.",
  },
  hero: {
    h1: "Detect. Locate. Map.",
    h1Seo: "Underground utility detection and mapping in Mauritius",
    cta: "Request a quote",
    body: "From locating buried networks to mapping and monitoring them, GEORESEAUX MAURITIUS helps site managers understand and keep track of their infrastructure.",
  },
  intro: {
    items: [
      {
        title: "DETECTION & LOCATION",
        text: "Identify and locate buried networks on site, without destructive works.",
      },
      {
        title: "MAPPING",
        text: "Turn field surveys into usable plans and documents.",
      },
      {
        title: "MONITORING SYSTEM",
        text: "Remotely monitor consumption, levels and strategic equipment.",
      },
    ] satisfies CardItem[],
  },
  audiences: [
    "Property managers & condominiums",
    "Architects",
    "Civil engineering & utility contractors",
    "Engineering consultancies",
    "Project managers",
    "Developers & planners",
    "Local authorities",
    "Industrial companies",
    "Campsites & holiday resorts",
    "Golf courses & sports complexes",
    "Managers of large sites and property portfolios",
  ],
  restitution: {
    heading: "Deliverables tailored to each assignment",
    intro: "Depending on the service, GEORESEAUX provides:",
    items: [
      "Detailed intervention report",
      "On-site photographs and markings",
      "Network map / plan",
      "Georeferencing data",
      "Consumption tracking and alerts for monitoring",
    ],
    closing: "Clear, usable information to secure the management of your networks.",
  },
  closing: {
    heading: "Tell us about your site",
    body: "Send us the information and plans available. GEORESEAUX MAURITIUS reviews your needs and defines the appropriate scope of work.",
  },
  cta: "Prepare my quote",
};

export const accueil: typeof FR.accueil = {
  hero: {
    subtitle: "Knowledge of your underground networks in Mauritius and Rodrigues.",
    body: "Detection, georeferencing and mapping of underground networks to secure your projects and optimise the management of your infrastructure.",
  },
  expertises: [
    {
      title: "Detection and location",
      accent: "of underground networks",
      text: "Identify and locate existing networks on site, without destructive works.",
      image: "/img/accueil/detection-localisation.jpeg",
      credit: "",
      href: "/detection-reseaux-enterres/",
    },
    {
      title: "Mapping and",
      accent: "georeferencing",
      text: "Turn field surveys into accurate, usable digital plans.",
      image: "/img/accueil/patrimonial.png",
      credit: "",
      href: "/cartographie-reseaux/",
    },
  ],
  more: "Learn more",
  technologies: {
    title: "Our",
    accent: "technologies",
    items: [
      { title: "Ground-penetrating radar", text: "Subsurface investigation and search for buried networks and structures.", image: "/img/technologies/georadar.jpg", href: "/detection-georadar/" },
      { title: "Electromagnetic detection", text: "Locating and tracing metallic and non-metallic networks.", image: "/img/technologies/detection-electromagnetique.jpg", href: "/detection-electromagnetique/" },
      { title: "Traceable sondes", text: "Locating pipes and structures that cannot be detected by electromagnetic methods.", image: "/img/technologies/sondes-tracables.jpg", href: "/sondes-tracables-localisateur/" },
      { title: "Positioning and georeferencing", text: "Accurate GPS/GNSS surveys integrated into a coordinate system.", image: "/img/technologies/positionnement-georeferencement.jpg", href: "/releve-gnss-topographie/" },
    ],
    more: {
      label: "See also:",
      links: [
        { label: "Detectable marker needles", href: "/aiguilles-detectables/" },
        { label: "Mapping and surveying software", href: "/logiciels-cartographie-topographie/" },
      ],
    },
  },
  secteurs: {
    title: "Our",
    accent: "sectors",
    prev: "Previous sectors",
    next: "Next sectors",
    items: [
      { title: "Property managers & condominiums", text: "Residential networks and structures", image: "/img/secteurs/syndics-coproprietes.jpg" },
      { title: "Architects", text: "Project preparation and studies", image: "/img/secteurs/architectes.jpg" },
      { title: "Developers & planners", text: "Securing worksites and network surveys", image: "/img/secteurs/promoteurs-amenageurs.jpg" },
      { title: "Civil works & utility contractors", text: "Identifying existing networks", image: "/img/secteurs/entreprises-tp-vrd.jpg" },
      { title: "Local authorities", text: "Asset management and updates", image: "/img/secteurs/collectivites.jpg" },
      { title: "Industrial companies", text: "Technical sites and complex networks", image: "/img/secteurs/industriels.jpg" },
      { title: "Hotels & establishments", text: "Infrastructure and networks on tourist sites", image: "/img/secteurs/hotels-etablissements.jpg" },
      { title: "Golf courses & sports complexes", text: "Irrigation networks and landscaping", image: "/img/secteurs/golfs-complexes-sportifs.jpg" },
    ],
  },
  methodologie: {
    title: "Our",
    accent: "methodology",
    steps: [
      { number: "01", title: "Analysis", text: "Understand the need, the site and the constraints." },
      { number: "02", title: "Preparation", text: "Gather the available information and define the investigation methods." },
      { number: "03", title: "Field investigation", text: "Detect and locate networks and structures." },
      { number: "04", title: "Processing", text: "Analyse and structure the collected data." },
      { number: "05", title: "Mapping", text: "Produce clear, georeferenced plans." },
      { number: "06", title: "Deliverables", text: "Hand over a complete report and usable documents." },
    ] satisfies StepItem[],
  },
  rapport: {
    title: "A complete technical",
    accent: "report",
    intro: "Each intervention results in a clear, detailed report, including:",
    items: [
      "Networks and structures detected and located",
      "Methods and equipment used",
      "On-site photos and markers",
      "Georeferenced plans and maps",
      "Depths, where these can be determined",
      "Technical conclusions and any recommendations",
    ],
    coverTitle: "INTERVENTION REPORT",
    coverFields: [],
    imageAlt: "Pages of a GEORESEAUX MAURITIUS intervention report",
  },
  exemples: {
    title: "Examples of",
    accent: "interventions",
    intro: "Network detection and mapping carried out in Mauritius.",
    prev: "Previous examples",
    next: "Next examples",
    items: [
      { title: "Urban roads", text: "Detection and location", image: "/img/exemples/voirie-urbaine.jpg" },
      { title: "Construction site", text: "Network marking", image: "/img/exemples/chantier-construction.jpg" },
      { title: "Residence", text: "Network mapping", image: "/img/exemples/residence.jpg" },
      { title: "Industrial site", text: "Detection and surveys", image: "/img/exemples/site-industriel.jpg" },
      { title: "Golf course", text: "Irrigation network", image: "/img/exemples/golf.jpg" },
      { title: "Hotel", text: "Site mapping", image: "/img/exemples/hotel.jpg" },
    ],
  },
};

export const pageDetection: typeof FR.pageDetection = {
  crumb: "Detection and location of underground networks",
  hero: {
    title: "Detection and location",
    accent: "of underground networks",
    body: "Identify and locate existing networks on site, without destructive works, to secure your projects and optimise the management of your infrastructure.",
  },
  expertise: {
    title: "Our",
    accent: "expertise",
    text: "We detect and locate underground networks to establish their position, route and depth. This information helps you secure your works, avoid damage and optimise the management of your assets.",
    items: [
      "Wet and dry networks",
      "Buried structures and fittings",
      "Accurate routing and on-site marking",
      "Non-destructive methods",
      "Suitable for all types of sites",
    ],
    image: "/img/accueil/hero.png",
    imageAlt: "GEORESEAUX MAURITIUS operator with a ground-penetrating radar",
  },
  technologies: {
    title: "Our",
    accent: "technologies",
    items: [
      { title: "Ground-penetrating radar", text: "Subsurface investigation and network search.", image: "/img/technologies/georadar.jpg" },
      { title: "Electromagnetic detection", text: "Locating conductive and non-metallic networks.", image: "/img/technologies/detection-electromagnetique.jpg" },
      { title: "Traceable sondes", text: "Locating pipes that cannot be detected otherwise.", image: "/img/technologies/sondes-tracables.jpg" },
      { title: "Positioning and georeferencing", text: "Accurate surveys integrated into your plans.", image: "/img/technologies/positionnement-georeferencement.jpg" },
    ],
  },
  reseaux: {
    title: "Types of networks",
    accent: "detected",
    prev: "Previous networks",
    next: "Next networks",
    items: [
      { title: "Drinking water and wastewater", image: "/img/reseaux/eau-potable-eaux-usees.jpg" },
      { title: "Stormwater", image: "/img/reseaux/eaux-pluviales.jpg" },
      { title: "Electrical and lighting networks", image: "/img/reseaux/reseaux-electriques-eclairage.jpg" },
      { title: "Telecommunications", image: "/img/reseaux/telecommunications.jpg" },
      { title: "Gas and other networks", image: "/img/reseaux/gaz.jpg" },
      { title: "Structures and fittings (chambers, manholes, etc.)", image: "/img/reseaux/ouvrages-accessoires.jpg" },
    ],
  },
  besoins: {
    title: "Interventions tailored",
    accent: "to your needs",
    items: [
      { icon: "projet", title: "Design phase", text: "Network survey before works." },
      { icon: "travaux", title: "Works phase", text: "Securing and monitoring the worksite." },
      { icon: "existant", title: "Existing sites", text: "Location and marking to update plans." },
    ],
  },
  livrables: {
    title: "Our deliverables",
    items: [
      "Detailed intervention report",
      "Location and marking plans",
      "Georeferenced data (DWG, PDF)",
      "On-site photographs",
      "Depths recorded (where possible)",
    ],
  },
};

export const pageCartographie: typeof FR.pageCartographie = {
  realisations: {
    title: "Sample",
    accent: "deliverables",
    intro: "A few real plans produced by our team on a site in France (Montauroux, Var), available to view online. The same methods and deliverables are used in Mauritius.",
    view: "View the plan",
    download: "Download",
    close: "Close",
    items: [
      {
        tag: "Utility detection",
        title: "Utility detection plan – road works in France",
        text: "Detection of underground networks over 4,148 m² around a roundabout, ahead of road works. The detected networks are plotted on the georeferenced topographic survey.",
        image: "/img/realisations/geodetection-montauroux.jpg",
        pdf: "/rapports/plan-geodetection-montauroux.pdf",
      },
      {
        tag: "Demolition plan",
        title: "Demolition plan – same site",
        text: "Plan of the structures to be removed, drawn on the topographic survey and the located networks. It lets the contractor prepare demolition with full knowledge of what is there.",
        image: "/img/realisations/demolition-montauroux.jpg",
        pdf: "/rapports/plan-demolition-montauroux.pdf",
      },
      {
        tag: "Design plan",
        title: "Design plan – same site",
        text: "Plan of the planned layout (roundabout, kerbs, surfacing, street furniture) overlaid on the existing site. The design takes the located networks into account.",
        image: "/img/realisations/projet-montauroux.jpg",
        pdf: "/rapports/plan-projet-montauroux.pdf",
      },
    ],
  },
  crumb: "Mapping and georeferencing",
  hero: {
    title: "Mapping and",
    accent: "georeferencing",
    subtitle: "Turn field surveys into accurate, usable digital plans.",
    body: "GEORESEAUX MAURITIUS maps underground networks and georeferences structures to provide reliable documents that integrate into your projects and asset management systems.",
  },
  prestations: {
    title: "Our",
    accent: "services",
    text: "All the information collected on site is processed and integrated into clear, georeferenced, ready-to-use plans.",
    items: [
      "Field surveys of detected networks",
      "High-precision georeferencing (GNSS)",
      "Digital plans (DWG, PDF)",
      "Integration into your GIS",
      "Identification of structures and key points",
      "Adapted to your projects' reference systems and formats",
    ],
    image: "/img/technologies/positionnement-georeferencement.jpg",
    imageAlt: "GNSS survey on a field tablet",
  },
  technologies: {
    title: "Our",
    accent: "technologies",
    after: "for mapping",
    items: [
      { title: "Positioning and georeferencing", text: "Accurate surveys integrated into your plans.", image: "/img/technologies/positionnement-georeferencement.jpg" },
      { title: "Ground-penetrating radar", text: "Subsurface investigation and network location.", image: "/img/technologies/georadar.jpg" },
      { title: "Electromagnetic detection", text: "Locating conductive and non-metallic networks.", image: "/img/technologies/detection-electromagnetique.jpg" },
      { title: "Traceable sondes", text: "Locating pipes that cannot be detected otherwise.", image: "/img/technologies/sondes-tracables.jpg" },
    ],
  },
  livrables: {
    title: "Deliverables",
    accent: "tailored",
    after: "to your needs",
    text: "We provide accurate, usable documents adapted to your projects and management tools.",
    items: [
      "Georeferenced network plans (DWG, PDF)",
      "Attribute tables and structure sheets",
      "Precise coordinates of surveyed elements",
      "Formats compatible with your GIS",
      "Detailed technical report with methodology and photos",
    ],
    imageAlt: "Examples of network plans produced by GEORESEAUX MAURITIUS",
  },
};

export const detection: typeof FR.detection = {
  seo: {
    title: "Underground Utility Detection in Mauritius | Georeseaux Mauritius",
    description: "Underground network detection in Mauritius: ground-penetrating radar, electromagnetic detection, traceable sondes and access point surveys, without destructive works.",
  },
  hero: {
    h1: "Detect and locate your underground networks",
  },
  technologies: {
    heading: "Technologies",
    items: [
      {
        title: "Ground-penetrating radar",
        text: "Subsurface investigation and search for buried networks and structures.",
      },
      {
        title: "Electromagnetic detection",
        text: "Locating and tracing networks that can be detected electromagnetically.",
      },
      {
        title: "Traceable sondes",
        text: "Locating and tracing pipes using suitable sondes.",
      },
      {
        title: "Inspection and marking of structures",
        text: "On-site identification of manholes, equipment and access points.",
      },
    ] satisfies CardItem[],
  },
  rapport: {
    intro: "After each intervention, GEORESEAUX sends you a complete, detailed technical report, including:",
    items: [
      "The networks and structures searched for",
      "The methods and equipment used",
      "The areas investigated",
      "The networks detected and located",
      "Photographs of the markings made on site",
      "Depths or readings recorded where they can be determined",
      "Any anomalies or difficulties encountered",
      "Technical conclusions and any recommendations",
    ],
  },
  tagline: "Locate your buried networks and structures without destructive works.",
  cta: "Request an investigation",
};

export const releves: typeof FR.releves = {
  seo: {
    title: "Underground Network Mapping in Mauritius | Georeseaux Mauritius",
    description: "Underground network mapping in Mauritius: routes, structures, measured depths and georeferencing, delivered as clear and usable plans.",
  },
  hero: {
    h1: "Map your underground networks",
  },
  flow: ["Detection", "Georeferencing", "Mapping", "Documentation"],
  intro: {
    left: "Turn your on-site knowledge of your networks into clear, usable documents.",
    right: "Make your networks easier to identify, secure your future works and optimise the technical management of your property.",
  },
  cartographie: {
    heading: "Clear, usable mapping",
    intro:
      "At the end of the assignment, GEORESEAUX provides a digital plan of the networks detected and surveyed on site, including, depending on the scope:",
    items: ["Network routes and identification", "Structures and singular points", "Recorded depths", "Georeferencing of all elements"],
  },
  tagline: "Your networks become visible, located and documented.",
  cta: "Prepare my quote",
};

export const cartographiePatrimoniale: typeof FR.cartographiePatrimoniale = {
  seo: {
    title: "Utility Asset Mapping in Mauritius | Georeseaux Mauritius",
    description: "Network asset mapping in Mauritius: rebuild the technical memory of your networks, building by building or zone by zone, and update it at every intervention.",
  },
  hero: {
    h1: "Building the technical memory of your networks",
    body: "Successive works, modifications, extensions or missing plans can gradually create a gap between the available documentation and the reality on the ground. GEORESEAUX helps managers progressively build a map of their assets.",
  },
  evolutive: {
    heading: "Mapping that evolves with you",
    body: "It is not always necessary to map an entire property at once. GEORESEAUX can work building by building, plot by plot, by area or by type of network. New information can then be added to the existing documentation.",
  },
  flow: ["INVESTIGATE", "LOCATE", "SURVEY", "MAP", "CAPITALISE"],
  cta: "Discuss my mapping project",
  details: [
    { heading: "Why map your utility assets?", text: "Without a reliable plan, every leak, extension or construction job starts with a search. An up-to-date map saves time for technical teams, lowers the risk of damaging a network during works and makes it easier to work with contractors and engineering firms." },
    { heading: "What the map contains", text: "The routes of the identified networks, manholes, valves and other structures, depths where they can be measured, and georeferencing of every element. The plan is delivered in a usable format, GIS or CAD, to suit your tools." },
    { heading: "Step by step", text: "You can start with the most sensitive area, one building or a single type of network. After each new intervention, the information gathered is added to the existing plan, so the site's technical memory grows over time without starting again." },
    { heading: "Which sites?", text: "Residences and condominiums, hotels, industrial sites, golf courses, farms and estates, and local authorities: any site in Mauritius or Rodrigues whose underground networks have changed over the years." },
  ],
};

// Monitoring pages are no longer published on the Mauritius site.
export const monitoring: typeof FR.monitoring = {
  seo: {
    title: "Network & Equipment Monitoring in Mauritius | Georeseaux Mauritius",
    description: "Remote monitoring of water networks in Mauritius: consumption, levels, lift and booster stations, boreholes and alerts when anomalies occur.",
  },
  hero: {
    h1: "Monitor your water networks 24/7",
  },
  items: [
    { slug: "conso", title: "Water consumption", text: "Consumption tracking.", href: "/monitoring-consommation-eau/" },
    { slug: "niveau", title: "Levels", text: "Level tracking on equipped installations.", href: "/monitoring/" },
    { slug: "reseaux", title: "Strategic network points", text: "Monitoring of points identified as essential.", href: "/monitoring/" },
    { slug: "relevage", title: "Lifting stations", text: "Monitoring of lifting installations.", href: "/monitoring/" },
    { slug: "surpression", title: "Booster stations", text: "Monitoring of booster equipment.", href: "/monitoring/" },
    { slug: "forage", title: "Boreholes & water intakes", text: "Monitoring of equipped installations.", href: "/monitoring/" },
  ],
  banner: "Keep remote visibility over the strategic points of your installation.",
  surveillance: {
    heading: "Connected monitoring",
    intro: "Continuously track the consumption of your water networks and quickly detect anomalies.",
    items: [
      "Remote monitoring 24/7",
      "Alerts in case of abnormal consumption",
      "Consumption history",
      "Help identifying leaks and drifts",
    ],
  },
  tagline: "View your consumption and receive alerts remotely.",
  cta: "Discuss my monitoring project",
};

export const copropriete: typeof FR.copropriete = {
  seo: {
    title: "Condominium Utility Plans in Mauritius | Georeseaux Mauritius",
    description: "Condominium network plans and mapping in Mauritius: network investigation, location of routes and manholes, and creation or update of plans.",
  },
  hero: {
    h1: "Get to know your condominium's networks better",
    body: [
      "The networks of a condominium are often old, modified over the years or poorly documented. Missing plans, inaccurate routes, unidentified manholes or pipes that are hard to locate complicate maintenance and the preparation of works.",
      "GEORESEAUX MAURITIUS supports property managers and condominiums in identifying, locating and progressively mapping their networks.",
    ],
  },
  demarche: {
    heading: "Our approach",
    steps: [
      { number: "1", title: "Collect", text: "Analyse existing plans, documents and information." },
      { number: "2", title: "Investigate", text: "Search for networks and structures within the study area." },
      { number: "3", title: "Locate", text: "Identify the routes and elements detected." },
      { number: "4", title: "Map", text: "Create or enrich the documents showing the identified networks." },
      { number: "5", title: "Update", text: "Enrich the documentation during new interventions." },
      { number: "6", title: "Monitor", text: "Monitor certain strategic points where relevant." },
    ] satisfies StepItem[],
  },
  anomalie: {
    heading: "From anomaly to intervention",
    flow: ["MONITOR", "INVESTIGATE", "LOCATE", "MAP", "CAPITALISE"],
  },
  cta: "Discuss my condominium",
};

export const secteurs: typeof FR.secteurs = {
  seo: {
    title: "Sectors We Serve in Mauritius | Georeseaux Mauritius",
    description: "Property managers, hotels, industry, local authorities, developers and contractors: GEORESEAUX MAURITIUS detection and mapping solutions for every sector.",
  },
  hero: { h1: "Solutions tailored to every property" },
  items: [
    {
      title: "Property managers & condominiums",
      text: "Detection • Asset mapping • Monitoring of consumption and equipment.",
    },
    { title: "Industry", text: "Detection • Surveys • Mapping • Monitoring • Supervision." },
    { title: "Local authorities", text: "Investigation • Location • Mapping • Asset documentation." },
    { title: "Hotels & establishments", text: "Mapping • Consumption • Levels • Pumping • Alerts." },
    { title: "Property portfolio managers", text: "Evolving mapping • Updates • Monitoring." },
    { title: "Construction companies", text: "Investigation • Location • On-site marking." },
    { title: "Developers & project owners", text: "Field investigation • Location • Surveys • Mapping." },
    { title: "Network operators & managers", text: "Detection • Location • Mapping • Monitoring." },
  ] satisfies CardItem[],
  details: [
    { heading: "Condominiums, property managers and asset owners", text: "Utility plans for a residence are often incomplete or lost after years of works. We trace the pipes and find the manholes, then create or update the plan, building by building if needed." },
    { heading: "Hotels and establishments", text: "On a hotel site, water, irrigation, power and telecom networks cross under gardens, paths and pool areas. A clear map helps technical teams act quickly and plan renovation work without damage." },
    { heading: "Contractors, developers and engineering firms", text: "Before excavation or trenching, we locate the utilities within the work area and mark them on the ground. The survey can be delivered as a georeferenced plan for design studies and the project file." },
    { heading: "Industry, local authorities and network operators", text: "On large sites and public networks, we work zone by zone or by network type. The information collected is structured to feed a GIS and to extend the existing records after each new intervention." },
  ],
};

export const secteursMenu: typeof FR.secteursMenu = [
  "Property managers & condominiums",
  "Industry",
  "Local authorities",
  "Hotels",
  "Property portfolio managers",
  "Construction companies",
];

export const methodologie: typeof FR.methodologie = {
  seo: {
    title: "Utility Detection Method in Mauritius | Georeseaux Mauritius",
    description: "The GEORESEAUX MAURITIUS method in 6 steps: needs analysis, preparation, field investigation, data processing, mapping and final delivery.",
  },
  hero: { h1: "From needs analysis to final delivery" },
  steps: [
    { number: "01", title: "Analysis", text: "Understand the need, the site, the scope and the expected results." },
    { number: "02", title: "Preparation", text: "Review the available information and select the investigation methods." },
    { number: "03", title: "Field investigation", text: "Search for and locate networks and structures." },
    { number: "04", title: "Processing", text: "Organise and structure the information collected." },
    { number: "05", title: "Mapping", text: "Represent the identified elements when the assignment includes this service." },
    { number: "06", title: "Delivery", text: "Hand over the documents and information agreed for the assignment." },
  ] satisfies StepItem[],
};

export const aPropos: typeof FR.aPropos = {
  seo: {
    title: "About Georeseaux Mauritius, Underground Utilities in Mauritius",
    description: "GEORESEAUX MAURITIUS helps professionals and asset managers in Mauritius understand their underground networks and infrastructure.",
  },
  hero: {
    h1: "Know today. Secure tomorrow.",
    body: "GEORESEAUX MAURITIUS helps professionals and property managers understand their networks and infrastructure. Our approach combines field investigation, location, surveys, mapping and monitoring to progressively turn the information gathered on site into usable technical knowledge.",
  },
  engagements: {
    heading: "Our commitments",
    items: [
      "Non-destructive investigation",
      "Multi-technology approach",
      "Traceable information",
      "Asset mapping",
      "Evolving documentation",
      "Responsiveness",
    ],
  },
  details: [
    { heading: "What we do in Mauritius and Rodrigues", text: "GEORESEAUX MAURITIUS detects, locates and maps underground utilities: drinking water, wastewater and stormwater, irrigation, electricity, telecom and fibre, and outdoor lighting. An assignment can be as simple as tracing one route before works, or as complete as a full georeferenced site plan that is updated after each intervention." },
    { heading: "Several technologies, chosen for each site", text: "No single method finds every utility in every type of ground. Depending on the pipes and cables, their depth and the surroundings, we combine ground-penetrating radar, electromagnetic locating, traceable sondes and traceable rodders. The positions found are then georeferenced with GNSS and drawn on a plan, in GIS or CAD." },
    { heading: "Who we work with", text: "Property managers and condominiums, hotels, industry, local authorities, developers and project owners, engineering firms, contractors and network operators. Every request is reviewed case by case, based on the plans and information you already have." },
    { heading: "Part of Water Leak Group", text: "GEORESEAUX MAURITIUS is part of Water Leak Group, which brings together leak detection, network mapping, water monitoring and technical training in Mauritius. When a leak is involved, the search is handled by Water Leak Expert, the group's leak detection business." },
  ],
};

export const devis: typeof FR.devis = {
  seo: {
    title: "Utility Detection Quote in Mauritius | Georeseaux Mauritius",
    description: "Prepare your quote for network detection or mapping in Mauritius: describe your site and your needs, and GEORESEAUX MAURITIUS will review your request.",
  },
  hero: {
    h1: "Prepare my quote",
    body: "So that we can offer you a suitable intervention, please fill in the information below. This form allows us to analyse your needs and, where possible, to prepare your quote without a prior site visit.",
  },
  coordonnees: {
    heading: "Your contact details",
    fields: [
      { name: "nomPrenom", label: "Full name", required: true, type: "text" },
      { name: "societe", label: "Company / Condominium", required: false, type: "text" },
      { name: "telephone", label: "Phone", required: true, type: "tel" },
      { name: "email", label: "Email", required: true, type: "email" },
    ],
  },
  adresseSite: {
    heading: "Address of the site",
    fields: [
      { name: "adresse", label: "Address", required: true },
      { name: "codePostal", label: "Postcode", required: true },
      { name: "ville", label: "Town / City", required: true },
    ] as { name: string; label: string; required: boolean }[],
    note: "The address allows us to carry out an initial analysis of the site footprint and the available cadastral data.",
  },
  besoin: {
    heading: "Your needs",
    question: "What is your request?",
    options: [
      "Underground network detection",
      "Locating a specific network",
      "Network detection and mapping",
      "Mapping / updating an existing plan",
      "Pre-works marking",
      "Search for an unknown network",
      "Other",
    ],
  },
  reseaux: {
    heading: "Networks concerned",
    question: "Which networks would you like to find or locate?",
    options: [
      "Drinking water",
      "Irrigation",
      "Wastewater",
      "Stormwater",
      "Electricity",
      "Telecom / fibre",
      "Gas",
      "Outdoor lighting",
      "Several networks",
      "I don't know",
      "Other",
    ],
  },
  typeSite: {
    heading: "Type of site",
    options: [
      "House / private property",
      "Residence / condominium",
      "Car park",
      "Land",
      "Commercial or industrial site",
      "Roads / outdoor areas",
      "Other",
    ],
    surface: {
      label: "Approximate area to investigate, if known",
      unit: "m²",
    },
  },
  documents: {
    heading: "Available documents",
    question: "Do you have any plans or documents relating to the site?",
    items: ["Site plan", "Cadastral plan", "Network plan", "As-built plan", "O&M file", "Previous report", "Other document"],
    linkLabel: "Link to your documents (Google Drive, WeTransfer, etc.)",
    linkHint: "Upload your file to Google Drive, WeTransfer or a similar service, then paste the sharing link here.",
  },
  objetIntervention: {
    heading: "Purpose of the intervention",
    options: [
      "Planned works",
      "Excavation",
      "Missing or lost plans",
      "Updating the network map",
      "Damage / anomaly",
      "Site maintenance",
      "Other",
    ],
  },
  delai: {
    heading: "Desired timeframe",
    options: ["No particular urgency", "Intervention needed quickly", "Works already scheduled"],
    dateLabel: "Desired date or planned date of works",
  },
  complementaire: {
    heading: "Additional information",
    label: "Add any useful information about your request here",
  },
  submit: "SEND MY REQUEST",
  success: {
    heading: "Thank you for your request.",
    body: "The GEORESEAUX team will review the information provided to determine the resources needed and prepare your proposal. We will only contact you if additional information is required.",
  },
  ctaLabel: "Prepare my quote",
  ctaSubtitle: "A few details are enough for us to analyse your needs.",
};

export const devisAccueil: typeof FR.devisAccueil = {
  coordonnees: {
    heading: "Client contact details",
    fields: [
      { name: "nomPrenom", label: "Full name", required: true, type: "text" },
      { name: "societe", label: "Company / Condominium", required: false, type: "text" },
      { name: "telephone", label: "Phone", required: true, type: "tel" },
      { name: "email", label: "Email", required: true, type: "email" },
    ] as { name: string; label: string; required: boolean; type?: string }[],
  },
  adresseSite: {
    heading: "Address of the site",
    fields: [
      { name: "adresse", label: "Address", required: true },
      { name: "codePostalVille", label: "Postcode / Town", required: true },
    ] as { name: string; label: string; required: boolean }[],
  },
  besoin: {
    heading: "Your needs",
    options: [
      "Underground network detection",
      "Network mapping",
      "Detection + mapping",
      "Monitoring systems",
      "Other",
    ],
  },
  reseaux: {
    heading: "Networks concerned",
    options: ["Water", "Electricity", "Sewerage", "Telecom", "Several networks", "I don't know"],
  },
  typeSite: {
    heading: "Type of site",
    options: ["House / private property", "Residence / condominium", "Land", "Commercial site", "Other"],
  },
  plan: {
    heading: "Do you have a plan of the site or networks?",
    options: ["Yes", "No"],
  },
  complementaire: {
    heading: "Any additional details",
    label: "Any additional details",
  },
};

// Sous-pages SEO — version anglaise des fiches 14, 15, 16 et 17 du cahier des
// charges SEO (texte « English version – publication draft », mot pour mot).
export const sousPages: typeof FR.sousPages = {
  localisationCanalisations: {
    "path": "/localisation-canalisations/",
    "label": "Underground Pipe Locating Mauritius",
    "seo": {
      "title": "Underground Pipe Locating Mauritius | Georeseaux Mauritius",
      "description": "Underground pipe locating in Mauritius and Rodrigues: finding the route of buried pipes for maintenance, repairs and construction. GEORESEAUX MAURITIUS."
    },
    "h1": "Underground Pipe Locating Mauritius",
    "heroImage": "/img/accueil/detection.png",
    "image": "/img/detection/sonde.png",
    "imageAlt": "Locating a buried pipe with a traceable sonde in Mauritius",
    "intro": [
      "Locating an underground pipe route can support maintenance, repair planning and construction work. Feasibility depends on pipe material, depth, surrounding conditions and available access."
    ],
    "tags": [],
    "sections": [
      {
        "heading": "",
        "text": "Services are subject to site conditions and confirmation of the proposed scope. Contact WATER LEAK GROUP to discuss your property, facility or project in Mauritius or Rodrigues."
      }
    ]
  },
  detectionAvantTravaux: {
    "path": "/detection-reseaux-avant-travaux/",
    "label": "Utility Detection Before Excavation Mauritius",
    "seo": {
      "title": "Utility Detection Before Excavation Mauritius | Georeseaux Mauritius",
      "description": "Utility detection before excavation in Mauritius and Rodrigues: locating buried services to prepare construction and earthworks. GEORESEAUX MAURITIUS."
    },
    "h1": "Utility Detection Before Excavation Mauritius",
    "heroImage": "/img/accueil/hero.png",
    "image": "/img/detection/georadar.png",
    "imageAlt": "Ground-penetrating radar utility detection before excavation",
    "intro": [
      "Excavation should be prepared with the best available information about buried services. Detection can support on-site planning but does not replace applicable safety procedures or legal obligations."
    ],
    "tags": [],
    "sections": [
      {
        "heading": "",
        "text": "Services are subject to site conditions and confirmation of the proposed scope. Contact WATER LEAK GROUP to discuss your property, facility or project in Mauritius or Rodrigues."
      }
    ]
  },
  localisationIrrigation: {
    "path": "/localisation-reseaux-irrigation/",
    "label": "Irrigation Pipeline Locating Mauritius",
    "seo": {
      "title": "Irrigation Pipeline Locating Mauritius | Georeseaux Mauritius",
      "description": "Irrigation pipeline locating in Mauritius and Rodrigues: finding buried irrigation pipes on golf courses, estates and agricultural land."
    },
    "h1": "Irrigation Pipeline Locating Mauritius",
    "heroImage": "/img/accueil/patrimonial.png",
    "image": "/img/detection/detection-ele.png",
    "imageAlt": "Electromagnetic detection of a buried irrigation network",
    "intro": [
      "Irrigation pipe networks may extend across golf courses, estates and agricultural land. Pipe route investigation can support maintenance and network documentation, depending on materials, depth and site conditions."
    ],
    "tags": [],
    "sections": [
      {
        "heading": "",
        "text": "Services are subject to site conditions and confirmation of the proposed scope. Contact WATER LEAK GROUP to discuss your property, facility or project in Mauritius or Rodrigues."
      }
    ]
  },
  cartographieGeoreferencement: {
    "path": "/cartographie-georeferencement-reseaux/",
    "label": "Underground Utility Mapping Mauritius",
    "seo": {
      "title": "Underground Utility Mapping Mauritius | Georeseaux Mauritius",
      "description": "Underground utility mapping and georeferencing in Mauritius and Rodrigues: coordinates, accuracy and deliverables for asset management and future works."
    },
    "h1": "Underground Utility Mapping Mauritius",
    "heroImage": "/img/accueil/carto.png",
    "image": "/img/global/carto.png",
    "imageAlt": "Georeferenced map of underground utilities in Mauritius",
    "intro": [
      "Utility mapping organises information about underground infrastructure for maintenance and future projects. Coordinate systems, accuracy requirements, deliverable formats and survey methods should be agreed for each assignment."
    ],
    "tags": [],
    "sections": [
      {
        "heading": "",
        "text": "Services are subject to site conditions and confirmation of the proposed scope. Contact WATER LEAK GROUP to discuss your property, facility or project in Mauritius or Rodrigues."
      }
    ]
  },
  // Equipment pages (December 2026).
  detectionGeoradar: {
    "path": "/detection-georadar/",
    "label": "Ground penetrating radar",
    "seo": {
      "title": "GPR Utility Detection in Mauritius | Georeseaux Mauritius",
      "description": "Ground penetrating radar (GPR) to locate buried utilities, ducts and structures, metallic or not, in Mauritius and Rodrigues, without digging. GEORESEAUX MAURITIUS."
    },
    "h1": "Ground penetrating radar utility detection in Mauritius and Rodrigues",
    "heroImage": "/img/secteurs/entreprises-tp-vrd.jpg",
    "image": "/img/technologies/georadar.jpg",
    "imageAlt": "Ground penetrating radar pushed along a road to detect buried utilities",
    "intro": [
      "Ground penetrating radar (GPR) sends waves into the ground and records their echoes. Each buried pipe, duct or structure reflects part of the signal, so it can be located without digging.",
      "It complements electromagnetic detection: it also sees PVC, polyethylene or concrete pipes, which do not carry a current."
    ],
    "tags": [
      "Ground penetrating radar",
      "Metallic and non-metallic utilities"
    ],
    "sections": [
      {
        "heading": "What GPR can locate",
        "text": "Plastic water and sewer pipes, empty ducts, cables, concrete foundations, buried chambers and voids. It gives a position on plan and an indication of depth, to be confirmed depending on the ground."
      },
      {
        "heading": "How the survey works",
        "text": "We move the equipment along parallel and crossing lines over the area. Echoes are read on site, routes are marked on the ground, then the data is processed to produce the plan."
      },
      {
        "heading": "Limits to be aware of",
        "text": "The depth reached depends on the ground. Clay, very wet or salty soils reduce the signal’s range. Mixed backfill and cluttered surfaces also make reading harder. This is why GPR is often combined with other methods."
      },
      {
        "heading": "Which projects?",
        "text": "Excavation preparation, roads and site services, smart city and land subdivision projects, hotels and estates where utility plans are incomplete, studies before extending a building."
      },
      {
        "heading": "Information or quote request",
        "text": "Tell us the area to survey, the type of ground if known and the plans available. Our team will confirm feasibility and the proposed method after reviewing the information."
      }
    ]
  },
  sondesTracables: {
    "path": "/sondes-tracables-localisateur/",
    "label": "Traceable sondes",
    "seo": {
      "title": "Traceable Sondes and Sonde Locating | Georeseaux Mauritius",
      "description": "Transmitting sondes and a locator to follow the route of a non-metallic pipe or a drain in Mauritius and Rodrigues. GEORESEAUX MAURITIUS."
    },
    "h1": "Traceable sondes and sonde locating in Mauritius and Rodrigues",
    "heroImage": "/img/exemples/voirie-urbaine.jpg",
    "image": "/img/technologies/sondes-tracables.jpg",
    "imageAlt": "Traceable rod on its reel, used to push the sonde through a pipe",
    "intro": [
      "A traceable sonde is a small transmitter pushed along the inside of a pipe. At the surface, the locator picks up its signal and shows its position and depth.",
      "It is the standard method to follow a PVC, concrete or clay pipe, which no current can run along."
    ],
    "tags": [
      "Transmitting sonde",
      "Non-metallic pipes"
    ],
    "sections": [
      {
        "heading": "When to use a sonde",
        "text": "To find the route of a foul or storm water drain, a plastic irrigation network, an empty duct or a pipe where only the entry and exit points are known."
      },
      {
        "heading": "How the sonde goes in",
        "text": "The sonde is pushed in through a manhole, an access cover or the end of a pipe, on a rodder or attached to an inspection camera. In some networks it can also be carried along by water."
      },
      {
        "heading": "The role of the locator",
        "text": "The locator is tuned to the sonde’s frequency. The operator moves it at the surface to the point where the signal is clearest, marks that point, then repeats a few metres further to follow the route."
      },
      {
        "heading": "What you receive",
        "text": "A route marked on the ground, with indicative depths at each point. The points can then be surveyed with GNSS and drawn on a plan."
      },
      {
        "heading": "Information or quote request",
        "text": "Tell us the pipe type, its diameter and the available access points (manholes, covers, pipe ends). Our team will confirm feasibility and scope after reviewing the information."
      }
    ]
  },
  detectionElectromagnetique: {
    "path": "/detection-electromagnetique/",
    "label": "Electromagnetic detection",
    "seo": {
      "title": "Electromagnetic Utility Locating Mauritius | Georeseaux Mauritius",
      "description": "Electromagnetic locator and signal generator to trace buried metallic cables and pipes in Mauritius and Rodrigues before works. GEORESEAUX MAURITIUS."
    },
    "h1": "Electromagnetic utility locating in Mauritius and Rodrigues",
    "heroImage": "/img/exemples/voirie-urbaine.jpg",
    "image": "/img/technologies/detection-electromagnetique.jpg",
    "imageAlt": "Electromagnetic locator used along a road",
    "intro": [
      "An electromagnetic locator picks up the magnetic field around a metallic cable or pipe carrying a current. It follows their route from the surface and estimates their depth.",
      "It is the basic tool for locating utilities before works, used on its own or with ground penetrating radar."
    ],
    "tags": [
      "Metallic cables and pipes",
      "Locating before works"
    ],
    "sections": [
      {
        "heading": "Passive and active modes",
        "text": "In passive mode, the locator picks up signals already present, such as live power cables. In active mode, a generator applies a signal to the network, by direct connection or by induction, which makes the route clearer and identifies a specific line."
      },
      {
        "heading": "What it can locate",
        "text": "Power and street lighting cables, telecom cables, cast iron or steel water pipes, metallic gas lines, and non-metallic pipes fitted with a tracer wire."
      },
      {
        "heading": "Limits",
        "text": "A PVC or concrete pipe without a tracer wire does not carry the signal: a sonde, a traceable rodder or GPR is then needed. Several nearby lines can also interfere, which is why the active mode helps."
      },
      {
        "heading": "What you receive",
        "text": "Routes marked on the ground with paint or stakes, with indicative depths, and where the scope includes it, a GNSS survey and a utility plan."
      },
      {
        "heading": "Information or quote request",
        "text": "Tell us the site boundary, the utilities thought to be present and the plans you have. Our team will confirm feasibility and scope after reviewing the information."
      }
    ]
  },
  aiguillesDetectables: {
    "path": "/aiguilles-detectables/",
    "label": "Traceable rodders",
    "seo": {
      "title": "Traceable Rodders for Duct Tracing | Georeseaux Mauritius",
      "description": "Traceable rodder to follow the route of ducts, conduits and small non-metallic pipes in Mauritius and Rodrigues. GEORESEAUX MAURITIUS."
    },
    "h1": "Traceable rodders in Mauritius and Rodrigues",
    "heroImage": "/img/exemples/residence.jpg",
    "image": "/img/reseaux/eaux-pluviales.jpg",
    "imageAlt": "Storm water drain whose route can be followed with a traceable rodder",
    "intro": [
      "A traceable rodder is a flexible rod with a conductor inside. It is pushed into a duct, a conduit or a small pipe, then a signal is applied to follow its path from the surface.",
      "It makes untraceable networks traceable: empty ducts, plastic conduits, small drains."
    ],
    "tags": [
      "Traceable rodder",
      "Ducts, conduits and small pipes"
    ],
    "sections": [
      {
        "heading": "When to use a rodder",
        "text": "To find the route of a power or telecom duct, check that a conduit is clear and where it comes out, or follow a small drain too narrow for a camera."
      },
      {
        "heading": "How the tracing works",
        "text": "The rodder is pushed in from a draw pit, a manhole or the end of the pipe. The generator is connected to the rodder, then the locator follows the signal at the surface. A sonde can also be fitted to the tip."
      },
      {
        "heading": "Limits",
        "text": "How far the rodder can go depends on the diameter, bends and debris in the conduit. A crushed or blocked duct stops the rodder: that point is then located, which is useful information in itself."
      },
      {
        "heading": "What you receive",
        "text": "The route marked on the ground, any blockage points and indicative depths, then a plan if the scope includes it."
      },
      {
        "heading": "Information or quote request",
        "text": "Tell us the type of duct or conduit, its approximate diameter and the access points available. Our team will confirm feasibility and scope after reviewing the information."
      }
    ]
  },
  releveGnss: {
    "path": "/releve-gnss-topographie/",
    "label": "GNSS and topographic survey",
    "seo": {
      "title": "GNSS Survey and Survey Pole Mauritius | Georeseaux Mauritius",
      "description": "GNSS receiver on a survey pole to georeference buried utilities, manholes and structures in Mauritius and Rodrigues. GEORESEAUX MAURITIUS."
    },
    "h1": "GNSS survey and survey pole in Mauritius and Rodrigues",
    "heroImage": "/img/secteurs/collectivites.jpg",
    "image": "/img/technologies/positionnement-georeferencement.jpg",
    "imageAlt": "Field controller displaying a georeferenced utility survey",
    "intro": [
      "Once utilities have been detected and marked on the ground, their position must be fixed. The GNSS receiver, mounted on a survey pole, measures the coordinates of each point.",
      "This turns paint marks, which fade, into a lasting plan that can be reused."
    ],
    "tags": [
      "Georeferencing",
      "Points, routes and structures"
    ],
    "sections": [
      {
        "heading": "What we survey",
        "text": "Points along detected routes, manholes, valves, hydrants and chambers, changes of direction and points where depth was measured. Each point gets a code showing the type of utility."
      },
      {
        "heading": "Accuracy",
        "text": "With a real-time correction service, a GNSS receiver can reach centimetre accuracy when satellite reception is good. Under trees, near tall buildings or indoors, accuracy drops: we then use other measuring methods."
      },
      {
        "heading": "Coordinate system",
        "text": "Points are delivered in the coordinate system requested by the client or the project, so they can be overlaid on existing plans."
      },
      {
        "heading": "Which projects?",
        "text": "As-built plans, site and services preparation, utility inventories for hotels, golf courses or estates, updating old or incomplete plans."
      },
      {
        "heading": "Information or quote request",
        "text": "Tell us the site boundary, the approximate number of utilities and the expected coordinate system. Our team will confirm feasibility and scope after reviewing the information."
      }
    ]
  },
  logicielsCartographie: {
    "path": "/logiciels-cartographie-topographie/",
    "label": "Mapping software",
    "seo": {
      "title": "GIS and CAD Utility Mapping Mauritius | Georeseaux Mauritius",
      "description": "Mapping and surveying software to produce utility plans in CAD and GIS: DWG, DXF, SHP, KML, PDF. Mauritius and Rodrigues. GEORESEAUX MAURITIUS."
    },
    "h1": "Mapping and surveying software",
    "heroImage": "/img/accueil/carto.png",
    "image": "/img/global/carto.png",
    "imageAlt": "Extract of a utility plan produced with mapping software",
    "intro": [
      "Field surveys are only valuable once they become a readable plan. Our surveying software processes the measured points, and our mapping software turns them into utility plans in CAD or GIS.",
      "The plan is delivered in the format your teams, engineers or architect already use."
    ],
    "tags": [
      "CAD and GIS",
      "Utility plans"
    ],
    "sections": [
      {
        "heading": "From the field to the plan",
        "text": "GNSS points and measurements are imported, checked and linked. Each utility is drawn with its type, its standard colour, its indicative depth and its accuracy class when requested."
      },
      {
        "heading": "Formats delivered",
        "text": "CAD plans in DWG or DXF, GIS layers in SHP or GeoPackage, KML or KMZ files for easy viewing in Google Earth, and print-ready PDF plans."
      },
      {
        "heading": "As-built plans and updates",
        "text": "We can take an existing plan, overlay the detected utilities and flag the differences. This is often needed for hotels, golf courses and estates whose original plans are incomplete."
      },
      {
        "heading": "Who is this service for?",
        "text": "Engineering firms, architects, developers, construction companies, estate managers and local authorities. The content of the plan is agreed with you before the work."
      },
      {
        "heading": "Information or quote request",
        "text": "Tell us the expected format, the coordinate system and the existing plans you can share. Our team will confirm the scope after reviewing the information."
      }
    ]
  },
  detectionCables: {
    "path": "/detection-cables-enterres/",
    "label": "Underground cable locating",
    "seo": {
      "title": "Underground Cable Locating in Mauritius | Georeseaux Mauritius",
      "description": "Locating buried cables in Mauritius and Rodrigues: power, outdoor lighting, telecom and fibre, before works or to update your plans. GEORESEAUX MAURITIUS."
    },
    "h1": "Underground cable locating in Mauritius and Rodrigues",
    "heroImage": "/img/accueil/detection-hero.png",
    "image": "/img/technologies/detection-electromagnetique.jpg",
    "imageAlt": "Electromagnetic locating of buried cables in Mauritius",
    "intro": [
      "A power cable or fibre cut during works means an outage, a hazard for the crew and a costly repair. Locating cables before digging reduces that risk."
    ],
    "tags": [
      "Power • Outdoor lighting • Telecom and fibre"
    ],
    "sections": [
      {
        "heading": "Which cables can be located?",
        "text": "Power cables, outdoor lighting networks, telecom cables and fibre-optic ducts. Metallic cables are traced by electromagnetic locating. Empty or non-metallic ducts can be traced with a traceable rodder, and ground-penetrating radar completes the survey when the cable cannot be accessed."
      },
      {
        "heading": "How does the intervention work?",
        "text": "We first review the available plans and site access. On site, the routes found are marked on the ground, then can be surveyed with GNSS and drawn on a georeferenced plan. Detection does not replace the applicable regulatory obligations and safety measures."
      },
      {
        "heading": "Who is this service for?",
        "text": "Contractors, electricians, developers, engineering firms, hotels, site managers and local authorities. The scope of the intervention is defined case by case."
      },
      {
        "heading": "Information or quote request",
        "text": "Tell us the area concerned, the types of cables you are looking for and the plans available. Our team will confirm feasibility and the proposed scope after reviewing the information."
      }
    ]
  },
};

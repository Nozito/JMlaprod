import videoCorporate from "@/assets/source/video-corporate.webp.asset.json";
import liveEvent from "@/assets/source/live-event.webp.asset.json";
import motionDesign from "@/assets/source/motion-design.webp.asset.json";
import photographie from "@/assets/source/photographie.webp.asset.json";
import spotPub from "@/assets/source/spot-publicitaire.webp.asset.json";
import mediaTraining from "@/assets/source/media-training.webp.asset.json";
import photographe from "@/assets/source/photographe.jpg.asset.json";
import streaming from "@/assets/source/streaming.jpg.asset.json";
import mediaTrainingInterview from "@/assets/source/media-training-interview.jpg.asset.json";
import motionIllustration from "@/assets/source/motion-illustration.jpg.asset.json";

export const SOURCE_IMAGES = {
  videoCorporate: videoCorporate.url,
  liveEvent: liveEvent.url,
  motionDesign: motionDesign.url,
  photographie: photographie.url,
  spotPub: spotPub.url,
  mediaTraining: mediaTraining.url,
  photographe: photographe.url,
  streaming: streaming.url,
  mediaTrainingInterview: mediaTrainingInterview.url,
  motionIllustration: motionIllustration.url,
};

export const CONTACT = {
  phoneFixed: "‌",
  phoneMobile: "07 82 02 68 32",
  email: "contact@jmlaprod.fr",
  emailHref: "mailto:contact@jmlaprod.fr",
  phoneFixedHref: "",
  phoneMobileHref: "tel:+33782026832",
  responsePromise: "Réponse en une heure",
  cities: ["Annecy · Haute-Savoie", "Chambéry · Savoie"],
};

/* Trois piliers du site source : Vidéo / Photo / Digital */
export const PILLARS = [
  {
    key: "video",
    label: "Vidéo",
    line: "Corporate, publicité, motion, live, drone.",
  },
  {
    key: "photo",
    label: "Photo",
    line: "Portraits, événement, produit, photocall mobile.",
  },
  {
    key: "digital",
    label: "Digital",
    line: "Réseaux sociaux, web TV, sites & diffusion.",
  },
] as const;

export type WorkItem = {
  slug: string;
  client: string;
  title: string;
  category: string;
  year: string;
  image: string;
  services: string[];
  excerpt: string;
};

/* Réalisations — formulés à partir des prestations réelles décrites
   sur jmlaprod.fr (corporate, web TV, spot pub, drone, motion, photo,
   live streaming, media-training). Pas de noms de clients inventés. */
export const WORK: WorkItem[] = [
  {
    slug: "film-corporate-industrie",
    client: "Industriel · Savoie",
    title: "Film institutionnel sur-mesure",
    category: "Vidéo corporate",
    year: "2025",
    image: videoCorporate.url,
    services: ["Conception-rédaction", "Tournage", "Étalonnage"],
    excerpt:
      "Film d'entreprise écrit à partir des valeurs de la marque. Réflexion stratégique, écriture du concept, tournage et montage par notre équipe interne.",
  },
  {
    slug: "live-streaming-evenement",
    client: "Organisateur d'événement",
    title: "Live streaming multi-caméras",
    category: "Live & événementiel",
    year: "2024",
    image: liveEvent.url,
    services: ["Régie mobile 4K", "Liaison satellite dédiée", "Réalisation TV"],
    excerpt:
      "Captation multi-caméras et retransmission en direct sur internet. Régie mobile, caméras 4K, liaison satellite dédiée pour une diffusion sans coupure.",
  },
  {
    slug: "spot-publicitaire-tv",
    client: "Annonceur régional",
    title: "Spot publicitaire TV & pré-roll",
    category: "Spot publicitaire",
    year: "2025",
    image: spotPub.url,
    services: ["Storyboard", "Casting comédiens", "Voix-off studio"],
    excerpt:
      "À partir du brief créatif, écriture de l'histoire, storyboard, casting comédiens et enregistrement voix-off en studio partenaire.",
  },
  {
    slug: "motion-design-pedagogique",
    client: "Organisation publique",
    title: "Motion design pédagogique",
    category: "Motion design",
    year: "2024",
    image: motionDesign.url,
    services: ["Scénario & script", "Planches graphiques", "Sound design"],
    excerpt:
      "Vidéo animée moderne et pédagogique. Écriture, planches graphiques sur-mesure, voix-off et sound design original via notre studio partenaire.",
  },
  {
    slug: "photo-portraits-collaborateurs",
    client: "ETI tertiaire",
    title: "Portraits collaborateurs",
    category: "Photographie",
    year: "2025",
    image: photographie.url,
    services: ["Direction artistique", "Shooting sur site", "Retouche"],
    excerpt:
      "Reportage photo réalisé dans vos locaux avec dispositif mobile de type photocall. Visuels homogènes pour humaniser votre communication.",
  },
  {
    slug: "drone-aerien-immobilier",
    client: "Acteur immobilier / tourisme",
    title: "Prises de vue aériennes drone",
    category: "Drone — DGAC",
    year: "2024",
    image: mediaTraining.url,
    services: ["Télépilote certifié DGAC", "Drone 4K / 5K", "Repérages"],
    excerpt:
      "Captation aérienne par télépilote certifié DGAC, matériel homologué, rendu cinématographique 4K / 5K. Références : immobilier, tourisme, BTP.",
  },
];

/* Expertises — formulées à partir des sections réelles de jmlaprod.fr */
export const SERVICES = [
  {
    n: "01",
    title: "Vidéo corporate & film de marque",
    items: [
      "Film institutionnel & d'entreprise",
      "Film de marque, teaser",
      "Web TV & web-série",
      "Reportage événementiel",
    ],
    image: videoCorporate.url,
    body:
      "Société de production audiovisuelle au service des annonceurs. Réflexion stratégique, écriture, tournage et post-production assurés par notre équipe.",
  },
  {
    n: "02",
    title: "Spot publicitaire & teaser",
    items: [
      "Conception-rédaction",
      "Storyboard & casting comédiens",
      "Voix-off studio partenaire",
      "Habillage charte graphique",
    ],
    image: spotPub.url,
    body:
      "Du brief créatif au master final. Écriture de l'histoire, storyboard, tournage et montage percutant à l'image de votre marque.",
  },
  {
    n: "03",
    title: "Live streaming & live event",
    items: [
      "Régie mobile multi-caméras 4K",
      "Liaison satellite dédiée",
      "Création de contenu événementiel",
      "Replay & diffusion online",
    ],
    image: streaming.url,
    body:
      "Équipe issue des chaînes TV. Captation et diffusion en direct sans coupure de vos meetings, conférences et séminaires.",
  },
  {
    n: "04",
    title: "Drone — prises de vue aériennes",
    items: [
      "Télépilotes certifiés DGAC (PPL)",
      "Matériel homologué 4K / 5K",
      "Immobilier · Tourisme · BTP",
      "Repérages & autorisations",
    ],
    image: liveEvent.url,
    body:
      "Tous nos télépilotes sont certifiés DGAC et titulaires de la licence PPL. Matériel agréé pour un rendu cinématographique ultra haute-définition.",
  },
  {
    n: "05",
    title: "Motion design & sound design",
    items: [
      "Scénario & script voix-off",
      "Planches graphiques sur-mesure",
      "Animation 2D / 3D",
      "Musique originale (studio partenaire)",
    ],
    image: motionDesign.url,
    body:
      "L'alliance de la conception graphique et du contenu éditorial sur-mesure. Ton moderne, pédagogique, dynamique.",
  },
  {
    n: "06",
    title: "Photographie",
    items: [
      "Portrait de collaborateurs",
      "Événementiel & reportage",
      "Produit & e-commerce",
      "Dispositif photocall mobile",
    ],
    image: photographe.url,
    body:
      "Le shooting photo pour humaniser votre communication. Studio ou déplacement dans vos locaux, dispositif photocall installé sur site.",
  },
  {
    n: "07",
    title: "Vidéo 360 & réalité augmentée",
    items: [
      "Immersion 360°",
      "Visite virtuelle locaux & biens",
      "Spot TV diffusable",
      "Boost référencement",
    ],
    image: spotPub.url,
    body:
      "Faites immersion dans vos locaux ou environnement de travail sans déplacement. Une vidéo digitale par excellence pour booster votre référencement.",
  },
  {
    n: "08",
    title: "Média-training",
    items: [
      "Prise de parole en public",
      "Préparation médias",
      "Communication managériale",
      "Accompagnement sur-mesure",
    ],
    image: mediaTrainingInterview.url,
    body:
      "Formez-vous à la prise de parole en compagnie de Jérôme Mittler. Médias, rendez-vous clients, meetings, réunions d'information.",
  },
];

/* Secteurs réellement cités dans le site source (drone, ETI, etc.) */
export const SECTORS = [
  "Industrie",
  "Immobilier",
  "Tourisme",
  "BTP",
  "Collectivités",
  "ETI & PME",
  "Annonceurs",
  "Institutions",
];

/* Étapes réelles du formulaire de devis source */
export const LEAD_STEPS = [
  { n: "01", t: "Votre besoin" },
  { n: "02", t: "Notre solution" },
  { n: "03", t: "Délai" },
  { n: "04", t: "Prise de brief" },
  { n: "05", t: "Budget" },
  { n: "06", t: "Confirmation" },
];

/* Tranches budget réelles du formulaire source */
export const BUDGETS = [
  "Moins de 2 000 €",
  "2 000 – 5 000 €",
  "5 000 – 10 000 €",
  "10 000 – 20 000 €",
  "20 000 – 50 000 €",
  "50 000 – 100 000 €",
  "Plus de 100 000 €",
];

/* Besoins réels listés dans le formulaire source */
export const NEEDS = [
  "Une ou plusieurs vidéos",
  "Des photographies",
  "De la vidéo en direct",
  "Publications réseaux sociaux",
  "Un site internet",
  "Formation à la prise de parole",
];

/* Sous-prestations vidéo du formulaire source */
export const VIDEO_TYPES = [
  "Vidéo lors d'un salon",
  "Vidéo de présentation d'un service / organisation",
  "Spot publicitaire TV",
  "Motion design",
  "Autre",
];

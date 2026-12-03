// Contenu du site — à mettre à jour ici, sans toucher aux composants.
// Les chiffres proviennent de sources publiques (2021–2024) et doivent être validés par le Groupe.

export type Stat = { value: number; prefix?: string; suffix?: string; label: string; format?: 'year' | 'number' };
export type TimelineItem = { year: string; title: string; text: string };
export type Bank = {
  code: string;
  name: string;
  city: string;
  country: string;
  flag: string;
  type: 'Maison mère' | 'Filiale' | 'Succursale';
  text: string;
  url?: string;
};
export type Metier = { title: string; text: string; icon: IconName };
export type IconName = 'person' | 'briefcase' | 'bank' | 'globe' | 'shield' | 'chart';
export type City = {
  name: string;
  lat: number;
  lon: number;
  status: 'hq' | 'filiale' | 'succursale' | 'representation' | 'projet';
  label: string;
  country: string;
  flag: string;
  /** Logo de l'entité (fichier dans public/, ex. '/logos/bdu-ci.png'). Par défaut : logo du Groupe. */
  logo?: string;
};
export type Ambition = { title: string; text: string };
export type NewsItem = { tag: string; title: string; text: string; date: string; image?: string; imageAlt?: string };

export const nav = [
  { href: '/groupe', label: 'Le Groupe' },
  { href: '/banques', label: 'Nos banques' },
  { href: '/metiers', label: 'Métiers' },
  { href: '/implantations', label: 'Implantations' },
  { href: '/ambitions', label: 'Ambitions' },
  { href: '/actualites', label: 'Actualités' },
];

export const usefulLinks = [
  { href: '/investisseurs', label: 'Investisseurs' },
  { href: '/carrieres', label: 'Carrières' },
  { href: '/actualites', label: 'Presse' },
  { href: '/contact', label: 'Contact' },
];

export const legalLinks = [
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Confidentialité' },
  { href: '/accessibilite', label: 'Accessibilité' },
];

/** Identifiant d'ancre d'une banque, ex. « BDM Sénégal » → « bdm-senegal ». */
export const slug = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const stats: Stat[] = [
  { value: 1968, label: 'Fondation à Bamako', format: 'year' },
  { value: 6, suffix: ' pays', label: "de l'UEMOA couverts" },
  { value: 50, suffix: ' Mds', label: 'FCFA de capital social (BDM-SA)' },
  { value: 1800, prefix: '+', suffix: ' Mds', label: 'FCFA de total bilan (2021)' },
];

export const values = [
  { title: 'Proximité', text: "Un réseau d'agences au plus près des clients." },
  { title: 'Solidité', text: "Des fondamentaux financiers parmi les plus robustes de l'Union." },
  { title: 'Intégration', text: 'Une vision régionale, au-delà des frontières.' },
  { title: 'Engagement', text: "Le financement de l'économie réelle comme mission." },
];

export const timeline: TimelineItem[] = [
  { year: '1968', title: 'Création de la Banque de Développement du Mali', text: 'à Bamako, avec une mission de financement du développement national.' },
  { year: '1989', title: 'Naissance de la BDM-SA', text: 'société anonyme et banque commerciale de référence au Mali.' },
  { year: '2015', title: 'Premiers pas à l’international', text: 'création de la BDU Côte d’Ivoire et de la BDU Burkina Faso.' },
  { year: '2019 – 2020', title: 'Succursales au Sénégal et au Togo', text: 'aux côtés de la filiale en Guinée-Bissau.' },
  { year: '2021', title: 'Capital doublé à 50 milliards FCFA', text: 'pour soutenir la croissance du Groupe.' },
  { year: '2024 – 2027', title: 'Nouveau plan stratégique', text: 'cap sur l’ensemble des pays de l’UEMOA.' },
];

export const banks: Bank[] = [
  { code: 'BDM-SA', name: 'Banque de Développement du Mali', city: 'Bamako', country: 'Mali', flag: '🇲🇱', type: 'Maison mère', text: "Banque leader au Mali, elle accompagne l'État, les grandes entreprises, les PME et les particuliers, et pilote la stratégie du Groupe." },
  { code: 'BDU-CI', name: "Banque de l'Union Côte d'Ivoire", city: 'Abidjan', country: "Côte d'Ivoire", flag: '🇨🇮', type: 'Filiale', text: "Banque commerciale et citoyenne, engagée dans le financement de l'économie ivoirienne, avec un réseau d'agences en expansion." },
  { code: 'BDU-BF', name: "Banque de l'Union Burkina Faso", city: 'Ouagadougou', country: 'Burkina Faso', flag: '🇧🇫', type: 'Filiale', text: 'Une banque de proximité au service des ménages, des commerçants et des entreprises burkinabè.' },
  { code: 'BDU-GB', name: "Banque de l'Union Guinée-Bissau", city: 'Bissau', country: 'Guinée-Bissau', flag: '🇬🇼', type: 'Filiale', text: "Partenaire de l'économie bissau-guinéenne, du commerce à l'agro-industrie." },
  { code: 'BDM Sénégal', name: 'Succursale de Dakar', city: 'Dakar · Thiès', country: 'Sénégal', flag: '🇸🇳', type: 'Succursale', text: 'Une ambition claire : devenir un partenaire de référence des entreprises sénégalaises.' },
  { code: 'BDM Togo', name: 'Succursale de Lomé', city: 'Lomé', country: 'Togo', flag: '🇹🇬', type: 'Succursale', text: 'Un relais stratégique sur le corridor côtier et la plateforme logistique de Lomé.' },
];

export const metiers: Metier[] = [
  { title: 'Particuliers', icon: 'person', text: 'Comptes, épargne, crédits immobiliers et à la consommation, monétique et banque digitale.' },
  { title: 'Entreprises & PME', icon: 'briefcase', text: "Financement de l'investissement et de l'exploitation, trade finance, gestion de trésorerie." },
  { title: 'Institutions & secteur public', icon: 'bank', text: 'Partenaire des États et des collectivités pour le financement des politiques publiques.' },
  { title: 'Diaspora', icon: 'globe', text: "Transferts, comptes et projets immobiliers pour les ressortissants à l'étranger, via nos bureaux en Europe." },
  { title: 'Bancassurance', icon: 'shield', text: "Des solutions de prévoyance, d'épargne et d'assurance distribuées en agence." },
  { title: 'Financement du développement', icon: 'chart', text: "Lignes de crédit avec les bailleurs (BAD, BOAD) pour l'agriculture, l'habitat et l'emploi." },
];

// Coordonnées réelles : elles placent les villes sur le globe 3D.
export const cities: City[] = [
  { name: 'Bamako', lat: 12.64, lon: -8.0, status: 'hq', label: 'BDM-SA · Siège du Groupe', country: 'Mali', flag: '🇲🇱' },
  { name: 'Abidjan', lat: 5.36, lon: -4.01, status: 'filiale', label: 'BDU Côte d’Ivoire', country: 'Côte d’Ivoire', flag: '🇨🇮' },
  { name: 'Ouagadougou', lat: 12.37, lon: -1.52, status: 'filiale', label: 'BDU Burkina Faso', country: 'Burkina Faso', flag: '🇧🇫' },
  { name: 'Bissau', lat: 11.86, lon: -15.6, status: 'filiale', label: 'BDU Guinée-Bissau', country: 'Guinée-Bissau', flag: '🇬🇼' },
  { name: 'Dakar', lat: 14.72, lon: -17.47, status: 'succursale', label: 'Succursale BDM', country: 'Sénégal', flag: '🇸🇳' },
  { name: 'Lomé', lat: 6.13, lon: 1.22, status: 'succursale', label: 'Succursale BDM', country: 'Togo', flag: '🇹🇬' },
  { name: 'Paris', lat: 48.86, lon: 2.35, status: 'representation', label: 'BDM France', country: 'France', flag: '🇫🇷' },
  { name: 'Madrid', lat: 40.42, lon: -3.7, status: 'representation', label: 'Bureau de représentation', country: 'Espagne', flag: '🇪🇸' },
  { name: 'Niamey', lat: 13.51, lon: 2.11, status: 'projet', label: 'Projet 2024 – 2027', country: 'Niger', flag: '🇳🇪' },
  { name: 'Cotonou', lat: 6.37, lon: 2.39, status: 'projet', label: 'Projet 2024 – 2027', country: 'Bénin', flag: '🇧🇯' },
];

// iso : codes des pays sur la carte (ISO 3166 alpha-3) — vide pour les implantations hors carte.
export const countries = [
  { name: 'Mali', detail: 'BDM-SA · Siège, Bamako', status: 'hq' as const, iso: ['MLI'] },
  { name: "Côte d'Ivoire", detail: 'BDU-CI · Abidjan', status: 'filiale' as const, iso: ['CIV'] },
  { name: 'Burkina Faso', detail: 'BDU-BF · Ouagadougou', status: 'filiale' as const, iso: ['BFA'] },
  { name: 'Guinée-Bissau', detail: 'BDU-GB · Bissau', status: 'filiale' as const, iso: ['GNB'] },
  { name: 'Sénégal & Togo', detail: 'Succursales BDM · Dakar, Lomé', status: 'succursale' as const, iso: ['SEN', 'TGO'] },
  { name: 'France & Espagne', detail: 'Bureaux de représentation', status: 'representation' as const, iso: [] as string[] },
  { name: 'Niger & Bénin', detail: 'Plan stratégique 2024 – 2027', status: 'projet' as const, iso: ['NER', 'BEN'] },
];

export const ambitions: Ambition[] = [
  { title: "Couvrir les 8 pays de l'UEMOA", text: "Transformer les succursales en filiales au Sénégal et au Togo, puis s'implanter au Niger et au Bénin." },
  { title: 'Accélérer le digital', text: 'Banque mobile, paiements instantanés interopérables et parcours clients en ligne.' },
  { title: "Élargir l'inclusion financière", text: "Densifier le réseau d'agences, y compris à l'intérieur des pays, pour bancariser davantage." },
  { title: 'Financer les PME', text: 'Faire des petites et moyennes entreprises le premier moteur de croissance et d’emploi.' },
];

export const engagements = [
  { title: 'Développement économique', text: "Soutien aux secteurs créateurs d'emplois, avec nos partenaires institutionnels." },
  { title: 'Habitat & agriculture', text: 'Logement social et aménagement de terres agricoles.' },
  { title: 'Talents & formation', text: 'Développement des compétences de nos collaborateurs dans tout le Groupe.' },
  { title: 'Gouvernance & conformité', text: 'Les meilleurs standards de contrôle et de transparence.' },
];

export const news: NewsItem[] = [
  { tag: 'Stratégie', date: '9 mars 2024', title: 'Plan 2024 – 2027 : cap sur l’ensemble de l’UEMOA', text: 'Le Conseil d’administration de la BDM-SA lance un plan à moyen terme tourné vers l’expansion régionale.', image: '/images/actualite-strategie.jpg', imageAlt: 'Réunion de dirigeants autour d’une table de conseil' },
  { tag: 'Réseau', date: 'Date à compléter', title: 'La BDU-CI ouvre une agence à Yamoussoukro', text: 'La Banque de l’Union Côte d’Ivoire poursuit son expansion au cœur du pays.', image: '/images/actualite-agence-cote-divoire.jpg', imageAlt: 'Un conseiller accueille des clients dans une agence bancaire' },
  { tag: 'Expansion', date: 'Date à compléter', title: 'Sénégal : inauguration de l’agence de Thiès', text: 'Une nouvelle étape pour devenir un partenaire de référence des entreprises sénégalaises.', image: '/images/actualite-agence-senegal.jpg', imageAlt: 'Façade d’une agence bancaire dans une rue animée' },
];

export const contact = {
  address: 'Avenue Modibo Keïta, Bamako, Mali',
  phone: '', // à compléter
  email: '', // à compléter
};

// Page Investisseurs — à compléter avec les documents officiels du Groupe.
export const investors = {
  highlights: [
    { title: 'Actionnariat', text: 'Répartition du capital de la BDM-SA : à compléter.' },
    { title: 'Notation & ratios', text: 'Ratios prudentiels et notation financière : à compléter.' },
    { title: 'Gouvernance', text: "Composition du Conseil d'administration et des comités : à compléter." },
  ],
  documents: [
    { title: 'Rapport annuel', year: 'À compléter', url: '' },
    { title: 'États financiers certifiés', year: 'À compléter', url: '' },
    { title: 'Communiqués financiers', year: 'À compléter', url: '' },
  ],
};

// Page Carrières.
export const careers = {
  reasons: [
    { title: 'Un groupe régional', text: "Évoluer dans six pays de l'UEMOA et participer à l'expansion du Groupe." },
    { title: 'Des métiers variés', text: 'Réseau, entreprises, risques, finance, digital, conformité : toute la banque.' },
    { title: 'La formation continue', text: 'Des parcours pour développer les compétences de chaque collaborateur.' },
    { title: 'Une mission utile', text: "Financer l'économie réelle, l'emploi et l'inclusion financière." },
  ],
  // Ajoutez ici les offres : { title, city, contract }
  offers: [] as { title: string; city: string; contract: string }[],
};

// Popup publicitaire affichée à l'ouverture de la page d'accueil.
export const promo = {
  active: true, // false : désactive la popup
  frequency: 'session' as 'session' | 'always', // session : une fois par visite · always : à chaque ouverture de l'accueil
  delayMs: 800, // délai avant l'apparition
  // Affiche complète (fichier dans public/). Si elle est renseignée, la popup montre l'affiche telle quelle.
  // Le texte de remplacement (alt) reprend le texte de l'affiche pour les lecteurs d'écran.
  poster: '/promo/credit-diaspo-habitat.jpg',
  posterAlt:
    'Affiche BDM-SA : achetez votre terrain au pays avec le Crédit Diaspo Habitat BDM-SA. Bénéficiez d’un prêt allant jusqu’à 100 millions FCFA pour financer votre projet immobilier au Mali.',
  // Version texte, utilisée quand aucune affiche n'est renseignée (poster: '').
  tag: 'Diaspora',
  title: 'Achetez votre terrain au pays avec le Crédit Diaspo Habitat',
  text: 'Bénéficiez d’un prêt allant jusqu’à 100 millions FCFA pour financer votre projet immobilier au Mali.',
  image: '',
  cta: { label: 'Je suis intéressé(e)', href: '/contact?objet=Particuliers' },
};

// Photos des sections (fichiers dans public/images/). Images illustratives générées par IA.
// Si un fichier manque, la section garde son visuel aux couleurs du Groupe.
export const sectionImages = {
  engagement: { src: '/images/engagement-agriculture.jpg', alt: 'Deux agriculteurs souriants dans un champ irrigué au coucher du soleil' },
};

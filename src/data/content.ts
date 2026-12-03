// Contenu du site — à mettre à jour ici, sans toucher aux composants.
// Les chiffres proviennent de sources publiques (2021–2024) et doivent être validés par le Groupe.
// Coordonnées, filiales, actualités et documents : repris de www.bdm-sa.com (relevé de décembre 2026).

export type Stat = { value: number; prefix?: string; suffix?: string; label: string; format?: 'year' | 'number' };
export type TimelineItem = { year: string; title: string; text: string };
export type Bank = {
  code: string;
  name: string;
  city: string;
  country: string;
  flag: string;
  type: 'Maison mère' | 'Filiale' | 'Succursale' | 'Europe';
  text: string;
  address?: string;
  url?: string;
};
export type Metier = { title: string; text: string; icon: IconName; href: string };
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
export type NewsItem = {
  tag: string;
  title: string;
  text: string;
  date: string;
  image?: string;
  imageAlt?: string;
  /** Si présent : page de détail /actualites/<slug>. */
  slug?: string;
  body?: string[];
  source?: string;
};

export const nav = [
  { href: '/groupe', label: 'Le Groupe' },
  { href: '/banques', label: 'Nos banques' },
  { href: '/metiers', label: 'Nos offres' },
  { href: '/implantations', label: 'Implantations' },
  { href: '/ambitions', label: 'Ambitions' },
  { href: '/actualites', label: 'Actualités' },
];

export const usefulLinks = [
  { href: '/agences', label: 'Nos agences' },
  { href: '/banque-digitale', label: 'Banque digitale' },
  { href: '/investisseurs', label: 'Investisseurs' },
  { href: '/carrieres', label: 'Carrières' },
  { href: '/reclamation', label: 'Réclamation' },
  { href: '/avis', label: 'Avis & appels d’offres' },
  { href: '/contact', label: 'Contact' },
];

/** Petit menu au-dessus de l'en-tête (comme sur le site officiel). */
export const utilityLinks = [
  { href: '/agences', label: 'Nos agences' },
  { href: '/conditions-de-banque', label: 'Conditions de banque' },
  { href: '/reclamation', label: 'Réclamation' },
  { href: '/avis', label: 'Avis' },
  { href: '/contact', label: 'Contact' },
];

export const legalLinks = [
  { href: '/mentions-legales', label: 'Mentions légales' },
  { href: '/confidentialite', label: 'Confidentialité' },
  { href: '/accessibilite', label: 'Accessibilité' },
  { href: '/plan-du-site', label: 'Plan du site' },
];

export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/BDMSAPAGEOFFICIELLE' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/banque-de-d%C3%A9veloppement-du-mali-officiel' },
  { label: 'YouTube', href: 'https://www.youtube.com/@bdm-sapageofficielle' },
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
  { code: 'BDM-SA', name: 'Banque de Développement du Mali', city: 'Bamako', country: 'Mali', flag: '🇲🇱', type: 'Maison mère', address: '525 Avenue Modibo Keïta, BP 94, Bamako', url: 'https://www.bdm-sa.com', text: "Banque leader au Mali, elle accompagne l'État, les grandes entreprises, les PME et les particuliers, et pilote la stratégie du Groupe." },
  { code: 'BDU-CI', name: "Banque de l'Union Côte d'Ivoire", city: 'Abidjan', country: "Côte d'Ivoire", flag: '🇨🇮', type: 'Filiale', address: 'Immeuble JECEDA, Plateau, Abidjan', url: 'https://www.bduci.com', text: "Banque commerciale et citoyenne, engagée dans le financement de l'économie ivoirienne, avec un réseau d'agences en expansion." },
  { code: 'BDU-BF', name: "Banque de l'Union Burkina Faso", city: 'Ouagadougou', country: 'Burkina Faso', flag: '🇧🇫', type: 'Filiale', address: 'Immeuble Abdoulaye Traoré, Parcelle 04, Lot 31, zone ZACA, Ouagadougou', url: 'https://www.bdu-bf.com', text: 'Une banque de proximité au service des ménages, des commerçants et des entreprises burkinabè.' },
  { code: 'BDU-GB', name: "Banque de l'Union Guinée-Bissau", city: 'Bissau', country: 'Guinée-Bissau', flag: '🇬🇼', type: 'Filiale', address: 'Avenida Domingos Ramos N°33, Bissau, CP 874', url: 'https://www.bdu-sa.com', text: "Partenaire de l'économie bissau-guinéenne, du commerce à l'agro-industrie." },
  { code: 'BDM Sénégal', name: 'BDM Sénégal', city: 'Dakar · Thiès', country: 'Sénégal', flag: '🇸🇳', type: 'Succursale', address: 'Immeuble Clair-Afrique, Rue Malenfant, Place de l’Indépendance, Plateau, Dakar', text: 'Une ambition claire : devenir un partenaire de référence des entreprises sénégalaises.' },
  { code: 'BDM Togo', name: 'BDM Togo', city: 'Lomé', country: 'Togo', flag: '🇹🇬', type: 'Succursale', address: 'Angle Boulevard du 13 Janvier & Rue d’Aného, Aguiarkomé, Lomé', url: 'https://www.bdmmobile.tg', text: 'Un relais stratégique sur le corridor côtier et la plateforme logistique de Lomé.' },
  { code: 'BDM France', name: 'BDM France', city: 'Paris', country: 'France', flag: '🇫🇷', type: 'Europe', address: '78 rue Championnet, 75018 Paris (métro ligne 4, Porte de Clignancourt)', url: 'https://www.bdmfrance.com', text: 'Au service des Maliens de France : comptes, transferts et projets immobiliers au pays.' },
  { code: 'BDM Espagne', name: 'BDM Espagne', city: 'Almería', country: 'Espagne', flag: '🇪🇸', type: 'Europe', address: 'Calle Cristóbal López Lupiañez n° 11, Almería', text: 'Un relais pour la diaspora malienne en Espagne.' },
];

export const metiers: Metier[] = [
  { title: 'Particuliers', icon: 'person', href: '/particuliers', text: 'Comptes, épargne, cartes VISA et Cauris, crédits, packages et services digitaux.' },
  { title: 'Entreprises & Institutionnels', icon: 'briefcase', href: '/entreprises', text: "Financement de l'activité, des investissements et du commerce extérieur, BDM E-Paiement." },
  { title: 'Professionnels', icon: 'chart', href: '/professionnels', text: 'Comptes commerciaux, financements et outils de paiement pour commerçants et artisans.' },
  { title: 'Maliens de l’extérieur', icon: 'globe', href: '/diaspora', text: 'Comptes, transferts, assurance rapatriement et Crédit Diaspo Habitat, avec BDM France et BDM Espagne.' },
  { title: 'Bancassurance', icon: 'shield', href: '/particuliers#banque-assurance', text: 'Pharm’Assur, Assurance Habitat, Rente Éducation, Épargne Retraite, Assurance Voyage…' },
  { title: 'Banque digitale', icon: 'bank', href: '/banque-digitale', text: 'Cauris Net, Cauris-Web, mCAURIS, SMS Banking et services GAB, 24 h/24.' },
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
  { name: 'Almería', lat: 36.84, lon: -2.46, status: 'representation', label: 'BDM Espagne', country: 'Espagne', flag: '🇪🇸' },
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
  { name: 'France & Espagne', detail: 'BDM France (Paris) · BDM Espagne (Almería)', status: 'representation' as const, iso: [] as string[] },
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
  {
    slug: 'forum-international-de-la-diaspora',
    tag: 'Diaspora',
    date: 'Juillet 2025',
    title: 'La BDM-SA acteur majeur du Forum International de la Diaspora',
    text: 'La BDM-SA participe à la 1ʳᵉ édition du Forum International de la Diaspora, au CICB de Bamako.',
    body: [
      'La Banque de Développement du Mali participe activement à la bonne tenue et au succès de la 1ʳᵉ édition du Forum International de la Diaspora, ouverte le 17 juillet au CICB de Bamako.',
      'Sa participation se matérialise par un stand de dernière génération, visible dès le hall d’exposition du Forum. Une forte délégation, conduite par M. Nafraba Keïta, responsable du pôle exploitation, a pris part à la cérémonie d’ouverture.',
      'Le stand est animé par une équipe conjointe de la Direction Marketing et Communication et de la Direction des Maliens résidant à l’étranger, qui participe aux panels d’échanges et organise des rencontres B2B.',
    ],
    source: 'https://www.bdm-sa.com/la-bdm-sa-acteur-majeur-du-forum-international-de-la-diaspora/',
  },
  {
    slug: 'conseil-administration-88e-session',
    tag: 'Gouvernance',
    date: '27 février 2025',
    title: 'Conseil d’administration : 88ᵉ session et comptes 2024',
    text: 'Le Conseil a arrêté les comptes individuels et consolidés de l’exercice 2024 et salué les résultats du Groupe.',
    image: '/images/actualite-strategie.jpg',
    imageAlt: 'Réunion de dirigeants autour d’une table de conseil',
    body: [
      'Le Conseil d’administration de la BDM-SA a tenu sa 88ᵉ session le jeudi 27 février 2025, dans la salle de conférence du siège de la banque, sous la présidence de S. E. M. Ahmed Mohamed Ag Hamani, Président du Conseil.',
      'Le Conseil a adopté les procès-verbaux des 86ᵉ et 87ᵉ sessions, examiné l’état de mise en œuvre des recommandations des missions de vérification de la Commission bancaire de 2021 et 2022, puis examiné et arrêté les comptes individuels et consolidés de l’exercice clos le 31 décembre 2024.',
      'Malgré une conjoncture économique défavorable en 2024, le Groupe BDM a réalisé des résultats remarquables. Chiffres publiés dans le communiqué : total bilan FCFA 2.542.348 ; total des emplois FCFA 2.262.320 ; total des ressources FCFA 2.249.543 ; produit net bancaire FCFA 107.180.',
      'Le Conseil a adressé ses félicitations à la Direction générale et à l’ensemble des collaborateurs du Groupe. La session avait été précédée par celles des Conseils d’administration des filiales de Côte d’Ivoire, du Burkina Faso et de Guinée-Bissau.',
    ],
    source: 'https://www.bdm-sa.com/communique-de-presse-de-la-88eme-session/',
  },
  {
    slug: 'conseil-administration-87e-session',
    tag: 'Gouvernance',
    date: '27 janvier 2025',
    title: 'À Abidjan, le Conseil adopte le Plan de Développement à Moyen Terme',
    text: 'Lors de sa 87ᵉ session, le Conseil a adopté la stratégie du Groupe et désigné M. Oumar Konté Directeur Général.',
    body: [
      'Le Conseil d’administration de la BDM-SA a tenu sa 87ᵉ session le lundi 27 janvier 2025 à Abidjan, en Côte d’Ivoire, sous la présidence de S. E. M. Ahmed Mohamed Ag Hamani.',
      'Le Conseil a examiné et adopté les documents de stratégie Marketing et Communication ainsi que le Plan de Développement à Moyen Terme du Groupe BDM.',
      'Il a également désigné M. Oumar Konté comme Directeur Général de la BDM-SA, et remercié l’Administrateur Directeur Général sortant pour les excellents résultats obtenus au cours des trois dernières années.',
    ],
    source: 'https://www.bdm-sa.com/communique-de-presse-de-la-87eme-session/',
  },
  { tag: 'Réseau', date: 'Date à compléter', title: 'La BDU-CI ouvre une agence à Yamoussoukro', text: 'La Banque de l’Union Côte d’Ivoire poursuit son expansion au cœur du pays.', image: '/images/actualite-agence-cote-divoire.jpg', imageAlt: 'Un conseiller accueille des clients dans une agence bancaire' },
  { tag: 'Expansion', date: 'Date à compléter', title: 'Sénégal : inauguration de l’agence de Thiès', text: 'Une nouvelle étape pour devenir un partenaire de référence des entreprises sénégalaises.', image: '/images/actualite-agence-senegal.jpg', imageAlt: 'Façade d’une agence bancaire dans une rue animée' },
  {
    slug: 'meilleure-banque-afrique-de-l-ouest-2018',
    tag: 'Distinction',
    date: '2018',
    title: 'La BDM-SA élue Meilleure Banque de l’Afrique de l’Ouest 2018',
    text: 'Le trophée lui a été décerné aux African Banker Awards, en marge des Assemblées annuelles de la BAD.',
    body: [
      'La Banque de Développement du Mali SA a été élue Meilleure Banque de l’Afrique de l’Ouest de l’année 2018, à l’occasion des African Banker Awards.',
      'Le trophée a été remis en marge des Assemblées annuelles de la Banque africaine de développement, lors d’un dîner de gala à Busan, en Corée du Sud, à l’issue d’une due diligence menée par les experts d’African Banker.',
      'Cette consécration récompense l’effort des équipes et la qualité des orientations données par les dirigeants, les administrateurs et le Président du Conseil d’administration.',
    ],
    source: 'https://www.bdm-sa.com/meilleure-banque-regionale/',
  },
  {
    slug: 'lancement-bancassurance',
    tag: 'Bancassurance',
    date: '13 octobre 2016',
    title: 'Lancement des produits de bancassurance avec SAHAM Assurance',
    text: 'Six produits d’assurance commercialisés dans le réseau BDM depuis le 24 octobre 2016.',
    body: [
      'Le 13 octobre 2016, la BDM-SA et SAHAM Assurance Vie Mali ont célébré le lancement de leur partenariat de bancassurance, en présence de leurs Directeurs généraux.',
      'Six produits sont commercialisés dans le réseau d’agences BDM depuis le 24 octobre 2016 : l’Assurance Découvert Bancaire, l’Épargne Retraite, la Rente Éducation, la Multirisque Habitation, l’Assurance Voyage et Pharm’Assur.',
      'Objectif : permettre aux particuliers et aux professionnels de se protéger des aléas de la vie et de préparer l’avenir, notamment celui de leurs enfants.',
    ],
    source: 'https://www.bdm-sa.com/ceremonie-de-lancement-des-produits-de-bancassurance/',
  },
];

export const contact = {
  address: '525 Avenue Modibo Keïta, BP 94, Bamako, Mali',
  phone: '(+223) 20 70 04 00',
  fax: '(+223) 20 22 50 85 / 20 22 42 50',
  email: 'info@bdm-sa.com',
  complaints: 'reclamations@bdm-sa.com',
  swift: 'BDMAMLBA',
  // Informations légales publiées par la BDM-SA (communiqué du 27 février 2025).
  legalName: 'Banque de Développement du Mali S.A.',
  capital: '50 000 268 220 FCFA',
  rccm: 'MA-BKO-2005-83052',
};

// Page Investisseurs — à compléter avec les documents officiels du Groupe.
export const investors = {
  highlights: [
    { title: 'Capital social', text: 'BDM-SA : société anonyme au capital de 50 000 268 220 FCFA (RCCM MA-BKO-2005-83052).' },
    { title: 'Gouvernance', text: 'Président du Conseil d’administration : S. E. M. Ahmed Mohamed Ag Hamani. Directeur Général : M. Oumar Konté (désigné le 27 janvier 2025).' },
    { title: 'Comptes 2024', text: 'Arrêtés le 27 février 2025. Total bilan publié : FCFA 2.542.348 ; produit net bancaire : FCFA 107.180 (communiqué de la 88ᵉ session).' },
  ],
  documents: [
    { title: 'Rapports annuels (2014 – 2024)', year: 'Sur le site officiel de la BDM-SA', url: 'https://www.bdm-sa.com/rapport-annuel/' },
    { title: 'Nos offres bancaires et conditions', year: 'PDF · BDM-SA', url: 'https://www.bdm-sa.com/wp-content/uploads/2025/08/NOS-OFFRES-BANCAIRES-ACTU.pdf' },
    { title: 'Politique de Responsabilité Sociétale (RSE)', year: 'PDF · BDM-SA', url: 'https://www.bdm-sa.com/wp-content/uploads/2025/11/Politique-RSE_update.pdf' },
    { title: 'Communiqué de la 88ᵉ session du Conseil', year: '27 février 2025', url: 'https://www.bdm-sa.com/communique-de-presse-de-la-88eme-session/' },
  ],
};

// Responsabilité sociétale — résumé de la page officielle et liens vers les documents.
export const rse = {
  text: 'Pour accompagner le développement économique des pays de la sous-région, la BDM-SA s’engage dans une démarche durable de Responsabilité Sociétale d’Entreprise : prendre en compte l’impact de chacune de ses activités sur son environnement humain, sociétal et naturel, anticiper les besoins de ses parties prenantes et renforcer son leadership dans le financement du développement.',
  policy: 'https://www.bdm-sa.com/wp-content/uploads/2025/11/Politique-RSE_update.pdf',
  annex: 'https://www.bdm-sa.com/wp-content/uploads/2018/10/Annexe_Notes-explicatives-des-enjeux.pdf',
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

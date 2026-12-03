// Offres par clientèle — noms de produits repris du site officiel www.bdm-sa.com (rubriques Particuliers,
// Maliens résidant à l'étranger, Entreprises & Institutionnels, Professionnels), relevés en décembre 2026.
// Les conditions détaillées de chaque produit sont communiquées en agence : ne pas ajouter de taux ou de
// montants ici sans document officiel.

import type { IconName } from './content';

export type OfferCategory = {
  id: string;
  title: string;
  /** Libellé dans le menu latéral (par défaut : title). */
  menu?: string;
  /** Colonne d'affichage sur grand écran (1 = gauche, 2 = droite), comme sur le site officiel. */
  col: 1 | 2;
  products: string[];
  note?: string;
};
export type Segment = {
  slug: string;
  path: string;
  label: string;
  title: string;
  intro: string;
  icon: IconName;
  contactSubject: string;
  categories: OfferCategory[];
  /** Liens supplémentaires du menu latéral (rubriques partagées avec une autre page). */
  sideLinks?: { label: string; href: string }[];
  /** Bandeau promotionnel sous l'en-tête. */
  banner?: { title: string; tagline: string; href: string };
  partners: string[];
};

const ebanking = 'Le e-Banking « Cauris Net »';
const assuranceHabitat = { title: 'BDM Assurance Habitat', tagline: 'Assurez le toit qui vous rassemble', href: '/particuliers#banque-assurance' };
const partnersTransfer = ['MoneyGram', 'Orange Money', 'Moov Money', 'Transfast'];
const partnersIntl = ['BCEAO', 'Juba Express', 'SWIFT · Code BDMAMLBA', 'Western Union'];
const bancassuranceLink = { label: 'Banque assurance', href: '/particuliers#banque-assurance' };

export const segments: Segment[] = [
  {
    slug: 'particuliers',
    path: '/particuliers',
    label: 'Particuliers',
    title: 'Une banque pour chaque étape de votre vie',
    intro: 'Comptes, cartes, crédits, packages, assurances et transferts : les solutions de la BDM-SA pour gérer votre argent au quotidien et réaliser vos projets.',
    icon: 'person',
    contactSubject: 'Particuliers',
    banner: assuranceHabitat,
    categories: [
      { id: 'comptes', title: 'Comptes', menu: 'Comptes particuliers', col: 1, products: ['Dépôt à terme', 'Compte d’épargne', 'Compte courant pour étrangers', 'Compte courant'] },
      { id: 'credits', title: 'Crédits', col: 2, products: ['Crédit personnel', 'Prêt Acquéreur', 'Crédit immédiat', 'Crédit immobilier'] },
      { id: 'monetique', title: 'Produits monétiques', col: 1, products: ['Carte VISA Classique', 'Carte VISA Gold', 'Carte VISA Optimum', 'Cauris classique', 'Cauris épargne', 'Cauris Mansa', ebanking, 'SMS Banking'] },
      { id: 'packages', title: 'Packages', menu: 'Packages particuliers', col: 2, products: ['Pack Privilège', 'Pack Liberté', 'BDM Pack Nôgôya'] },
      { id: 'digitaux', title: 'Digitaux', col: 2, products: ['DANAYA', 'BDM KUNKAN', 'mCAURIS'] },
      { id: 'banque-assurance', title: 'Banque assurance', col: 2, products: ['BDM Pharm’Assur', 'BDM Assurance Habitat', 'BDM Rente Éducation', 'BDM Assurance Voyage', 'BDM Épargne Retraite', 'BDM Assurance Découvert Bancaire'] },
      { id: 'transferts', title: 'Transferts', col: 1, products: ['Western Union', 'Transfast', 'RIA', 'Orange Money', 'Moov Money', 'MoneyGram', 'Juba Express', 'Danaya Pay (DMD)'] },
    ],
    partners: partnersTransfer,
  },
  {
    slug: 'diaspora',
    path: '/diaspora',
    label: 'Maliens résidant à l’étranger',
    title: 'Maliens résidant à l’étranger : votre banque au pays',
    intro: 'Où que vous viviez, gardez un compte au Mali, envoyez de l’argent à vos proches et financez votre maison au pays, avec l’appui de BDM France et BDM Espagne.',
    icon: 'globe',
    contactSubject: 'Particuliers',
    banner: assuranceHabitat,
    categories: [
      { id: 'comptes', title: 'Comptes', col: 1, products: ['Le Dépôt à terme', 'Compte Épargne Malien Résident à l’Étranger', 'Compte courant Malien à l’étranger'] },
      { id: 'credit', title: 'Crédit', menu: 'Crédit immobilier', col: 2, products: ['Crédit immobilier', 'Crédit personnel'], note: 'Crédit Diaspo Habitat : jusqu’à 100 millions FCFA pour financer votre projet immobilier au Mali.' },
      { id: 'monetique', title: 'Produits monétiques', col: 1, products: [ebanking, 'Carte VISA Optimum', 'Carte VISA Classique', 'Carte GIM', 'BDM Alerte SMS'] },
      { id: 'packages', title: 'Packages', col: 2, products: ['Pack « Diaspo »'] },
      { id: 'transfert', title: 'Transfert', col: 2, products: ['RIA', 'Transfast', 'BDM Diaspo Transferts'] },
      { id: 'assurance-assistance', title: 'Assurance assistance', col: 1, products: ['Assurance rapatriement de corps', 'Diaspo Assistance'] },
    ],
    partners: partnersIntl,
  },
  {
    slug: 'entreprises',
    path: '/entreprises',
    label: 'Entreprises & Institutionnels',
    title: 'Entreprises & Institutionnels : un partenaire pour grandir',
    intro: 'Comptes, financement de l’activité et des investissements, commerce extérieur, paiements électroniques : la BDM-SA accompagne les entreprises, les institutions, les associations et les ONG.',
    icon: 'briefcase',
    contactSubject: 'Entreprises & PME',
    categories: [
      { id: 'comptes', title: 'Comptes', col: 1, products: ['Compte commercial immatriculé à l’étranger', 'Compte commercial immatriculé à l’étranger avec une représentation au Mali', 'Compte commercial', 'Compte Association / ONG'] },
      { id: 'financements', title: 'Financements', col: 2, products: ['Financement du commerce extérieur', 'Financement des investissements', 'Financement de l’activité'] },
      { id: 'monetique', title: 'Produits monétiques', col: 1, products: ['SMS Banking', ebanking, 'Carte VISA Gold'] },
      { id: 'packages', title: 'Packages', col: 2, products: ['Pack Business Pro', 'Pack Business'] },
      { id: 'operations', title: 'Opérations', menu: 'Opérations à l’international', col: 1, products: ['BDM E-Paiement'] },
    ],
    sideLinks: [bancassuranceLink],
    partners: partnersTransfer,
  },
  {
    slug: 'professionnels',
    path: '/professionnels',
    label: 'Professionnels',
    title: 'Professionnels : commerçants, artisans, professions libérales',
    intro: 'Des comptes, des financements et des outils de paiement adaptés à votre activité, pour gérer votre trésorerie et développer votre entreprise.',
    icon: 'chart',
    contactSubject: 'Entreprises & PME',
    categories: [
      { id: 'comptes', title: 'Comptes', col: 1, products: ['Compte commercial immatriculé à l’étranger avec une représentation au Mali', 'Compte commercial immatriculé à l’étranger', 'Compte commercial'] },
      { id: 'financements', title: 'Financements', col: 2, products: ['Financement des investissements', 'Financement du commerce extérieur', 'Financement de l’activité'] },
      { id: 'monetique', title: 'Produits monétiques', col: 1, products: ['SMS Banking', ebanking] },
      { id: 'packages', title: 'Packages', col: 2, products: ['Pack Business Pro', 'Pack Business'] },
      { id: 'operations', title: 'Opérations à l’international', col: 1, products: ['BDM E-Paiement'] },
    ],
    sideLinks: [bancassuranceLink],
    partners: partnersIntl,
  },
];

// Banque digitale — liens officiels de la BDM-SA.
export const digital = {
  ebanking: 'https://ebanking.bdm-sa.com',
  caurisweb: 'https://caurisweb.bdm-sa.com',
  services: [
    { title: 'Cauris Net / BDMNET', text: 'L’e-banking de la BDM-SA : consultez vos comptes et réalisez vos opérations en ligne.', href: 'https://ebanking.bdm-sa.com' },
    { title: 'Cauris-Web', text: 'Accès en ligne aux services Cauris de la BDM-SA.', href: 'https://caurisweb.bdm-sa.com' },
    {
      title: 'mCAURIS',
      text: 'Interconnectez votre compte bancaire à votre portefeuille électronique : transferts entre Orange Money ou Moov Money et votre compte BDM-SA depuis un mobile, approvisionnement de votre portefeuille, consultation de solde.',
    },
    { title: 'SMS Banking', text: 'Recevez des alertes et suivez vos opérations par SMS.' },
    { title: 'DANAYA & BDM KUNKAN', text: 'Les services digitaux de la BDM-SA pour les particuliers.' },
    { title: 'Services GAB', text: 'Sur les guichets automatiques BDM : virement de compte à compte, recharge prépayée d’une carte et mise à disposition d’argent à un non-client.' },
  ],
  partners: ['Western Union', 'MoneyGram', 'RIA', 'Transfast', 'Orange Money', 'Moov Money', 'Juba Express', 'Cauris Express', 'SWIFT'],
};

// Conditions d'ouverture de compte — reprises de la page « Conditions de banques » du site officiel.
export const bankConditions = {
  pdf: 'https://www.bdm-sa.com/wp-content/uploads/2025/08/NOS-OFFRES-BANCAIRES-ACTU.pdf',
  accounts: [
    {
      title: 'Compte courant',
      groups: [
        { who: 'Résident au Mali', items: ['2 photos + photocopie d’une pièce d’identité valide', 'Attestation de service si salarié', 'Franco'] },
        { who: 'Maliens résidant à l’étranger', items: ['2 photos + photocopie d’une pièce d’identité valide', 'Justificatif de domicile (loyer, facture d’eau ou d’électricité)', 'Franco'] },
        { who: 'Étrangers vivant au Mali', items: ['2 photos + photocopie d’une pièce d’identité valide', 'Certificat de résidence et/ou attestation de service', 'Franco'] },
      ],
    },
    {
      title: 'Compte d’épargne',
      groups: [{ who: 'Conditions', items: ['3 photos + photocopie d’une pièce d’identité valide', 'Minimum FCFA 25 000', 'Avantage : une carte Épargne offerte à l’ouverture du compte'] }],
    },
    {
      title: 'Dépôt à terme (DAT)',
      groups: [{ who: 'Placement à court terme rémunéré selon la durée choisie', items: ['3 mois', '6 mois', '12 mois', 'ou plus'] }],
    },
  ],
  credits: [
    'Crédit à la consommation',
    'Crédit équipement',
    'Crédit immédiat : jusqu’à 1 000 000 FCFA remboursable sur 10 mois (Ramadan, Tabaski, rentrée scolaire, fin d’année)',
    'Crédit immobilier',
  ],
};

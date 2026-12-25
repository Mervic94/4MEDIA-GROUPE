import heroStudioImg from '../assets/images/hero.webp';
import cinemaCampaignImg from '../assets/images/cinema.webp';
import brandArchitectureImg from '../assets/images/brand.webp';
import broadcastStageImg from '../assets/images/broadcast.webp';

export type ProjectCategory = 'Audiovisuel' | 'Branding' | 'Campagne 360°';

export interface CapabilityItem {
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  span: 'wide' | 'standard';
}

export interface ProjectCaseStudy {
  id: string;
  chapter: string;
  title: string;
  client: string;
  category: ProjectCategory;
  year: string;
  duration: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
  headlineMetric: string;
  excerpt: string;
  context: string;
  approach: string;
  deliverables: string[];
  results: { label: string; value: string }[];
}

export interface ImpactMetric {
  value: string;
  label: string;
  context: string;
}

export interface ClientTestimonial {
  quote: string;
  author: string;
  role: string;
  organization: string;
  outcome: string;
}

export const HERO_MEDIA = {
  src: heroStudioImg,
  alt: 'Plateau de production audiovisuelle et studio de post-production de 4MEDIA GROUPE',
};

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: '01.',
    title: 'Production Audiovisuelle & Cinéma',
    summary:
      'Films de marque, spots TV, documentaires d’entreprise et captations multicaméras réalisés avec une équipe intégrée de la pré-production à l’étalonnage.',
    deliverables: ['Films manifestes 4K/6K', 'Capsules sociales verticales', 'Post-production & sound design'],
    span: 'wide',
  },
  {
    index: '02.',
    title: 'Identité Visuelle & Direction Artistique',
    summary:
      'Systèmes graphiques durables, typographies éditoriales, chartes multi-supports et monographies imprimées pour ancrer votre positionnement.',
    deliverables: ['Plateforme visuelle', 'Design éditorial & print', 'Guidelines digitales'],
    span: 'standard',
  },
  {
    index: '03.',
    title: 'Stratégie Sociale & Média Performance',
    summary:
      'Architecture de diffusion paid et organique pensée pour convertir l’attention culturelle en demande qualifiée et mesurable.',
    deliverables: ['Planification média', 'Création de formats natifs', 'Attribution & reporting'],
    span: 'standard',
  },
  {
    index: '04.',
    title: 'Scénographie & Événementiel Hybride',
    summary:
      'Conception de plateaux live, lancements immersifs et dispositifs broadcast reliant audiences physiques et diffusion mondiale en direct.',
    deliverables: ['Direction technique plateau', 'Habillage LED temps réel', 'Réalisation live streaming'],
    span: 'wide',
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'veloce-electrique',
    chapter: 'Chapitre 01',
    title: 'Nuit Électrique — Campagne de lancement Grand Tourer',
    client: 'Maison Véloce Automobiles',
    category: 'Audiovisuel',
    year: '2026',
    duration: '8 semaines',
    image: cinemaCampaignImg,
    imageAlt: 'Tournage nocturne anamorphique d’un coupé électrique devant une architecture brutaliste',
    aspectClass: 'aspect-[16/9]',
    headlineMetric: '+185% d’essais réservés en 60 jours',
    excerpt:
      'Un film manifeste tourné en anamorphique à l’heure bleue pour positionner le premier coupé grand tourisme zéro émission sur le marché européen.',
    context:
      'Pour le lancement de sa berline électrique haut de gamme, Maison Véloce souhaitait rompre avec les codes techniques habituels du secteur et installer un imaginaire architectural silencieux.',
    approach:
      'Nos équipes ont orchestré trois nuits de tournage en décors réels en région parisienne avec optiques anamorphiques, bande sonore originale enregistrée sur bande analogique et déclinaison en 14 formats sociaux.',
    deliverables: ['Film TV 60s & Director’s Cut 120s', '14 déclinaisons DOOH & Social', 'Série photographique presse'],
    results: [
      { label: 'Essais réservés', value: '+185%' },
      { label: 'Vues complètes', value: '4,2 M' },
      { label: 'Coût par lead', value: '-34%' },
    ],
  },
  {
    id: 'atelier-monolith-edition',
    chapter: 'Chapitre 02',
    title: 'Identité & Forme — Refonte éditoriale internationale',
    client: 'Atelier Monolith Paris',
    category: 'Branding',
    year: '2026',
    duration: '10 semaines',
    image: brandArchitectureImg,
    imageAlt: 'Monographies imprimées sur papier coton, coffret gaufré et spécimens typographiques sur travertin',
    aspectClass: 'aspect-[4/3]',
    headlineMetric: '38 points de vente déployés dans 6 pays',
    excerpt:
      'Refonte complète du territoire de marque, système typographique bilingue et coffrets d’architecture tactile destinés aux prescripteurs internationaux.',
    context:
      'En pleine expansion vers Londres, Milan et Zurich, Atelier Monolith avait besoin d’un langage visuel unifié capable de traduire la rigueur de ses matériaux bruts sur le print comme sur le web.',
    approach:
      'Nous avons conçu un système modulaire fondé sur une grille suisse stricte, deux papiers non couchés certifiés FSC, un gaufrage à sec sur carton teinté masse et une bibliothèque digitale pour les architectes.',
    deliverables: ['Charte identitaire complète', 'Monographie 180 pages', 'Packaging & kit prescripteurs'],
    results: [
      { label: 'Demandes B2B', value: '+112%' },
      { label: 'Pays déployés', value: '6' },
      { label: 'Délai d’adoption réseau', value: '3 sem.' },
    ],
  },
  {
    id: 'nouvelle-scene-live',
    chapter: 'Chapitre 03',
    title: 'Nouvelle Scène — Scénographie & Broadcast multi-flux',
    client: 'Fondation Sonore Européenne',
    category: 'Campagne 360°',
    year: '2025',
    duration: '12 semaines',
    image: broadcastStageImg,
    imageAlt: 'Scénographie lumineuse monumentale et régie vidéo en direct dans une halle industrielle',
    aspectClass: 'aspect-[4/3]',
    headlineMetric: '310 000 spectateurs connectés en direct',
    excerpt:
      'Architecture scénique de 14 monolithes lumineux synchronisés au son et réalisation multicaméra en direct pour un festival culturel sur trois soirées.',
    context:
      'Réinventer la captation d’un festival de musiques actuelles en transformant une ancienne halle industrielle en studio de diffusion immersif sans dénaturer l’expérience en salle.',
    approach:
      '4MEDIA GROUPE a assuré la direction artistique globale : design des totems LED verticaux, dispositif à 8 caméras dont grue télescopique, et production de capsules coulisses publiées en temps réel.',
    deliverables: ['Scénographie & design lumière', 'Captation live 8 caméras', 'Campagne sociale temps réel'],
    results: [
      { label: 'Audience livestream', value: '310 K' },
      { label: 'Partages organiques', value: '48 K' },
      { label: 'Temps de visionnage moyen', value: '27 min' },
    ],
  },
  {
    id: 'kinetik-sport-documentaire',
    chapter: 'Chapitre 04',
    title: 'Souffle Court — Série documentaire en quatre épisodes',
    client: 'Fédération Athlétique Nord',
    category: 'Audiovisuel',
    year: '2025',
    duration: '14 semaines',
    image: heroStudioImg,
    imageAlt: 'Caméra cinéma et équipe de montage travaillant sur une série documentaire sportive',
    aspectClass: 'aspect-[16/9]',
    headlineMetric: '1,9 M de visionnages organiques',
    excerpt:
      'Immersion de trois mois auprès de quatre athlètes en préparation olympique, pensée pour une diffusion conjointe plateforme et réseaux sociaux.',
    context:
      'Rapprocher le grand public des disciplines d’endurance à travers des récits humains sans artifice, loin des spots publicitaires classiques.',
    approach:
      'Tournage en équipe légère de deux personnes pour préserver l’intimité des entraînements, suivi d’un montage rythmé en interne et d’une campagne d’extraits quotidiens.',
    deliverables: ['4 épisodes de 18 minutes', '24 extraits verticaux sous-titrés', 'Dossier de presse vidéo'],
    results: [
      { label: 'Visionnages organiques', value: '1,9 M' },
      { label: 'Taux de complétion', value: '74%' },
      { label: 'Nouvelles licences', value: '+29%' },
    ],
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '+164%',
    label: 'Portée qualifiée moyenne',
    context: 'Mesurée à 90 jours sur nos campagnes de lancement 2025–2026',
  },
  {
    value: '42',
    label: 'Productions livrées',
    context: 'Films, systèmes de marque et dispositifs live déployés cette année',
  },
  {
    value: '96%',
    label: 'Rétention partenaires',
    context: 'Clients reconduisant une collaboration annuelle avec le studio',
  },
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    quote:
      'Avant notre collaboration, nos films produits peinaient à traduire la précision de nos véhicules. L’équipe de 4MEDIA GROUPE a repris la direction artistique de bout en bout et nos réservations d’essais ont presque triplé dès le premier trimestre.',
    author: 'Claire Delacroix',
    role: 'Directrice Marketing Europe',
    organization: 'Maison Véloce Automobiles',
    outcome: '+185% d’essais réservés en 60 jours',
  },
  {
    quote:
      'Leur capacité à lier conception éditoriale exigeante et contraintes réelles de diffusion en direct nous a permis de doubler notre audience digitale sans alourdir l’organisation technique sur place.',
    author: 'Marc-Antoine Sissoko',
    role: 'Délégué Général',
    organization: 'Fondation Sonore Européenne',
    outcome: '310 000 spectateurs connectés en direct',
  },
];

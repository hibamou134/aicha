import { EventCardData, GalleryItem, TimelineStep } from '../types';

// Generated luxury assets
import heroBanquetImg from '../assets/images/hero_luxury_banquet_1787008834819.jpg';
import pastillaImg from '../assets/images/moroccan_pastilla_gastronomy_1787008846910.jpg';
import fusionImg from '../assets/images/oriental_occidental_fusion_1787008858763.jpg';
import pastriesImg from '../assets/images/luxury_moroccan_pastries_1787008870542.jpg';
import weddingHallImg from '../assets/images/wedding_reception_lyon_1787008883322.jpg';

export const BUSINESS_INFO = {
  name: 'Aicha Délices',
  tagline: 'Traiteur Événementiel d\'Exception',
  location: 'Lyon & Région Auvergne-Rhône-Alpes, France',
  city: 'Lyon',
  phone: '+33 7 49 02 13 53',
  phoneDisplay: '07 49 02 13 53',
  whatsappUrl: 'https://wa.me/33749021353',
  whatsappNumber: '+33749021353',
  instagram: '@traiteur_marocain_lyon',
  instagramUrl: 'https://instagram.com/traiteur_marocain_lyon',
};

export const HERO_ASSETS = {
  heroImage: heroBanquetImg,
  pastillaImage: pastillaImg,
  fusionImage: fusionImg,
  pastriesImage: pastriesImg,
  weddingImage: weddingHallImg,
};

export const EVENTS_DATA: EventCardData[] = [
  {
    id: 'mariages',
    title: 'MARIAGES',
    subtitle: 'L\'Excellence pour Votre Plus Beau Jour',
    description: 'Des réceptions élégantes pensées pour célébrer votre grand jour avec faste, raffinement et une gastronomie d\'exception.',
    image: weddingHallImg,
    features: [
      'Banquets sur-mesure (service à table ou buffets d\'apparat)',
      'Pièces d\'accueil & bars à cocktail raffinés',
      'Art de la table prestigieux & scénographie florale',
      'Buffet royal de pâtisseries & thé d\'honneur',
    ],
    recommendedFor: 'De 50 à plus de 500 convives',
  },
  {
    id: 'anniversaires',
    title: 'ANNIVERSAIRES',
    subtitle: 'Moments Privilégiés & Gourmandise',
    description: 'Une expérience gourmande imaginée autour de vos envies pour réunir vos proches dans une ambiance chaleureuse et sophistiquée.',
    image: pastillaImg,
    features: [
      'Menus festifs personnalisés selon vos thématiques',
      'Ateliers culinaires en direct (show cooking)',
      'Bars à mignardises & créations sucrées signatures',
      'Formules cocktail dînatoire ou dîner assis',
    ],
    recommendedFor: 'Anniversaires, fiançailles, baptêmes & fêtes privées',
  },
  {
    id: 'receptions',
    title: 'RÉCEPTIONS',
    subtitle: 'Événements Privés & Corporates',
    description: 'Une prestation raffinée pour vos événements privés et professionnels à Lyon, alliant ponctualité, discrétion et haute exigence culinaire.',
    image: heroBanquetImg,
    features: [
      'Cocktails dînatoires d\'entreprise & galas',
      'Séminaires, lancements de marque & vernissages',
      'Repas d\'affaires & plateaux gastronomiques haut de gamme',
      'Service discret et brigade dédiée en tenue de gala',
    ],
    recommendedFor: 'Entreprises, institutions & réceptions privées',
  },
];

export const GASTRONOMY_HIGHLIGHTS = [
  {
    title: 'Produits Soigneusement Sélectionnés',
    description: 'Viandes d\'exception, épices nobles du Maroc (safran de Taliouine, cannelle de Ceylan), légumes frais et produits de terroirs d\'Auvergne-Rhône-Alpes.',
    number: '01',
  },
  {
    title: 'Présentations Élégantes',
    description: 'Une scénographie raffinée avec vaisselle d\'artisanat gravé, dorures champagne, linge de table noble et dressages gastronomiques contemporains.',
    number: '02',
  },
  {
    title: 'Cuisine Orientale & Occidentale',
    description: 'L\'harmonie parfaite entre les recettes traditionnelles marocaines séculaires et les techniques de haute gastronomie française.',
    number: '03',
  },
  {
    title: 'Menus Adaptés à l\'Événement',
    description: 'Chaque menu est conçu sur-mesure pour respecter vos exigences diététiques, vos préférences gustatives et l\'atmosphère de votre réception.',
    number: '04',
  },
  {
    title: 'Service Soigné & Attentionné',
    description: 'Une équipe de maîtres d\'hôtel et serveurs attentifs et courtois, garantissant un déroulement fluide et mémorable.',
    number: '05',
  },
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    number: '01',
    title: 'ÉCHANGE',
    description: 'Vous nous présentez votre événement et vos envies.',
    details: 'Un premier entretien personnalisé pour cerner vos souhaits, le nombre d\'invités, le lieu choisi à Lyon ou ses environs et l\'ambiance désirée.',
  },
  {
    number: '02',
    title: 'PERSONNALISATION',
    description: 'Nous définissons ensemble une prestation adaptée.',
    details: 'Élaboration d\'une proposition gastronomique sur-mesure, sélection des mets orientaux et occidentaux, choix des arts de la table et devis clair.',
  },
  {
    number: '03',
    title: 'PRÉPARATION',
    description: 'Chaque détail est préparé avec soin.',
    details: 'Approvisionnement des meilleurs ingrédients, cuissons lentes, façonnage artisanal des pâtisseries et coordination logistique millimétrée.',
  },
  {
    number: '04',
    title: 'LE JOUR J',
    description: 'Nous donnons vie à votre expérience culinaire.',
    details: 'Notre brigade prend en charge la mise en place, le service et les dressages pour vous offrir un moment d\'émotion et d\'exception sans le moindre stress.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Banquet de Mariage Impérial',
    category: 'mariage',
    categoryLabel: 'Mariage & Réception',
    image: heroBanquetImg,
    description: 'Table d\'honneur aux accords vert émeraude et dorures champagne, chandeliers et compositions florales nobles.',
    tags: ['Table d\'Honneur', 'Décoration', 'Lyon'],
  },
  {
    id: 'g2',
    title: 'Pastilla Royale aux Amandes & Safran',
    category: 'oriental',
    categoryLabel: 'Cuisine Orientale',
    image: pastillaImg,
    description: 'Pastilla feuilletée croustillante, pigeonneau ou volaille fine, cannelle noble, amandes torréfiées et touche de feuille d\'or.',
    tags: ['Signature', 'Pastilla', 'Fait Maison'],
  },
  {
    id: 'g3',
    title: 'Duo Fusion Orient & Occident',
    category: 'occidental',
    categoryLabel: 'Cuisine Occidentale & Fusion',
    image: fusionImg,
    description: 'Plat signature alliant la tendreté d\'une pièce de viande noble française aux épices douces et confitures d\'oignons caramélisées.',
    tags: ['Haute Gastronomie', 'Plat Chaud', 'Signature'],
  },
  {
    id: 'g4',
    title: 'Buffet Royal de Pâtisseries Fines',
    category: 'patisseries',
    categoryLabel: 'Pâtisseries Fines',
    image: pastriesImg,
    description: 'Cornes de gazelle à la fleur d\'oranger pure, briouates au miel d\'oranger, makrouts fondants et thé à la menthe servi à la marocaine.',
    tags: ['Pâtisseries Marocaines', 'Miel & Amandes', 'Thé Royal'],
  },
  {
    id: 'g5',
    title: 'Scénographie de Salle de Réception',
    category: 'reception',
    categoryLabel: 'Mariage & Réception',
    image: weddingHallImg,
    description: 'Mise en lumière feutrée et agencement prestigieux de salle de banquet dans un domaine d\'exception en région lyonnaise.',
    tags: ['Domaine', 'Ambiance Féerique', 'Service'],
  },
  {
    id: 'g6',
    title: 'Tajine d\'Agneau Confit aux Pruneaux & Sésame',
    category: 'oriental',
    categoryLabel: 'Cuisine Orientale',
    image: pastillaImg,
    description: 'Viande mijotée longuement dans les sucs de ras-el-hanout maison, pruneaux glacés au miel et graines de sésame dorées.',
    tags: ['Tajine', 'Mijoté', 'Tradition'],
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig1',
    image: pastillaImg,
    caption: 'La délicatesse de notre Pastilla Royale d\'exception pour le mariage de nos mariés à Lyon ✨🌿 #AichaDelices #TraiteurLyon',
    likes: '482',
    link: 'https://instagram.com/traiteur_marocain_lyon',
  },
  {
    id: 'ig2',
    image: heroBanquetImg,
    caption: 'Une scénographie vert émeraude et or pensée dans les moindres détails pour une soirée inoubliable 💍⚜️ #TraiteurMariage',
    likes: '620',
    link: 'https://instagram.com/traiteur_marocain_lyon',
  },
  {
    id: 'ig3',
    image: pastriesImg,
    caption: 'Le rituel du thé à la menthe et nos douceurs traditionnelles faites main avec amour et passion 🍯🇲🇦 #PatisserieMarocaine',
    likes: '534',
    link: 'https://instagram.com/traiteur_marocain_lyon',
  },
  {
    id: 'ig4',
    image: fusionImg,
    caption: 'L\'alliance subtile entre modernité et traditions culinaires séculaires pour vos réceptions lyonnaises 🍽️✨ #LyonGastronomie',
    likes: '398',
    link: 'https://instagram.com/traiteur_marocain_lyon',
  },
];

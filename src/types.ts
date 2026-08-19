export interface GalleryItem {
  id: string;
  title: string;
  category: 'oriental' | 'occidental' | 'mariage' | 'patisseries' | 'reception';
  categoryLabel: string;
  image: string;
  description: string;
  tags?: string[];
}

export interface EventCardData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[];
  recommendedFor: string;
}

export interface TimelineStep {
  number: string;
  title: string;
  description: string;
  details: string;
}

export interface QuoteFormData {
  name: string;
  phone: string;
  email: string;
  eventType: 'mariage' | 'anniversaire' | 'reception_privee' | 'reception_pro' | 'autre';
  guestCount: number;
  date: string;
  cuisineStyle: 'oriental' | 'occidental' | 'fusion';
  services: string[];
  message: string;
}

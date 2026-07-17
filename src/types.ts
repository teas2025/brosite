export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'video' | 'account' | 'ai-photo';
  categoryLabel: string;
  image: string;
  playUrl?: string;
  externalUrl?: string;
  galleryImages?: string[];
  description: string;
  details: {
    challenge: string;
    strategy: string;
    result: string;
    tags: string[];
    year: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  englishTitle: string;
  description: string;
  deliverables: string[];
  iconName: string;
}

export interface CreativeBrief {
  id: string;
  clientName: string;
  email: string;
  phone?: string;
  serviceType: string;
  budget: string;
  description: string;
  createdAt: string;
  status: 'pending' | 'reviewed';
}

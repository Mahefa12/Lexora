export type ProductTier = 'Basic' | 'Pro' | 'Enterprise';

export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'website' | 'ai-receptionist' | 'custom';
  tiers?: {
    [key in ProductTier]?: {
      price: number;
      features: string[];
      label: string;
    };
  };
  // For single-tier products
  price?: number;
  features?: string[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

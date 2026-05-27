export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  image_url: string;
  app_url: string;
  badge: 'free' | 'premium' | 'coming_soon';
  price: number | null;
  category: string;
  tags: string[];
  is_featured: boolean;
  icon: string;
  color_from: string;
  color_to: string;
}

export type SortOption = 'newest' | 'price_asc' | 'price_desc' | 'name';

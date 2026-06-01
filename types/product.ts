export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  display_price: string;
  in_stock: boolean;
  [key: string]: any;
}

export interface ProductImage {
  url: string;
  alt: string;
  is_primary: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category_id: string;
  url: string;
  base_price: number;
  price_range: {
    min: number;
    max: number;
    display_min: string;
    display_max: string;
  };
  variants: ProductVariant[];
  packaging: string;
  origin: string;
  short_description: string;
  description: string;
  benefits: string[];
  storage: string;
  tags: string[];
  rating: {
    average: number;
    count: number;
  };
  is_featured: boolean;
  is_new: boolean;
  badge: string | null;
  images: ProductImage[];
  ingredients?: string[];
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: string;
  description: string;
}

export interface CartItem {
  product: Product;
  variant: ProductVariant;
  quantity: number;
}

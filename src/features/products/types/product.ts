export interface Product {
    id: string | number;
    title: string;
    price: number;
    name?: string;
    description?: string;
    category: string;
    img?: string;
    image?: string;
    thumbnail?: string;
    images?: string[];
    stock?: number;
    rating?: {
      rate?: number;
      count?: number;
    };
    brand?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ProductRating {
  rate?: number;
  count?: number;
}

export interface OrderLineItem {
  id: string | number;
  title: string;
  description?: string;
  image?: string;
  img?: string;
  thumbnail?: string;
  price: number;
  quantity: number;
  category?: string;
  rating?: ProductRating | null;
  brand?: string;
}
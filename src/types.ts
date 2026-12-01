export type ProductCategory =
  | 'Millefiori & Mosaico'
  | 'Trade Beads & King Beads'
  | 'Componenti & Cabochon'
  | "Vetro d'Epoca";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Millefiori & Mosaico',
  'Trade Beads & King Beads',
  'Componenti & Cabochon',
  "Vetro d'Epoca",
];

export interface BeadProduct {
  id: string;
  title: string;
  category: ProductCategory;
  description: string;
  glassEra: string;
  technique?: string;
  imageUrl: string;
  order: number;
  createdAt: number;
  featured?: boolean;
}

export interface ProductInput {
  title: string;
  category: ProductCategory;
  description: string;
  glassEra: string;
  technique?: string;
  imageUrl: string;
  featured?: boolean;
}

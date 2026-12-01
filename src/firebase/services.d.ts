import type { BeadProduct, ProductInput } from '../types';

export interface AdminUser {
  uid: string;
  email: string;
  mode: 'firebase' | 'demo';
}

export const DEMO_ADMIN_PASSWORD: string;
export const DEMO_ADMIN_EMAIL: string;

export function loginAdmin(email: string, password: string): Promise<AdminUser>;
export function logoutAdmin(): Promise<void>;
export function subscribeToAuthState(callback: (user: AdminUser | null) => void): () => void;
export function uploadProductImage(file: File): Promise<string>;
export function getProducts(): Promise<BeadProduct[]>;
export function subscribeToProducts(callback: (products: BeadProduct[]) => void): () => void;
export function addProduct(productInput: ProductInput, currentCount?: number): Promise<BeadProduct>;
export function updateProduct(id: string, updates: Partial<ProductInput>): Promise<void>;
export function deleteProduct(id: string, imageUrl?: string): Promise<void>;
export function reorderProducts(orderedProducts: BeadProduct[]): Promise<BeadProduct[]>;
export function resetDemoProducts(): BeadProduct[];

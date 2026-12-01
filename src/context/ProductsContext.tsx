import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { BeadProduct, ProductInput } from '../types';
import {
  subscribeToProducts,
  addProduct as addProductService,
  updateProduct as updateProductService,
  deleteProduct as deleteProductService,
  reorderProducts as reorderProductsService,
  resetDemoProducts as resetDemoProductsService,
} from '../firebase/services';
import { isFirebaseConfigured } from '../firebase/config';

interface ProductsContextValue {
  products: BeadProduct[];
  loading: boolean;
  isFirebaseMode: boolean;
  addProduct: (input: ProductInput) => Promise<BeadProduct>;
  updateProduct: (id: string, updates: Partial<ProductInput>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  moveProduct: (index: number, direction: 'up' | 'down') => Promise<void>;
  resetDemoCatalog: () => void;
}

const ProductsContext = createContext<ProductsContextValue | null>(null);

export const ProductsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<BeadProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToProducts((items) => {
      setProducts(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const addProduct = useCallback(
    async (input: ProductInput) => {
      const created = await addProductService(input, products.length);
      if (!isFirebaseConfigured) {
        setProducts((prev) => [...prev, created]);
      }
      return created;
    },
    [products.length]
  );

  const updateProduct = useCallback(async (id: string, updates: Partial<ProductInput>) => {
    await updateProductService(id, updates);
    if (!isFirebaseConfigured) {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
    }
  }, []);

  const deleteProduct = useCallback(
    async (id: string) => {
      const target = products.find((p) => p.id === id);
      await deleteProductService(id, target?.imageUrl);
      if (!isFirebaseConfigured) {
        setProducts((prev) =>
          prev.filter((p) => p.id !== id).map((p, idx) => ({ ...p, order: idx }))
        );
      }
    },
    [products]
  );

  const moveProduct = useCallback(
    async (index: number, direction: 'up' | 'down') => {
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= products.length) return;
      const copy = [...products];
      const [moved] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, moved);
      const reordered = await reorderProductsService(copy);
      if (!isFirebaseConfigured) {
        setProducts(reordered);
      }
    },
    [products]
  );

  const resetDemoCatalog = useCallback(() => {
    const restored = resetDemoProductsService();
    if (restored.length > 0) {
      setProducts(restored);
    }
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        products,
        loading,
        isFirebaseMode: isFirebaseConfigured,
        addProduct,
        updateProduct,
        deleteProduct,
        moveProduct,
        resetDemoCatalog,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
};

export function useProducts(): ProductsContextValue {
  const ctx = useContext(ProductsContext);
  if (!ctx) {
    throw new Error('useProducts deve essere usato dentro ProductsProvider');
  }
  return ctx;
}

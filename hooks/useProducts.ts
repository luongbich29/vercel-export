import { useMemo } from 'react';
import productsData from '../app/data/maccaanhquoc_products.json';
import { Product, Category } from '@/types/product';

export function useProducts() {
  const products = useMemo(() => productsData.products as Product[], []);
  const categories = useMemo(() => productsData.categories as Category[], []);

  const getFeaturedProducts = () => products.filter(p => p.is_featured);
  const getNewProducts = () => products.filter(p => p.is_new);
  const getProductsByCategory = (categoryId: string) =>
    products.filter(p => p.category_id === categoryId);
  const getProductById = (id: string) => products.find(p => p.id === id);
  const getGiftProducts = () =>
    products.filter(
      p => p.badge === 'Quà tặng' || p.tags?.some(t => t.includes('quà') || t.includes('tặng'))
    );

  return {
    products,
    categories,
    getFeaturedProducts,
    getNewProducts,
    getProductsByCategory,
    getProductById,
    getGiftProducts,
  };
}

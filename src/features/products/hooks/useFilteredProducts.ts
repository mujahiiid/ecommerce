import { useState, useMemo } from 'react';
import { useDebounce } from 'use-debounce';
import type { Product } from '../types/product';

export const useProductFilters = (products: Product[]) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm] = useDebounce(searchTerm, 400);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('Default');

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (debouncedSearchTerm) {
      result = result.filter(product =>
        product.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter(product => product.category === selectedCategory);
    }

    if (sortBy === 'Price: Low to High') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'Price: High to Low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'Name: A to Z') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [debouncedSearchTerm, selectedCategory, sortBy, products]);

  return {
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    filteredProducts
  };
};

import { useQuery } from '@tanstack/react-query';
import { getAllProducts, getProductById , getCategories } from '../api/productsApi';
import { queryKeys } from '../../../services/queryKeys';

export const useProducts = () => {
  return useQuery({
        queryKey: queryKeys.products.all,
        queryFn: async () => {
            const { data } = await getAllProducts();
            return data;
        }
    });
}

export const useProduct = (id?: string) => {
    return useQuery({
    queryKey: queryKeys.products.detail(id),
        queryFn: async () => {
            if (!id) throw new Error('Product ID is required');
            const { data } = await getProductById(id);
            return data;
        },
        enabled: !!id,
    });
};

export const useCategories = () => {
  return useQuery({
    queryKey: queryKeys.products.categories,
    queryFn: async () => {
      const { data } = await getCategories();
      return data;
    },
  });
};

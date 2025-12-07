import { Product, ServiceCategory } from '@/types';
import storeData from '@/data/store.json';

export const productRepository = {
    getAllProducts: async (): Promise<Product[]> => {
        return storeData.products as Product[];
    },

    getProductById: async (id: string): Promise<Product | undefined> => {
        return (storeData.products as Product[]).find((p: Product) => p.id === id);
    },

    getCategories: async (): Promise<ServiceCategory[]> => {
        return storeData.categories as ServiceCategory[];
    },
};

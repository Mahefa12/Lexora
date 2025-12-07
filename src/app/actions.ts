'use server';

import { productRepository } from '@/services/productRepository';

export async function getProductsAction() {
    return await productRepository.getAllProducts();
}

export async function getCategoriesAction() {
    return await productRepository.getCategories();
}

export async function getProductByIdAction(id: string) {
    return await productRepository.getProductById(id);
}

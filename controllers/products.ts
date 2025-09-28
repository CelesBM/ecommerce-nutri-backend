import { Product } from "models/products";

export async function getProducts(
  query: string,
  limit: number,
  offset: number,
  stock?: string
) {
  const algoliaPage = Math.floor(offset / limit);
  const response = await Product.getProducts(query, limit, algoliaPage, stock);
  return response;
}

export async function getAllProducts() {
  const response = await Product.getAllIds();
  return response;
}

export async function getOneProduct(productId) {
  const response = await Product.getOneProduct(productId);
  return response;
}

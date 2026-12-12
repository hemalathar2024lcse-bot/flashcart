import type { Product } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? '';

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(`${API_BASE_URL}/api/products`, { signal });
  if (!response.ok) {
    throw new Error(`Product API request failed with status ${response.status}.`);
  }

  return (await response.json()) as Product[];
}

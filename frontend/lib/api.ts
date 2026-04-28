import { AuthProfile, AuthSession, Category, Product, ProductCreatePayload, ProductUpdatePayload, RegisterPayload } from './types';

const BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://127.0.0.1:8000').replace(
  /\/$/,
  ''
);
const API_BASE = `${BASE_URL}/api`;

async function request<T>(path: string, init?: RequestInit, accessToken?: string): Promise<T> {
  const headers = new Headers(init?.headers ?? {});
  headers.set('Content-Type', 'application/json');

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export async function getCategories(): Promise<Category[]> {
  const data = await request<Category[] | { results: Category[] }>('/categories/');
  return Array.isArray(data) ? data : data.results;
}

export async function getProducts(): Promise<Product[]> {
  const data = await request<Product[] | { results: Product[] }>('/products/');
  return Array.isArray(data) ? data : data.results;
}

export async function getProduct(slug: string): Promise<Product | null> {
  try {
    return await request<Product>(`/products/${slug}/`);
  } catch {
    return null;
  }
}

export async function getProfile(accessToken: string): Promise<AuthProfile> {
  return request<AuthProfile>('/auth/profile/', undefined, accessToken);
}

export async function login(username: string, password: string): Promise<AuthSession> {
  const tokens = await request<{ access: string; refresh: string }>('/auth/login/', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

  const profile = await getProfile(tokens.access);

  return {
    ...tokens,
    profile,
  };
}

export async function register(payload: RegisterPayload): Promise<void> {
  await request('/auth/register/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function registerAndLogin(payload: RegisterPayload): Promise<AuthSession> {
  await register(payload);
  return login(payload.username, payload.password);
}

export async function createProduct(product: ProductCreatePayload, accessToken: string): Promise<Product> {
  return request<Product>('/products/', {
    method: 'POST',
    body: JSON.stringify(product),
  }, accessToken);
}

export async function deleteProduct(productId: number, accessToken: string): Promise<void> {
  await request(`/products/${productId}/`, {
    method: 'DELETE',
  }, accessToken);
}

export async function updateProduct(productId: number, product: ProductUpdatePayload, accessToken: string): Promise<Product> {
  return request<Product>(`/products/${productId}/`, {
    method: 'PATCH',
    body: JSON.stringify(product),
  }, accessToken);
}
import { CartItem, Product } from './types';

const CART_KEY = 'stylematch.cart.items';

export function readCart(): CartItem[] {
  if (typeof window === 'undefined') {
    return [];
  }

  const raw = window.localStorage.getItem(CART_KEY);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as CartItem[];
  } catch {
    return [];
  }
}

export function writeCart(items: CartItem[]) {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(CART_KEY, JSON.stringify(items));
}

export function addToCart(product: Product) {
  const current = readCart();
  const existing = current.find((item) => item.slug === product.slug);

  if (existing) {
    const updated = current.map((item) =>
      item.slug === product.slug ? { ...item, quantity: item.quantity + 1 } : item
    );
    writeCart(updated);
    return updated;
  }

  const next = [
    ...current,
    {
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      slug: product.slug,
    },
  ];
  writeCart(next);
  return next;
}

export function removeFromCart(slug?: string, id?: number) {
  const current = readCart();
  const next = current.filter((item) => item.slug !== slug && item.id !== id);
  writeCart(next);
  return next;
}

export function clearCart() {
  writeCart([]);
}
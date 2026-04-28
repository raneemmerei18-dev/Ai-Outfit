'use client';

import { useRouter } from 'next/navigation';
import { addToCart } from '@/lib/cart';
import { Product } from '@/lib/types';

export function AddToCartButton({ product }: { product: Product }) {
  const router = useRouter();

  return (
    <button
      className="btn btn-primary"
      type="button"
      onClick={() => {
        addToCart(product);
        router.push('/cart');
      }}
    >
      Add to cart
    </button>
  );
}
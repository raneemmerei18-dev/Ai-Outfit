import { Category, CartItem, OrderSummary, Product } from './types';

export const categories: Category[] = [
  { id: 1, name: 'Streetwear', slug: 'streetwear', productCount: 24 },
  { id: 2, name: 'Tailoring', slug: 'tailoring', productCount: 14 },
  { id: 3, name: 'Active Luxe', slug: 'active-luxe', productCount: 19 },
  { id: 4, name: 'Accessories', slug: 'accessories', productCount: 31 },
];

export const featuredProducts: Product[] = [
  {
    id: 1,
    name: 'Lunar Bomber Jacket',
    slug: 'lunar-bomber-jacket',
    price: '$168',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16ebc5?w=500&h=600&fit=crop',
    category: 'Streetwear',
    inStock: true,
    rating: 4.9,
    description: 'A sculpted matte bomber with reflective seams and a soft insulated lining.',
  },
  {
    id: 2,
    name: 'Midnight Tailored Blazer',
    slug: 'midnight-tailored-blazer',
    price: '$214',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=600&fit=crop',
    category: 'Tailoring',
    inStock: true,
    rating: 4.8,
    description: 'Sharp shoulders, whisper-soft fabric, and a fluid silhouette for day-to-night precision.',
  },
  {
    id: 3,
    name: 'Orbit Runner Set',
    slug: 'orbit-runner-set',
    price: '$132',
    image: 'https://images.unsplash.com/photo-1517836357463-d25ddfcbf042?w=500&h=600&fit=crop',
    category: 'Active Luxe',
    inStock: false,
    rating: 4.7,
    description: 'A luxe performance set that balances breathability, stretch, and a gallery-worthy fit.',
  },
  {
    id: 4,
    name: 'Halo Chain Bag',
    slug: 'halo-chain-bag',
    price: '$96',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop',
    category: 'Accessories',
    inStock: true,
    rating: 5.0,
    description: 'Compact, glossy, and tactile. The finishing touch that catches the light from every angle.',
  },
];

export const cartItems: CartItem[] = [
  { id: 1, name: 'Lunar Bomber Jacket', price: '$168', quantity: 1 },
  { id: 2, name: 'Halo Chain Bag', price: '$96', quantity: 2 },
];

export const orders: OrderSummary[] = [
  { id: 1, number: '#SM-20491', status: 'Delivered', total: '$264' },
  { id: 2, number: '#SM-20503', status: 'Shipped', total: '$168' },
  { id: 3, number: '#SM-20514', status: 'Pending', total: '$96' },
];
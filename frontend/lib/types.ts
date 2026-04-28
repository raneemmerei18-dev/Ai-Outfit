export type Category = {
  id: number;
  name: string;
  slug: string;
  productCount: number;
};

export type Product = {
  id: number;
  name: string;
  slug: string;
  price: string;
  image?: string;
  category?: string;
  categoryId?: number;
  inStock: boolean;
  isActive?: boolean;
  isFeatured?: boolean;
  gender?: string;
  season?: string;
  style?: string;
  baseColor?: string;
  material?: string;
  rating: number;
  description: string;
};

export type AuthProfile = {
  id: number;
  username: string;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  preferred_gender?: string;
  profile_image?: string | null;
  role?: string;
};

export type AuthSession = {
  access: string;
  refresh: string;
  profile: AuthProfile;
};

export type RegisterPayload = {
  username: string;
  password: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  preferred_gender?: string;
};

export type ProductCreatePayload = {
  name: string;
  description?: string;
  category: number;
  gender?: string;
  season?: string;
  style?: string;
  base_color: string;
  material?: string;
  price: string;
  is_featured?: boolean;
  is_active?: boolean;
};

export type ProductUpdatePayload = Partial<ProductCreatePayload>;

export type CartItem = {
  id: number;
  name: string;
  price: string;
  quantity: number;
  image?: string;
  slug?: string;
};

export type OrderSummary = {
  id: number;
  number: string;
  status: string;
  total: string;
};
export type ProductOption = {
  id: string;
  label: string;
  priceDelta: number;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  badges?: string[];
  spicy?: boolean;
  popular?: boolean;
  available?: boolean;
  sizes?: ProductOption[];
  extras?: ProductOption[];
};

export type CartItem = {
  key: string;
  productId: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  selectedSize?: ProductOption;
  selectedExtras?: ProductOption[];
  instructions?: string;
};

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export type OrderStatus = 'received' | 'confirmed' | 'preparing' | 'ready' | 'out-for-delivery' | 'delivered' | 'cancelled';

export type MockOrder = {
  id: string;
  customer: string;
  phone: string;
  type: 'Delivery' | 'Takeaway';
  payment: 'Cash on Delivery' | 'EasyPaisa' | 'JazzCash';
  total: number;
  address?: string;
  status: OrderStatus;
  createdAt: string;
  items: Array<{ name: string; quantity: number; price: number }>;
};

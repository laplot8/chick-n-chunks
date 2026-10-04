import type { Product } from '@/types';

export const categories = [
  { slug: 'burgers', name: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85' },
  { slug: 'chicken', name: 'Chicken', image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1200&q=85' },
  { slug: 'wraps', name: 'Wraps', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1200&q=85' },
  { slug: 'fries-sides', name: 'Fries & Sides', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1200&q=85' },
  { slug: 'deals', name: 'Deals', image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1200&q=85' },
  { slug: 'drinks', name: 'Drinks', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=85' }
] as const;

const burgerSizes = [
  { id: 'regular', label: 'Regular', priceDelta: 0 },
  { id: 'large', label: 'Large', priceDelta: 180 }
];

const commonExtras = [
  { id: 'cheese', label: 'Extra Cheese', priceDelta: 120 },
  { id: 'patty', label: 'Extra Chicken Patty', priceDelta: 260 },
  { id: 'sauce', label: 'Signature Sauce', priceDelta: 80 }
];

export const products: Product[] = [
  {
    id: 'p1', slug: 'mighty-crispy-burger', name: 'Mighty Crispy Burger', category: 'burgers', price: 749,
    shortDescription: 'Crunchy chicken, cheese, lettuce and house sauce.',
    description: 'A double crunch chicken fillet layered with melted cheese, crisp lettuce and our creamy signature sauce inside a toasted sesame bun.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=88', badges: ['Bestseller'], popular: true, sizes: burgerSizes, extras: commonExtras
  },
  {
    id: 'p2', slug: 'firecracker-zinger', name: 'Firecracker Zinger', category: 'burgers', price: 699,
    shortDescription: 'Spicy crispy fillet with jalapeño kick and smoky mayo.',
    description: 'Our hot crispy fillet paired with jalapeños, fresh slaw and smoky mayo for a bold, spicy finish.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1400&q=88', badges: ['Hot'], spicy: true, sizes: burgerSizes, extras: commonExtras
  },
  {
    id: 'p3', slug: 'classic-chicken-burger', name: 'Classic Chicken Burger', category: 'burgers', price: 549,
    shortDescription: 'Juicy chicken, crisp lettuce and creamy mayo.',
    description: 'A clean, comforting classic with a juicy seasoned chicken fillet, fresh lettuce and creamy mayo.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=1400&q=88', badges: ['Classic'], sizes: burgerSizes, extras: commonExtras
  },
  {
    id: 'p4', slug: 'signature-chicken-bucket', name: 'Signature Chicken Bucket', category: 'chicken', price: 1899,
    shortDescription: '8 pieces of crispy fried chicken with two dips.',
    description: 'Eight pieces of golden, crunchy chicken prepared fresh and served with two signature dipping sauces.',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=1400&q=88', badges: ['Family Favorite'], popular: true, extras: [{ id: 'dip', label: 'Extra Dip', priceDelta: 90 }]
  },
  {
    id: 'p5', slug: 'hot-wings-8pc', name: 'Hot Wings 8pc', category: 'chicken', price: 829,
    shortDescription: 'Crispy spicy wings glazed in our hot seasoning.',
    description: 'Eight juicy wings with a crisp coating, finished with our house hot seasoning.',
    image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=1400&q=88', spicy: true, badges: ['Spicy']
  },
  {
    id: 'p6', slug: 'loaded-chicken-wrap', name: 'Loaded Chicken Wrap', category: 'wraps', price: 629,
    shortDescription: 'Crispy chicken, slaw, fries and sauce in a soft tortilla.',
    description: 'A soft tortilla packed with crispy chicken strips, house slaw, fries and creamy signature sauce.',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=1400&q=88', badges: ['Popular'], extras: commonExtras
  },
  {
    id: 'p7', slug: 'peri-peri-wrap', name: 'Peri Peri Wrap', category: 'wraps', price: 649,
    shortDescription: 'Grilled chicken with peri peri sauce and crunchy vegetables.',
    description: 'Tender grilled chicken, crunchy vegetables and a tangy peri peri sauce rolled in a warm tortilla.',
    image: 'https://images.unsplash.com/photo-1562059390-a761a084768e?auto=format&fit=crop&w=1400&q=88', spicy: true
  },
  {
    id: 'p8', slug: 'loaded-fries', name: 'Loaded Fries', category: 'fries-sides', price: 499,
    shortDescription: 'Crispy fries topped with chicken, cheese and signature sauce.',
    description: 'Golden fries layered with chopped crispy chicken, warm cheese sauce and our house dressing.',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1400&q=88', popular: true
  },
  {
    id: 'p9', slug: 'crinkle-fries', name: 'Crinkle Fries', category: 'fries-sides', price: 299,
    shortDescription: 'Golden, salted and extra crisp.',
    description: 'Classic crinkle cut fries cooked until golden and seasoned just right.',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=1400&q=88'
  },
  {
    id: 'p10', slug: 'duo-crave-deal', name: 'Duo Crave Deal', category: 'deals', price: 1499, compareAtPrice: 1719,
    shortDescription: '2 burgers, 1 loaded fries and 2 drinks.',
    description: 'A complete meal for two with two signature burgers, one loaded fries and two chilled drinks.',
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=1400&q=88', badges: ['Save Rs. 220'], popular: true
  },
  {
    id: 'p11', slug: 'family-feast', name: 'Family Feast', category: 'deals', price: 2999, compareAtPrice: 3399,
    shortDescription: '4 burgers, 8 wings, large fries and 1.5L drink.',
    description: 'A generous family spread with four burgers, eight hot wings, large fries and a chilled 1.5 litre drink.',
    image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=1400&q=88', badges: ['Family Deal']
  },
  {
    id: 'p12', slug: 'chilled-cola', name: 'Chilled Cola', category: 'drinks', price: 149,
    shortDescription: 'Ice cold soft drink.',
    description: 'A chilled soft drink to complete your meal.',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1400&q=88'
  }
];

export const getProductBySlug = (slug: string) => products.find((product) => product.slug === slug);
export const getProductsByCategory = (category: string) => products.filter((product) => product.category === category);

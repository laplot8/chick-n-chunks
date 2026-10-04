import type { MockOrder } from '@/types';

export const mockOrders: MockOrder[] = [
  {
    id: 'CNC1048', customer: 'Ali Raza', phone: '0300 1234567', type: 'Delivery', payment: 'Cash on Delivery', total: 2350,
    address: 'Satellite Town, Gujranwala', status: 'preparing', createdAt: '12 min ago',
    items: [{ name: 'Mighty Crispy Burger', quantity: 2, price: 749 }, { name: 'Loaded Fries', quantity: 1, price: 499 }, { name: 'Chilled Cola', quantity: 2, price: 149 }]
  },
  {
    id: 'CNC1047', customer: 'Hira Shah', phone: '0321 9876543', type: 'Takeaway', payment: 'EasyPaisa', total: 1499,
    status: 'confirmed', createdAt: '18 min ago', items: [{ name: 'Duo Crave Deal', quantity: 1, price: 1499 }]
  },
  {
    id: 'CNC1046', customer: 'Usman Tariq', phone: '0333 4567890', type: 'Delivery', payment: 'JazzCash', total: 1899,
    address: 'Model Town, Gujranwala', status: 'ready', createdAt: '26 min ago', items: [{ name: 'Signature Chicken Bucket', quantity: 1, price: 1899 }]
  }
];

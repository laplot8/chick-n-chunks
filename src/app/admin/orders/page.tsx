import { mockOrders } from '@/data/orders';
import { AdminOrdersTable } from '@/components/admin/AdminOrdersTable';
export default function AdminOrdersPage() { return <div className="mx-auto max-w-7xl"><p className="text-sm text-zinc-500">Queue management</p><h2 className="mt-1 text-3xl font-black">Orders</h2><AdminOrdersTable orders={mockOrders} /></div>; }

import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';
import { OrderItem } from '@/lib/types';

export default async function AdminDashboard() {
  const supabase = await createClient();

  // Fetch orders with items
  const { data: orders } = await supabase
    .from('orders')
    .select('*, order_items(*, products(name))')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
           <h1 className="text-3xl font-bold">Admin Dashboard</h1>
           <Link href="/" className="text-sm underline">Back to Shop</Link>
        </div>

        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b">
                <th className="p-4 font-semibold text-sm">Order ID</th>
                <th className="p-4 font-semibold text-sm">Customer</th>
                <th className="p-4 font-semibold text-sm">Items</th>
                <th className="p-4 font-semibold text-sm">Total</th>
                <th className="p-4 font-semibold text-sm">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders?.map((order) => (
                <tr key={order.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="p-4 font-mono text-xs">{order.id.slice(0,8)}...</td>
                  <td className="p-4">
                    <div className="font-medium">{order.customer_name}</div>
                    <div className="text-xs text-gray-500">{order.city}</div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">
                    {order.order_items.map((i: OrderItem) => (
                      <div key={i.id}>{i.quantity}x {i.products?.name}</div>
                    ))}
                  </td>
                  <td className="p-4 font-medium">${order.total}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                      order.status === 'COD_PENDING' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
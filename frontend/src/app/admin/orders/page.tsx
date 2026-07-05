'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { orderApi } from '@/services/api.service';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import type { Order, OrderStatus } from '@/types';

const statuses: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrdersPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') router.push('/');
  }, [isAuthenticated, user, router]);

  const { data } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => (await orderApi.getAllOrders()).data,
    enabled: user?.role === 'admin',
  });

  const updateStatus = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => orderApi.updateStatus(id, status),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-orders'] }); toast.success('Status updated'); },
  });

  if (user?.role !== 'admin') return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/admin" className="text-sm text-green-600 hover:underline">← Dashboard</Link>
      <h1 className="mb-8 text-2xl font-bold">Order Management</h1>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left">
            <th className="p-4">Order</th><th className="p-4">Customer</th><th className="p-4">Total</th><th className="p-4">Date</th><th className="p-4">Status</th><th className="p-4">Update</th>
          </tr></thead>
          <tbody>
            {data?.data.map((order: Order) => (
              <tr key={order._id} className="border-b border-gray-50">
                <td className="p-4 font-medium">#{order.orderNumber}</td>
                <td className="p-4">{(order.user as { name?: string })?.name}</td>
                <td className="p-4">{formatPrice(order.total)}</td>
                <td className="p-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="p-4"><Badge>{order.status}</Badge></td>
                <td className="p-4">
                  <select
                    className="rounded-lg border border-gray-200 px-2 py-1 text-sm"
                    value={order.status}
                    onChange={(e) => updateStatus.mutate({ id: order._id, status: e.target.value })}
                  >
                    {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

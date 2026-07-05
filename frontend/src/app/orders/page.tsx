'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { orderApi } from '@/services/api.service';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import type { Order, OrderStatus } from '@/types';

const statusVariant: Record<OrderStatus, 'default' | 'warning' | 'info' | 'success' | 'danger'> = {
  pending: 'warning',
  processing: 'info',
  shipped: 'info',
  delivered: 'success',
  cancelled: 'danger',
};

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated } = useAppSelector((s) => s.auth);

  const { data, isLoading } = useQuery({
    queryKey: ['orders'],
    queryFn: async () => (await orderApi.getUserOrders()).data,
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isAuthenticated) router.push('/login?redirect=/orders');
  }, [isAuthenticated, router]);

  if (!isAuthenticated || isLoading) {
    return <div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" /></div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold">My Orders</h1>

      {!data?.data.length ? (
        <div className="text-center py-16">
          <p className="text-gray-500">No orders yet</p>
          <Link href="/products"><Button className="mt-4">Start Shopping</Button></Link>
        </div>
      ) : (
        <div className="space-y-4">
          {data.data.map((order: Order) => (
            <Link key={order._id} href={`/orders/${order.orderNumber}`}>
              <div className="rounded-xl border border-gray-100 bg-white p-4 transition-shadow hover:shadow-md">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">#{order.orderNumber}</p>
                    <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <p className="text-sm text-gray-600">{order.items.length} items</p>
                  <p className="font-bold">{formatPrice(order.total)}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

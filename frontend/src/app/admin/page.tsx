'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { Users, Package, ShoppingCart, DollarSign, TrendingUp } from 'lucide-react';
import { adminApi } from '@/services/api.service';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import type { Order, OrderStatus } from '@/types';

const statusVariant: Record<OrderStatus, 'default' | 'warning' | 'info' | 'success' | 'danger'> = {
  pending: 'warning', processing: 'info', shipped: 'info', delivered: 'success', cancelled: 'danger',
};

export default function AdminDashboard() {
  const router = useRouter();
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);

  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: async () => (await adminApi.getDashboard()).data.data,
    enabled: isAuthenticated && user?.role === 'admin',
  });

  useEffect(() => {
    if (!isAuthenticated) router.push('/login');
    else if (user?.role !== 'admin') router.push('/');
  }, [isAuthenticated, user, router]);

  if (!user || user.role !== 'admin') return null;

  const statCards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: Users, color: 'text-blue-600 bg-blue-50' },
    { label: 'Total Products', value: stats?.totalProducts || 0, icon: Package, color: 'text-green-600 bg-green-50' },
    { label: 'Total Orders', value: stats?.totalOrders || 0, icon: ShoppingCart, color: 'text-orange-600 bg-orange-50' },
    { label: 'Total Revenue', value: formatPrice(stats?.totalRevenue || 0), icon: DollarSign, color: 'text-purple-600 bg-purple-50' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div className="flex gap-2">
          <Link href="/admin/products"><ButtonLink>Products</ButtonLink></Link>
          <Link href="/admin/orders"><ButtonLink>Orders</ButtonLink></Link>
          <Link href="/admin/users"><ButtonLink>Users</ButtonLink></Link>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 animate-pulse rounded-xl bg-gray-200" />)}
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {statCards.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="flex items-center gap-4 p-6">
                  <div className={`rounded-xl p-3 ${stat.color}`}><stat.icon className="h-6 w-6" /></div>
                  <div>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mt-8">
            <CardHeader><CardTitle className="flex items-center gap-2"><TrendingUp className="h-5 w-5" /> Recent Orders</CardTitle></CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr className="border-b text-left text-gray-500">
                    <th className="pb-3 pr-4">Order</th><th className="pb-3 pr-4">Customer</th><th className="pb-3 pr-4">Total</th><th className="pb-3">Status</th>
                  </tr></thead>
                  <tbody>
                    {stats?.recentOrders?.map((order: Order) => (
                      <tr key={order._id} className="border-b border-gray-50">
                        <td className="py-3 pr-4 font-medium">#{order.orderNumber}</td>
                        <td className="py-3 pr-4">{(order.user as { name?: string })?.name || 'N/A'}</td>
                        <td className="py-3 pr-4">{formatPrice(order.total)}</td>
                        <td className="py-3"><Badge variant={statusVariant[order.status]}>{order.status}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

function ButtonLink({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50">{children}</span>;
}

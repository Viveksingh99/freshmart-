'use client';

import { useParams, useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import Image from 'next/image';
import { orderApi } from '@/services/api.service';
import { Badge } from '@/components/ui/badge';
import { formatPrice } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import type { OrderStatus } from '@/types';

const statusVariant: Record<OrderStatus, 'default' | 'warning' | 'info' | 'success' | 'danger'> = {
  pending: 'warning', processing: 'info', shipped: 'info', delivered: 'success', cancelled: 'danger',
};

export default function OrderDetailPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const router = useRouter();
  const { isAuthenticated } = useAppSelector((s) => s.auth);

  const { data: order, isLoading } = useQuery({
    queryKey: ['order', orderNumber],
    queryFn: async () => (await orderApi.getOrder(orderNumber)).data.data,
    enabled: isAuthenticated,
  });

  if (!isAuthenticated) { router.push('/login'); return null; }
  if (isLoading) return <div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" /></div>;
  if (!order) return <div className="p-8 text-center">Order not found</div>;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Order #{order.orderNumber}</h1>
          <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <Badge variant={statusVariant[order.status as OrderStatus]}>{order.status}</Badge>
      </div>

      <div className="mb-8 rounded-xl border border-gray-100 bg-white p-4">
        <h2 className="mb-4 font-semibold">Order Tracking</h2>
        <div className="flex flex-wrap gap-2">
          {order.statusHistory?.map((s, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <div className={`h-3 w-3 rounded-full ${i === order.statusHistory.length - 1 ? 'bg-green-500' : 'bg-gray-300'}`} />
              <span className="capitalize">{s.status}</span>
              <span className="text-gray-400">{new Date(s.timestamp).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-8 space-y-3">
        {order.items.map((item, i) => (
          <div key={i} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gray-50">
              {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
            </div>
            <div className="flex-1">
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-gray-500">Qty: {item.quantity} × {formatPrice(item.price)}</p>
            </div>
            <p className="font-medium">{formatPrice(item.price * item.quantity)}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <h3 className="mb-2 font-semibold">Delivery Address</h3>
          <p className="text-sm text-gray-600">
            {order.shippingAddress.fullName}<br />
            {order.shippingAddress.addressLine1}<br />
            {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}<br />
            {order.shippingAddress.phone}
          </p>
        </div>
        <div className="rounded-xl border border-gray-100 bg-white p-4">
          <h3 className="mb-2 font-semibold">Payment</h3>
          <p className="text-sm capitalize text-gray-600">Method: {order.paymentMethod.replace('_', ' ')}</p>
          <p className="text-sm capitalize text-gray-600">Status: {order.paymentStatus}</p>
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
            {order.discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(order.discount)}</span></div>}
            <div className="flex justify-between"><span>Delivery</span><span>{formatPrice(order.deliveryCharge)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>{formatPrice(order.tax)}</span></div>
            <div className="flex justify-between border-t pt-1 font-bold"><span>Total</span><span>{formatPrice(order.total)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { cartApi } from '@/services/api.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { formatPrice } from '@/lib/utils';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setItemCount } from '@/store/slices/cartSlice';
import type { Product, CartItem } from '@/types';
import { useState } from 'react';

export default function CartPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((s) => s.auth);
  const queryClient = useQueryClient();
  const [couponCode, setCouponCode] = useState('');

  const { data: cart, isLoading } = useQuery({
    queryKey: ['cart'],
    queryFn: async () => {
      const { data } = await cartApi.get();
      dispatch(setItemCount(data.data.summary.itemCount));
      return data.data;
    },
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isAuthenticated) router.push('/login?redirect=/cart');
  }, [isAuthenticated, router]);

  const updateQuantity = useMutation({
    mutationFn: ({ itemId, quantity }: { itemId: string; quantity: number }) =>
      cartApi.updateQuantity(itemId, quantity),
    onSuccess: (res) => {
      queryClient.setQueryData(['cart'], res.data.data);
      dispatch(setItemCount(res.data.data.summary.itemCount));
    },
  });

  const removeItem = useMutation({
    mutationFn: (itemId: string) => cartApi.removeItem(itemId),
    onSuccess: (res) => {
      queryClient.setQueryData(['cart'], res.data.data);
      dispatch(setItemCount(res.data.data.summary.itemCount));
      toast.success('Item removed');
    },
  });

  const applyCoupon = useMutation({
    mutationFn: () => cartApi.applyCoupon(couponCode),
    onSuccess: (res) => {
      queryClient.setQueryData(['cart'], res.data.data);
      toast.success('Coupon applied');
    },
    onError: (err: unknown) => {
      const message = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      toast.error(message || 'Invalid coupon');
    },
  });

  if (!isAuthenticated || isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
      </div>
    );
  }

  if (!cart?.items.length) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-16 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-gray-300" />
        <h2 className="mt-4 text-xl font-bold">Your cart is empty</h2>
        <p className="mt-2 text-gray-500">Add items to get started</p>
        <Link href="/products">
          <Button className="mt-6">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold">Shopping Cart ({cart.summary.itemCount} items)</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item: CartItem) => {
            const product = item.product as Product;
            return (
              <div key={item._id} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4">
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                  {product.images?.[0] && (
                    <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                  )}
                </div>
                <div className="flex flex-1 flex-col">
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.unit}</p>
                  <p className="mt-1 font-bold">{formatPrice(item.price)}</p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center rounded-lg border border-gray-200">
                      <button
                        className="p-1.5"
                        onClick={() =>
                          updateQuantity.mutate({ itemId: item._id, quantity: item.quantity - 1 })
                        }
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button
                        className="p-1.5"
                        onClick={() =>
                          updateQuantity.mutate({ itemId: item._id, quantity: item.quantity + 1 })
                        }
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem.mutate(item._id)}
                      className="text-red-500 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="h-fit rounded-xl border border-gray-100 bg-white p-6">
          <h2 className="mb-4 font-semibold">Order Summary</h2>

          <div className="mb-4 flex gap-2">
            <Input
              placeholder="Coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
            />
            <Button variant="outline" onClick={() => applyCoupon.mutate()} disabled={!couponCode}>
              Apply
            </Button>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>
              <span>{formatPrice(cart.summary.subtotal)}</span>
            </div>
            {cart.summary.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-{formatPrice(cart.summary.discount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">Delivery</span>
              <span>{cart.summary.deliveryCharge === 0 ? 'FREE' : formatPrice(cart.summary.deliveryCharge)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tax (5%)</span>
              <span>{formatPrice(cart.summary.tax)}</span>
            </div>
            <div className="flex justify-between border-t pt-2 text-base font-bold">
              <span>Total</span>
              <span>{formatPrice(cart.summary.total)}</span>
            </div>
          </div>

          <Button className="mt-6 w-full" size="lg" onClick={() => router.push('/checkout')}>
            Proceed to Checkout
          </Button>
        </div>
      </div>
    </div>
  );
}

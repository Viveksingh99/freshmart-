'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { cartApi, orderApi } from '@/services/api.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatPrice } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import type { Address } from '@/types';

const paymentMethods = [
  { id: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive' },
  { id: 'razorpay', label: 'Razorpay (UPI/Card)', desc: 'Secure online payment' },
  { id: 'upi', label: 'UPI', desc: 'Pay via UPI apps' },
  { id: 'credit_card', label: 'Credit Card', desc: 'Visa, Mastercard, etc.' },
  { id: 'debit_card', label: 'Debit Card', desc: 'All major debit cards' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [selectedAddress, setSelectedAddress] = useState<string>('');
  const [showNewAddress, setShowNewAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: 'Home',
    fullName: '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: true,
  });

  const { data: cart } = useQuery({
    queryKey: ['cart'],
    queryFn: async () => (await cartApi.get()).data.data,
    enabled: isAuthenticated,
  });

  const defaultAddressId = user?.addresses?.length
    ? (user.addresses.find((a) => a.isDefault) || user.addresses[0])._id
    : '';

  useEffect(() => {
    if (!isAuthenticated) router.push('/login?redirect=/checkout');
  }, [isAuthenticated, router]);

  const placeOrder = useMutation({
    mutationFn: () => {
      if (showNewAddress) {
        return orderApi.create({ shippingAddress: newAddress, paymentMethod });
      }
      return orderApi.create({ addressId: selectedAddress || defaultAddressId, paymentMethod });
    },
    onSuccess: (res) => {
      toast.success('Order placed successfully!');
      router.push(`/orders/${res.data.data.orderNumber}`);
    },
    onError: (err: unknown) => {
      const message = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      toast.error(message || 'Failed to place order');
    },
  });

  if (!isAuthenticated || !cart) {
    return <div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" /></div>;
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold">Checkout</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader><CardTitle>Delivery Address</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {user?.addresses?.map((addr: Address) => (
                <label
                  key={addr._id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-4 ${(selectedAddress || defaultAddressId) === addr._id && !showNewAddress ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={(selectedAddress || defaultAddressId) === addr._id && !showNewAddress}
                    onChange={() => { setSelectedAddress(addr._id); setShowNewAddress(false); }}
                  />
                  <div>
                    <p className="font-medium">{addr.label} - {addr.fullName}</p>
                    <p className="text-sm text-gray-600">{addr.addressLine1}, {addr.city}, {addr.state} - {addr.pincode}</p>
                    <p className="text-sm text-gray-500">{addr.phone}</p>
                  </div>
                </label>
              ))}

              <Button variant="outline" onClick={() => setShowNewAddress(!showNewAddress)}>
                {showNewAddress ? 'Use Saved Address' : '+ Add New Address'}
              </Button>

              {showNewAddress && (
                <div className="grid gap-3 sm:grid-cols-2">
                  <Input label="Full Name" value={newAddress.fullName} onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })} />
                  <Input label="Phone" value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} />
                  <Input label="Address Line 1" className="sm:col-span-2" value={newAddress.addressLine1} onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })} />
                  <Input label="City" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} />
                  <Input label="State" value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} />
                  <Input label="Pincode" value={newAddress.pincode} onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })} />
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Payment Method</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {paymentMethods.map((method) => (
                <label
                  key={method.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 ${paymentMethod === method.id ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === method.id}
                    onChange={() => setPaymentMethod(method.id)}
                  />
                  <div>
                    <p className="font-medium">{method.label}</p>
                    <p className="text-sm text-gray-500">{method.desc}</p>
                  </div>
                </label>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="h-fit">
          <CardHeader><CardTitle>Order Summary</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(cart.summary.subtotal)}</span></div>
              {cart.summary.discount > 0 && <div className="flex justify-between text-green-600"><span>Discount</span><span>-{formatPrice(cart.summary.discount)}</span></div>}
              <div className="flex justify-between"><span>Delivery</span><span>{cart.summary.deliveryCharge === 0 ? 'FREE' : formatPrice(cart.summary.deliveryCharge)}</span></div>
              <div className="flex justify-between"><span>Tax</span><span>{formatPrice(cart.summary.tax)}</span></div>
              <div className="flex justify-between border-t pt-2 text-lg font-bold"><span>Total</span><span>{formatPrice(cart.summary.total)}</span></div>
            </div>
            <Button className="mt-6 w-full" size="lg" onClick={() => placeOrder.mutate()} isLoading={placeOrder.isPending}>
              Place Order
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Heart, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { toast } from 'sonner';
import { wishlistApi, cartApi } from '@/services/api.service';
import { Button } from '@/components/ui/button';
import { formatPrice, getEffectivePrice } from '@/lib/utils';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setItemCount } from '@/store/slices/cartSlice';
import type { Product } from '@/types';

export default function WishlistPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAppSelector((s) => s.auth);

  const { data: wishlist, isLoading } = useQuery({
    queryKey: ['wishlist'],
    queryFn: async () => (await wishlistApi.get()).data.data,
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (!isAuthenticated) router.push('/login?redirect=/wishlist');
  }, [isAuthenticated, router]);

  const removeFromWishlist = useMutation({
    mutationFn: (productId: string) => wishlistApi.remove(productId),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['wishlist'] }); toast.success('Removed from wishlist'); },
  });

  const moveToCart = useMutation({
    mutationFn: (productId: string) => wishlistApi.moveToCart(productId),
    onSuccess: (res) => {
      dispatch(setItemCount(res.data.data.summary.itemCount));
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
      toast.success('Moved to cart');
    },
  });

  if (!isAuthenticated || isLoading) {
    return <div className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" /></div>;
  }

  const products = (wishlist?.products || []) as Product[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold">My Wishlist</h1>

      {!products.length ? (
        <div className="py-16 text-center">
          <Heart className="mx-auto h-16 w-16 text-gray-300" />
          <p className="mt-4 text-gray-500">Your wishlist is empty</p>
          <Link href="/products"><Button className="mt-4">Browse Products</Button></Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <div key={product._id} className="flex gap-4 rounded-xl border border-gray-100 bg-white p-4">
              <Link href={`/products/${product.slug}`} className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-gray-50">
                {product.images?.[0] && <Image src={product.images[0]} alt={product.name} fill className="object-cover" />}
              </Link>
              <div className="flex flex-1 flex-col">
                <Link href={`/products/${product.slug}`}><h3 className="font-medium hover:text-green-600">{product.name}</h3></Link>
                <p className="font-bold">{formatPrice(getEffectivePrice(product.price, product.discountPrice))}</p>
                <div className="mt-auto flex gap-2">
                  <Button size="sm" onClick={() => moveToCart.mutate(product._id)}><ShoppingCart className="h-4 w-4" /> Add to Cart</Button>
                  <Button size="sm" variant="outline" onClick={() => removeFromWishlist.mutate(product._id)}>Remove</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Plus, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { Product } from '@/types';
import { formatPrice, getEffectivePrice, getDiscountPercent } from '@/lib/utils';
import { ProductBadge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cartApi, wishlistApi } from '@/services/api.service';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setItemCount } from '@/store/slices/cartSlice';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const dispatch = useAppDispatch();
  const { isAuthenticated } = useAppSelector((s) => s.auth);
  const queryClient = useQueryClient();
  const effectivePrice = getEffectivePrice(product.price, product.discountPrice);
  const discount = getDiscountPercent(product.price, product.discountPrice);

  const addToCart = useMutation({
    mutationFn: () => cartApi.addItem(product._id),
    onSuccess: (res) => {
      dispatch(setItemCount(res.data.data.summary.itemCount));
      toast.success('Added to cart');
    },
    onError: () => toast.error('Please login to add items to cart'),
  });

  const addToWishlist = useMutation({
    mutationFn: () => wishlistApi.add(product._id),
    onSuccess: () => {
      toast.success('Added to wishlist');
      queryClient.invalidateQueries({ queryKey: ['wishlist'] });
    },
    onError: () => toast.error('Please login to add to wishlist'),
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group relative flex flex-col rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
    >
      <Link href={`/products/${product.slug}`} className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-gray-50">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 20vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">No Image</div>
        )}
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.isBestSeller && <ProductBadge type="bestSeller" />}
          {product.isNewArrival && <ProductBadge type="newArrival" />}
          {discount > 0 && <ProductBadge type="discount" value={discount} />}
        </div>
      </Link>

      <div className="flex flex-1 flex-col">
        <p className="mb-0.5 text-xs text-gray-500">{product.brand}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="mb-2 line-clamp-2 text-sm font-medium text-gray-900 hover:text-green-600">
            {product.name}
          </h3>
        </Link>
        <p className="mb-1 text-xs text-gray-400">{product.unit}</p>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <span className="text-base font-bold text-gray-900">{formatPrice(effectivePrice)}</span>
            {discount > 0 && (
              <span className="ml-1.5 text-xs text-gray-400 line-through">
                {formatPrice(product.price)}
              </span>
            )}
          </div>

          <div className="flex gap-1">
            {isAuthenticated && (
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => addToWishlist.mutate()}
              >
                <Heart className="h-4 w-4" />
              </Button>
            )}
            <Button
              size="icon"
              className="h-8 w-8"
              onClick={() => addToCart.mutate()}
              disabled={product.stock === 0}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {product.stock === 0 && (
          <p className="mt-1 text-xs font-medium text-red-500">Out of Stock</p>
        )}
      </div>
    </motion.div>
  );
}

'use client';

import { useParams } from 'next/navigation';
import { useQuery, useMutation } from '@tanstack/react-query';
import Image from 'next/image';
import { useState } from 'react';
import { Star, Minus, Plus, Heart, ShoppingCart, Truck, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { productApi, cartApi, wishlistApi } from '@/services/api.service';
import { ProductCard } from '@/features/products/product-card';
import { ProductGridSkeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { ProductBadge } from '@/components/ui/badge';
import { formatPrice, getEffectivePrice, getDiscountPercent } from '@/lib/utils';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setItemCount } from '@/store/slices/cartSlice';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const { isAuthenticated } = useAppSelector((s) => s.auth);
  const dispatch = useAppDispatch();

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      const { data } = await productApi.getBySlug(slug);
      return data.data;
    },
  });

  const { data: relatedProducts } = useQuery({
    queryKey: ['related', product?._id],
    queryFn: async () => {
      const { data } = await productApi.getRelated(product!._id);
      return data.data;
    },
    enabled: !!product?._id,
  });

  const addToCart = useMutation({
    mutationFn: () => cartApi.addItem(product!._id, quantity),
    onSuccess: (res) => {
      dispatch(setItemCount(res.data.data.summary.itemCount));
      toast.success('Added to cart');
    },
    onError: () => toast.error('Please login to add to cart'),
  });

  const addToWishlist = useMutation({
    mutationFn: () => wishlistApi.add(product!._id),
    onSuccess: () => toast.success('Added to wishlist'),
    onError: () => toast.error('Please login to add to wishlist'),
  });

  if (isLoading) return <div className="mx-auto max-w-7xl p-8"><ProductGridSkeleton count={1} /></div>;
  if (!product) return <div className="p-8 text-center">Product not found</div>;

  const effectivePrice = getEffectivePrice(product.price, product.discountPrice);
  const discount = getDiscountPercent(product.price, product.discountPrice);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div
            className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-gray-50"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
          >
            {product.images[selectedImage] && (
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className={`object-cover transition-transform duration-300 ${zoom ? 'scale-150' : 'scale-100'}`}
                priority
              />
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 ${selectedImage === i ? 'border-green-500' : 'border-gray-200'}`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="mb-2 flex gap-2">
            {product.isBestSeller && <ProductBadge type="bestSeller" />}
            {product.isNewArrival && <ProductBadge type="newArrival" />}
            {discount > 0 && <ProductBadge type="discount" value={discount} />}
          </div>

          <p className="text-sm text-gray-500">{product.brand}</p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900 md:text-3xl">{product.name}</h1>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${i < Math.round(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              {product.rating} ({product.reviewCount} reviews)
            </span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-gray-900">{formatPrice(effectivePrice)}</span>
            {discount > 0 && (
              <span className="text-lg text-gray-400 line-through">{formatPrice(product.price)}</span>
            )}
            <span className="text-sm text-gray-500">/ {product.unit}</span>
          </div>

          <p className="mt-4 text-gray-600">{product.description}</p>

          <div className="mt-4 flex items-center gap-4 text-sm text-gray-600">
            <span className={product.stock > 0 ? 'text-green-600' : 'text-red-500'}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-lg border border-gray-200">
              <button
                className="p-2 hover:bg-gray-50"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-12 text-center font-medium">{quantity}</span>
              <button
                className="p-2 hover:bg-gray-50"
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <Button
              size="lg"
              className="flex-1"
              onClick={() => addToCart.mutate()}
              disabled={product.stock === 0}
            >
              <ShoppingCart className="h-5 w-5" />
              Add to Cart
            </Button>

            {isAuthenticated && (
              <Button variant="outline" size="lg" onClick={() => addToWishlist.mutate()}>
                <Heart className="h-5 w-5" />
              </Button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl bg-gray-50 p-4">
            <div className="flex items-center gap-2 text-sm">
              <Truck className="h-5 w-5 text-green-600" />
              Free delivery above ₹500
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="h-5 w-5 text-green-600" />
              100% quality guarantee
            </div>
          </div>
        </div>
      </div>

      {product.reviews && product.reviews.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-6 text-xl font-bold">Customer Reviews</h2>
          <div className="space-y-4">
            {product.reviews.map((review) => (
              <div key={review._id} className="rounded-xl border border-gray-100 p-4">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{review.userName}</span>
                  <div className="flex">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="mt-2 text-sm text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {relatedProducts && relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-6 text-xl font-bold">Related Products</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {relatedProducts.map((p, i) => (
              <ProductCard key={p._id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

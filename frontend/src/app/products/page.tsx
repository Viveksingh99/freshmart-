'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { useState, Suspense } from 'react';
import { productApi, categoryApi } from '@/services/api.service';
import { ProductCard } from '@/features/products/product-card';
import { SearchBar } from '@/features/search/search-bar';
import { ProductGridSkeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';

function ProductsContent() {
  const searchParams = useSearchParams();
  const [page, setPage] = useState(1);

  const filters = {
    category: searchParams.get('category') || undefined,
    search: searchParams.get('search') || undefined,
    brand: searchParams.get('brand') || undefined,
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    rating: searchParams.get('rating') ? Number(searchParams.get('rating')) : undefined,
    inStock: searchParams.get('inStock') === 'true' || undefined,
    isBestSeller: searchParams.get('isBestSeller') === 'true' || undefined,
    isNewArrival: searchParams.get('isNewArrival') === 'true' || undefined,
    sort: searchParams.get('sort') || undefined,
    page,
    limit: 20,
  };

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await categoryApi.getAll();
      return data.data;
    },
  });

  const { data, isLoading, isFetching } = useQuery({
    queryKey: ['products', filters],
    queryFn: async () => {
      const { data } = await productApi.list(filters);
      return data;
    },
  });

  const selectedCategory = categories?.find((c) => c._id === filters.category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {selectedCategory ? selectedCategory.name : filters.search ? `Results for "${filters.search}"` : 'All Products'}
        </h1>
        {selectedCategory && (
          <div className="mt-4 max-w-xl">
            <SearchBar
              categoryId={selectedCategory._id}
              placeholder={`Search in ${selectedCategory.name}...`}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="w-full shrink-0 lg:w-64">
          <div className="sticky top-24 space-y-6 rounded-xl border border-gray-100 bg-white p-4">
            <div>
              <h3 className="mb-3 font-semibold">Categories</h3>
              <div className="space-y-1">
                <Link
                  href="/products"
                  className={`block rounded-lg px-3 py-2 text-sm ${!filters.category ? 'bg-green-50 text-green-700' : 'hover:bg-gray-50'}`}
                >
                  All
                </Link>
                {categories?.map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/products?category=${cat._id}`}
                    className={`block rounded-lg px-3 py-2 text-sm ${filters.category === cat._id ? 'bg-green-50 text-green-700' : 'hover:bg-gray-50'}`}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-semibold">Sort By</h3>
              <select
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                value={filters.sort || ''}
                onChange={(e) => {
                  const params = new URLSearchParams(searchParams.toString());
                  if (e.target.value) params.set('sort', e.target.value);
                  else params.delete('sort');
                  window.location.href = `/products?${params.toString()}`;
                }}
              >
                <option value="">Default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="name">Name</option>
              </select>
            </div>

            <div>
              <h3 className="mb-3 font-semibold">Filters</h3>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={!!filters.inStock}
                  onChange={(e) => {
                    const params = new URLSearchParams(searchParams.toString());
                    if (e.target.checked) params.set('inStock', 'true');
                    else params.delete('inStock');
                    window.location.href = `/products?${params.toString()}`;
                  }}
                />
                In Stock Only
              </label>
            </div>
          </div>
        </aside>

        <div className="flex-1">
          {isLoading ? (
            <ProductGridSkeleton />
          ) : (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4">
                {data?.data.map((product, i) => (
                  <ProductCard key={product._id} product={product} index={i} />
                ))}
              </div>

              {data?.data.length === 0 && (
                <div className="py-16 text-center">
                  <p className="text-gray-500">No products found</p>
                </div>
              )}

              {data?.pagination && data.pagination.totalPages > 1 && (
                <div className="mt-8 flex justify-center gap-2">
                  <Button
                    variant="outline"
                    disabled={!data.pagination.hasPrev}
                    onClick={() => setPage((p) => p - 1)}
                  >
                    Previous
                  </Button>
                  <span className="flex items-center px-4 text-sm text-gray-600">
                    Page {data.pagination.page} of {data.pagination.totalPages}
                  </span>
                  <Button
                    variant="outline"
                    disabled={!data.pagination.hasNext || isFetching}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<ProductGridSkeleton />}>
      <ProductsContent />
    </Suspense>
  );
}

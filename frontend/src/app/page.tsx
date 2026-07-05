'use client';

import { useQuery } from '@tanstack/react-query';
import { categoryApi, productApi } from '@/services/api.service';
import { HeroBanner, PromoBanner } from '@/features/home/hero-banner';
import { CategoryGrid, ProductSection } from '@/features/products/category-grid';
import { ProductGridSkeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  const { data: categories, isLoading: categoriesLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const { data } = await categoryApi.getAll();
      return data.data;
    },
  });

  const { data: sections, isLoading: sectionsLoading } = useQuery({
    queryKey: ['home-sections'],
    queryFn: async () => {
      const { data } = await productApi.getHomeSections();
      return data.data;
    },
  });

  return (
    <div>
      <HeroBanner />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <section className="py-8">
          <h2 className="mb-6 text-xl font-bold text-gray-900 md:text-2xl">Shop by Category</h2>
          {categoriesLoading ? (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-9">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-xl bg-gray-200" />
              ))}
            </div>
          ) : (
            <CategoryGrid categories={categories || []} />
          )}
        </section>

        <PromoBanner />

        {sectionsLoading ? (
          <ProductGridSkeleton />
        ) : (
          <>
            <ProductSection
              title="Best Sellers"
              products={sections?.bestSellers || []}
              viewAllHref="/products?isBestSeller=true"
            />
            <ProductSection
              title="New Arrivals"
              products={sections?.newArrivals || []}
              viewAllHref="/products?isNewArrival=true"
            />
            <ProductSection
              title="Trending Now"
              products={sections?.trending || []}
              viewAllHref="/products?sort=rating"
            />
            <ProductSection
              title="Discount Offers"
              products={sections?.discounted || []}
              viewAllHref="/products?sort=price_asc"
            />
          </>
        )}
      </div>
    </div>
  );
}

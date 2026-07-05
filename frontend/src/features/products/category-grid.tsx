'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Category, Product } from '@/types';
import { ProductCard } from './product-card';

interface CategoryGridProps {
  categories: Category[];
}

const categoryIcons: Record<string, string> = {
  fruits: '🍎',
  vegetables: '🥬',
  dairy: '🥛',
  snacks: '🍿',
  beverages: '🥤',
  'personal-care': '🧴',
  household: '🏠',
  bakery: '🍞',
  'frozen-foods': '🧊',
};

export function CategoryGrid({ categories }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-9">
      {categories.map((category, index) => (
        <motion.div
          key={category._id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: index * 0.05 }}
        >
          <Link
            href={`/products?category=${category._id}`}
            className="flex flex-col items-center gap-2 rounded-xl border border-gray-100 bg-white p-3 text-center transition-all hover:border-green-200 hover:shadow-md"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-50 text-2xl">
              {category.image ? (
                <Image
                  src={category.image}
                  alt={category.name}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
              ) : (
                categoryIcons[category.slug] || '🛒'
              )}
            </div>
            <span className="text-xs font-medium text-gray-700">{category.name}</span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

export function ProductSection({
  title,
  products,
  viewAllHref,
}: {
  title: string;
  products: Product[];
  viewAllHref?: string;
}) {
  if (!products?.length) return null;

  return (
    <section className="py-8">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 md:text-2xl">{title}</h2>
        {viewAllHref && (
          <Link href={viewAllHref} className="text-sm font-medium text-green-600 hover:underline">
            View All →
          </Link>
        )}
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {products.map((product, i) => (
          <ProductCard key={product._id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}

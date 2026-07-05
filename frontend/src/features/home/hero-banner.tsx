'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const banners = [
  {
    title: 'Fresh Vegetables',
    subtitle: 'Up to 40% OFF on seasonal produce',
    cta: 'Shop Now',
    href: '/products?search=vegetables',
    gradient: 'from-green-600 to-emerald-500',
  },
  {
    title: 'Daily Essentials',
    subtitle: 'Free delivery on orders above ₹500',
    cta: 'Order Now',
    href: '/products',
    gradient: 'from-orange-500 to-amber-500',
  },
  {
    title: 'Snacks & Beverages',
    subtitle: 'Buy 2 Get 1 Free on select items',
    cta: 'Explore',
    href: '/products?search=snacks',
    gradient: 'from-blue-600 to-indigo-500',
  },
];

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gray-50 py-4">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {banners.map((banner, index) => (
            <motion.div
              key={banner.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.15 }}
              className={`relative overflow-hidden rounded-2xl bg-gradient-to-r ${banner.gradient} p-6 text-white md:p-8`}
            >
              <div className="relative z-10">
                <h2 className="mb-1 text-xl font-bold md:text-2xl">{banner.title}</h2>
                <p className="mb-4 text-sm opacity-90 md:text-base">{banner.subtitle}</p>
                <Link href={banner.href}>
                  <Button variant="secondary" size="sm" className="bg-white/20 text-white hover:bg-white/30">
                    {banner.cta}
                  </Button>
                </Link>
              </div>
              <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-white/10" />
              <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-white/5" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PromoBanner() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="my-8 overflow-hidden rounded-2xl bg-gradient-to-r from-green-700 to-green-500 p-8 text-white"
    >
      <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h3 className="text-2xl font-bold">First Order Special!</h3>
          <p className="mt-1 opacity-90">Use code FRESH10 for 10% off on your first order above ₹200</p>
        </div>
        <Link href="/products">
          <Button className="bg-white text-green-700 hover:bg-gray-100">Start Shopping</Button>
        </Link>
      </div>
    </motion.div>
  );
}

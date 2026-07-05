import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers/providers';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'FreshMart - Online Grocery Shopping',
    template: '%s | FreshMart',
  },
  description:
    'Shop fresh groceries online. Fruits, vegetables, dairy, snacks and more delivered to your doorstep.',
  keywords: ['grocery', 'online shopping', 'fresh food', 'delivery', 'FreshMart'],
  openGraph: {
    title: 'FreshMart - Online Grocery Shopping',
    description: 'Fresh groceries delivered to your doorstep',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}

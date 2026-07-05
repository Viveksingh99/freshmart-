import Link from 'next/link';
import { Share2, Globe, MessageCircle, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-green-600">
                <span className="text-lg font-bold text-white">F</span>
              </div>
              <span className="text-xl font-bold text-green-700">
                Fresh<span className="text-gray-800">Mart</span>
              </span>
            </div>
            <p className="text-sm text-gray-600">
              Your trusted online grocery store. Fresh products delivered to your doorstep.
            </p>
            <div className="mt-4 flex gap-3">
              {[Share2, Globe, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="rounded-lg bg-white p-2 text-gray-500 shadow-sm hover:text-green-600"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-gray-900">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {['Products', 'Categories', 'Best Sellers', 'New Arrivals'].map((item) => (
                <li key={item}>
                  <Link href={`/products`} className="hover:text-green-600">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-gray-900">Customer Service</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              {['My Account', 'Order Tracking', 'Returns', 'FAQ'].map((item) => (
                <li key={item}>
                  <Link href="/profile" className="hover:text-green-600">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold text-gray-900">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-green-600" />
                1800-123-4567
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-green-600" />
                support@freshmart.com
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} FreshMart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

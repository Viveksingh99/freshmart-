'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Clock, X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { productApi } from '@/services/api.service';
import { getRecentSearches, addRecentSearch } from '@/lib/utils';
import type { Product } from '@/types';

interface SearchBarProps {
  categoryId?: string;
  placeholder?: string;
}

export function SearchBar({ categoryId, placeholder = 'Search for products, brands...' }: SearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>(() =>
    typeof window !== 'undefined' ? getRecentSearches() : [],
  );
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = setTimeout(() => setDebouncedQuery(value), 300);
    setIsOpen(true);
  };

  const { data: suggestions = [] } = useQuery({
    queryKey: ['search', debouncedQuery, categoryId],
    queryFn: async () => {
      if (debouncedQuery.length < 2) return [];
      const { data } = await productApi.search(debouncedQuery, categoryId);
      return data.data;
    },
    enabled: debouncedQuery.length >= 2,
  });

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    addRecentSearch(searchQuery);
    setRecentSearches(getRecentSearches());
    setIsOpen(false);
    const params = new URLSearchParams({ search: searchQuery });
    if (categoryId) params.set('category', categoryId);
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch(query)}
          placeholder={placeholder}
          className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm focus:border-green-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('');
              setDebouncedQuery('');
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && (query.length >= 2 || recentSearches.length > 0) && (
        <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-96 overflow-auto rounded-xl border border-gray-100 bg-white shadow-lg">
          {query.length < 2 && recentSearches.length > 0 && (
            <div className="p-2">
              <p className="px-3 py-1 text-xs font-medium text-gray-500">Recent Searches</p>
              {recentSearches.map((search) => (
                <button
                  key={search}
                  onClick={() => handleSearch(search)}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-gray-50"
                >
                  <Clock className="h-4 w-4 text-gray-400" />
                  {search}
                </button>
              ))}
            </div>
          )}

          {suggestions.length > 0 && (
            <div className="p-2">
              {suggestions.map((product: Product) => (
                <button
                  key={product._id}
                  onClick={() => router.push(`/products/${product.slug}`)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left hover:bg-gray-50"
                >
                  {product.images[0] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={product.images[0]} alt="" className="h-10 w-10 rounded-lg object-cover" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.brand}</p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {query.length >= 2 && suggestions.length === 0 && debouncedQuery === query && (
            <p className="p-4 text-center text-sm text-gray-500">No products found</p>
          )}
        </div>
      )}
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { productApi, categoryApi } from '@/services/api.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatPrice, getEffectivePrice } from '@/lib/utils';
import { useAppSelector } from '@/store/hooks';
import type { Product } from '@/types';

export default function AdminProductsPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', brand: '', price: '', stock: '', unit: 'piece', category: '' });

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') router.push('/');
  }, [isAuthenticated, user, router]);

  const { data: products } = useQuery({
    queryKey: ['admin-products'],
    queryFn: async () => (await productApi.list({ limit: 50 })).data,
    enabled: user?.role === 'admin',
  });

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: async () => (await categoryApi.getAll()).data.data,
    enabled: user?.role === 'admin',
  });

  const createProduct = useMutation({
    mutationFn: () => {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      return productApi.create(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-products'] });
      setShowForm(false);
      toast.success('Product created');
    },
    onError: (err: unknown) => {
      const message = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      toast.error(message || 'Failed to create product');
    },
  });

  const deleteProduct = useMutation({
    mutationFn: (id: string) => productApi.delete(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-products'] }); toast.success('Product deleted'); },
  });

  if (user?.role !== 'admin') return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between">
        <div><Link href="/admin" className="text-sm text-green-600 hover:underline">← Dashboard</Link><h1 className="text-2xl font-bold">Product Management</h1></div>
        <Button onClick={() => setShowForm(!showForm)}>{showForm ? 'Cancel' : 'Add Product'}</Button>
      </div>

      {showForm && (
        <Card className="mb-8">
          <CardHeader><CardTitle>Add New Product</CardTitle></CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <Input label="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
              <Input label="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              <Input label="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
              <Input label="Unit" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} />
              <div>
                <label className="mb-1.5 block text-sm font-medium">Category</label>
                <select className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option value="">Select category</option>
                  {categories?.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
                </select>
              </div>
              <Input label="Description" className="sm:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </div>
            <Button className="mt-4" onClick={() => createProduct.mutate()} isLoading={createProduct.isPending}>Create Product</Button>
          </CardContent>
        </Card>
      )}

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left">
            <th className="p-4">Product</th><th className="p-4">Brand</th><th className="p-4">Price</th><th className="p-4">Stock</th><th className="p-4">Actions</th>
          </tr></thead>
          <tbody>
            {products?.data.map((product: Product) => (
              <tr key={product._id} className="border-b border-gray-50">
                <td className="p-4 font-medium">{product.name}</td>
                <td className="p-4">{product.brand}</td>
                <td className="p-4">{formatPrice(getEffectivePrice(product.price, product.discountPrice))}</td>
                <td className="p-4">{product.stock}</td>
                <td className="p-4">
                  <Button variant="destructive" size="sm" onClick={() => deleteProduct.mutate(product._id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

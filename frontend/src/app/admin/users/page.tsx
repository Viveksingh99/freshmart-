'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { userApi } from '@/services/api.service';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAppSelector } from '@/store/hooks';

export default function AdminUsersPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') router.push('/');
  }, [isAuthenticated, user, router]);

  const { data } = useQuery({
    queryKey: ['admin-users'],
    queryFn: async () => (await userApi.getAllUsers()).data,
    enabled: user?.role === 'admin',
  });

  const blockUser = useMutation({
    mutationFn: ({ id, block }: { id: string; block: boolean }) => userApi.blockUser(id, block),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-users'] }); toast.success('User updated'); },
  });

  if (user?.role !== 'admin') return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link href="/admin" className="text-sm text-green-600 hover:underline">← Dashboard</Link>
      <h1 className="mb-8 text-2xl font-bold">User Management</h1>

      <div className="overflow-x-auto rounded-xl border border-gray-100 bg-white">
        <table className="w-full text-sm">
          <thead><tr className="border-b bg-gray-50 text-left">
            <th className="p-4">Name</th><th className="p-4">Email</th><th className="p-4">Role</th><th className="p-4">Status</th><th className="p-4">Actions</th>
          </tr></thead>
          <tbody>
            {data?.data.map((u: { _id: string; name: string; email: string; role: string; isBlocked: boolean }) => (
              <tr key={u._id} className="border-b border-gray-50">
                <td className="p-4 font-medium">{u.name}</td>
                <td className="p-4">{u.email}</td>
                <td className="p-4"><Badge variant={u.role === 'admin' ? 'info' : 'default'}>{u.role}</Badge></td>
                <td className="p-4"><Badge variant={u.isBlocked ? 'danger' : 'success'}>{u.isBlocked ? 'Blocked' : 'Active'}</Badge></td>
                <td className="p-4">
                  {u.role !== 'admin' && (
                    <Button
                      variant={u.isBlocked ? 'default' : 'destructive'}
                      size="sm"
                      onClick={() => blockUser.mutate({ id: u._id, block: !u.isBlocked })}
                    >
                      {u.isBlocked ? 'Unblock' : 'Block'}
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

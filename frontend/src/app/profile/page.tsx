'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { userApi, authApi } from '@/services/api.service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setUser } from '@/store/slices/authSlice';
import type { Address } from '@/types';

export default function ProfilePage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((s) => s.auth);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    label: 'Home', fullName: '', phone: '', addressLine1: '', city: '', state: '', pincode: '', isDefault: false,
  });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  useEffect(() => {
    if (!isAuthenticated) router.push('/login?redirect=/profile');
    if (user) { setName(user.name); setPhone(user.phone || ''); }
  }, [isAuthenticated, user, router]);

  const updateProfile = useMutation({
    mutationFn: () => {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('phone', phone);
      return userApi.updateProfile(formData);
    },
    onSuccess: async () => {
      const { data } = await authApi.getMe();
      dispatch(setUser(data.data));
      toast.success('Profile updated');
    },
  });

  const addAddress = useMutation({
    mutationFn: () => userApi.addAddress(newAddress),
    onSuccess: async () => {
      const { data } = await authApi.getMe();
      dispatch(setUser(data.data));
      setShowAddressForm(false);
      toast.success('Address added');
    },
  });

  const deleteAddress = useMutation({
    mutationFn: (id: string) => userApi.deleteAddress(id),
    onSuccess: async () => {
      const { data } = await authApi.getMe();
      dispatch(setUser(data.data));
      toast.success('Address deleted');
    },
  });

  const changePassword = useMutation({
    mutationFn: () => authApi.changePassword(passwordForm.currentPassword, passwordForm.newPassword),
    onSuccess: () => {
      toast.success('Password changed');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    },
    onError: (err: unknown) => {
      const message = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      toast.error(message || 'Failed to change password');
    },
  });

  if (!isAuthenticated || !user) return null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-2xl font-bold">My Profile</h1>

      <div className="space-y-6">
        <Card>
          <CardHeader><CardTitle>Personal Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Input label="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" value={user.email} disabled />
            <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Button onClick={() => updateProfile.mutate()} isLoading={updateProfile.isPending}>Save Changes</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Saved Addresses</CardTitle>
            <Button variant="outline" size="sm" onClick={() => setShowAddressForm(!showAddressForm)}>Add Address</Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {showAddressForm && (
              <div className="grid gap-3 rounded-lg border border-gray-200 p-4 sm:grid-cols-2">
                <Input label="Label" value={newAddress.label} onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })} />
                <Input label="Full Name" value={newAddress.fullName} onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })} />
                <Input label="Phone" value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} />
                <Input label="Address" className="sm:col-span-2" value={newAddress.addressLine1} onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })} />
                <Input label="City" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} />
                <Input label="State" value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} />
                <Input label="Pincode" value={newAddress.pincode} onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })} />
                <Button onClick={() => addAddress.mutate()} className="sm:col-span-2">Save Address</Button>
              </div>
            )}
            {user.addresses?.map((addr: Address) => (
              <div key={addr._id} className="flex items-start justify-between rounded-lg border border-gray-100 p-4">
                <div>
                  <p className="font-medium">{addr.label} {addr.isDefault && <span className="text-xs text-green-600">(Default)</span>}</p>
                  <p className="text-sm text-gray-600">{addr.fullName}, {addr.addressLine1}, {addr.city} - {addr.pincode}</p>
                </div>
                <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteAddress.mutate(addr._id)}>Delete</Button>
              </div>
            ))}
            {!user.addresses?.length && !showAddressForm && <p className="text-sm text-gray-500">No addresses saved</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Change Password</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <Input label="Current Password" type="password" value={passwordForm.currentPassword} onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })} />
            <Input label="New Password" type="password" value={passwordForm.newPassword} onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })} />
            <Button onClick={() => changePassword.mutate()} isLoading={changePassword.isPending}>Update Password</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

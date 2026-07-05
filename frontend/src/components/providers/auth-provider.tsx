'use client';

import { useEffect } from 'react';
import Cookies from 'js-cookie';
import { authApi } from '@/services/api.service';
import { useAppDispatch } from '@/store/hooks';
import { setUser, setLoading, logout as logoutAction } from '@/store/slices/authSlice';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const initAuth = async () => {
      const token = Cookies.get('accessToken');
      if (!token) {
        dispatch(setLoading(false));
        return;
      }

      try {
        const { data } = await authApi.getMe();
        dispatch(setUser(data.data));
      } catch {
        Cookies.remove('accessToken');
        Cookies.remove('refreshToken');
        dispatch(logoutAction());
      }
    };

    initAuth();
  }, [dispatch]);

  return <>{children}</>;
}

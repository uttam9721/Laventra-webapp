import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api';
import {
  getAccessToken,
  setTokens,
  clearTokens,
} from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const queryClient = useQueryClient();
  const [accessToken, setAccessToken] = useState(() => getAccessToken());

  const isAuthenticated = Boolean(accessToken);

  useEffect(() => {
    const handleCleared = () => {
      setAccessToken(null);
      queryClient.clear();
    };
    window.addEventListener('laventra:auth-cleared', handleCleared);
    return () => window.removeEventListener('laventra:auth-cleared', handleCleared);
  }, [queryClient]);

  const sendOtp = useCallback(async (phone, dialCode = '+91') => {
    return authApi.sendOtp(phone, dialCode);
  }, []);

  const verifyOtp = useCallback(
    async (phone, otp, dialCode = '+91') => {
      const res = await authApi.verifyOtp(phone, otp, dialCode);
      const d = res?.data || res || {};
      const token =
        res?.accessToken ||
        res?.token ||
        res?.jwt ||
        res?.tokens?.accessToken ||
        d?.accessToken ||
        d?.token ||
        d?.jwt ||
        d?.tokens?.accessToken ||
        d?.session?.accessToken;
      const refresh =
        res?.refreshToken ||
        res?.tokens?.refreshToken ||
        d?.refreshToken ||
        d?.tokens?.refreshToken ||
        d?.session?.refreshToken;

      if (!token) {
        throw new Error('Authentication token missing in server response.');
      }

      setTokens(token, refresh);
      setAccessToken(token);

      const userObj = d?.user || res?.user || {};
      const profileObj = d?.profile || res?.profile || {};
      const normalizedUser = {
        ...userObj,
        ...profileObj,
        name:
          profileObj?.name ||
          profileObj?.fullName ||
          userObj?.name ||
          userObj?.fullName ||
          userObj?.phone ||
          phone ||
          'Member',
        phone: userObj?.phone || profileObj?.phone || phone || '',
        plan: d?.subscription?.tier || userObj?.plan || profileObj?.plan || 'Free',
      };
      queryClient.setQueryData(['user'], normalizedUser);
      queryClient.invalidateQueries();
      return res;
    },
    [queryClient]
  );

  const logout = useCallback(async () => {
    try {
      if (getAccessToken()) {
        await authApi.logout();
      }
    } catch {
      // Ignore network errors during logout
    } finally {
      clearTokens();
      setAccessToken(null);
      queryClient.clear();
    }
  }, [queryClient]);

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        isAuthenticated,
        sendOtp,
        verifyOtp,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

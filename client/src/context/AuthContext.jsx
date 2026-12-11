import { createContext, useContext, useState, useCallback } from 'react';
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

  const sendOtp = useCallback(async (phone, dialCode = '+91') => {
    return authApi.sendOtp(phone, dialCode);
  }, []);

  const verifyOtp = useCallback(
    async (phone, otp, dialCode = '+91') => {
      const res = await authApi.verifyOtp(phone, otp, dialCode);
      const token =
        res?.accessToken ||
        res?.token ||
        res?.tokens?.accessToken ||
        res?.data?.accessToken ||
        res?.data?.token ||
        res?.data?.tokens?.accessToken;
      const refresh =
        res?.refreshToken ||
        res?.tokens?.refreshToken ||
        res?.data?.refreshToken ||
        res?.data?.tokens?.refreshToken;
      if (token) {
        setTokens(token, refresh);
        setAccessToken(token);
      }
      const initialUser =
        res?.profile ||
        res?.user ||
        res?.data?.profile ||
        res?.data?.user ||
        null;
      if (initialUser) {
        queryClient.setQueryData(['user'], initialUser);
      }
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

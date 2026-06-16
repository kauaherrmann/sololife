import { createContext, PropsWithChildren, useCallback, useEffect, useMemo, useState } from 'react';
import { api, setAuthorizationHeader } from '@/services/api/client';
import { clearSession, loadSession, saveSession } from '../services/tokenStorage';
import { loginRepository, refreshTokenRepository, registerRepository } from '../repositories/authRepository';
import type { AuthContextValue, AuthSession, LoginRequest, RegisterRequest } from '../types';

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      const stored = await loadSession();
      if (!mounted) {
        return;
      }

      setSession(stored);
      setAuthorizationHeader(stored?.accessToken ?? null);
      setIsLoading(false);
    }

    bootstrap();

    return () => {
      mounted = false;
    };
  }, []);

  const applySession = useCallback(async (nextSession: AuthSession | null) => {
    setSession(nextSession);
    setAuthorizationHeader(nextSession?.accessToken ?? null);

    if (nextSession) {
      await saveSession(nextSession);
      return;
    }

    await clearSession();
  }, []);

  const login = useCallback(
    async (payload: LoginRequest) => {
      const auth = await loginRepository(payload);
      await applySession(auth);
    },
    [applySession]
  );

  const register = useCallback(
    async (payload: RegisterRequest) => {
      const auth = await registerRepository(payload);
      await applySession(auth);
    },
    [applySession]
  );

  const logout = useCallback(async () => {
    await applySession(null);
  }, [applySession]);

  const refresh = useCallback(async (): Promise<string | null> => {
    if (!session?.refreshToken) {
      return null;
    }

    try {
      const nextSession = await refreshTokenRepository(session.refreshToken);
      await applySession(nextSession);
      return nextSession.accessToken;
    } catch {
      await applySession(null);
      return null;
    }
  }, [applySession, session]);

  useEffect(() => {
    const interceptorId = api.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        if (!originalRequest || originalRequest._retry) {
          return Promise.reject(error);
        }

        const status = error.response?.status;
        const url: string = originalRequest.url ?? '';

        if (status !== 401 || url.includes('/auth/login') || url.includes('/auth/register') || url.includes('/auth/refresh')) {
          return Promise.reject(error);
        }

        originalRequest._retry = true;

        const newToken = await refresh();
        if (!newToken) {
          return Promise.reject(error);
        }

        originalRequest.headers = {
          ...originalRequest.headers,
          Authorization: `Bearer ${newToken}`,
        };

        return api(originalRequest);
      }
    );

    return () => {
      api.interceptors.response.eject(interceptorId);
    };
  }, [refresh]);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: Boolean(session?.accessToken),
      isLoading,
      login,
      register,
      logout,
      refresh,
    }),
    [isLoading, login, logout, refresh, register, session?.accessToken]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

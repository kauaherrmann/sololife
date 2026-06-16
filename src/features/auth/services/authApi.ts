import { api } from '@/services/api/client';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

export async function loginApi(payload: LoginRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', payload);
  return data;
}

export async function registerApi(payload: RegisterRequest): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', payload);
  return data;
}

export async function refreshTokenApi(refreshToken: string): Promise<AuthResponse> {
  const payload: RefreshTokenRequest = { refreshToken };
  const { data } = await api.post<AuthResponse>('/auth/refresh', payload);
  return data;
}

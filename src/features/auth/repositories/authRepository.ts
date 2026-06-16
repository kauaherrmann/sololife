import {
  loginApi,
  refreshTokenApi,
  registerApi,
  type AuthResponse,
  type LoginRequest,
  type RegisterRequest,
} from '../services/authApi';

export async function loginRepository(payload: LoginRequest): Promise<AuthResponse> {
  return loginApi(payload);
}

export async function registerRepository(payload: RegisterRequest): Promise<AuthResponse> {
  return registerApi(payload);
}

export async function refreshTokenRepository(refreshToken: string): Promise<AuthResponse> {
  return refreshTokenApi(refreshToken);
}

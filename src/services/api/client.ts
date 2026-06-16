import axios from 'axios';
import { env } from '../../config/env';

export const api = axios.create({
  baseURL: env.apiUrl,
  timeout: 10000,
});

export function setAuthorizationHeader(token: string | null) {
  if (!token) {
    delete api.defaults.headers.common.Authorization;
    return;
  }

  api.defaults.headers.common.Authorization = `Bearer ${token}`;
}

declare module 'axios' {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}
import type { InternalAxiosRequestConfig } from 'axios'

import { getStoredAccessToken } from '@/features/auth/authStorage'

export function authInterceptor(config: InternalAxiosRequestConfig): InternalAxiosRequestConfig {
  const token = getStoredAccessToken()

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
}

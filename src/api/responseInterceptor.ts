import axios, { type AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'

import {
  clearStoredAuthSession,
  getStoredAuthSession,
  getStoredRefreshToken,
  setStoredAuthSession,
} from '@/features/auth/authStorage'
import type { AuthSession, RefreshTokenResponse } from '@/features/auth/types'

type RetriableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean
}

function createSession(response: RefreshTokenResponse): AuthSession {
  const accessToken = response.accessToken ?? response.token
  const refreshToken = response.refreshToken

  if (!accessToken || !refreshToken) {
    throw new Error('Refresh response is missing tokens.')
  }

  return {
    user: response.user ?? null,
    accessToken,
    refreshToken,
  }
}

async function refreshAuthSession(refreshToken: string): Promise<AuthSession> {
  const { data } = await axios.post<RefreshTokenResponse>(
    '/auth/refresh',
    { refreshToken },
    {
      baseURL: import.meta.env.VITE_AUTH_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    },
  )

  return createSession(data)
}

export function responseSuccessInterceptor(response: AxiosResponse): AxiosResponse {
  return response
}

function forceLogout() {
  clearStoredAuthSession()

  if (window.location.pathname !== '/login') {
    window.location.assign('/login')
  }
}

export async function responseErrorInterceptor(error: AxiosError): Promise<AxiosResponse> {
  const originalRequest = error.config as RetriableRequestConfig | undefined
  const requestUrl = originalRequest?.url ?? ''

  if (
    error.response?.status !== 401 ||
    !originalRequest ||
    originalRequest._retry ||
    requestUrl.includes('/api/v1/auth/login') ||
    requestUrl.includes('/auth/refresh')
  ) {
    return Promise.reject(error)
  }

  const refreshToken = getStoredRefreshToken()

  if (!refreshToken) {
    forceLogout()
    return Promise.reject(error)
  }

  try {
    originalRequest._retry = true

    const currentSession = getStoredAuthSession()
    const refreshedSession = await refreshAuthSession(refreshToken)
    const session = {
      ...refreshedSession,
      user: refreshedSession.user ?? currentSession?.user ?? null,
    }

    setStoredAuthSession(session)
    originalRequest.headers.Authorization = `Bearer ${session.accessToken}`

    return axios(originalRequest)
  } catch (refreshError) {
    forceLogout()
    return Promise.reject(refreshError)
  }
}

import { authApi } from '@/api'

import type { LoginFormValues } from './schemas'
import type { AuthSession, LoginResponse, RefreshTokenResponse } from './types'

function createSession(response: LoginResponse | RefreshTokenResponse): AuthSession {
  const accessToken = response.accessToken ?? response.token
  const refreshToken = response.refreshToken

  if (!accessToken || !refreshToken) {
    throw new Error('Authentication response is missing tokens.')
  }

  return {
    user: response.user ?? null,
    accessToken,
    refreshToken,
  }
}

export async function login(credentials: LoginFormValues): Promise<AuthSession> {
  const { data } = await authApi.post<LoginResponse>('/auth/login', credentials)

  return createSession(data)
}

export async function refreshSession(refreshToken: string): Promise<AuthSession> {
  const { data } = await authApi.post<RefreshTokenResponse>('/auth/refresh', {
    refreshToken,
  })

  return createSession(data)
}

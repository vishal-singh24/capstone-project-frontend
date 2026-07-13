import type { AuthSession } from './types'

const AUTH_STORAGE_KEY = 'employee_management_auth'

export function getStoredAuthSession(): AuthSession | null {
  const rawSession = localStorage.getItem(AUTH_STORAGE_KEY)

  if (!rawSession) {
    return null
  }

  try {
    return JSON.parse(rawSession) as AuthSession
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    return null
  }
}

export function setStoredAuthSession(session: AuthSession) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session))
}

export function clearStoredAuthSession() {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

export function getStoredAccessToken() {
  return getStoredAuthSession()?.accessToken ?? null
}

export function getStoredRefreshToken() {
  return getStoredAuthSession()?.refreshToken ?? null
}

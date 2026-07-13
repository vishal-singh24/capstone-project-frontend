export type AuthUser = {
  id: string
  name: string
  email: string
}

export type AuthSession = {
  user: AuthUser | null
  accessToken: string
  refreshToken: string
}

export type LoginResponse = {
  user?: AuthUser | null
  accessToken?: string
  token?: string
  refreshToken?: string
}

export type RefreshTokenResponse = {
  user?: AuthUser | null
  accessToken?: string
  token?: string
  refreshToken?: string
}

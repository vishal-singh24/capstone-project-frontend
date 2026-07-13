import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit'

import { clearStoredAuthSession, getStoredAuthSession, setStoredAuthSession } from './authStorage'
import * as authService from './auth.service'
import type { LoginFormValues } from './schemas'
import type { AuthSession, AuthUser } from './types'

type AuthState = {
  user: AuthUser | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  isLoading: boolean
  error: string | null
}

const storedSession = getStoredAuthSession()

const initialState: AuthState = {
  user: storedSession?.user ?? null,
  accessToken: storedSession?.accessToken ?? null,
  refreshToken: storedSession?.refreshToken ?? null,
  isAuthenticated: Boolean(storedSession?.accessToken),
  isLoading: false,
  error: null,
}

export const login = createAsyncThunk('auth/login', async (credentials: LoginFormValues) => {
  const session = await authService.login(credentials)

  setStoredAuthSession(session)
  return session
})

export const logout = createAsyncThunk('auth/logout', async () => {
  clearStoredAuthSession()
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<AuthSession>) => {
      state.user = action.payload.user
      state.accessToken = action.payload.accessToken
      state.refreshToken = action.payload.refreshToken
      state.isAuthenticated = true
      state.error = null
    },
    clearCredentials: (state) => {
      state.user = null
      state.accessToken = null
      state.refreshToken = null
      state.isAuthenticated = false
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(login.fulfilled, (state, action) => {
        state.user = action.payload.user
        state.accessToken = action.payload.accessToken
        state.refreshToken = action.payload.refreshToken
        state.isAuthenticated = true
        state.isLoading = false
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.error.message ?? 'Unable to sign in.'
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null
        state.accessToken = null
        state.refreshToken = null
        state.isAuthenticated = false
        state.isLoading = false
        state.error = null
      })
  },
})

export const { clearCredentials, setCredentials } = authSlice.actions
export default authSlice.reducer

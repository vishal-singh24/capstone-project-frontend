import axios from 'axios'

import { authInterceptor } from './authInterceptor'
import { responseErrorInterceptor, responseSuccessInterceptor } from './responseInterceptor'

const defaultHeaders = {
  'Content-Type': 'application/json',
}

export const authApi = axios.create({
  baseURL: import.meta.env.VITE_AUTH_URL,
  headers: defaultHeaders,
})

export const employeeApi = axios.create({
  baseURL: import.meta.env.VITE_EMPLOYEE_URL,
  headers: defaultHeaders,
})

export const departmentApi = axios.create({
  baseURL: import.meta.env.VITE_DEPARTMENT_URL,
  headers: defaultHeaders,
})

export const salaryApi = axios.create({
  baseURL: import.meta.env.VITE_SALARY_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

const apiInstances = [authApi, employeeApi, departmentApi, salaryApi]

apiInstances.forEach((api) => {
  api.interceptors.request.use(authInterceptor)
  api.interceptors.response.use(responseSuccessInterceptor, responseErrorInterceptor)
})

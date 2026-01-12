import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Income API
export const incomeApi = {
  getAll: () => api.get('/incomes'),
  getOne: (id: string) => api.get(`/incomes/${id}`),
  create: (data: any) => api.post('/incomes', data),
  update: (id: string, data: any) => api.put(`/incomes/${id}`, data),
  delete: (id: string) => api.delete(`/incomes/${id}`),
}

// Expense API
export const expenseApi = {
  getAll: () => api.get('/expenses'),
  getOne: (id: string) => api.get(`/expenses/${id}`),
  create: (data: any) => api.post('/expenses', data),
  update: (id: string, data: any) => api.put(`/expenses/${id}`, data),
  delete: (id: string) => api.delete(`/expenses/${id}`),
}
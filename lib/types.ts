export type TransactionType = "income" | "expense"

export interface Transaction {
  id: string
  type: TransactionType
  amount: number
  source?: string // for income
  category?: string // for expense
  date: string // YYYY-MM-DD format
  description: string
}

export interface Category {
  id: string
  name: string
}

export interface Allocation {
  id: string
  categoryId: string
  amount: number
  month: string // YYYY-MM format
}

export type AllocationType = "ExpenseAllocation" | "SavingsAllocation"

export interface Allocation {
  id: string
  name: string
  type: AllocationType
  monthlyAllocate?: number // Amount allocated each month
  initialAmount?: number // For savings: starting balance
  currentAmount: number // For savings: total persistent balance
  spent: number // For expense: amount spent this month
  month: string // YYYY-MM
  category?: string // Linked category for expense allocations
  createdAt: string
}

export interface Category {
  id: string
  name: string
  icon?: string
  color?: string
}

export interface MonthData {
  month: string // YYYY-MM
  totalIncome: number
  totalExpenses: number
  balance: number
}

export interface AppState {
  transactions: Transaction[]
  allocations: Allocation[]
  categories: Category[]
  currentMonth: string // YYYY-MM
}

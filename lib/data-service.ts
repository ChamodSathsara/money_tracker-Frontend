"use client"

import type { Transaction, Category, Allocation } from "./types"
import { mockTransactions, mockCategories, mockAllocations } from "./mock-data"

const STORAGE_KEYS = {
  TRANSACTIONS: "money-tracker-transactions",
  CATEGORIES: "money-tracker-categories",
  ALLOCATIONS: "money-tracker-allocations",
  INITIALIZED: "money-tracker-initialized",
}

export class DataService {
  // Initialize with mock data if first time
  static initialize(): void {
    if (typeof window === "undefined") return

    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED)
    if (!initialized) {
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(mockTransactions))
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(mockCategories))
      localStorage.setItem(STORAGE_KEYS.ALLOCATIONS, JSON.stringify(mockAllocations))
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, "true")
    }
  }

  // Transactions
  static getTransactions(month?: string): Transaction[] {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS)
    const transactions: Transaction[] = data ? JSON.parse(data) : []

    if (month) {
      return transactions.filter((t) => t.date.startsWith(month))
    }
    return transactions
  }

  static addTransaction(transaction: Omit<Transaction, "id" | "createdAt">): Transaction {
    const transactions = this.getTransactions()
    const newTransaction: Transaction = {
      ...transaction,
      id: `t${Date.now()}${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
    }
    transactions.push(newTransaction)
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions))

    // Update allocations if it's an expense
    if (transaction.type === "expense" && transaction.category) {
      this.updateAllocationSpent(transaction.category, transaction.amount, transaction.date)
    }

    return newTransaction
  }

  static updateTransaction(id: string, updates: Partial<Transaction>): Transaction | null {
    const transactions = this.getTransactions()
    const index = transactions.findIndex((t) => t.id === id)
    if (index === -1) return null

    const oldTransaction = transactions[index]
    const updatedTransaction = { ...oldTransaction, ...updates }
    transactions[index] = updatedTransaction
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions))

    // Recalculate allocation spent if expense category changed
    if (oldTransaction.type === "expense" && oldTransaction.category) {
      this.recalculateAllocationSpent(oldTransaction.category, oldTransaction.date)
    }
    if (updatedTransaction.type === "expense" && updatedTransaction.category) {
      this.recalculateAllocationSpent(updatedTransaction.category, updatedTransaction.date)
    }

    return updatedTransaction
  }

  static deleteTransaction(id: string): boolean {
    const transactions = this.getTransactions()
    const transaction = transactions.find((t) => t.id === id)
    if (!transaction) return false

    const filtered = transactions.filter((t) => t.id !== id)
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(filtered))

    // Recalculate allocation if it was an expense
    if (transaction.type === "expense" && transaction.category) {
      this.recalculateAllocationSpent(transaction.category, transaction.date)
    }

    return true
  }

  // Categories
  static getCategories(): Category[] {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES)
    return data ? JSON.parse(data) : []
  }

  static addCategory(category: Omit<Category, "id">): Category {
    const categories = this.getCategories()
    const newCategory: Category = {
      ...category,
      id: `c${Date.now()}`,
    }
    categories.push(newCategory)
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories))
    return newCategory
  }

  static deleteCategory(id: string): boolean {
    const categories = this.getCategories().filter((c) => c.id !== id)
    localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories))
    return true
  }

  // Allocations
  static getAllocations(month?: string): Allocation[] {
    if (typeof window === "undefined") return []
    const data = localStorage.getItem(STORAGE_KEYS.ALLOCATIONS)
    const allocations: Allocation[] = data ? JSON.parse(data) : []

    if (month) {
      return allocations.filter((a) => a.type === "SavingsAllocation" || a.month === month)
    }
    return allocations
  }

  static addAllocation(allocation: Omit<Allocation, "id" | "createdAt" | "spent">): Allocation {
    const allocations = this.getAllocations()
    const newAllocation: Allocation = {
      ...allocation,
      monthlyAllocate: allocation.monthlyAllocate || 0,
      id: `a${Date.now()}`,
      spent: 0,
      currentAmount: allocation.type === "SavingsAllocation" ? allocation.initialAmount || 0 : 0,
      createdAt: new Date().toISOString(),
    }
    allocations.push(newAllocation)
    localStorage.setItem(STORAGE_KEYS.ALLOCATIONS, JSON.stringify(allocations))
    return newAllocation
  }

  static updateAllocation(id: string, updates: Partial<Allocation>): Allocation | null {
    const allocations = this.getAllocations()
    const index = allocations.findIndex((a) => a.id === id)
    if (index === -1) return null

    allocations[index] = { ...allocations[index], ...updates }
    localStorage.setItem(STORAGE_KEYS.ALLOCATIONS, JSON.stringify(allocations))
    return allocations[index]
  }

  static deleteAllocation(id: string): boolean {
    const allocations = this.getAllocations().filter((a) => a.id !== id)
    localStorage.setItem(STORAGE_KEYS.ALLOCATIONS, JSON.stringify(allocations))
    return true
  }

  static deductFromAllocation(id: string, amount: number, date: string): boolean {
    const allocations = this.getAllocations()
    const index = allocations.findIndex((a) => a.id === id)
    if (index === -1) return false

    const allocation = allocations[index]
    if (allocation.currentAmount < amount) return false

    this.updateAllocation(id, {
      currentAmount: allocation.currentAmount - amount,
    })

    // Also record it as an expense transaction for the report
    this.addTransaction({
      amount,
      type: "expense",
      category: "Allocation Use",
      description: `Used from ${allocation.name}`,
      date,
    })

    return true
  }

  static addMoneyToAllocation(id: string, amount: number, date: string): boolean {
    const allocations = this.getAllocations()
    const index = allocations.findIndex((a) => a.id === id)
    if (index === -1) return false

    const allocation = allocations[index]
    this.updateAllocation(id, {
      currentAmount: allocation.currentAmount + amount,
    })

    // Also record it as an income transaction for the report
    this.addTransaction({
      amount,
      type: "income",
      source: `Deposit to ${allocation.name}`,
      date,
    })

    return true
  }

  // Helper: Update allocation spent when expense is added
  private static updateAllocationSpent(category: string, amount: number, date: string): void {
    const month = date.slice(0, 7)
    const allocations = this.getAllocations(month)
    const allocation = allocations.find((a) => a.category === category && a.type === "expense")

    if (allocation) {
      const newSpent = allocation.spent + amount
      this.updateAllocation(allocation.id, { spent: newSpent })
    }
  }

  // Helper: Recalculate allocation spent from all transactions
  private static recalculateAllocationSpent(category: string, date: string): void {
    const month = date.slice(0, 7)
    const transactions = this.getTransactions(month)
    const allocations = this.getAllocations(month)
    const allocation = allocations.find((a) => a.category === category && a.type === "expense")

    if (allocation) {
      const totalSpent = transactions
        .filter((t) => t.type === "expense" && t.category === category)
        .reduce((sum, t) => sum + t.amount, 0)

      this.updateAllocation(allocation.id, { spent: totalSpent })
    }
  }

  // Calculate monthly summary
  static getMonthSummary(month: string) {
    const transactions = this.getTransactions(month)
    const totalIncome = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
    const totalExpenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)
    const balance = totalIncome - totalExpenses

    return { totalIncome, totalExpenses, balance }
  }

  // Get today's transactions
  static getTodayTransactions(): { income: number; expenses: number } {
    const today = new Date().toISOString().split("T")[0]
    const transactions = this.getTransactions().filter((t) => t.date === today)

    const income = transactions.filter((t) => t.type === "income").reduce((sum, t) => sum + t.amount, 0)
    const expenses = transactions.filter((t) => t.type === "expense").reduce((sum, t) => sum + t.amount, 0)

    return { income, expenses }
  }

  // Month-end logic for expense allocations
  static processMonthEnd(month: string): void {
    const allocations = this.getAllocations(month).filter((a) => a.type === "ExpenseAllocation")
    const transactions = this.getTransactions(month)

    allocations.forEach((allocation) => {
      const remaining = allocation.monthlyAllocate - allocation.spent
      // In a real app, you might create a balancing transaction here.
      // For this tool, the balance automatically reflects the sum of income - expenses.
    })
  }
}

// REPLACE WITH REAL API:
// Replace all DataService methods with fetch calls to your backend
// Example:
// static async getTransactions(month?: string): Promise<Transaction[]> {
//   const url = month ? `/api/transactions?month=${month}` : '/api/transactions'
//   const response = await fetch(url)
//   return response.json()
// }

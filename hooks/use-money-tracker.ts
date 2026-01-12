"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import type { Transaction, Allocation, Category } from "@/lib/types"
import { useToast } from "@/hooks/use-toast"

// API Configuration
const API_URL =  "https://moneytrackerbackend-production.up.railway.app/api/"

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

export function useMoneyTracker(initialMonth?: string) {
  const [currentMonth, setCurrentMonth] = useState(
    initialMonth || new Date().toISOString().slice(0, 7)
  )
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [allocations, setAllocations] = useState<Allocation[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  // Initialize data on mount
  useEffect(() => {
    loadData()
    loadCategories()
    loadAllocations()
  }, [])

  // Reload transactions when month changes
  useEffect(() => {
    loadData()
  }, [currentMonth])

  // Fetch transactions from backend
  const loadData = async () => {
    setIsLoading(true)
    try {
      const [incomesRes, expensesRes] = await Promise.all([
        api.get("/incomes"),
        api.get("/expenses"),
      ])

      const incomes: Transaction[] = incomesRes.data.data.map((income: any) => ({
        id: income._id,
        type: "income" as const,
        amount: income.amount,
        source: income.source,
        date: income.date.split("T")[0],
        description: income.description,
        createdAt: income.createdAt,
      }))

      const expenses: Transaction[] = expensesRes.data.data.map((expense: any) => ({
        id: expense._id,
        type: "expense" as const,
        amount: expense.amount,
        category: expense.category,
        date: expense.date.split("T")[0],
        description: expense.description,
        createdAt: expense.createdAt,
      }))

      const allTransactions = [...incomes, ...expenses]

      // Filter by current month
      const filtered = allTransactions.filter((t) => {
        const transactionMonth = t.date.substring(0, 7)
        return transactionMonth === currentMonth
      })

      setTransactions(filtered.sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      ))
    } catch (error: any) {
      console.error("Error loading transactions:", error)
      toast({
        title: "Error",
        description: error.response?.data?.error || "Failed to load transactions",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  // Load categories from localStorage (since backend doesn't have category endpoint)
  const loadCategories = () => {
    const stored = localStorage.getItem("categories")
    if (stored) {
      setCategories(JSON.parse(stored))
    } else {
      const defaultCategories: Category[] = [
        { id: "1", name: "Food" },
        { id: "2", name: "Transport" },
        { id: "3", name: "Shopping" },
        { id: "4", name: "Entertainment" },
        { id: "5", name: "Bills" },
        { id: "6", name: "Health" },
      ]
      setCategories(defaultCategories)
      localStorage.setItem("categories", JSON.stringify(defaultCategories))
    }
  }

  // Load allocations from localStorage
  const loadAllocations = () => {
    const stored = localStorage.getItem("allocations")
    if (stored) {
      setAllocations(JSON.parse(stored))
    }
  }

  // Save allocations to localStorage
  const saveAllocations = (newAllocations: Allocation[]) => {
    localStorage.setItem("allocations", JSON.stringify(newAllocations))
    setAllocations(newAllocations)
  }

  // Save categories to localStorage
  const saveCategories = (newCategories: Category[]) => {
    localStorage.setItem("categories", JSON.stringify(newCategories))
    setCategories(newCategories)
  }

  // Transaction operations
  const addTransaction = async (transaction: Omit<Transaction, "id" | "createdAt">) => {
    try {
      if (transaction.type === "income") {
        const response = await api.post("/incomes", {
          source: transaction.source,
          amount: transaction.amount,
          date: transaction.date,
          description: transaction.description || "",
        })

        const newIncome: Transaction = {
          id: response.data.data._id,
          type: "income",
          amount: response.data.data.amount,
          source: response.data.data.source,
          date: response.data.data.date.split("T")[0],
          description: response.data.data.description,
          createdAt: response.data.data.createdAt,
        }

        setTransactions((prev) => [newIncome, ...prev].sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        ))

        toast({
          title: "Success",
          description: "Income added successfully",
        })
      } else {
        const response = await api.post("/expenses", {
          category: transaction.category,
          amount: transaction.amount,
          date: transaction.date,
          description: transaction.description || "",
        })

        const newExpense: Transaction = {
          id: response.data.data._id,
          type: "expense",
          amount: response.data.data.amount,
          category: response.data.data.category,
          date: response.data.data.date.split("T")[0],
          description: response.data.data.description,
          createdAt: response.data.data.createdAt,
        }

        setTransactions((prev) => [newExpense, ...prev].sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        ))

        toast({
          title: "Success",
          description: "Expense added successfully",
        })
      }
    } catch (error: any) {
      console.error("Error adding transaction:", error)
      toast({
        title: "Error",
        description: error.response?.data?.error || "Failed to add transaction",
        variant: "destructive",
      })
    }
  }

  const updateTransaction = async (id: string, updates: Partial<Transaction>) => {
    try {
      const transaction = transactions.find((t) => t.id === id)
      if (!transaction) return

      if (transaction.type === "income") {
        const response = await api.put(`/incomes/${id}`, {
          source: updates.source,
          amount: updates.amount,
          date: updates.date,
          description: updates.description,
        })

        const updated: Transaction = {
          ...transaction,
          ...updates,
          id: response.data.data._id,
        }

        setTransactions((prev) =>
          prev.map((t) => (t.id === id ? updated : t))
        )

        toast({
          title: "Success",
          description: "Income updated successfully",
        })
      } else {
        const response = await api.put(`/expenses/${id}`, {
          category: updates.category,
          amount: updates.amount,
          date: updates.date,
          description: updates.description,
        })

        const updated: Transaction = {
          ...transaction,
          ...updates,
          id: response.data.data._id,
        }

        setTransactions((prev) =>
          prev.map((t) => (t.id === id ? updated : t))
        )

        toast({
          title: "Success",
          description: "Expense updated successfully",
        })
      }
    } catch (error: any) {
      console.error("Error updating transaction:", error)
      toast({
        title: "Error",
        description: error.response?.data?.error || "Failed to update transaction",
        variant: "destructive",
      })
    }
  }

  const deleteTransaction = async (id: string) => {
    try {
      const transaction = transactions.find((t) => t.id === id)
      if (!transaction) return

      if (transaction.type === "income") {
        await api.delete(`/incomes/${id}`)
      } else {
        await api.delete(`/expenses/${id}`)
      }

      setTransactions((prev) => prev.filter((t) => t.id !== id))

      toast({
        title: "Success",
        description: "Transaction deleted successfully",
      })
    } catch (error: any) {
      console.error("Error deleting transaction:", error)
      toast({
        title: "Error",
        description: error.response?.data?.error || "Failed to delete transaction",
        variant: "destructive",
      })
    }
  }

  // Allocation operations (localStorage)
  const addAllocation = (allocation: Omit<Allocation, "id" | "createdAt" | "spent">) => {
    const newAllocation: Allocation = {
      ...allocation,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      spent: 0,
    }
    saveAllocations([...allocations, newAllocation])
  }

  const updateAllocation = (id: string, updates: Partial<Allocation>) => {
    const updated = allocations.map((a) =>
      a.id === id ? { ...a, ...updates } : a
    )
    saveAllocations(updated)
  }

  const deleteAllocation = (id: string) => {
    saveAllocations(allocations.filter((a) => a.id !== id))
  }

  const addMoney = (id: string, amount: number, date: string) => {
    const updated = allocations.map((a) =>
      a.id === id ? { ...a, amount: a.amount + amount } : a
    )
    saveAllocations(updated)
  }

  const spendAllocationMoney = (id: string, amount: number, date: string) => {
    const updated = allocations.map((a) =>
      a.id === id ? { ...a, spent: (a.spent || 0) + amount } : a
    )
    saveAllocations(updated)
  }

  const spendMoney = (allocationId: string, amount: number): boolean => {
    const allocation = allocations.find((a) => a.id === allocationId)
    if (!allocation) return false

    const available = allocation.amount - (allocation.spent || 0)
    if (available < amount) return false

    spendAllocationMoney(allocationId, amount, new Date().toISOString().split("T")[0])
    return true
  }

  // Category operations (localStorage)
  const addCategory = (category: Omit<Category, "id">) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    }
    saveCategories([...categories, newCategory])
  }

  const deleteCategory = (id: string) => {
    saveCategories(categories.filter((c) => c.id !== id))
  }

  // Computed values
  const monthSummary = {
    totalIncome: transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0),
    totalExpenses: transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0),
    balance: 0,
  }
  monthSummary.balance = monthSummary.totalIncome - monthSummary.totalExpenses

  const todaySummary = {
    income: transactions
      .filter((t) => t.type === "income" && t.date === new Date().toISOString().split("T")[0])
      .reduce((sum, t) => sum + t.amount, 0),
    expenses: transactions
      .filter((t) => t.type === "expense" && t.date === new Date().toISOString().split("T")[0])
      .reduce((sum, t) => sum + t.amount, 0),
  }

  return {
    currentMonth,
    setCurrentMonth,
    transactions,
    allocations,
    categories,
    isLoading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addAllocation,
    updateAllocation,
    deleteAllocation,
    spendMoney,
    addCategory,
    deleteCategory,
    monthSummary,
    todaySummary,
    reload: loadData,
    addMoney,
    spendAllocationMoney,
  }
}
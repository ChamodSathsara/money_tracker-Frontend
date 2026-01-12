import type { Transaction, Category, Allocation } from "./types"

export const mockCategories: Category[] = [
  { id: "c1", name: "Food", type: "expense" },
  { id: "c2", name: "Transport", type: "expense" },
  { id: "c3", name: "Salary", type: "income" },
  { id: "c4", name: "Entertainment", type: "expense" },
  { id: "c5", name: "Utilities", type: "expense" },
]

export const mockTransactions: Transaction[] = [
  {
    id: "t1",
    amount: 150000,
    type: "income",
    category: "Salary",
    description: "Monthly Salary",
    date: new Date().toISOString().split("T")[0],
    createdAt: new Date().toISOString(),
  },
]

export const mockAllocations: Allocation[] = [
  {
    id: "a1",
    name: "Groceries",
    monthlyAllocate: 45000,
    spent: 0,
    category: "Food",
    type: "expense",
    month: new Date().toISOString().slice(0, 7),
    createdAt: new Date().toISOString(),
  },
]

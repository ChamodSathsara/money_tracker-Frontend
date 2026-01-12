// helpers/report-utils.ts
import { Transaction } from "@/lib/types"
import { useMoneyTracker } from "@/hooks/use-money-tracker"

export function getTopExpenses(transactions: any, limit = 5) {
    
  const map: Record<string, number> = {}

  transactions
    .filter((t:any) => t.type === "expense")
    .forEach((t:any) => {
      map[t.category] = (map[t.category] || 0) + t.amount
    })

  return Object.entries(map)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit)
}

export function getTopIncome(transactions: Transaction[], limit = 5) {
  const map: Record<string, number> = {}

  transactions
    .filter(t => t.type === "income")
    .forEach((t:any) => {
      map[t.category] = (map[t.category] || 0) + t.amount
    })

  return Object.entries(map)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, limit)
}

export function getTotals(transactions: Transaction[]) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((s, t) => s + t.amount, 0)

  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0)

  return {
    income,
    expenses,
    balance: income - expenses,
  }
}

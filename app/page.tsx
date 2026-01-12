"use client"

import { useMoneyTracker } from "@/hooks/use-money-tracker"
import { BottomNav } from "@/components/bottom-nav"
import { AddTransactionFAB } from "@/components/add-transaction-fab"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { useToast } from "@/hooks/use-toast"
import { TransactionForm } from "@/components/transaction-form"
import { useState } from "react"
import { Wallet, TrendingUp, TrendingDown, Calendar } from "lucide-react"

export default function Dashboard() {
  const { monthSummary, todaySummary, allocations, categories, addTransaction } = useMoneyTracker()

  const [showIncomeForm, setShowIncomeForm] = useState(false)
  const [showExpenseForm, setShowExpenseForm] = useState(false)
  const { toast } = useToast()

  const handleAddTransaction = (data: any, type: "income" | "expense") => {
    addTransaction({ ...data, type })
    toast({
      title: "Success",
      description: `${type === "income" ? "Income" : "Expense"} added successfully.`,
    })
    setShowIncomeForm(false)
    setShowExpenseForm(false)
  }

  return (
    <main className="min-h-screen pb-28 bg-gray-50 px-5 pt-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Dashboard</h1>
        <p className="text-sm text-gray-500 flex items-center gap-1.5">
          <Calendar className="w-4 h-4" />
          Welcome back! Here's your financial overview.
        </p>
      </div>

      {/* Current Balance Card */}
      <div className="bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] rounded-3xl p-6 mb-6 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-5 h-5 text-white/90" />
          <p className="text-sm font-medium text-white/90">Current Balance</p>
        </div>
        <h2 className="text-4xl font-bold text-white">
          {monthSummary.balance < 0 ? '-' : ''}LKR {Math.abs(monthSummary.balance).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
      </div>

      {/* Total Income & Expenses */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center mb-3">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
          </div>
          <p className="text-xs text-gray-500 mb-1 font-medium">Total Income</p>
          <p className="text-xl font-bold text-gray-900">
            LKR {monthSummary.totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center mb-3">
            <TrendingDown className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-xs text-gray-500 mb-1 font-medium">Total Expenses</p>
          <p className="text-xl font-bold text-gray-900">
            LKR {monthSummary.totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Today's Income & Expenses */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-xs text-gray-500 mb-1 font-medium">Today's Income</p>
          <p className="text-2xl font-bold text-emerald-500">
            LKR {todaySummary.income.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-xs text-gray-500 mb-1 font-medium">Today's Expenses</p>
          <p className="text-2xl font-bold text-red-500">
            LKR {todaySummary.expenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      </div>

      {/* Expense Allocations */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Expense Allocations</h3>
        <div className="space-y-3">
          {allocations
            .filter((a:any) => a.type === "expense")
            .map((allocation:any) => {
              const progress = Math.min((allocation.spent / allocation.monthlyAllocate) * 100, 100)
              const isOver = allocation.spent > allocation.monthlyAllocate
              const remaining = allocation.monthlyAllocate - allocation.spent

              return (
                <div key={allocation.id} className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="font-bold text-base text-gray-900 mb-0.5">{allocation.name}</h4>
                      <p className="text-xs text-gray-500">{allocation.category}</p>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-base font-bold text-gray-900">
                        LKR {allocation.monthlyAllocate.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-300",
                          isOver ? "bg-red-500" : "bg-[#6366f1]"
                        )}
                        style={{ width: `${Math.min(progress, 100)}%` }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className={cn(
                        "text-xs font-semibold",
                        isOver ? "text-red-600" : "text-[#6366f1]"
                      )}>
                        {Math.round(progress)}% spent
                      </span>
                      <span className="text-xs font-medium text-gray-500">
                        LKR {allocation.spent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} used
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
        </div>
      </div>

      <AddTransactionFAB onAddIncome={() => setShowIncomeForm(true)} onAddExpense={() => setShowExpenseForm(true)} />

      {showIncomeForm && (
        <TransactionForm
          type="income"
          onClose={() => setShowIncomeForm(false)}
          onSubmit={(data) => handleAddTransaction(data, "income")}
        />
      )}

      {showExpenseForm && (
        <TransactionForm
          type="expense"
          categories={categories}
          onClose={() => setShowExpenseForm(false)}
          onSubmit={(data) => handleAddTransaction(data, "expense")}
        />
      )}

      <BottomNav />
    </main>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}
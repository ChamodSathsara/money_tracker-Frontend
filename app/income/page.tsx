"use client"

import { useMoneyTracker } from "@/hooks/use-money-tracker"
import { MonthPicker } from "@/components/month-picker"
import { BottomNav } from "@/components/bottom-nav"
import { TransactionList } from "@/components/transaction-list"
import { AddTransactionFAB } from "@/components/add-transaction-fab"
import { useState } from "react"
import { TransactionForm } from "@/components/transaction-form"
import { TrendingUp, DollarSign, Calendar } from "lucide-react"

export default function IncomePage() {
  const { currentMonth, setCurrentMonth, transactions, addTransaction, deleteTransaction } = useMoneyTracker()
  const [showAddForm, setShowAddForm] = useState(false)

  const incomeTransactions = transactions.filter((t) => t.type === "income")
  
  // Calculate total income for the month
  const totalIncome = incomeTransactions.reduce((sum, t) => sum + t.amount, 0)

  return (
    <main className="min-h-screen pb-28 bg-gray-50 px-5 pt-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">Income</h1>
        <p className="text-sm text-gray-500 flex items-center gap-1.5">
          <Calendar className="w-4 h-4" />
          Track your earnings
        </p>
      </div>

      {/* Month Picker */}
      <div className="mb-6">
        <MonthPicker currentMonth={currentMonth} onMonthChange={setCurrentMonth} />
      </div>

      {/* Total Income Card */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 mb-6 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-white/90" />
          <p className="text-sm font-medium text-white/90">Total Income</p>
        </div>
        <h2 className="text-4xl font-bold text-white">
          LKR {totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
        <p className="text-sm text-white/80 mt-2">
          {incomeTransactions.length} {incomeTransactions.length === 1 ? 'transaction' : 'transactions'} this month
        </p>
      </div>


      {/* Transactions List */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Transactions</h3>
        <TransactionList
          transactions={incomeTransactions}
          onDelete={deleteTransaction}
          emptyMessage="No income recorded for this month."
        />
      </div>

      <AddTransactionFAB onAddIncome={() => setShowAddForm(true)} onAddExpense={() => {}} />

      {showAddForm && (
        <TransactionForm
          type="income"
          onClose={() => setShowAddForm(false)}
          onSubmit={(data) => {
            addTransaction({ ...data, type: "income" })
            setShowAddForm(false)
          }}
        />
      )}

      <BottomNav />
    </main>
  )
}
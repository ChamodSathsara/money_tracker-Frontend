"use client"

import type React from "react"

import { useMoneyTracker } from "@/hooks/use-money-tracker"
import { BottomNav } from "@/components/bottom-nav"
import { TransactionList } from "@/components/transaction-list"
import { AddTransactionFAB } from "@/components/add-transaction-fab"
import { useState } from "react"
import { TransactionForm } from "@/components/transaction-form"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { MonthPicker } from "@/components/month-picker"
import { X, Plus, TrendingDown, DollarSign, Calendar, PieChart } from "lucide-react"

export default function ExpensesPage() {
  const { currentMonth, transactions,setCurrentMonth, categories, allocations, addTransaction, deleteTransaction, addCategory } =
    useMoneyTracker()
  const [showAddForm, setShowAddForm] = useState(false)
  const [showCategoryForm, setShowCategoryForm] = useState(false)
  const [newCategory, setNewCategory] = useState("")
  const { toast } = useToast()

  const expenseTransactions = transactions.filter((t) => t.type === "expense")
  
  // Calculate total expenses
  const totalExpenses = expenseTransactions.reduce((sum, t) => sum + t.amount, 0)

  const handleAddCategory = () => {
    if (!newCategory.trim()) return
    addCategory({ name: newCategory.trim() })
    setNewCategory("")
    setShowCategoryForm(false)
    toast({ title: "Success", description: "Category added successfully." })
  }

  return (
    <main className="min-h-screen pb-28 bg-gray-50 px-5 pt-8">
      {/* Header */}
      <div className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Expenses</h1>
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            Track your spending
          </p>
        </div>
        <Button
          onClick={() => setShowCategoryForm(true)}
          className="bg-[#6366f1] hover:bg-[#5558e3] text-white rounded-xl shadow-sm h-10 px-4 font-semibold"
        >
          <Plus className="w-4 h-4 mr-2" /> Category
        </Button>
      </div>

      {/* Month Picker */}
            <div className="mb-6">
              <MonthPicker currentMonth={currentMonth} onMonthChange={setCurrentMonth} />
            </div>

      {/* Total Expenses Card */}
      <div className="bg-gradient-to-br from-red-500 to-pink-600 rounded-3xl p-6 mb-6 shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <TrendingDown className="w-5 h-5 text-white/90" />
          <p className="text-sm font-medium text-white/90">Total Expenses</p>
        </div>
        <h2 className="text-4xl font-bold text-white">
          LKR {totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </h2>
        <p className="text-sm text-white/80 mt-2">
          {expenseTransactions.length} {expenseTransactions.length === 1 ? 'transaction' : 'transactions'} this month
        </p>
      </div>

     
      

      {/* Transactions List */}
      <div>
        <h3 className="text-xl font-bold text-gray-900 mb-4">Transactions</h3>
        <TransactionList
          transactions={expenseTransactions}
          onDelete={deleteTransaction}
          emptyMessage="No expenses recorded."
        />
      </div>

      {/* Category Form Modal */}
      {showCategoryForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <Card className="w-full max-w-sm rounded-3xl bg-white shadow-2xl p-6 border-0">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">New Category</h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCategoryForm(false)}
                className="text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-xl"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="space-y-5">
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Category Name</Label>
                <Input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="e.g., Transport, Food, Shopping"
                  className="h-12 border-gray-200 bg-gray-50 font-medium text-base rounded-xl focus:border-[#6366f1] focus:ring-[#6366f1]"
                  autoFocus
                />
              </div>
              <Button 
                onClick={handleAddCategory}
                className="w-full h-12 rounded-xl font-bold bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#5558e3] hover:to-[#7c4ee4] text-white shadow-lg"
              >
                Create Category
              </Button>
            </div>
          </Card>
        </div>
      )}

      <AddTransactionFAB onAddIncome={() => {}} onAddExpense={() => setShowAddForm(true)} />

      {showAddForm && (
        <TransactionForm
          type="expense"
          categories={categories}
          onClose={() => setShowAddForm(false)}
          onSubmit={(data) => addTransaction({ ...data, type: "expense" })}
        />
      )}
      <BottomNav />
    </main>
  )
}
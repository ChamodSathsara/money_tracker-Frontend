"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, PiggyBank, Wallet } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Category, AllocationType } from "@/lib/types"

interface AllocationFormProps {
  categories: Category[]
  currentMonth: string
  onClose: () => void
  onSubmit: (data: any) => void
  initialData?: any
}

export function AllocationForm({ categories, currentMonth, onClose, onSubmit, initialData }: AllocationFormProps) {
  const [name, setName] = useState(initialData?.name || "")
  const [type, setType] = useState<AllocationType>(initialData?.type || "ExpenseAllocation")
  const [monthlyAllocate, setMonthlyAllocate] = useState(initialData?.monthlyAllocate?.toString() || "")
  const [initialAmount, setInitialAmount] = useState(initialData?.initialAmount?.toString() || "")
  const [category, setCategory] = useState(initialData?.category || "")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !monthlyAllocate) return

    onSubmit({
      name,
      type,
      monthlyAllocate: Number.parseFloat(monthlyAllocate),
      initialAmount: type === "SavingsAllocation" ? Number.parseFloat(initialAmount || "0") : undefined,
      currentAmount: initialData
        ? initialData.currentAmount
        : type === "SavingsAllocation"
          ? Number.parseFloat(initialAmount || "0")
          : Number.parseFloat(monthlyAllocate),
      category: type === "ExpenseAllocation" ? category : undefined,
      month: type === "ExpenseAllocation" ? currentMonth : undefined,
    })
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            {initialData ? "Edit Allocation" : "New Allocation"}
          </h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full hover:bg-gray-100">
            <X className="h-5 w-5 text-gray-600" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Type Selector */}
          <div className="flex gap-2 p-1.5 bg-gray-100 rounded-2xl">
            <button
              type="button"
              onClick={() => setType("ExpenseAllocation")}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all",
                type === "ExpenseAllocation" 
                  ? "bg-white shadow-sm text-[#6366f1]" 
                  : "text-gray-500 hover:text-gray-700",
              )}
            >
              <Wallet className="w-4 h-4" />
              Expense Budget
            </button>
            <button
              type="button"
              onClick={() => setType("SavingsAllocation")}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all",
                type === "SavingsAllocation" 
                  ? "bg-white shadow-sm text-emerald-600" 
                  : "text-gray-500 hover:text-gray-700",
              )}
            >
              <PiggyBank className="w-4 h-4" />
              Savings Goal
            </button>
          </div>

          {/* Name Input */}
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs font-semibold text-gray-600">
              {type === "ExpenseAllocation" ? "Budget Name" : "Goal Name"}
            </Label>
            <Input
              id="name"
              placeholder={type === "ExpenseAllocation" ? "e.g., Foods, Fuel, Shopping" : "e.g., Emergency Fund, Vacation"}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-12 rounded-xl border-2 border-gray-100 bg-gray-50 font-medium focus:border-[#6366f1] focus:bg-white transition-all"
              required
            />
          </div>

          {/* Amount Inputs */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-gray-600">
                Monthly {type === "ExpenseAllocation" ? "Budget" : "Target"}
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">
                  LKR
                </span>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={monthlyAllocate}
                  onChange={(e) => setMonthlyAllocate(e.target.value)}
                  className="h-12 rounded-xl pl-14 border-2 border-gray-100 bg-gray-50 font-bold focus:border-[#6366f1] focus:bg-white transition-all"
                  required
                />
              </div>
            </div>
            {type === "SavingsAllocation" && !initialData && (
              <div className="space-y-2">
                <Label className="text-xs font-semibold text-gray-600">
                  Starting Amount
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">
                    LKR
                  </span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={initialAmount}
                    onChange={(e) => setInitialAmount(e.target.value)}
                    className="h-12 rounded-xl pl-14 border-2 border-gray-100 bg-gray-50 font-bold focus:border-emerald-500 focus:bg-white transition-all"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Category Selection for Expense */}
          {type === "ExpenseAllocation" && (
            <div className="space-y-2">
              <Label className="text-xs font-semibold text-gray-600">
                Link to Category
              </Label>
              <div className="grid grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.name)}
                    className={cn(
                      "p-3 rounded-xl text-sm font-semibold transition-all text-left",
                      category === cat.name
                        ? "bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-white shadow-lg shadow-[#6366f1]/30"
                        : "bg-gray-50 text-gray-700 hover:bg-gray-100 border-2 border-gray-100",
                    )}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button 
            type="submit" 
            className={cn(
              "w-full h-14 rounded-2xl text-base font-bold shadow-lg transition-all",
              type === "ExpenseAllocation"
                ? "bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#5558e3] hover:to-[#7c4de8] shadow-[#6366f1]/30"
                : "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-emerald-500/30"
            )}
          >
            {initialData ? "Update" : "Create"} {type === "ExpenseAllocation" ? "Budget" : "Goal"}
          </Button>
        </form>
      </div>
    </div>
  )
}
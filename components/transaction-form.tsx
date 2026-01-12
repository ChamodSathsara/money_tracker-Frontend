"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X } from "lucide-react"
import type { TransactionType, Category } from "@/lib/types"
import { cn } from "@/lib/utils"

interface TransactionFormProps {
  type: TransactionType
  categories?: Category[]
  onClose: () => void
  onSubmit: (data: any) => void
}

export function TransactionForm({ type, categories = [], onClose, onSubmit }: TransactionFormProps) {
  const [amount, setAmount] = useState("")
  const [source, setSource] = useState("")
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [date, setDate] = useState(new Date().toISOString().split("T")[0])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || (type === "income" && !source) || (type === "expense" && !category)) return

    onSubmit({
      amount: Number.parseFloat(amount),
      source: type === "income" ? source : undefined,
      category: type === "expense" ? category : undefined,
      description,
      date,
    })
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 animate-in slide-in-from-bottom duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            Add {type === "income" ? "Income" : "Expense"}
          </h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose} 
            className="rounded-full hover:bg-gray-100"
          >
            <X className="h-5 w-5 text-gray-600" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label 
              htmlFor="amount" 
              className="text-xs font-semibold text-gray-600"
            >
              Amount
            </Label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold text-gray-400">
                LKR
              </span>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="h-14 rounded-2xl pl-20 text-2xl font-bold tracking-tight border-2 border-gray-100 bg-gray-50 focus:border-[#6366f1] focus:bg-white transition-all"
                required
              />
            </div>
          </div>

          {type === "income" && (
            <div className="space-y-2">
              <Label
                htmlFor="source"
                className="text-xs font-semibold text-gray-600"
              >
                Source
              </Label>
              <Input
                id="source"
                placeholder="Salary, Freelance, etc."
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="h-12 rounded-xl border-2 border-gray-100 bg-gray-50 font-medium focus:border-emerald-500 focus:bg-white transition-all"
                required
              />
            </div>
          )}

          {type === "expense" && (
            <div className="space-y-2">
              <Label
                htmlFor="category"
                className="text-xs font-semibold text-gray-600"
              >
                Category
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

          <div className="space-y-2">
            <Label 
              htmlFor="date" 
              className="text-xs font-semibold text-gray-600"
            >
              Date
            </Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-12 rounded-xl border-2 border-gray-100 bg-gray-50 font-medium focus:border-[#6366f1] focus:bg-white transition-all"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="description"
              className="text-xs font-semibold text-gray-600"
            >
              Description (Optional)
            </Label>
            <Input
              id="description"
              placeholder="Notes..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="h-12 rounded-xl border-2 border-gray-100 bg-gray-50 font-medium focus:border-[#6366f1] focus:bg-white transition-all"
            />
          </div>

          <Button 
            type="submit" 
            className={cn(
              "w-full h-14 rounded-2xl text-base font-bold shadow-lg transition-all",
              type === "income"
                ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 shadow-emerald-500/30"
                : "bg-gradient-to-r from-[#6366f1] to-[#8b5cf6] hover:from-[#5558e3] hover:to-[#7c4de8] shadow-[#6366f1]/30"
            )}
          >
            Save {type === "income" ? "Income" : "Expense"}
          </Button>
        </form>
      </div>
    </div>
  )
}
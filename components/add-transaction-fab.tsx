"use client"

import { Plus, ArrowUpRight, ArrowDownLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface AddTransactionFABProps {
  onAddIncome: () => void
  onAddExpense: () => void
}

export function AddTransactionFAB({
  onAddIncome,
  onAddExpense,
}: AddTransactionFABProps) {
  return (
    <div className="fixed bottom-24 right-4 z-40">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            size="icon"
            className="
              h-14 w-14 rounded-full
              bg-gradient-to-br from-[#6366f1] to-[#8b5cf6]
              text-white
              shadow-2xl shadow-[#6366f1]/40
              hover:scale-110 transition-all duration-200
            "
          >
            <Plus className="h-6 w-6" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          sideOffset={10}
          className="
            w-52 p-2 rounded-2xl
            bg-white/90 backdrop-blur-xl
            border border-white/40
            shadow-xl
          "
        >
          {/* Add Income */}
          <DropdownMenuItem
            onClick={onAddIncome}
            className="
              flex items-center gap-3
              rounded-xl p-3
              font-bold text-[#6366f1]
              hover:bg-[#6366f1]/10
              cursor-pointer
            "
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] flex items-center justify-center text-white">
              <ArrowDownLeft className="h-4 w-4" />
            </div>
            <span>Add Income</span>
          </DropdownMenuItem>

          {/* Add Expense */}
          <DropdownMenuItem
            onClick={onAddExpense}
            className="
              flex items-center gap-3
              rounded-xl p-3
              font-bold text-emerald-600
              hover:bg-emerald-50
              cursor-pointer
            "
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white">
              <ArrowUpRight className="h-4 w-4" />
            </div>
            <span>Add Expense</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

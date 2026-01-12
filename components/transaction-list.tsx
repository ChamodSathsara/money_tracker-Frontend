"use client"

import type { Transaction } from "@/lib/types"
import { format, parseISO, isToday } from "date-fns"
import { ArrowUpRight, ArrowDownLeft, MoreVertical, ChevronDown, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { useState } from "react"

interface TransactionListProps {
  transactions: Transaction[]
  onDelete: (id: string) => void
  emptyMessage?: string
}

export function TransactionList({ transactions, onDelete, emptyMessage }: TransactionListProps) {
  const grouped = transactions.reduce(
    (acc, t) => {
      const date = t.date
      if (!acc[date]) acc[date] = []
      acc[date].push(t)
      return acc
    },
    {} as Record<string, Transaction[]>,
  )

  const sortedDates = Object.keys(grouped).sort((a, b) => b.localeCompare(a))
  const [expandedDates, setExpandedDates] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {}
    sortedDates.forEach((date) => {
      initial[date] = isToday(parseISO(date))
    })
    return initial
  })

  const toggleDate = (date: string) => {
    setExpandedDates((prev) => ({ ...prev, [date]: !prev[date] }))
  }

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl shadow-sm">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <ArrowUpRight className="w-8 h-8 text-gray-400" />
        </div>
        <p className="text-sm font-semibold text-gray-600">{emptyMessage || "No transactions found."}</p>
        <p className="text-xs text-gray-400 mt-1">Add your first transaction to get started</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {sortedDates.map((date) => {
        const isExpanded = expandedDates[date]
        const dayTransactions = grouped[date]
        const dayTotal = dayTransactions.reduce((sum, t) => {
          return sum + (t.type === "income" ? t.amount : -t.amount)
        }, 0)

        return (
          <div key={date} className="bg-white rounded-2xl overflow-hidden shadow-sm">
            <button
              onClick={() => toggleDate(date)}
              className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-transform ${isExpanded ? 'bg-[#6366f1]/10' : 'bg-gray-100'}`}>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-[#6366f1]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  )}
                </div>
                <div className="text-left">
                  <span className="text-sm font-bold text-gray-900 block">
                    {format(parseISO(date), "EEEE, MMM do")}
                  </span>
                  <span className="text-xs text-gray-500">
                    {dayTransactions.length} {dayTransactions.length === 1 ? 'transaction' : 'transactions'}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className={`text-sm font-bold ${dayTotal >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                  {dayTotal >= 0 ? '+' : ''}LKR {Math.abs(dayTotal).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </button>

            {isExpanded && (
              <div className="border-t border-gray-100">
                {dayTransactions.map((t) => (
                  <div key={t.id} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-b-0">
                    <div className="flex items-center gap-3 flex-1">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          t.type === "income" 
                            ? "bg-emerald-50" 
                            : "bg-red-50"
                        }`}
                      >
                        {t.type === "income" ? (
                          <ArrowUpRight className="w-5 h-5 text-emerald-500" />
                        ) : (
                          <ArrowDownLeft className="w-5 h-5 text-red-500" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-bold text-gray-900 truncate">
                          {t.source || t.category}
                        </div>
                        {t.description && (
                          <div className="text-xs text-gray-500 truncate">
                            {t.description}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-2">
                      <span
                        className={`text-sm font-bold whitespace-nowrap ${
                          t.type === "income" ? "text-emerald-500" : "text-red-500"
                        }`}
                      >
                        {t.type === "income" ? "+" : "-"}LKR {t.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-lg">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="bg-white border-gray-200 rounded-xl shadow-lg">
                          <DropdownMenuItem
                            onClick={() => onDelete(t.id)}
                            className="text-red-600 focus:text-red-600 focus:bg-red-50 rounded-lg font-semibold"
                          >
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
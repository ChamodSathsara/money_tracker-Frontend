"use client"

import { useMoneyTracker } from "@/hooks/use-money-tracker"
import { BottomNav } from "@/components/bottom-nav"
import { Button } from "@/components/ui/button"
import {
  Plus,
  Wallet,
  PiggyBank,
  MoreVertical,
  Trash2,
  Edit2,
  ArrowUp,
  ArrowDown,
  Calendar,
} from "lucide-react"
import { useState } from "react"
import { AllocationForm } from "@/components/allocation-form"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { Allocation } from "@/lib/types"

export default function AllocationsPage() {
  const {
    currentMonth,
    allocations,
    categories,
    addAllocation,
    updateAllocation,
    deleteAllocation,
    addMoney,
    spendAllocationMoney,
  } = useMoneyTracker()

  const [showForm, setShowForm] = useState(false)
  const [editingAllocation, setEditingAllocation] = useState<Allocation | null>(null)

  const [moneyAction, setMoneyAction] = useState<{
    type: "add" | "use"
    allocation: Allocation
  } | null>(null)

  const [moneyAmount, setMoneyAmount] = useState("")
  const [moneyDate, setMoneyDate] = useState(
    new Date().toISOString().split("T")[0]
  )

  const handleMoneySubmit = () => {
    const amount = Number.parseFloat(moneyAmount)
    if (isNaN(amount) || !moneyAction) return

    if (moneyAction.type === "add") {
      addMoney(moneyAction.allocation.id, amount, moneyDate)
    } else {
      spendAllocationMoney(moneyAction.allocation.id, amount, moneyDate)
    }

    setMoneyAction(null)
    setMoneyAmount("")
  }

  const expenseAllocations = allocations.filter(
    (a) => a.type === "ExpenseAllocation"
  )
  const savingsAllocations = allocations.filter(
    (a) => a.type === "SavingsAllocation"
  )

  return (
    <main className="min-h-screen pb-28 bg-gray-50 px-5 pt-8">
      {/* Header */}
      <header className="mb-6 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-1">
            Allocations
          </h1>
          <p className="text-sm text-gray-500 flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            December 2025
          </p>
        </div>

        <Button
          onClick={() => setShowForm(true)}
          size="icon"
          className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] text-white shadow-lg shadow-[#6366f1]/30"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </header>

      <div className="space-y-8">
        {/* Expense Budgets */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-4">
            Expense Budgets
          </h2>

          <div className="space-y-3">
            {expenseAllocations.map((allocation) => (
              <AllocationCard
                key={allocation.id}
                allocation={allocation}
                onDelete={deleteAllocation}
                onEdit={() => {
                  setEditingAllocation(allocation)
                  setShowForm(true)
                }}
              />
            ))}
          </div>
        </section>

        {/* Savings Goals */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-600 mb-4">
            Savings Goals
          </h2>

          <div className="space-y-3">
            {savingsAllocations.map((allocation) => (
              <AllocationCard
                key={allocation.id}
                allocation={allocation}
                onDelete={deleteAllocation}
                onEdit={() => {
                  setEditingAllocation(allocation)
                  setShowForm(true)
                }}
                onAddMoney={() =>
                  setMoneyAction({ type: "add", allocation })
                }
                onUseMoney={() =>
                  setMoneyAction({ type: "use", allocation })
                }
              />
            ))}
          </div>
        </section>
      </div>

      {/* Allocation Form */}
      {showForm && (
        <AllocationForm
          categories={categories}
          currentMonth={currentMonth}
          initialData={editingAllocation}
          onClose={() => {
            setShowForm(false)
            setEditingAllocation(null)
          }}
          onSubmit={(data) => {
            if (editingAllocation) {
              updateAllocation(editingAllocation.id, data)
            } else {
              addAllocation(data)
            }
            setShowForm(false)
            setEditingAllocation(null)
          }}
        />
      )}

      {/* Money Dialog */}
      <Dialog open={!!moneyAction} onOpenChange={() => setMoneyAction(null)}>
        <DialogContent className="bg-white rounded-3xl p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold">
              {moneyAction?.type === "add" ? "Add Money" : "Use Money"}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div>
              <Label className="text-xs font-semibold">Amount</Label>
              <Input
                type="number"
                value={moneyAmount}
                onChange={(e) => setMoneyAmount(e.target.value)}
                className="h-14 rounded-xl text-lg font-bold"
              />
            </div>

            <div>
              <Label className="text-xs font-semibold">Date</Label>
              <Input
                type="date"
                value={moneyDate}
                onChange={(e) => setMoneyDate(e.target.value)}
                className="h-12 rounded-xl"
              />
            </div>
          </div>

          <DialogFooter className="flex gap-3">
            <Button
              variant="ghost"
              onClick={() => setMoneyAction(null)}
              className="flex-1 rounded-xl"
            >
              Cancel
            </Button>

            <Button
              onClick={handleMoneySubmit}
              className={cn(
                "flex-1 rounded-xl font-bold text-white",
                moneyAction?.type === "add"
                  ? "bg-gradient-to-r from-emerald-500 to-teal-600"
                  : "bg-gradient-to-r from-red-500 to-red-600"
              )}
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Allocation Card */
/* ------------------------------------------------------------------ */

function AllocationCard({
  allocation,
  onDelete,
  onEdit,
  onAddMoney,
  onUseMoney,
}: {
  allocation: any
  onDelete: (id: string) => void
  onEdit: () => void
  onAddMoney?: () => void
  onUseMoney?: () => void
}) {
  const isExpense = allocation.type === "ExpenseAllocation"

  const spent = allocation.spent ?? 0
  const current = allocation.currentAmount ?? 0

  const progress = isExpense
    ? Math.min((spent / allocation.monthlyAllocate) * 100, 100)
    : allocation.monthlyAllocate > 0
    ? Math.min((current / allocation.monthlyAllocate) * 100, 100)
    : 0

  const isOver = isExpense && spent > allocation.monthlyAllocate

  return (
    <Card className="relative overflow-hidden border-0 rounded-3xl shadow-xl">
      {/* Gradient Background */}
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br",
          isExpense
            ? "from-emerald-500 to-teal-600"
            : "from-[#6366f1] to-[#8b5cf6]"
        )}
      />

      {/* Glass Overlay */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-md" />

      <CardContent className="relative z-10 p-5 text-white space-y-5">
        {/* Header */}
        <div className="flex justify-between">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-white/20">
              {isExpense ? <Wallet /> : <PiggyBank />}
            </div>
            <div>
              <div className="font-bold">{allocation.name}</div>
              <div className="text-xs opacity-80">
                {isExpense ? "Expense Budget" : "Savings Goal"}
              </div>
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white/80">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onEdit}>
                <Edit2 className="w-4 h-4 mr-2" /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(allocation.id)}
                className="text-red-600"
              >
                <Trash2 className="w-4 h-4 mr-2" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Amount */}
        <div>
          <div className="text-xs opacity-70">
            {isExpense ? "Monthly Budget" : "Current Balance"}
          </div>
          <div className="text-2xl font-black">
            LKR{" "}
            {(isExpense ? allocation.monthlyAllocate : current).toLocaleString()}
          </div>
        </div>

        {/* Progress / Actions */}
        {isExpense ? (
          <div className="space-y-2">
            <div className="flex justify-between text-xs opacity-80">
              <span>Used: LKR {spent.toLocaleString()}</span>
              <span>
                Left: LKR{" "}
                {Math.max(
                  allocation.monthlyAllocate - spent,
                  0
                ).toLocaleString()}
              </span>
            </div>

            <div className="h-2 bg-white/20 rounded-full">
              <div
                className={cn(
                  "h-full rounded-full transition-all",
                  isOver
                    ? "bg-red-500"
                    : "bg-gradient-to-r from-emerald-400 to-teal-300"
                )}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={onAddMoney}
              className="bg-white/20 hover:bg-white/30 rounded-xl"
            >
              <ArrowUp className="w-4 h-4 mr-1" /> Add
            </Button>
            <Button
              onClick={onUseMoney}
              className="bg-white/20 hover:bg-white/30 rounded-xl"
            >
              <ArrowDown className="w-4 h-4 mr-1" /> Use
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

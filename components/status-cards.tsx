import { Card, CardContent } from "@/components/ui/card"
import { ArrowUpRight, ArrowDownLeft, Wallet } from "lucide-react"

interface StatusCardsProps {
  income: number
  expenses: number
  balance: number
}

export function StatusCards({ income, expenses, balance }: StatusCardsProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="grid gap-4">
      <Card className="bg-primary text-primary-foreground border-none shadow-xl shadow-primary/20 overflow-hidden relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <Wallet className="w-24 h-24 rotate-12" />
        </div>
        <CardContent className="p-6 relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
              <Wallet className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">Monthly Balance</span>
          </div>
          <div className="text-4xl font-black tracking-tighter">{formatCurrency(balance)}</div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 ring-1 ring-zinc-100 dark:ring-zinc-800">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3 text-emerald-600">
              <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg">
                <ArrowUpRight className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Income / ආදායම</span>
            </div>
            <div className="text-xl font-bold tracking-tight text-emerald-600">{formatCurrency(income)}</div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 ring-1 ring-zinc-100 dark:ring-zinc-800">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3 text-rose-600">
              <div className="p-1.5 bg-rose-50 dark:bg-rose-950/30 rounded-lg">
                <ArrowDownLeft className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest">Expenses / වියදම්</span>
            </div>
            <div className="text-xl font-bold tracking-tight text-rose-600">{formatCurrency(expenses)}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

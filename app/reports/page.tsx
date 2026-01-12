"use client"

import { useMemo } from "react"
import { cn } from "@/lib/utils"
import { useMoneyTracker } from "@/hooks/use-money-tracker"
import { BottomNav } from "@/components/bottom-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { format, parseISO, eachDayOfInterval, startOfMonth, endOfMonth } from "date-fns"
import { getTopExpenses, getTopIncome, getTotals } from "@/helpers/report-utils"
import { TopListCard } from "@/components/report/top-list-card"
import { TopExpenseChart } from "@/components/report/top-expense-chart"
import { downloadReport } from "@/helpers/download-report"
import { Button } from "@/components/ui/button"

export default function ReportsPage() {
  const { currentMonth, setCurrentMonth, transactions } = useMoneyTracker()

  /* -------------------- Date Range -------------------- */
  const { daysInMonth } = useMemo(() => {
    const start = startOfMonth(parseISO(`${currentMonth}-01`))
    const end = endOfMonth(start)
    return { daysInMonth: eachDayOfInterval({ start, end }) }
  }, [currentMonth])

  /* -------------------- Group Transactions by Date -------------------- */
  const transactionsByDate = useMemo(() => {
    const map = new Map<string, typeof transactions>()

    for (const t of transactions) {
      if (!map.has(t.date)) map.set(t.date, [])
      map.get(t.date)!.push(t)
    }

    return map
  }, [transactions])

  /* -------------------- Chart Data -------------------- */
  const chartData = useMemo(() => {
    return daysInMonth.map((day) => {
      const key = format(day, "yyyy-MM-dd")
      const dayTx = transactionsByDate.get(key) ?? []

      let income = 0
      let expenses = 0

      for (const t of dayTx) {
        t.type === "income" ? (income += t.amount) : (expenses += t.amount)
      }

      return {
        date: format(day, "dd"),
        fullDate: key,
        income,
        expenses,
        balance: income - expenses,
      }
    })
  }, [daysInMonth, transactionsByDate])

  const dailySummaries = useMemo(
    () => chartData.filter(d => d.income || d.expenses).reverse(),
    [chartData]
  )

  /* -------------------- Aggregates -------------------- */
  const topExpenses = useMemo(() => getTopExpenses(transactions), [transactions])
  const topIncome = useMemo(() => getTopIncome(transactions), [transactions])
  const totals = useMemo(() => getTotals(transactions), [transactions])

  /* =================================================== */

  return (
    <main className="min-h-screen pb-28 px-4 pt-8 bg-white text-gray-900">
      {/* ---------- Header ---------- */}
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black tracking-tighter text-indigo-600">
            Reports
          </h1>
          <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">
            Monthly Analytics
          </p>
        </div>

        <Select value={currentMonth} onValueChange={setCurrentMonth}>
          <SelectTrigger className="w-[170px] bg-white border-gray-200 rounded-xl font-bold me-3">
            <SelectValue placeholder="Select Month" />
          </SelectTrigger>
          <SelectContent className="bg-white border-gray-200 ">
            {Array.from({ length: 12 }).map((_, i) => {
              const date = new Date(2025, i, 1)
              const val = format(date, "yyyy-MM")
              return (
                <SelectItem key={val} value={val} className="font-bold">
                  {format(date, "MMMM yyyy")}
                </SelectItem>
              )
            })}
          </SelectContent>
        </Select>
      </header>

      {/* ---------- Top Sections ---------- */}
      <section className="grid grid-cols-1 gap-4">
        <TopListCard
          title="Top Expenses Categories"
          items={topExpenses}
          color="text-rose-500"
        />

        <TopListCard
          title="Top Income Sources"
          items={topIncome}
          color="text-indigo-600"
        />

        <TopExpenseChart data={topExpenses} />

        <Button
          className="rounded-xl font-black bg-indigo-600 hover:bg-indigo-500"
          onClick={() => downloadReport({ transactions, totals, topExpenses })}
        >
          Download PDF Report
        </Button>
      </section>

      {/* ---------- Chart ---------- */}
      <Card className="border-gray-200 bg-white shadow-sm rounded-2xl mt-8">
        <CardHeader>
          <CardTitle className="text-xs font-black uppercase tracking-widest text-gray-500">
            Daily Cash Flow
          </CardTitle>
        </CardHeader>

        <CardContent className="h-[260px]">
          <ChartContainer
            config={{
              income: { label: "Income", color: "#6366f1" },
              expenses: { label: "Expenses", color: "#ef4444" },
            }}
          >
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" tick={{ fill: "#6b7280", fontSize: 10 }} />
                <YAxis tick={{ fill: "#6b7280", fontSize: 10 }} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line type="monotone" dataKey="income" stroke="#6366f1" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <BottomNav />
    </main>
  )
}

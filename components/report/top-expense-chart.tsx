// components/report/top-expense-chart.tsx
import { BarChart, Bar, XAxis, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TopExpenseChartProps {
  data: {
    category: string
    amount: number
  }[]
}

export function TopExpenseChart({ data }: TopExpenseChartProps) {
  return (
    <Card className="bg-white border border-gray-200 rounded-2xl shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-[10px] uppercase tracking-widest text-gray-500 font-black">
          Top Expenses
        </CardTitle>
      </CardHeader>

      <CardContent className="h-[220px] px-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#6b7280", // gray-500
                fontSize: 10,
                fontWeight: 700,
              }}
            />

            <Tooltip
              cursor={{ fill: "#e5e7eb" }}
              contentStyle={{
                backgroundColor: "#ffffff",
                borderRadius: "8px",
                border: "1px solid #e5e7eb",
                fontSize: "12px",
                fontWeight: 700,
              }}
            />

            <Bar
              dataKey="amount"
              fill="#6366f1" // indigo-500
              radius={[8, 8, 0, 0]}
              barSize={28}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}

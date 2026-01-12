// components/report/top-list-card.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Item {
  category: string
  amount: number
}

interface TopListCardProps {
  title: string
  items: Item[]
  color: string
}

export function TopListCard({ title, items, color }: TopListCardProps) {
  return (
    <Card className="bg-white border border-gray-200 rounded-2xl shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-[10px] uppercase tracking-widest text-gray-500 font-black">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-3">
        {items.map((item) => (
          <div
            key={item.category}
            className="flex items-center justify-between text-sm font-bold"
          >
            <span className="text-gray-700 truncate max-w-[65%]">
              {item.category}
            </span>

            <span className={color}>
              {item.amount.toLocaleString()}
            </span>
          </div>
        ))}

        {items.length === 0 && (
          <div className="text-center py-6 text-xs font-bold uppercase tracking-widest text-gray-400">
            No data available
          </div>
        )}
      </CardContent>
    </Card>
  )
}

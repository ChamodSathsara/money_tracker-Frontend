"use client"
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react"
import { format, addMonths, subMonths, parse } from "date-fns"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface MonthPickerProps {
  currentMonth: string // YYYY-MM
  onMonthChange: (month: string) => void
  className?: string
}

export function MonthPicker({ currentMonth, onMonthChange, className }: MonthPickerProps) {
  const date = parse(currentMonth, "yyyy-MM", new Date())

  const handlePrevMonth = () => {
    const prev = subMonths(date, 1)
    onMonthChange(format(prev, "yyyy-MM"))
  }

  const handleNextMonth = () => {
    const next = addMonths(date, 1)
    onMonthChange(format(next, "yyyy-MM"))
  }

  return (
    <div className={cn("flex items-center justify-between bg-secondary/50 rounded-2xl p-1", className)}>
      <Button variant="ghost" size="icon" onClick={handlePrevMonth} className="h-8 w-8 rounded-xl">
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <div className="flex items-center gap-2 px-2">
        <Calendar className="h-4 w-4 text-primary" />
        <span className="text-sm font-bold tracking-tight">{format(date, "MMMM yyyy")}</span>
      </div>
      <Button variant="ghost" size="icon" onClick={handleNextMonth} className="h-8 w-8 rounded-xl">
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  )
}

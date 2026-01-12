"use client"

import { LayoutDashboard, ArrowUpRight, ArrowDownLeft, PieChart, TrendingUp } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: ArrowUpRight, label: "Income", href: "/income" },
  { icon: ArrowDownLeft, label: "Expenses", href: "/expenses" },
  { icon: PieChart, label: "Allocations", href: "/allocations" },
  { icon: TrendingUp, label: "Reports", href: "/reports" },
]

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ")
}

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-4 left-4 right-4 bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl px-2 py-3 shadow-[0_8px_30px_rgb(0,0,0,0.08)] flex justify-around items-center z-50">
      {navItems.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative flex flex-col items-center justify-center px-4 py-2 rounded-2xl transition-all duration-300 group min-w-[60px]",
              isActive 
                ? "text-white" 
                : "text-gray-500 hover:text-gray-700",
            )}
            aria-label={item.label}
          >
            {/* Active background gradient */}
            {isActive && (
              <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1] to-[#8b5cf6] rounded-2xl shadow-lg transition-all duration-300" />
            )}
            
            {/* Hover background */}
            {!isActive && (
              <div className="absolute inset-0 rounded-2xl bg-gray-100 opacity-0 group-hover:opacity-100 transition-all duration-300" />
            )}
            
            {/* Icon */}
            <item.icon className={cn(
              "w-6 h-6 relative z-10 transition-all duration-300 mb-1",
              isActive 
                ? "stroke-[2.5px]" 
                : "stroke-2"
            )} />
            
            {/* Label */}
            {/* <span className={cn(
              "text-[10px] font-semibold relative z-10 transition-all duration-300",
              isActive ? "opacity-100" : "opacity-70"
            )}>
              {item.label}
            </span> */}
          </Link>
        )
      })}
    </nav>
  )
}
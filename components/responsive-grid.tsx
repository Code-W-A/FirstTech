// Create a reusable responsive grid component
import type { ReactNode } from "react"

interface ResponsiveGridProps {
  children: ReactNode
  columns?: {
    sm?: number
    md?: number
    lg?: number
  }
  gap?: string
  className?: string
}

export default function ResponsiveGrid({
  children,
  columns = { sm: 1, md: 2, lg: 3 },
  gap = "gap-4 md:gap-6",
  className = "",
}: ResponsiveGridProps) {
  // Calculate grid columns for different breakpoints
  const gridCols = `
    grid-cols-${columns.sm || 1} 
    sm:grid-cols-${columns.md || 2} 
    lg:grid-cols-${columns.lg || 3}
  `

  return <div className={`grid ${gridCols} ${gap} ${className}`}>{children}</div>
}

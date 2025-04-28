// Create a reusable responsive container component
import type { ReactNode } from "react"

interface ResponsiveContainerProps {
  children: ReactNode
  className?: string
}

export default function ResponsiveContainer({ children, className = "" }: ResponsiveContainerProps) {
  return <div className={`px-4 sm:px-6 md:px-8 py-5 md:py-8 ${className}`}>{children}</div>
}

// Create a responsive template for all product pages
import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function ProductPageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container">
      <div className="max-w-5xl mx-auto">


        {children}
      </div>
    </div>
  )
}

// Create a responsive template for all product pages
import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function ProductPageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container py-8 md:py-24">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-6 md:mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          <span className="touch-target-height flex items-center">Back to Home</span>
        </Link>

        {children}
      </div>
    </div>
  )
}

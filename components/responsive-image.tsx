"use client"

// Create a responsive image component
import Image from "next/image"
import { useState } from "react"

interface ResponsiveImageProps {
  src: string
  alt: string
  mobileHeight?: number
  desktopHeight?: number
  className?: string
  priority?: boolean
  onClick?: () => void
}

export default function ResponsiveImage({
  src,
  alt,
  mobileHeight = 200,
  desktopHeight = 300,
  className = "",
  priority = false,
  onClick,
}: ResponsiveImageProps) {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        height: `clamp(${mobileHeight}px, 30vw, ${desktopHeight}px)`,
      }}
      onClick={onClick}
    >
      <Image
        src={src || "/placeholder.svg"}
        alt={alt}
        fill
        priority={priority}
        className={`
          object-cover transition-opacity duration-300
          ${isLoading ? "opacity-0" : "opacity-100"}
        `}
        onLoadingComplete={() => setIsLoading(false)}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      />
      {isLoading && <div className="absolute inset-0 bg-gray-100 animate-pulse"></div>}
    </div>
  )
}

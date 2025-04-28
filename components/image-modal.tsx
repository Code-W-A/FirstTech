"use client"

import { useEffect, useState } from "react"
import { X, Download } from "lucide-react"

interface ImageModalProps {
  isOpen: boolean
  onClose: () => void
  src: string
  alt: string
}

export function ImageModal({ isOpen, onClose, src, alt }: ImageModalProps) {
  const [mounted, setMounted] = useState(false)
  const [imageError, setImageError] = useState(false)

  // Mount detection & escape‑key / scroll‑lock logic
  useEffect(() => {
    setMounted(true)

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "auto"
    }
  }, [isOpen, onClose])

  const handleDownload = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    const link = document.createElement("a")
    link.href = src
    link.download = alt.replace(/\s+/g, "-").toLowerCase() + ".png"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (!mounted || !isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Modal container – fills up la 90 % din viewport pe ambele axe */}
      <div
        className="relative max-h-[90vh] max-w-[90vw] overflow-hidden rounded-lg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Action buttons */}
        <div className="absolute top-2 right-2 z-10 flex gap-2">
          <button
            onClick={handleDownload}
            className="touch-target flex items-center justify-center rounded-full bg-black/50 p-3 text-white transition-colors hover:bg-black/70"
            aria-label="Download image"
          >
            <Download size={24} />
          </button>
          <button
            onClick={onClose}
            className="touch-target flex items-center justify-center rounded-full bg-black/50 p-3 text-white transition-colors hover:bg-black/70"
            aria-label="Close modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Image wrapper */}
        <div className="flex h-full w-full items-center justify-center">
          {imageError ? (
            <div className="rounded-lg bg-white p-8 text-center">
              <p className="mb-2 text-red-500">Failed to load image</p>
              <p className="text-gray-600">{alt}</p>
            </div>
          ) : (
            <img
              src={src || "/placeholder.svg"}
              alt={alt}
              className="h-auto w-auto max-h-[90vh] max-w-[90vw] object-contain"
              onError={() => setImageError(true)}
            />
          )}
        </div>
      </div>
    </div>
  )
}

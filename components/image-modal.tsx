"use client"

import type React from "react"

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

  // Handle escape key press to close modal
  useEffect(() => {
    setMounted(true)

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEscape)
      // Prevent scrolling when modal is open
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = "auto"
    }
  }, [isOpen, onClose])

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation()
    const link = document.createElement("a")
    link.href = src
    link.download = alt.replace(/\s+/g, "-").toLowerCase() + ".png"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (!mounted) return null

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[90vh] rounded-lg overflow-hidden mx-2 sm:mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute top-2 right-2 z-10 flex gap-2">
          <button
            onClick={handleDownload}
            className="p-3 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
            aria-label="Download image"
            style={{ minHeight: "44px", minWidth: "44px" }}
          >
            <Download size={24} />
          </button>
          <button
            onClick={onClose}
            className="p-3 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
            aria-label="Close modal"
            style={{ minHeight: "44px", minWidth: "44px" }}
          >
            <X size={24} />
          </button>
        </div>

        <div className="relative w-full h-[90vh] flex items-center justify-center">
          {imageError ? (
            <div className="text-center p-8 bg-white rounded-lg">
              <p className="text-red-500 mb-2">Failed to load image</p>
              <p className="text-gray-600">{alt}</p>
            </div>
          ) : (
            <img
              src={src || "/placeholder.svg"}
              alt={alt}
              className="max-w-full max-h-full object-contain"
              onError={() => setImageError(true)}
            />
          )}
        </div>
      </div>
    </div>
  )
}

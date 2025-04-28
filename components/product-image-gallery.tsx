"use client"

import { useState } from "react"
import Image from "next/image"
import { ImageModal } from "./image-modal"
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"

interface ProductImage {
  src: string
  alt: string
}

interface ProductImageGalleryProps {
  images: ProductImage[]
  mainImageIndex?: number
}

export function ProductImageGallery({ images, mainImageIndex = 0 }: ProductImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(mainImageIndex)
  const [modalOpen, setModalOpen] = useState(false)

  if (!images || images.length === 0) {
    return null
  }

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const openModal = () => {
    setModalOpen(true)
  }

  const closeModal = () => {
    setModalOpen(false)
  }

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white">
        <div className="aspect-[16/9] relative cursor-pointer group" onClick={openModal}>
          <Image
            src={images[currentIndex].src || "/placeholder.svg"}
            alt={images[currentIndex].alt}
            fill
            className="object-contain"
          />
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10">
            <div className="bg-white/90 p-2 rounded-full">
              <ZoomIn className="h-6 w-6 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Navigation arrows - only show if more than one image */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handlePrevious()
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors"
              aria-label="Previous image"
              style={{ minHeight: "40px", minWidth: "40px" }}
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleNext()
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors"
              aria-label="Next image"
              style={{ minHeight: "40px", minWidth: "40px" }}
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail navigation - only show if more than one image */}
      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-2 px-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`relative h-14 w-14 md:h-16 md:w-16 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all ${
                index === currentIndex ? "border-primary" : "border-gray-200"
              }`}
              aria-label={`View ${image.alt}`}
            >
              <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Modal */}
      <ImageModal
        isOpen={modalOpen}
        onClose={closeModal}
        src={images[currentIndex].src || "/placeholder.svg"}
        alt={images[currentIndex].alt}
      />
    </div>
  )
}

export default ProductImageGallery

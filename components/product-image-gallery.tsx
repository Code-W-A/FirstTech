"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageModal } from "./image-modal";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface ProductImage {
  src: string;
  alt: string;
}

interface ProductImageGalleryProps {
  images: ProductImage[];
  /** The image index that should be shown first (default = 0) */
  mainImageIndex?: number;
}

/**
 * ProductImageGallery – always shows the **entire** image, never cropped.
 *
 * Changes from previous version:
 * • Switched to `object-contain` on **all** breakpoints (main + thumbs) so the
 *   whole photo is visible, even if that leaves letter‑boxing.
 * • Removed the `md:object-cover` override.
 * • Thumbnails now also use `object-contain` and keep a subtle gray backdrop
 *   for better parity between landscape & portrait photos.
 */
export function ProductImageGallery({
  images,
  mainImageIndex = 0,
}: ProductImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(mainImageIndex);
  const [modalOpen, setModalOpen] = useState(false);

  if (!images || images.length === 0) return null;

  // ---------------- Helpers ----------------
  const previous = () =>
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  const next = () =>
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  // ---------------- JSX ----------------
  return (
    <div className="space-y-4 w-full">
      {/* Main image */}
      <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white w-full">
        <div
          className="relative cursor-pointer group w-full aspect-[4/3] sm:aspect-[3/2] md:aspect-[16/9] max-h-[80vh] bg-gray-50"
          onClick={() => setModalOpen(true)}
        >
          <Image
            src={images[currentIndex].src || "/placeholder.svg"}
            alt={images[currentIndex].alt}
            fill
            priority
            sizes="(max-width: 639px) 100vw, (max-width: 767px) 85vw, (max-width: 1023px) 65vw, 50vw"
            className="object-contain"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10">
            <div className="bg-white/90 p-2 rounded-full">
              <ZoomIn className="h-6 w-6 text-gray-700" />
            </div>
          </div>
        </div>

        {/* Navigation arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                previous();
              }}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full shadow-md hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Next image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-2 px-2">
          {images.map((image, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`relative flex-shrink-0 h-16 w-16 md:h-20 md:w-20 rounded-md overflow-hidden border-2 transition-all ${
                idx === currentIndex ? "border-primary" : "border-gray-200"
              } bg-gray-50`}
              aria-label={`View image ${idx + 1}`}
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                sizes="64px"
                className="object-contain"
              />
            </button>
          ))}
        </div>
      )}

      {/* Modal */}
      <ImageModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        src={images[currentIndex].src || "/placeholder.svg"}
        alt={images[currentIndex].alt}
      />
    </div>
  );
}

export default ProductImageGallery;

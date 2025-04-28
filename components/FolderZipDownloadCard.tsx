"use client"

import { Download } from "lucide-react"
import { cn } from "@/lib/utils"

interface FolderZipDownloadButtonProps {
  /**
   * Calea relativă, pornind din `public/documents`, către folderul cu PDF‑uri
   * ex: "BROEN LAB/Documentatie"
   */
  folder: string
  /**
   * Textul afişat lângă iconiţă (implicit: RO)
   */
  label?: string
  /**
   * Clasa suplimentară pentru stilizare (tailwind / shadcn)
   */
  className?: string
}

/**
 * Buton simplu care descarcă un ZIP cu toate PDF‑urile dintr‑un folder.
 * Se bazează pe API route‑ul `/api/download-pdfs` (vezi implementarea din răspuns).
 *
 * ```tsx
 * <FolderZipDownloadButton folder="BROEN LAB/Documentatie" />
 * ```
 */
export default function FolderZipDownloadButton({
  folder,
  label = "Descarcă toate PDF‑urile",
  className,
}: FolderZipDownloadButtonProps) {
  const href = `/api/download-pdfs?folder=${encodeURIComponent(folder)}`

  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-white hover:bg-primary/80 transition",
        className,
      )}
    >
      <Download className="w-4 h-4" />
      {label}
    </a>
  )
}

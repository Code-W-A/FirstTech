import { FileText } from "lucide-react"

interface PDFLinkProps {
  href: string
  label: string
}

export default function PDFLink({ href, label }: PDFLinkProps) {
  return (
    <a href={href} className="pdf-link group" download target="_blank" rel="noopener noreferrer">
      <FileText className="h-5 w-5 pdf-link-icon group-hover:scale-110 transition-transform" />
      <span className="flex-1 text-left">{label}</span>
      <span className="text-xs text-gray-500 group-hover:text-primary transition-colors">Download</span>
    </a>
  )
}

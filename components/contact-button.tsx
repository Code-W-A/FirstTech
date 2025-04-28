import { Mail, Phone } from "lucide-react"

interface ContactButtonProps {
  email: string
  phone?: string
  label?: string
}

export default function ContactButton({ email, phone, label = "Contact Us" }: ContactButtonProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
      <a
        href={`mailto:${email}`}
        className="industrial-button group text-sm md:text-base py-2 md:py-3 px-3 md:px-4 w-full sm:w-auto"
      >
        <Mail className="h-4 w-4 mr-2 group-hover:animate-pulse flex-shrink-0" />
        <span className="text-left truncate">{email}</span>
      </a>
      {phone && (
        <a
          href={`tel:${phone}`}
          className="industrial-button group text-sm md:text-base py-2 md:py-3 px-3 md:px-4 w-full sm:w-auto"
        >
          <Phone className="h-4 w-4 mr-2 group-hover:animate-pulse flex-shrink-0" />
          <span className="text-left truncate">{phone}</span>
        </a>
      )}
    </div>
  )
}

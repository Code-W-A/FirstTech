import { Mail, Phone } from "lucide-react"

interface ContactButtonProps {
  email: string
  phone?: string
  label?: string
}

export default function ContactButton({ email, phone, label = "Contact Us" }: ContactButtonProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <a href={`mailto:${email}`} className="industrial-button group">
        <Mail className="h-4 w-4 mr-2 group-hover:animate-pulse" />
        <span className="text-left">{email}</span>
      </a>
      {phone && (
        <a href={`tel:${phone}`} className="industrial-button group">
          <Phone className="h-4 w-4 mr-2 group-hover:animate-pulse" />
          <span className="text-left">{phone}</span>
        </a>
      )}
    </div>
  )
}

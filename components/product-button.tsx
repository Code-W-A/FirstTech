import Link from "next/link"

interface ProductButtonProps {
  name: string
  href: string
}

export default function ProductButton({ name, href }: ProductButtonProps) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-md border border-gray-200 bg-white p-4 md:p-4 shadow-sm transition-all hover:shadow-md hover:border-gray-300 flex items-center justify-between"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="relative z-10 w-full">
        <div className="flex items-center justify-between">
          <h3 className="font-medium text-left text-sm md:text-base line-clamp-2">{name}</h3>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4 text-gray-400 group-hover:text-primary transition-colors flex-shrink-0 ml-2"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}

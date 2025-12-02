import Link from "next/link"

interface ProductButtonProps {
  name: string
  href: string
}

export default function ProductButton({ name, href }: ProductButtonProps) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-lg border-2 border-gray-200 bg-white p-4 md:p-5 shadow-md transition-all duration-300 hover:shadow-2xl hover:border-primary hover:scale-[1.02] hover:-translate-y-1 flex items-center justify-between"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
      <div className="relative z-10 w-full">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-left text-sm md:text-base line-clamp-2 transition-colors duration-300 group-hover:text-primary">{name}</h3>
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
            className="h-5 w-5 text-gray-400 group-hover:text-primary transition-all duration-300 group-hover:translate-x-1 flex-shrink-0 ml-2"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  )
}

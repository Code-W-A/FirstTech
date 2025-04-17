"use client"
import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-baseline mb-4">
              <h3 className="text-xl font-bold text-white">
                F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>
              </h3>
              <span className="text-[10px] ml-1 text-gray-400 font-normal">since 2000</span>
            </div>
            <p className="text-sm mt-6">
              Providing industrial equipment solutions since 2000. Specializing in HV/MV/LV Testing & Monitoring Systems
              and Industrial Valves.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white">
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
                  className="h-5 w-5"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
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
                  className="h-5 w-5"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="hover:text-white"
              >
                About Us
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("testing-section")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="hover:text-white"
              >
                Testing & Monitoring
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("valves-section")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="hover:text-white"
              >
                Industrial Valves
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("partners")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="hover:text-white"
              >
                Partners
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById("news")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="hover:text-white"
              >
                News
              </a>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </nav>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Testing & Monitoring</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/products/omicron" className="hover:text-white">
                OMICRON
              </Link>
              <Link href="/products/eagle-eye" className="hover:text-white">
                EAGLE EYE
              </Link>
              <Link href="/products/elabo" className="hover:text-white">
                ELABO
              </Link>
              <Link href="/products/inepro" className="hover:text-white">
                INEPRO
              </Link>
              <Link href="/products/ap-sensing" className="hover:text-white">
                AP SENSING
              </Link>
              <Link href="/products/b2" className="hover:text-white">
                B2
              </Link>
            </nav>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Industrial Valves</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/products/adca" className="hover:text-white">
                ADCA
              </Link>
              <Link href="/products/tosaca" className="hover:text-white">
                TOSACA
              </Link>
              <Link href="/products/flow-mon" className="hover:text-white">
                FLOW-MON
              </Link>
              <Link href="/products/ldm" className="hover:text-white">
                LDM
              </Link>
              <Link href="/products/atagor" className="hover:text-white">
                ATAGOR
              </Link>
              <Link href="/products/broen-lab" className="hover:text-white">
                BROEN LAB
              </Link>
            </nav>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} F<span className="text-red-600">1</span>RST
            <span className="font-normal italic">tech</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

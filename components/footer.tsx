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
            <p className="text-sm mt-6 text-justify">
              Providing industrial equipment solutions since 2000. Specializing in HV/MV/LV Testing & Monitoring Systems
              and Industrial Valves.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
              <Link href="/collaborations" className="hover:text-white">
                Collaborations
              </Link>
              <Link href="/news" className="hover:text-white">
                News
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </nav>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Testing & Monitoring</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/products/omicron" className="hover:text-white">
                OMICRON Electronics
              </Link>
              <Link href="/products/eagle-eye" className="hover:text-white">
                EAGLE EYE
              </Link>
              <Link href="/products/elabo" className="hover:text-white">
                ELABO
              </Link>
              <Link href="/products/inepro" className="hover:text-white">
                INEPRO Metering
              </Link>
              <Link href="/products/ap-sensing" className="hover:text-white">
                AP SENSING
              </Link>
              <Link href="/products/b2-electronics" className="hover:text-white">
                B2 Electronics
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
          <p className="mt-2">
            Developed by{" "}
            <a
              href="https://www.webappdynamicx.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors duration-200"
            >
              Web App Dynamicx
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

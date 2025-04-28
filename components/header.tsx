"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { X, Menu } from "lucide-react"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    // Prevent scrolling when mobile menu is open
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }

    return () => {
      document.body.style.overflow = "auto"
    }
  }, [isMobileMenuOpen])

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false)
    const section = document.getElementById(sectionId)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        isScrolled ? "bg-[#d8e0e9]/95 backdrop-blur-sm shadow-md" : "bg-[#d8e0e9]"
      }`}
    >
      <div className="container flex h-14 md:h-16 items-center justify-between">
        {/* Left navigation buttons - hidden on mobile */}
        <div className="hidden md:flex items-center space-x-2">
          <Link
            href="/"
            className="bg-[#c4ccd6] px-4 py-1.5 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors"
          >
            Home
          </Link>
          <Link
            href="/about"
            className="bg-[#c4ccd6] px-4 py-1.5 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors"
          >
            About
          </Link>
          <Link
            href="/news"
            className="bg-[#c4ccd6] px-4 py-1.5 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors"
          >
            News
          </Link>
        </div>

        {/* Mobile hamburger menu button */}
        <button
          className="md:hidden flex items-center justify-center bg-[#c4ccd6] p-2 rounded border border-black text-black"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open menu"
          style={{ minHeight: "44px", minWidth: "44px" }}
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Logo in center */}
        <Link href="/" className="absolute left-1/2 transform -translate-x-1/2 flex items-center">
          <div className="flex items-baseline">
            <span className="text-2xl md:text-3xl font-bold text-black">
              F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>
            </span>
            <span className="text-[12px] md:text-[14px] ml-1 text-black font-normal">since 2000</span>
          </div>
        </Link>

        {/* Right navigation buttons - hidden on mobile */}
        <div className="hidden md:flex items-center space-x-2">
          <Link
            href="/collaborations"
            className="bg-[#c4ccd6] px-4 py-1.5 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors"
          >
            Collaborations
          </Link>
          <Link
            href="/contact"
            className="bg-[#c4ccd6] px-4 py-1.5 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Empty div to balance the layout on mobile */}
        <div className="md:hidden w-10"></div>
      </div>

      {/* Mobile sidebar menu - Completely separate from the header */}
      {isMobileMenuOpen && (
        <div className="md:hidden">
          {/* Overlay - Full screen and fixed */}
          <div
            className="fixed inset-0 bg-black/50 z-[998]"
            onClick={() => setIsMobileMenuOpen(false)}
            style={{ top: 0, bottom: 0, left: 0, right: 0 }}
          ></div>

          {/* Sidebar - Full height, fixed position, and high z-index */}
          <div
            className="fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-[#d8e0e9] z-[999] flex flex-col shadow-xl"
            style={{ height: "100vh", overflowY: "auto" }}
          >
            {/* Header - Sticky at the top */}
            <div className="sticky top-0 flex items-center justify-between p-4 border-b border-gray-300 bg-[#d8e0e9] z-10">
              <div className="flex items-baseline">
                <span className="text-3xl font-bold text-black">
                  F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>
                </span>
                <span className="text-[14px] ml-1 text-black font-normal">since 2000</span>
              </div>
              <button
                className="bg-[#c4ccd6] p-2 rounded border border-black text-black"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
                style={{ minHeight: "44px", minWidth: "44px" }}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content - Scrollable */}
            <div className="flex-1 overflow-y-auto py-4 px-6">
              <nav className="flex flex-col space-y-3">
                <Link
                  href="/"
                  className="bg-[#c4ccd6] px-4 py-3 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ minHeight: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  Home
                </Link>
                <Link
                  href="/about"
                  className="bg-[#c4ccd6] px-4 py-3 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ minHeight: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  About
                </Link>
                <Link
                  href="/news"
                  className="bg-[#c4ccd6] px-4 py-3 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ minHeight: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  News
                </Link>
                <Link
                  href="/collaborations"
                  className="bg-[#c4ccd6] px-4 py-3 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ minHeight: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  Collaborations
                </Link>
                <Link
                  href="/contact"
                  className="bg-[#c4ccd6] px-4 py-3 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ minHeight: "44px", display: "flex", alignItems: "center", justifyContent: "center" }}
                >
                  Contact
                </Link>

                <div className="pt-4 border-t border-gray-300 mt-2">
                  <h3 className="text-sm font-medium text-gray-600 mb-2">Sections</h3>
                  <button
                    className="w-full bg-[#c4ccd6] px-4 py-2.5 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors text-center mb-2"
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      scrollToSection("testing-section")
                    }}
                  >
                    Testing & Monitoring
                  </button>
                  <button
                    className="w-full bg-[#c4ccd6] px-4 py-2.5 rounded border border-black text-black hover:bg-[#b6c0cc] transition-colors text-center"
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      scrollToSection("valves-section")
                    }}
                  >
                    Industrial Valves
                  </button>
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

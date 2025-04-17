"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function PartnersPage() {
  const [activeTab, setActiveTab] = useState("all")

  // Testing & Monitoring partners with their products
  const testingPartners = [
    {
      name: "OMICRON",
      category: "HV Testing Equipments",
      description: "Leading provider of testing solutions for electrical power systems",
      logo: "/placeholder.svg?height=80&width=200&text=OMICRON",
      type: "testing",
      productLink: "/products/omicron",
    },
    {
      name: "EAGLE EYE",
      category: "Battery Testing & Monitoring",
      description: "Advanced battery testing and monitoring solutions for critical power applications",
      logo: "/placeholder.svg?height=80&width=200&text=EAGLE+EYE",
      type: "testing",
      productLink: "/products/eagle-eye",
    },
    {
      name: "ELABO",
      category: "Specialized Working Stations",
      description: "Ergonomic and customizable working stations for industrial environments",
      logo: "/placeholder.svg?height=80&width=200&text=ELABO",
      type: "testing",
      productLink: "/products/elabo",
    },
    {
      name: "INEPRO",
      category: "Electricity Metering Solutions",
      description: "Comprehensive metering solutions for energy management",
      logo: "/placeholder.svg?height=80&width=200&text=INEPRO",
      type: "testing",
      productLink: "/products/inepro",
    },
    {
      name: "AP SENSING",
      category: "Cable Monitoring Systems",
      description: "Fiber optic sensing solutions for temperature and acoustic monitoring",
      logo: "/placeholder.svg?height=80&width=200&text=AP+SENSING",
      type: "testing",
      productLink: "/products/ap-sensing",
    },
    {
      name: "B2",
      category: "VLF Testing Equipments",
      description: "Very low frequency testing equipment for medium voltage cables",
      logo: "/placeholder.svg?height=80&width=200&text=B2",
      type: "testing",
      productLink: "/products/b2",
    },
  ]

  // Industrial Valves partners with their products
  const valvesPartners = [
    {
      name: "BROEN",
      category: "On-Off Ball Valves",
      description: "High-quality ball valves for various industrial applications",
      logo: "/placeholder.svg?height=80&width=200&text=BROEN",
      type: "valves",
      productLink: "/products/broen",
    },
    {
      name: "TOSACA",
      category: "Safety Valves",
      description: "Safety valves designed for pressure relief in critical systems",
      logo: "/placeholder.svg?height=80&width=200&text=TOSACA",
      type: "valves",
      productLink: "/products/tosaca",
    },
    {
      name: "ADCA",
      category: "Steam Expert",
      description: "Specialized solutions for steam systems and applications",
      logo: "/placeholder.svg?height=80&width=200&text=ADCA",
      type: "valves",
      productLink: "/products/adca",
    },
    {
      name: "LDM",
      category: "Control & Regulating Valves",
      description: "Precision control valves for industrial process control",
      logo: "/placeholder.svg?height=80&width=200&text=LDM",
      type: "valves",
      productLink: "/products/ldm",
    },
    {
      name: "ATAGOR",
      category: "Anticorrosion Expert",
      description: "Specialized solutions for corrosion prevention in industrial systems",
      logo: "/placeholder.svg?height=80&width=200&text=ATAGOR",
      type: "valves",
      productLink: "/products/atagor",
    },
    {
      name: "BROEN LAB",
      category: "Emergency Showers",
      description: "Safety showers and eyewash stations for laboratory environments",
      logo: "/placeholder.svg?height=80&width=200&text=BROEN+LAB",
      type: "valves",
      productLink: "/products/broen-lab",
    },
    {
      name: "DENZ",
      category: "Water/Waste Valves",
      description: "Specialized valves for water and waste management systems",
      logo: "/placeholder.svg?height=80&width=200&text=DENZ",
      type: "valves",
      productLink: "/products/denz",
    },
    {
      name: "FLOW-MON",
      category: "Flow Indicators",
      description: "Visual and electronic flow indicators for process monitoring",
      logo: "/placeholder.svg?height=80&width=200&text=FLOW-MON",
      type: "valves",
      productLink: "/products/flow-mon",
    },
  ]

  // Combine all partners
  const allPartners = [...testingPartners, ...valvesPartners]

  // Filter partners based on active tab
  const filteredPartners =
    activeTab === "all" ? allPartners : activeTab === "testing" ? testingPartners : valvesPartners

  return (
    <div className="py-12 md:py-24 bg-gradient-to-b from-[#d8e0e9]/50 to-white">
      <div className="container">
        {/* Header section */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold mb-4">Our Partners</h1>
              <p className="text-lg text-gray-700 max-w-2xl">
                F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> has
                established strong partnerships with leading manufacturers worldwide to provide our customers with the
                highest quality industrial equipment and solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8 overflow-x-auto pb-1">
          <button
            className={`px-4 py-2 font-medium ${activeTab === "all" ? "text-primary border-b-2 border-primary" : "text-gray-600 hover:text-primary"}`}
            onClick={() => setActiveTab("all")}
          >
            All Partners
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === "testing" ? "text-primary border-b-2 border-primary" : "text-gray-600 hover:text-primary"}`}
            onClick={() => setActiveTab("testing")}
          >
            Testing & Monitoring
          </button>
          <button
            className={`px-4 py-2 font-medium ${activeTab === "valves" ? "text-primary border-b-2 border-primary" : "text-gray-600 hover:text-primary"}`}
            onClick={() => setActiveTab("valves")}
          >
            Industrial Valves
          </button>
        </div>

        {/* Partners grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPartners.map((partner) => (
            <div
              key={partner.name}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden group"
            >
              <div className={`h-2 ${partner.type === "testing" ? "bg-red-500" : "bg-primary"}`}></div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="relative h-16 w-40">
                    <Image
                      src={
                        partner.logo || `/placeholder.svg?height=80&width=200&text=${encodeURIComponent(partner.name)}`
                      }
                      alt={`${partner.name} logo`}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      partner.type === "testing" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"
                    }`}
                  >
                    {partner.type === "testing" ? "Testing" : "Valves"}
                  </span>
                </div>

                <h3 className="text-xl font-bold mb-1">{partner.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{partner.category}</p>
                <p className="text-gray-600 text-sm mb-4">{partner.description}</p>

                <div className="flex justify-between items-center">
                  <Link
                    href={partner.productLink}
                    className="text-sm font-medium text-primary hover:text-primary/80 flex items-center"
                  >
                    View Products
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 ml-1 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>

                  <a
                    href="#"
                    className="text-sm text-gray-500 hover:text-gray-700 flex items-center"
                    aria-label={`Visit ${partner.name} website`}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Partnership benefits */}
        <div className="mt-16 bg-white rounded-xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-2xl font-bold mb-6">Partnership Benefits</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-[#d8e0e9]/30 rounded-lg p-5">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Quality Assurance</h3>
              <p className="text-gray-600">
                All our partners are industry leaders with proven track records of quality and reliability.
              </p>
            </div>

            <div className="bg-[#d8e0e9]/30 rounded-lg p-5">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Technical Expertise</h3>
              <p className="text-gray-600">
                Our team is trained directly by our partners to provide expert advice and support.
              </p>
            </div>

            <div className="bg-[#d8e0e9]/30 rounded-lg p-5">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold mb-2">Comprehensive Solutions</h3>
              <p className="text-gray-600">
                Our diverse partnerships allow us to offer complete solutions for complex industrial needs.
              </p>
            </div>
          </div>
        </div>

        {/* Become a partner CTA */}
        <div className="mt-12 bg-gradient-to-r from-primary to-primary/80 rounded-xl p-8 text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Interested in becoming a partner?</h2>
              <p className="text-white/90">
                Join our network of industry-leading manufacturers and expand your market reach.
              </p>
            </div>
            <Link href="/contact">
              <Button className="bg-white text-primary hover:bg-gray-100 self-start">Contact Us</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

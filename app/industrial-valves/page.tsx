"use client"

import Image from "next/image"
import ProductButton from "@/components/product-button"
import ContactButton from "@/components/contact-button"

export default function IndustrialValvesPage() {
  const valveProducts = [
    { name: "ABO Valve – Butterfly Valves", href: "/products/abo-valve" },
    { name: "GESA - Pressure & Temperature instruments", href: "/products/gesa" },
    { name: "TOSACA – Safety Valves", href: "/products/tosaca" },
    { name: "LDM – Control & Regulating Valves", href: "/products/ldm" },
    { name: "BROEN LAB Emergency Showers & Laboratory Fittings", href: "/products/broen-lab" },
    { name: "ATAGOR – Anticorrosion Expert", href: "/products/atagor" },
    { name: "FLOW-MON – Flow Indicators", href: "/products/flow-mon" },
  ]

  return (
    <div className="flex flex-col w-full">
      <section className="w-full py-4 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col bg-gradient-to-b from-blue-50 to-white p-4 md:p-6 rounded-xl shadow-lg border-2 border-transparent hover:border-blue-200 transition-all duration-300">
              <div className="mb-4 md:mb-6 text-center min-h-0 md:min-h-[180px] flex flex-col">
                <h2 className="section-heading blue text-blue-700 text-xl md:text-2xl">
                  Control, Regulating, Safety & On/Off Industrial Valves
                </h2>
                <p className="text-gray-700 text-sm md:text-lg mt-3 text-justify flex-grow">
                  High-quality industrial valves and accessories for various applications, ensuring reliability and
                  performance in demanding industrial environments.
                </p>
              </div>

              <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 mb-4 md:mb-8 h-[200px] md:h-[300px] transition-transform duration-300 hover:scale-[1.01]">
                <Image
                  src="/images/Picture 3 - Home - Valves.jpg"
                  width={600}
                  height={400}
                  alt="Industrial Valves"
                  className="object-cover w-full h-full transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-medium">Industrial Valve Systems</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 mb-4 md:mb-8">
                {valveProducts.map((product) => (
                  <ProductButton key={product.href} name={product.name} href={product.href} />
                ))}
              </div>

              <div className="mt-auto flex justify-start">
                <ContactButton email="office@firsttech.ro" phone="+40723229022" label="Contact Sales Office" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}


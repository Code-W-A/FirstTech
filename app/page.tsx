"use client"

import Image from "next/image"
import ProductButton from "@/components/product-button"
import ContactButton from "@/components/contact-button"

export default function Home() {
  const testingProducts = [
    { name: "OMICRON Electronics", href: "/products/omicron" },
    { name: "B2 Electronics – VLF Testing & Diagnostics", href: "/products/b2-electronics" },
    { name: "AP SENSING – Cable Monitoring Systems", href: "/products/ap-sensing" },
    { name: "ELABO – Specialized Working Stations", href: "/products/elabo" },
    { name: "INEPRO – Electricity Metering Solutions", href: "/products/inepro" },
    { name: "EAGLE EYE – Battery Testing & Monitoring", href: "/products/eagle-eye" },
  ]

  const valveProducts = [
    { name: "Valsteam ADCA", href: "/products/adca" },
    { name: "GESA - Pressure & Temperature instruments", href: "/products/gesa" },
    { name: "TOSACA – Safety Valves", href: "/products/tosaca" },
    { name: "LDM – Control & Regulating Valves", href: "/products/ldm" },
    { name: "BROEN LAB Emergency Showers & Laboratory Fittings", href: "/products/broen-lab" },
    { name: "ATAGOR – Anticorrosion Expert", href: "/products/atagor" },
    { name: "FLOW-MON – Flow Indicators", href: "/products/flow-mon" },
  ]

  return (
    <div className="flex flex-col w-full">
      {/* Main Products Section - Two Columns */}
      <section className="w-full py-4 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Testing & Monitoring Column */}
            <div className="flex flex-col bg-gradient-to-b from-red-50 to-white p-4 md:p-6 rounded-xl">
              <div className="mb-4 md:mb-6 text-center min-h-0 md:min-h-[180px] flex flex-col">
                <h2 className="section-heading text-red-700 text-xl md:text-2xl">
                  HV/MV/LV Testing & Monitoring Systems
                </h2>
                <p className="text-gray-700 text-sm md:text-lg mt-3 text-justify flex-grow">
                  Comprehensive solutions for high, medium, and low voltage testing and monitoring systems for
                  industrial applications. Our equipment ensures reliability, safety, and compliance with industry
                  standards.
                </p>
              </div>

              <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 mb-4 md:mb-8 h-[200px] md:h-[300px]">
                <Image
                  src="/images/Picture 1 - Home -Energy.jpg"
                  width={600}
                  height={400}
                  alt="HV/MV/LV Testing & Monitoring Systems"
                  className="object-cover w-full h-full"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-medium">Power Infrastructure & Monitoring</p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 mb-4 md:mb-8">
                {testingProducts.map((product) => (
                  <ProductButton key={product.href} name={product.name} href={product.href} />
                ))}
              </div>

              <div className="mt-auto flex justify-start">
                <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
              </div>
            </div>

            {/* Industrial Valves Column */}
            <div className="flex flex-col bg-gradient-to-b from-blue-50 to-white p-4 md:p-6 rounded-xl">
              <div className="mb-4 md:mb-6 text-center min-h-0 md:min-h-[180px] flex flex-col">
                <h2 className="section-heading blue text-blue-700 text-xl md:text-2xl">
                  Control, Regulating, Safety & On/Off Industrial Valves
                </h2>
                <p className="text-gray-700 text-sm md:text-lg mt-3 text-justify flex-grow">
                  High-quality industrial valves and accessories for various applications, ensuring reliability and
                  performance in demanding industrial environments.
                </p>
              </div>

              <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 mb-4 md:mb-8 h-[200px] md:h-[300px]">
                <Image
                  src="/images/Picture 3 - Home - Valves.jpg"
                  width={600}
                  height={400}
                  alt="Industrial Valves"
                  className="object-cover w-full h-full"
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

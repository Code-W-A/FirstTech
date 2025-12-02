"use client"

import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Main Products Section - Two Columns */}
      <section className="w-full py-4 md:py-12">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Testing & Monitoring Column */}
            <Link href="/energy-testing" className="flex flex-col bg-gradient-to-b from-red-50 to-white p-4 md:p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer hover:scale-[1.02] hover:border-red-300 border-2 border-transparent">
              <div className="mb-4 md:mb-6 text-center min-h-0 md:min-h-[180px] flex flex-col">
                <h2 className="section-heading text-red-700 text-xl md:text-2xl transition-colors duration-300 hover:text-red-800">
                  HV/MV/LV Testing & Monitoring Systems
                </h2>
                <p className="text-gray-700 text-sm md:text-lg mt-3 text-justify flex-grow">
                  Comprehensive solutions for high, medium, and low voltage testing and monitoring systems for
                  industrial applications. Our equipment ensures reliability, safety, and compliance with industry
                  standards.
                </p>
              </div>

              <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 h-[200px] md:h-[300px] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/Picture 1 - Home -Energy.jpg"
                  width={600}
                  height={400}
                  alt="HV/MV/LV Testing & Monitoring Systems"
                  className="object-cover w-full h-full transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-medium">Power Infrastructure & Monitoring</p>
                </div>
              </div>
            </Link>

            {/* Industrial Valves Column */}
            <Link href="/industrial-valves" className="flex flex-col bg-gradient-to-b from-blue-50 to-white p-4 md:p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer hover:scale-[1.02] hover:border-blue-300 border-2 border-transparent">
              <div className="mb-4 md:mb-6 text-center min-h-0 md:min-h-[180px] flex flex-col">
                <h2 className="section-heading blue text-blue-700 text-xl md:text-2xl transition-colors duration-300 hover:text-blue-800">
                  Control, Regulating, Safety & On/Off Industrial Valves
                </h2>
                <p className="text-gray-700 text-sm md:text-lg mt-3 text-justify flex-grow">
                  High-quality industrial valves and accessories for various applications, ensuring reliability and
                  performance in demanding industrial environments.
                </p>
              </div>

              <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 h-[200px] md:h-[300px] transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/Picture 3 - Home - Valves.jpg"
                  width={600}
                  height={400}
                  alt="Industrial Valves"
                  className="object-cover w-full h-full transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-medium">Industrial Valve Systems</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

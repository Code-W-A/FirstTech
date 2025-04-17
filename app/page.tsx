"use client"

import Image from "next/image"
import ProductButton from "@/components/product-button"
import ContactButton from "@/components/contact-button"
import PDFLink from "@/components/pdf-link"
import { CalendarIcon, ChevronRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const testingProducts = [
    { name: "OMICRON – HV/MV/LV Testing Equipments", href: "/products/omicron" },
    { name: "EAGLE EYE – Battery Testing & Monitoring", href: "/products/eagle-eye" },
    { name: "ELABO – Specialized Working Stations", href: "/products/elabo" },
    { name: "INEPRO – Electricity Metering Solutions", href: "/products/inepro" },
    { name: "AP SENSING – Cable Monitoring Systems", href: "/products/ap-sensing" },
    { name: "B2 – VLF Testing Equipments", href: "/products/b2" },
  ]

  const valveProducts = [
    { name: "ADCA – Steam Expert", href: "/products/adca" },
    { name: "TOSACA – Safety Valves", href: "/products/tosaca" },
    { name: "FLOW-MON – Flow Indicators", href: "/products/flow-mon" },
    { name: "LDM – Control & Regulating Valves", href: "/products/ldm" },
    { name: "ATAGOR – Anticorrosion Expert", href: "/products/atagor" },
    { name: "BROEN LAB – Emergency Showers", href: "/products/broen-lab" },
  ]

  const partners = [
    { name: "OMICRON", category: "HV Testing Equipments" },
    { name: "EAGLE EYE", category: "Battery Testing & Monitoring" },
    { name: "ELABO", category: "Specialized Working Stations" },
    { name: "INEPRO", category: "Electricity Metering Solutions" },
    { name: "AP SENSING", category: "Cable Monitoring Systems" },
    { name: "B2", category: "VLF Testing Equipments" },
    { name: "BROEN", category: "On-Off Ball Valves" },
    { name: "TOSACA", category: "Safety Valves" },
    { name: "ADCA", category: "Steam Expert" },
    { name: "LDM", category: "Control & Regulating Valves" },
    { name: "ATAGOR", category: "Anticorrosion Expert" },
    { name: "BROEN LAB", category: "Emergency Showers" },
    { name: "DENZ", category: "Water/Waste Valves" },
    { name: "FLOW-MON", category: "Flow Indicators" },
  ]

  const newsItems = [
    {
      id: 1,
      title:
        'F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> Announces New Partnership with OMICRON',
      date: "2023-11-15",
      excerpt:
        "We are pleased to announce our new partnership with OMICRON, a leading provider of high voltage testing equipment.",
      category: "Partnership",
      image: "/images/news-partnership.png",
    },
    {
      id: 2,
      title: "New Product Line: BROEN LAB Emergency Showers",
      date: "2023-10-22",
      excerpt:
        'F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> introduces a new product line of emergency showers from BROEN LAB, designed for laboratory and industrial safety applications.',
      category: "Product Launch",
      image: "/images/news-partnership.png",
    },
    {
      id: 3,
      title: "Technical Seminar: Advanced Cable Monitoring Systems",
      date: "2023-09-18",
      excerpt:
        "Join our technical seminar on advanced cable monitoring systems featuring the latest technologies from AP SENSING.",
      category: "Event",
      image: "/images/news-partnership.png",
    },
  ]

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section id="home" className="relative w-full min-h-[80vh] flex items-center bg-gray-900 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 bg-pattern-dots opacity-10"></div>

        {/* Content */}
        <div className="container relative z-10 px-4 md:px-6 py-16 md:py-24">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Industrial Equipment <span className="text-red-500">Specialists</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl">
                Providing high-quality HV/MV/LV Testing & Monitoring Systems and Industrial Valves since 2000.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <button
                  onClick={() => document.getElementById("testing-section")?.scrollIntoView({ behavior: "smooth" })}
                  className="industrial-button bg-red-600 hover:bg-red-700"
                >
                  Testing & Monitoring
                  <ChevronRight className="ml-2 h-4 w-4" />
                </button>
                <button
                  onClick={() => document.getElementById("valves-section")?.scrollIntoView({ behavior: "smooth" })}
                  className="industrial-button bg-blue-600 hover:bg-blue-700"
                >
                  Industrial Valves
                  <ChevronRight className="ml-2 h-4 w-4" />
                </button>
              </div>

              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-red-500 mr-3" />
                  <span className="text-gray-200">Quality Products</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-red-500 mr-3" />
                  <span className="text-gray-200">Technical Expertise</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="h-6 w-6 text-red-500 mr-3" />
                  <span className="text-gray-200">Reliable Support</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block">
              <div className="relative rounded-xl overflow-hidden shadow-2xl border border-gray-700">
                <Image
                  src="/images/hero-industrial.png"
                  width={800}
                  height={600}
                  alt="Industrial Equipment"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Red Section - HV/MV/LV Testing & Monitoring */}
      <section id="testing-section" className="w-full py-16 md:py-24 bg-gradient-to-b from-red-50 to-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[1fr_400px] lg:gap-16 xl:grid-cols-[1fr_500px]">
            <div className="flex flex-col justify-center">
              <div className="mb-8">
                <h2 className="section-heading text-red-700">HV/MV/LV Testing & Monitoring Systems</h2>
                <p className="text-gray-700 md:text-lg">
                  Comprehensive solutions for high, medium, and low voltage testing and monitoring systems for
                  industrial applications. Our equipment ensures reliability, safety, and compliance with industry
                  standards.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {testingProducts.map((product) => (
                  <ProductButton key={product.href} name={product.name} href={product.href} />
                ))}
              </div>

              <div className="mt-8">
                <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
              </div>
            </div>

            <div className="flex items-center justify-center">
              <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200">
                <Image
                  src="/images/testing-equipment.png"
                  width={500}
                  height={400}
                  alt="HV/MV/LV Testing Equipment"
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-medium">High Voltage Testing Equipment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blue Section - Industrial Valves & Accessories */}
      <section id="valves-section" className="w-full py-16 md:py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-[400px_1fr] lg:gap-16 xl:grid-cols-[500px_1fr]">
            <div className="flex items-center justify-center">
              <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200">
                <Image
                  src="/images/industrial-valves.png"
                  width={500}
                  height={400}
                  alt="Industrial Valves"
                  className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                  <p className="text-white font-medium">Industrial Valve Systems</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <div className="mb-8">
                <h2 className="section-heading blue text-blue-700">Industrial Valves & Accessories</h2>
                <p className="text-gray-700 md:text-lg">
                  High-quality industrial valves and accessories for various applications, ensuring reliability and
                  performance in demanding industrial environments.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {valveProducts.map((product) => (
                  <ProductButton key={product.href} name={product.name} href={product.href} />
                ))}
              </div>

              <div className="mt-8">
                <ContactButton email="office@firsttech.ro" phone="+40723229022" label="Contact Sales Office" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="w-full py-16 md:py-24 bg-tech-pattern">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="section-heading text-center mx-auto">
              About F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>
            </h2>

            <div className="prose max-w-none">
              <p className="text-lg mb-6">
                Since 2000, F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>{" "}
                has been a leading provider of industrial equipment solutions, specializing in HV/MV/LV Testing &
                Monitoring Systems and Industrial Valves & Accessories.
              </p>

              <p className="mb-6">
                Our company is dedicated to delivering high-quality products and exceptional service to our clients
                across various industries. With a team of experienced professionals, we offer comprehensive solutions
                tailored to meet the specific needs of each customer.
              </p>

              <p className="mb-6">
                F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> partners
                with renowned manufacturers worldwide to bring the best industrial equipment to the market. Our
                expertise in both electrical testing systems and industrial valves allows us to provide integrated
                solutions for complex industrial applications.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4">Company Documents</h3>

              <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                <div className="space-y-2">
                  <PDFLink href="/documents/company-profile.pdf" label="Company Profile (PDF)" />
                  <PDFLink href="/documents/certifications.pdf" label="Quality Certifications (PDF)" />
                  <PDFLink href="/documents/capabilities.pdf" label="Technical Capabilities (PDF)" />
                  <PDFLink href="/documents/case-studies.pdf" label="Case Studies (PDF)" />
                </div>
              </div>

              <h3 className="text-xl font-semibold mt-8 mb-4">Our Mission</h3>

              <p className="mb-6">
                Our mission is to provide innovative and reliable industrial equipment solutions that enhance the
                efficiency, safety, and productivity of our clients' operations. We strive to be a trusted partner for
                all industrial equipment needs, offering expert advice, quality products, and excellent after-sales
                support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section id="partners" className="w-full py-16 md:py-24 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-heading text-center mx-auto">Our Partners</h2>

            <div className="prose max-w-none mb-8 text-center">
              <p className="text-lg mb-6">
                F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> has
                established strong partnerships with leading manufacturers worldwide to provide our customers with the
                highest quality industrial equipment and solutions.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map((partner) => (
                <div key={partner.name} className="industrial-card p-4 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-center">{partner.name}</h3>
                  <p className="text-muted-foreground text-center text-sm mt-1">{partner.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="news" className="w-full py-16 md:py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="section-heading text-center mx-auto mb-12">News & Updates</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {newsItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/news/${item.id}`}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group hover:-translate-y-1"
                >
                  <div className="relative h-48">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-xs font-medium">
                        {item.category}
                      </span>
                      <div className="flex items-center">
                        <CalendarIcon className="h-3.5 w-3.5 mr-1" />
                        <time dateTime={item.date}>
                          {new Date(item.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </time>
                      </div>
                    </div>

                    <h3
                      className="text-xl font-bold mb-3 group-hover:text-primary transition-colors"
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    ></h3>
                    <p
                      className="text-gray-600 text-sm mb-4 line-clamp-2"
                      dangerouslySetInnerHTML={{ __html: item.excerpt }}
                    ></p>

                    <div className="flex items-center text-primary font-medium">
                      Read More
                      <ChevronRight className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 text-center">
              <Link
                href="/news"
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
              >
                View All News
                <ChevronRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

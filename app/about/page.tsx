"use client"

import Link from "next/link"
import Image from "next/image"
import PDFLink from "@/components/pdf-link"
import { ArrowLeft, FileText, Download, Users, Target, Lightbulb, ChevronRight } from "lucide-react"
import { useEffect, useRef } from "react"

export default function AboutPage() {
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const scrollPosition = window.scrollY
        parallaxRef.current.style.transform = `translateY(${scrollPosition * 0.05}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="relative overflow-hidden">
      {/* Parallax Background */}
      <div
        ref={parallaxRef}
        className="absolute inset-0 w-full h-[200%] -z-10 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23172554' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      ></div>

      <div className="container py-12 md:py-24 relative">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          {/* Hero Section - Modern asymmetrical design with consistent colors */}
          <div className="relative w-full rounded-2xl overflow-hidden mb-16 bg-gradient-to-r from-gray-900 to-primary">
            <div className="absolute top-0 right-0 w-2/3 h-full opacity-20">
              <div className="w-full h-full bg-pattern-dots"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center py-12 md:py-16 px-8 md:px-12">
              <div className="z-10">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                  About F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>
                </h1>
                <p className="text-xl text-white/90 mb-8 leading-relaxed">
                  F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> -
                  Industrial equipment specialists since 2000, delivering excellence in testing systems and industrial
                  valves across Europe and beyond.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#our-story"
                    className="px-6 py-3 bg-white text-primary rounded-full font-medium hover:bg-gray-100 transition-colors flex items-center"
                  >
                    Our Story
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </a>
                  <a
                    href="#leadership"
                    className="px-6 py-3 bg-transparent border border-white text-white rounded-full font-medium hover:bg-white/10 transition-colors"
                  >
                    Meet Our Team
                  </a>
                </div>
              </div>
              <div className="relative h-64 md:h-80 lg:h-96 rounded-xl overflow-hidden shadow-2xl transform md:translate-x-12">
                <Image src="/images/company-facility.png" alt="F1RSTtech Headquarters" fill className="object-cover" />
              </div>
            </div>
          </div>

          {/* Company Overview - Modern card with offset image */}
          <div id="our-story" className="mb-24 scroll-mt-24">
            <div className="flex items-center mb-8">
              <div className="h-10 w-1.5 bg-red-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold">Our Story</h2>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gray-50 to-transparent"></div>

                <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
                  <div>
                    <h3 className="text-2xl font-bold mb-6 text-gray-900">Excellence Since 2000</h3>
                    <div className="prose max-w-none">
                      <p className="text-lg mb-6 text-gray-700 leading-relaxed">
                        F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> has
                        been a leading provider of industrial equipment solutions for over two decades, specializing in
                        HV/MV/LV Testing & Monitoring Systems and Industrial Valves & Accessories.
                      </p>
                      <p className="mb-6 text-gray-600">
                        Our company is dedicated to delivering high-quality products and exceptional service to our
                        clients across various industries. With a team of experienced professionals, we offer
                        comprehensive solutions tailored to meet the specific needs of each customer.
                      </p>
                      <p className="text-gray-600">
                        F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>{" "}
                        partners with renowned manufacturers worldwide to bring the best industrial equipment to the
                        market. Our expertise in both electrical testing systems and industrial valves allows us to
                        provide integrated solutions for complex industrial applications.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="aspect-video rounded-xl overflow-hidden shadow-lg transform hover:scale-[1.02] transition-transform duration-300">
                      <Image
                        src="/images/testing-equipment.png"
                        alt="F1RSTtech Facility"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-red-500 rounded-xl -z-10"></div>
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-xl -z-10"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Our Journey - Modern horizontal timeline with consistent colors */}
          <div className="mb-24">
            <div className="flex items-center mb-12">
              <div className="h-10 w-1.5 bg-primary rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold">Our Journey</h2>
            </div>

            <div className="relative">
              <div className="absolute left-0 right-0 h-1 bg-gray-200 top-16 hidden md:block"></div>

              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    year: "2000",
                    title: "Foundation",
                    description: "F1RSTtech was founded in Bucharest, Romania",
                    color: "bg-red-500",
                  },
                  {
                    year: "2010",
                    title: "Market Growth",
                    description: "Became a leading supplier in Eastern Europe",
                    color: "bg-primary",
                  },
                  {
                    year: "2023",
                    title: "Innovation",
                    description: "Launched new product lines and digital solutions",
                    color: "bg-red-500",
                  },
                ].map((item, index) => (
                  <div key={index} className="relative">
                    <div
                      className={`hidden md:flex items-center justify-center w-12 h-12 ${item.color} rounded-full mx-auto mb-6 z-10 shadow-lg`}
                    >
                      <span className="text-white font-bold">{index + 1}</span>
                    </div>

                    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border-t-4 border-t-primary">
                      <div
                        className={`${item.color} text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-3`}
                      >
                        {item.year}
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Our Values - Modern floating cards with consistent colors */}
          <div className="mb-24">
            <div className="flex items-center mb-12">
              <div className="h-10 w-1.5 bg-red-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold">Our Values</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Target className="h-12 w-12 text-red-500" />,
                  title: "Excellence",
                  description:
                    "We strive for excellence in every product and service we provide, ensuring the highest quality standards.",
                  color: "from-red-500/20 to-red-500/5",
                  border: "border-red-200",
                },
                {
                  icon: <Users className="h-12 w-12 text-primary" />,
                  title: "Customer Focus",
                  description:
                    "Our customers are at the center of everything we do, and their satisfaction is our top priority.",
                  color: "from-primary/20 to-primary/5",
                  border: "border-primary/20",
                },
                {
                  icon: <Lightbulb className="h-12 w-12 text-primary" />,
                  title: "Innovation",
                  description:
                    "We continuously innovate to provide cutting-edge solutions that meet evolving industry needs.",
                  color: "from-primary/20 to-primary/5",
                  border: "border-primary/20",
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-br ${value.color} p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${value.border} border backdrop-blur-sm`}
                >
                  <div className="bg-white w-20 h-20 rounded-2xl flex items-center justify-center shadow-md mb-6">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                  <p className="text-gray-700">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Global Presence - Modern split layout with consistent colors */}
          <div className="mb-24">
            <div className="flex items-center mb-12">
              <div className="h-10 w-1.5 bg-primary rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold">Global Presence</h2>
            </div>

            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="grid md:grid-cols-2">
                <div className="relative h-96 md:h-auto">
                  <Image src="/images/news-expansion.png" alt="F1RSTtech Global Map" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/60 to-transparent md:hidden"></div>
                </div>

                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <h3 className="text-2xl font-bold mb-6">Worldwide Operations</h3>
                  <p className="text-lg text-gray-700 mb-8">
                    F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> has
                    established a strong global presence, serving customers across Europe, Asia, and the Middle East
                    with reliable industrial solutions.
                  </p>

                  <div className="space-y-4">
                    {[
                      {
                        title: "European Market",
                        description: "Strong presence in Eastern and Central Europe",
                        color: "bg-primary",
                      },
                      {
                        title: "Asian Expansion",
                        description: "Growing network in Southeast Asia and Middle East",
                        color: "bg-primary",
                      },
                      {
                        title: "International Partnerships",
                        description: "Strategic alliances with global manufacturers",
                        color: "bg-red-500",
                      },
                      {
                        title: "Local Support",
                        description: "Regional offices providing localized customer service",
                        color: "bg-red-500",
                      },
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-4">
                        <div className={`${item.color} w-2 h-full rounded-full flex-shrink-0 mt-1`}></div>
                        <div>
                          <h4 className="font-bold text-gray-900">{item.title}</h4>
                          <p className="text-gray-600">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Leadership Team - Modern profile cards with consistent colors */}
          <div id="leadership" className="mb-24 scroll-mt-24">
            <div className="flex items-center mb-12">
              <div className="h-10 w-1.5 bg-red-500 rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold">Leadership Team</h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  name: "Alexandru Popescu",
                  position: "Chief Executive Officer",
                  bio: "With over 25 years of experience in industrial equipment, Alexandru leads our company vision and strategy.",
                  color: "bg-primary",
                  image: "/images/team-member.png",
                },
                {
                  name: "Maria Ionescu",
                  position: "Technical Director",
                  bio: "Maria brings extensive expertise in electrical testing systems and ensures the highest technical standards.",
                  color: "bg-red-500",
                  image: "/images/team-member.png",
                },
                {
                  name: "Cristian Dumitrescu",
                  position: "Sales Director",
                  bio: "Cristian oversees our global sales operations and develops strategic partnerships worldwide.",
                  color: "bg-primary",
                  image: "/images/team-member.png",
                },
              ].map((person, index) => (
                <div key={index} className="group">
                  <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform group-hover:-translate-y-2 transition-all duration-300">
                    <div className={`h-24 ${person.color}`}></div>
                    <div className="relative px-6 pt-12 pb-6 text-center">
                      <div className="absolute -top-12 left-1/2 transform -translate-x-1/2">
                        <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md">
                          <Image
                            src={person.image || "/placeholder.svg"}
                            alt={person.name}
                            width={96}
                            height={96}
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <h3 className="text-xl font-bold mb-1">{person.name}</h3>
                      <p
                        className={`text-sm font-medium mb-4 ${person.color === "bg-primary" ? "text-primary" : "text-red-500"}`}
                      >
                        {person.position}
                      </p>
                      <p className="text-gray-600">{person.bio}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Company Documents - Modern tabbed layout with consistent colors */}
          <div className="mb-24">
            <div className="flex items-center mb-12">
              <div className="h-10 w-1.5 bg-primary rounded-full mr-4"></div>
              <h2 className="text-3xl font-bold">Company Documents</h2>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-2xl font-bold mb-6">Corporate Documents</h3>
                  <div className="space-y-3">
                    <PDFLink href="/documents/company-profile.pdf" label="Company Profile (PDF)" />
                    <PDFLink href="/documents/certifications.pdf" label="Quality Certifications (PDF)" />
                    <PDFLink href="/documents/capabilities.pdf" label="Technical Capabilities (PDF)" />
                    <PDFLink href="/documents/case-studies.pdf" label="Case Studies (PDF)" />
                    <PDFLink href="/documents/sample-document.pdf" label="Sample Document (PDF)" />
                  </div>

                  <div className="mt-8">
                    <h4 className="font-bold text-lg mb-4">Annual Reports</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {[2023, 2022, 2021, 2020].map((year) => (
                        <a
                          key={year}
                          href={`/documents/annual-report-${year}.pdf`}
                          download
                          className="flex items-center p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                        >
                          <FileText className="h-5 w-5 text-primary mr-2" />
                          <span>{year} Report</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="bg-gray-50 p-8 rounded-xl border border-gray-200">
                    <div className="flex items-center mb-6">
                      <FileText className="h-12 w-12 text-red-500 mr-4" />
                      <div>
                        <h4 className="text-xl font-bold">Corporate Brochure</h4>
                        <p className="text-gray-500">Complete overview of our company</p>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-6">
                      Download our comprehensive corporate brochure to learn more about F
                      <span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>'s
                      history, products, services, and global operations.
                    </p>

                    <a
                      href="/documents/f1rsttech-corporate-brochure.pdf"
                      download
                      className="flex items-center justify-center w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                    >
                      <Download className="h-5 w-5 mr-2" />
                      Download Brochure (3.5 MB)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mission & Vision - Modern overlapping cards with consistent colors */}
          <div className="relative mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-white rounded-3xl transform -rotate-1 -z-10"></div>

            <div className="grid md:grid-cols-2 gap-8 p-8 md:p-12 bg-white rounded-2xl shadow-xl">
              <div className="relative">
                <div className="absolute top-0 left-0 w-20 h-20 bg-primary/10 rounded-full -z-10 transform -translate-x-1/2 -translate-y-1/2"></div>
                <h3 className="text-2xl font-bold mb-6 text-primary">Our Mission</h3>
                <p className="text-gray-700 leading-relaxed">
                  Our mission is to provide innovative and reliable industrial equipment solutions that enhance the
                  efficiency, safety, and productivity of our clients' operations. We strive to be a trusted partner for
                  all industrial equipment needs, offering expert advice, quality products, and excellent after-sales
                  support.
                </p>
              </div>

              <div className="relative">
                <div className="absolute bottom-0 right-0 w-20 h-20 bg-red-500/10 rounded-full -z-10 transform translate-x-1/2 translate-y-1/2"></div>
                <h3 className="text-2xl font-bold mb-6 text-red-600">Our Vision</h3>
                <p className="text-gray-700 leading-relaxed">
                  To be the leading provider of industrial equipment solutions in Europe, recognized for our technical
                  expertise, product quality, and customer service excellence. We aim to drive innovation in industrial
                  technologies while maintaining our commitment to sustainability and environmental responsibility.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

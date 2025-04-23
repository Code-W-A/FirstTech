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

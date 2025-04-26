import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function AdcaPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="industrial-card p-8 mb-8 relative overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/placeholder.svg?height=1200&width=1600&query=steam traps and valves industrial"
              alt="ADCA Steam Expert"
              fill
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/60 to-white/40"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="mb-6">
              <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
                Industrial Valves
              </div>
              <h1 className="text-3xl font-bold text-shadow-strong">ADCA</h1>
              <p className="text-xl text-muted-foreground mt-2 text-shadow-light">Steam Expert</p>
            </div>

            {/* PDF Download Button - Top */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3 text-shadow-light">Featured Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">ADCA Product Overview</p>
                      <p className="text-sm text-gray-500">4.3 MB • PDF Document</p>
                    </div>
                  </div>
                  <a
                    href="#"
                    className="flex items-center px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </a>
                </div>
              </div>
            </div>

            <div className="prose max-w-none mb-8 border-b border-gray-200 pb-8">
              <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to ADCA</h2>
              <p className="text-justify text-shadow-light">
                ADCA is a leading manufacturer of steam equipment and industrial valves with over 40 years of
                experience. Specializing in the design and production of high-quality steam traps, pressure reducing
                stations, control valves, and condensate recovery systems, ADCA provides comprehensive solutions for
                steam and industrial fluid systems.
              </p>

              <p className="text-justify text-shadow-light">
                Our products are designed to improve energy efficiency, reduce operational costs, and ensure reliable
                performance in demanding industrial environments. With a commitment to quality and innovation, ADCA has
                established itself as a trusted partner for industries worldwide.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Steam System Solutions</h3>
              <p className="text-justify text-shadow-light">
                ADCA offers a comprehensive range of products for steam systems, including steam traps, pressure
                reducing valves, control valves, separators, and condensate recovery equipment. Our solutions are
                designed to optimize steam system performance, improve energy efficiency, and reduce maintenance costs.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Key Benefits</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Improved energy efficiency and reduced operational costs
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    High-quality materials and construction for durability in harsh environments
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Comprehensive range of products for complete steam system solutions
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Technical expertise and support for system design and optimization
                  </span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Applications:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Food and beverage processing</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Pharmaceutical manufacturing</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Chemical processing</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Textile industry</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">District heating systems</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Power generation</span>
                </div>
              </div>

              {/* Certification Banner */}
              <div className="mt-8 mb-4">
                <div className="relative h-16 md:h-20 bg-transparent">
                  <Image
                    src="/diverse-certification-marks.png"
                    alt="ADCA Certifications and Quality Standards"
                    fill
                    className="object-contain"
                    style={{ objectPosition: "center" }}
                  />
                </div>
                <p className="text-xs text-center text-gray-500 mt-2 text-shadow-light">
                  ADCA products are certified to the highest international standards and quality requirements
                </p>
              </div>
            </div>

            {/* Additional Documentation */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3">Additional Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">ADCA Technical Catalog</p>
                      <p className="text-sm text-gray-500">6.8 MB • PDF Document</p>
                    </div>
                  </div>
                  <a
                    href="#"
                    className="flex items-center px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for ADCA Solutions</h3>
              <p className="mb-6 text-justify text-shadow-light">
                For more information about ADCA products and their applications, please contact our sales team. We can
                provide you with comprehensive product documentation, technical specifications, and customized solutions
                based on your specific requirements.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <ContactButton email="office@firsttech.ro" phone="+40723229022" label="Contact Sales Office" />
              </div>
            </div>
          </div>
        </div>

        {/* Full-size diagram image */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6">ADCA Steam System Solutions</h3>
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <div className="aspect-[16/9] relative">
              <Image
                src="/placeholder.svg?height=900&width=1600&query=steam system diagram industrial"
                alt="ADCA Steam System Solutions Diagram"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive overview of ADCA steam traps, valves, and condensate recovery systems
          </p>
        </div>
      </div>
    </div>
  )
}

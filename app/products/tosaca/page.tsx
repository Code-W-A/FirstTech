import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function TosacaPage() {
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
              src="/placeholder.svg?height=1200&width=1600&query=industrial safety valves"
              alt="TOSACA Safety Valves"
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
              <h1 className="text-3xl font-bold text-shadow-strong">TOSACA</h1>
              <p className="text-xl text-muted-foreground mt-2 text-shadow-light">Safety Valves</p>
            </div>

            {/* PDF Download Button - Top */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3 text-shadow-light">Featured Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">TOSACA Product Overview</p>
                      <p className="text-sm text-gray-500">3.2 MB • PDF Document</p>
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
              <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to TOSACA</h2>
              <p className="text-justify text-shadow-light">
                TOSACA is a leading manufacturer of high-quality safety valves for industrial applications. With decades
                of experience in valve design and manufacturing, TOSACA has established itself as a trusted provider of
                pressure relief solutions for critical systems in various industries.
              </p>

              <p className="text-justify text-shadow-light">
                Our safety valves are designed to protect equipment and personnel by reliably relieving excess pressure
                in systems, preventing potential damage and hazardous situations. TOSACA valves are known for their
                precision, durability, and compliance with international standards.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Safety Valve Solutions</h3>
              <p className="text-justify text-shadow-light">
                TOSACA offers a comprehensive range of safety valves for different applications and industries. Our
                product line includes conventional safety valves, pilot-operated safety valves, and specialized valves
                for specific media and operating conditions. Each valve is designed to provide reliable pressure relief
                while maintaining system integrity and safety.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Key Benefits</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">Reliable pressure relief for system protection</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    High-quality materials and construction for durability
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Compliance with international standards and certifications
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Precise set pressure and tight reseating for optimal performance
                  </span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Applications:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Steam and boiler systems</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Oil and gas processing</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Chemical and petrochemical industries</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Power generation</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Pharmaceutical manufacturing</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Food and beverage processing</span>
                </div>
              </div>

              {/* Certification Banner */}
              <div className="mt-8 mb-4">
                <div className="relative h-16 md:h-20 bg-transparent">
                  <Image
                    src="/diverse-certification-marks.png"
                    alt="TOSACA Certifications and Quality Standards"
                    fill
                    className="object-contain"
                    style={{ objectPosition: "center" }}
                  />
                </div>
                <p className="text-xs text-center text-gray-500 mt-2 text-shadow-light">
                  TOSACA products are certified to the highest international standards and quality requirements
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
                      <p className="font-medium">TOSACA Technical Catalog</p>
                      <p className="text-sm text-gray-500">5.1 MB • PDF Document</p>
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
              <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for TOSACA Solutions</h3>
              <p className="mb-6 text-justify text-shadow-light">
                For more information about TOSACA products and their applications, please contact our sales team. We can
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
          <h3 className="text-xl font-semibold mb-6">TOSACA Safety Valve Solutions</h3>
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <div className="aspect-[16/9] relative">
              <Image
                src="/placeholder.svg?height=900&width=1600&query=safety valve diagram industrial"
                alt="TOSACA Safety Valve Solutions Diagram"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive overview of TOSACA safety valves for various industrial applications
          </p>
        </div>
      </div>
    </div>
  )
}

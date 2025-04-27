import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"
import { ProductImageGallery } from "@/components/product-image-gallery"

export default function LdmPage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
          {/* Product Images */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <ProductImageGallery
              images={[
                {
                  src: "/images/ldm-valves.png",
                  alt: "LDM Control & Regulating Valves",
                },
              ]}
            />
          </div>

          {/* Product Information */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="industrial-card p-8 h-full">
              <div className="mb-6">
                <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
                  Industrial Valves
                </div>
                <h1 className="text-3xl font-bold">LDM</h1>
                <p className="text-xl text-muted-foreground mt-2">Control & Regulating Valves</p>
              </div>

              {/* PDF Download Button - Top */}
              <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
                <h4 className="text-sm font-medium mb-3">Featured Documentation</h4>
                <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FileText className="h-10 w-10 text-red-500 mr-3" />
                      <div>
                        <p className="font-medium">LDM Product Overview</p>
                        <p className="text-sm text-gray-500">2.4 MB • PDF Document</p>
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
                <h2 className="text-2xl font-semibold mb-4">Welcome to LDM</h2>
                <p className="text-justify">
                  LDM is a leading European manufacturer of industrial valves for the power, chemical, and process
                  industries. With over 100 years of experience, LDM specializes in control valves, pressure reducing
                  valves, safety valves, and other industrial applications.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">Key Products</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify">
                      Control Valves - DN15-600/PN16-400/550°C/threaded-flanged-welded ends
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify">
                      Pressure Reducing Valves - DN25-400/PN16-400/550°C/threaded-flanged-welded ends
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify">
                      Desuperheaters - DN25-300/PN16-400/550°C/threaded-flanged-welded ends
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify">Butterfly Valves - DN80-1600/PN10-40/400°C/flanged-welded ends</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify">
                      Safety Valves - DN15-200/PN16-400/550°C/threaded-flanged-welded ends
                    </span>
                  </li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4">Applications</h3>
                <p className="text-justify">
                  LDM valves are designed for a wide range of applications including power generation, district heating,
                  chemical industry, oil & gas, food processing, and other industrial processes. Their products are
                  known for high quality, reliability, and performance in demanding conditions.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4">Certifications</h3>
                <p className="text-justify">
                  LDM's products are manufactured according to ISO 9001:2015 quality management systems and comply with
                  international standards and directives including PED 2014/68/EU, ATEX 2014/34/EU, API, and ASME.
                </p>
              </div>

              {/* Certification Banner */}
              <div className="mt-8 mb-4">
                <div className="relative h-16 md:h-20 bg-transparent">
                  <Image
                    src="/diverse-certification-marks.png"
                    alt="LDM Certifications and Quality Standards"
                    fill
                    className="object-contain"
                    style={{ objectPosition: "center" }}
                  />
                </div>
                <p className="text-xs text-center text-gray-500 mt-2">
                  LDM products are certified to the highest international standards and quality requirements
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Documentation */}
        <div className="industrial-card p-8 mb-8">
          <h3 className="text-xl font-semibold mb-6">Additional Documentation</h3>
          <div className="p-4 bg-white rounded-md border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FileText className="h-10 w-10 text-red-500 mr-3" />
                <div>
                  <p className="font-medium">LDM Complete Catalog</p>
                  <p className="text-sm text-gray-500">5.8 MB • PDF Document</p>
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

        {/* Contact Section */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-4">Contact Us for LDM Solutions</h3>
          <p className="mb-6 text-justify">
            For more information about LDM products and their applications, please contact our technical team. We can
            provide you with comprehensive product documentation, technical specifications, and customized solutions
            based on your specific requirements.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <ContactButton email="office@firsttech.ro" phone="+40723229022" label="Contact Sales Office" />
          </div>
        </div>
      </div>
    </div>
  )
}

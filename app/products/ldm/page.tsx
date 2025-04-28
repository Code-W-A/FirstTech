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

        <div className="industrial-card p-8 mb-8">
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
            <h2 className="text-2xl font-semibold mb-4">Welcome to LDM Valves</h2>
            <p className="text-justify">
              LDM is strongly export-oriented company with more than 220 employees and LDM industrial valves can be
              found worldwide particularly in power generation, industrial processes, heating, ventilation, air
              conditioning, gas industry and other applications. LDM product range includes control valves, shut-off
              valves and safety valves in pressure ranges from PN 6 to PN 630 and dimensions from DN 10 to DN 600. The
              wide product portfolio is a reason why LDM valves can be found in almost all fields of human activities
              where it is necessary to control a flow, pressure or temperature.
            </p>

            <p className="text-justify">
              LDM has also well-established and certified integrated quality management system according to standards
              ISO 9001, ISO 14001 and OHSAS 18001 which it is ensuring permanent quality and a high level of all company
              processes.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4">PRODUCTS</h3>

            <h4 className="text-lg font-semibold mt-6 mb-3">Control & Shut-Off valves</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  RV200 (2xx) 2/3 ways, body material CI-CS-SS, DN15-600, flanges PN16-40, Tmax 500˚C, Ex
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  RV300 (3xx) 2 ways, body material CS-SS, DN15-400, flanges-weldings PN16-63, Tmax 550 ˚C, Ex
                </span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3">Control valves</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  RV100 (1xx) 2/3 ways, body material Brass-CI, DN15-150, threaded-flanges PN16-25, Tmax 150˚C
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">RV700 / RV800 / RV900 / G special application valves</span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3">Shut-off valves</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  UV100 (1xx) 2 ways, body material CI, DN15-300, flanges PN16, Tmax 300˚C
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  UV200 (2xx) 2 ways, body material CI-CS-SS, DN15-400, flanges PN16-40, Tmax 400˚C, Ex
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">UV500/900 special application valves</span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3">Pressure & temperature regulators</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  RD100 (1xxx) 2 ways, body material Brass-CI, DN15-50, threaded-flanges PN16-25, Tmax 180˚C,
                  differential-output-input
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  RD200 (2xxx) 2 ways, body material CI, DN65-150, threaded-flanges PN16-25, Tmax 180˚C,
                  differential-output-input-bypass
                </span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3">Safety valves</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  PV61 (61xx) body material CI-CS, DN15-400, flanges PN16-100, Tmax 450˚C, full lift open bonnet
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  PV63 (63xx) body material CI-CS-SS, DN15-400, flanges PN16-100, Tmax 400˚C, full lift closed bonnet
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  PV25 (25xx) body material CI-CS-SS, DN15-200, flanges PN16-40, Tmax 450˚C, proportional closed bonnet
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">SIZ1508/9 special safety valves & accessories</span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3">Check valves - Check closing valves</h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">ZV200 body material CS-SS, DN15-200, flanges PN16-40, Tmax 400˚C</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify">
                  UV/ZV926 body material CS, DN15-65, flanges-weldings PN16-630, Tmax 600˚C
                </span>
              </li>
            </ul>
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
        <div className="industrial-card p-8 mb-8">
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

        {/* Product Images - Now below all content */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6">Product Images</h3>
          <ProductImageGallery
            images={[
              {
                src: "/images/ldm-valves.png",
                alt: "LDM Control & Regulating Valves",
              },
            ]}
          />
        </div>
      </div>
    </div>
  )
}

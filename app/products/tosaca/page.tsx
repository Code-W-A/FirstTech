import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function TosacaPage() {
  return (
    <div
      className="container py-12 md:py-24"
      style={{
        backgroundImage: "url('/images/tosaca/tosaca-valves.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        backgroundBlendMode: "overlay",
        backgroundColor: "rgba(255, 255, 255, 0.95)",
      }}
    >
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="industrial-card p-8 mb-8 relative overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/tosaca/tosaca-valves.png"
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
              <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to Tosaca world</h2>
              <p className="text-justify text-shadow-light">
                TOSACA is the specialist manufacturer of safety relief valves with a complete range of the size DN15-400
                (½ to 20″), rating PN16-100 (class150-2500), and all types of materials such as nodular, carbon steel,
                low temperature carbon steel, stainless steel, Inconel, Duplex, SuperDuplex and special coating in
                ECTFE/Halar/Niflon.
              </p>

              <p className="text-justify text-shadow-light">
                All TOSACA safety relief valves are designed, manufactured and certified according CE/ASME regulations.
                The products comply with the Pressure Equipment Directives 2014/68/EU and ATEX 2014/34/EU, as well as
                with the regulations in force for each of the sectors and corresponding applications. They are designed
                and manufactured under strict quality control ISO 9001: 2015.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">OPERATION</h3>
              <p className="text-justify text-shadow-light">
                TOSACA safety relief valves are a direct spring-loaded suitable for gas, liquid and steam service. The
                seat can be metal-metal, PTFE or Viton. The safety valves are set at ambient temperature.
              </p>

              <p className="text-justify text-shadow-light">
                Backpressure 10%. If backpressure is {">"}10% of set pressure, then you must put bellows. The allowable
                tolerances or limits as applicable on the operating characteristics are as follows:
              </p>

              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Set pressure: +- 3% of set pressure. The operating pressure should not exceed 90% of set pressure.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Lift: not lower than the value specified by the manufacturer.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Overpressure: Compressible fluids: 10%, Incompressible fluids: 25%, Fire case: 21%
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Blowdown: not greater than the value stated by the TOSACA, but within the following limits:
                    Compressible fluids: minimum 7% maximum 10%, Incompressible fluids: minimum: 7% maximum: 20%
                  </span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Key Features</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Complete size range: DN15-400</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">High pressure rating: PN16-100</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Various material options available</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">CE/ASME certified products</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Compliant with PED and ATEX directives</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">ISO 9001:2015 quality control</span>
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
                src="/images/tosaca/tosaca-valves.png"
                alt="TOSACA Safety Valve Models and Options"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive overview of TOSACA safety valve models and available options
          </p>
        </div>
      </div>
    </div>
  )
}

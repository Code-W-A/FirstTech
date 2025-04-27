import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function FlowMonPage() {
  return (
    <div
      className="container py-12 md:py-24"
      style={{
        backgroundImage:
          "url('https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Flow-Mon-88lFIBnnt8St4siotkbSruTSsUxSNe.png')",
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
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Flow-Mon-88lFIBnnt8St4siotkbSruTSsUxSNe.png"
              alt="Flow-Mon Flow Measurement Solutions"
              fill
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/60 to-white/40"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="mb-6">
              <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
                Flow Measurement
              </div>
              <h1 className="text-3xl font-bold text-shadow-strong">Flow-Mon</h1>
              <p className="text-xl text-muted-foreground mt-2 text-shadow-light">
                Flow Indicators and Measurement Systems
              </p>
            </div>

            {/* PDF Download Button - Top */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3 text-shadow-light">Featured Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">Flow-Mon Product Overview</p>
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
              <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to Flow-Mon</h2>
              <p className="text-justify text-shadow-light">
                Flow-Mon is a specialist manufacturer of flow indicators and switches, turbine meters and sight glasses
                producing cost effective and robust flow solutions to industry for almost 50 years.
              </p>

              <p className="text-justify text-shadow-light">
                Our range of products from simple low-cost sight indicators to large capacity flow rate indicators and
                switches for heavy industrial use. Our products are suitable for a wide range of applications including
                oil, water, chemicals and gas which are chemical resistant, accurate and can be fitted with several
                switch or output options for use in hazardous environments.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                Multi-Industry Flow Solutions (CE-PED / ISO9001 / ATEX)
              </h3>
              <p className="text-justify text-shadow-light">
                Flow-Mon have supplied flow solutions for oil, water, compressed air, gas and steam applications to a
                broad range of industries including Steel Production, Power generation, Petrochemical, Automotive,
                Mining, Marine, Paper & Pulp for almost 50 years. We provide our customers with quality and reliable
                products with a long service life suited for the harshest of industrial environments.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">PRODUCTS RANGE</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Double Window Sight Glass Indicator – DN8-400 / 250˚C / 40 bar / CS-SS / threaded-flanged-welded
                    ends
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Large Series - Flow Rate Indicator – DN8-200 / 350˚C / 200 bar / CI-CS-SS-PTFE-Al-Bz-PVC /
                    threaded-flanged-welded ends / Flow 0-5000 l/min /+-3% accuracy
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Medium Series - Flow Rate Indicator – DN8-50 / 350˚C / 200 bar / CI-CS-SS-PTFE-Al-Bz-PVC /
                    threaded-flanged/welded ends / Flow 0-800 l/min / +-3% accuracy
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Low Flow Series - Flow Rate Indicator – DN8-50 / 350˚C / 200 bar / CI-CS-SS-PTFE-Al-Bz-PVC /
                    threaded-flanged ends / Flow 0-3500 l/min / +-3% accuracy
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Wafer – Flow Rate Indicator – DN80-300 / 350˚C / 200 bar / CI-CS-SS / Flow 0-3500 l/min / +-3%
                    accuracy
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Plastic Sight Glass Indicator – DN8-25 / 80˚C / 10 bar / Polycarbonate / Flow 0-40 l/min / threaded
                    ends
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Rising Ball Sight Flow Indicator – DN8-40 / 200˚C / 16 bar / SS-Bz / threaded ends / Flow 0-450
                    l/min
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Spinner Style Sight Flow Indicator – DN8-40 / 200˚C / 16 bar / SS-Bz / threaded ends / Flow 0-200
                    l/min
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Small Series Flow Rate Indicator – DN8-25 / 330˚C / 200 bar / CI-CS-SS-PTFE-Al-Bz-PVC /
                    threaded-flanged- wafer ends / Flow 0-800 l/min / +-3% accuracy
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Turbine Flowmeters – DN15-50 / 280˚C / 250 bar / CI-CS-SS-PTFE-Al-Bz-PVC / threaded-flanged- TRI
                    Clamp ends / Flow 0-800 l/min / +-0,5% accuracy
                  </span>
                </li>
              </ul>
            </div>

            {/* Additional Documentation */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3">Additional Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">Flow-Mon Complete Catalog</p>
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

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for Flow-Mon Solutions</h3>
              <p className="mb-6 text-justify text-shadow-light">
                For more information about Flow-Mon products and their applications, please contact our technical team.
                We can provide you with comprehensive product documentation, technical specifications, and customized
                solutions based on your specific requirements.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
              </div>
            </div>
          </div>
        </div>

        {/* Full-size diagram image */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6">Flow-Mon Flow Measurement Solutions</h3>
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <div className="aspect-[16/9] relative">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Flow-Mon-88lFIBnnt8St4siotkbSruTSsUxSNe.png"
                alt="Flow-Mon Flow Measurement Solutions"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive overview of Flow-Mon flow measurement solutions for industrial applications
          </p>
        </div>
      </div>
    </div>
  )
}

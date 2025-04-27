import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function APSensingPage() {
  return (
    <div
      className="container py-12 md:py-24"
      style={{
        backgroundImage: "url('/images/ap-sensing-diagram.png')",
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
              src="/images/ap-sensing-diagram.png"
              alt="AP Sensing Cable Monitoring Diagram"
              fill
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/60 to-white/40"></div>
          </div>

          {/* Content - Removed white background container */}
          <div className="relative z-10">
            <div className="mb-6">
              <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
                Testing & Monitoring
              </div>
              <h1 className="text-3xl font-bold text-shadow-strong">AP SENSING</h1>
              <p className="text-xl text-muted-foreground mt-2 text-shadow-light">Cable Monitoring Systems</p>
            </div>

            <div className="prose max-w-none mb-8 border-b border-gray-200 pb-8">
              <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to AP Sensing</h2>
              <p className="text-justify text-shadow-light">
                AP Sensing is the Distributed Temperature Sensing (DTS) and Distributed Acoustic Sensing (DAS) solution
                provider for monitoring the temperature and vibrations in your power grid. With references in
                transmission and distribution, land cables, subsea cables and superconductors, we ensure proper
                monitoring of your network.
              </p>
              <p className="text-justify text-shadow-light">
                We develop our fiber-optic sensing solutions based on the tradition of HP/Agilent Technologies, the
                world leader in optical test and measurement for over 35 years. Building on HP/Agilent's processes and
                knowledge, we have established ourselves as the leading solution provider for distributed fiber-optical
                sensing in a wide range of applications.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">The DTS monitoring system</h3>
              <p className="text-justify text-shadow-light">
                Could monitor up to 80 km long medium and high voltage power cables per channel and is based on
                innovative Code Correlation technology. The DTS system could detect cable faults on all cable length,
                the faults on cable joints and cable terminations and also could determine a potential problem based on
                load profile of cable and a prediction software RTTR (Real Time Thermal Rating). It uses as temperature
                sensor a fiber optical multi-mode.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">The DAS monitoring system</h3>
              <p className="text-justify text-shadow-light">
                Could monitor up to 70 km long medium and high voltage cables per channel, and is based on 2P Squared
                technology. The DAS system could detect cable faults on all lengths of power cable and on cable joints
                and could detect any unauthorized attempts to access the power cable. The DAS system use as acoustic
                sensor, a fiber optical single-mode.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Fiber-optic advantages:</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Distributed temperature and acoustic / vibration measurements along the entire circuit, providing
                    thousands of data points
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Accurate measurements not compromised by strain or EMI
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Perfect base to compute precise power ratings (RTTR), burial depth and for machine-learning event
                    detection
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Precise detection and classification of critical events such as thermal overload, third-party events
                    (digging, anchoring) and cable faults
                  </span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                Applications for our DTS/DAS solutions:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">High Voltage DC / High Voltage AC power cables</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Underground power cables</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Export and array cables</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Interconnectors</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Joints and terminations</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Utility tunnels</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Overhead lines</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Transformers</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Substation equipments</span>
                </div>
              </div>

              {/* Certification Banner */}
              <div className="mt-8 mb-4">
                <div className="relative h-16 md:h-20 bg-transparent">
                  <Image
                    src="/images/ap-sensing-certifications.png"
                    alt="AP Sensing Certifications and Quality Standards"
                    fill
                    className="object-contain"
                    style={{ objectPosition: "center" }}
                  />
                </div>
                <p className="text-xs text-center text-gray-500 mt-2 text-shadow-light">
                  AP Sensing products are certified to the highest international standards and quality requirements
                </p>
              </div>
            </div>

            {/* Additional Documentation - Moved above Contact Us section */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3">Additional Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">AP Sensing Complete Overview</p>
                      <p className="text-sm text-gray-500">1.2 MB • PDF Document</p>
                    </div>
                  </div>
                  <a
                    href="/documents/ap-sensing-overview.pdf"
                    download="AP-Sensing-Overview.pdf"
                    className="flex items-center px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for AP SENSING Solutions</h3>
              <p className="mb-6 text-justify text-shadow-light">
                For more information about AP SENSING products and their applications, please contact our technical
                team. We can provide you with comprehensive product documentation, technical specifications, and
                customized solutions based on your specific requirements.
              </p>

              {/* Added PDF download button near the contact information as well */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
              </div>
            </div>
          </div>
        </div>

        {/* Full-size diagram image */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6">AP SENSING Cable Monitoring System Diagram</h3>
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <div className="aspect-[16/9] relative">
              <Image
                src="/images/ap-sensing-diagram.png"
                alt="AP Sensing Cable Monitoring Diagram"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive diagram showing HVDC & HVAC Transmission Cables, Distribution Cables, Array Cables, Export
            Cables, and Interconnection Cables
          </p>
        </div>
      </div>
    </div>
  )
}

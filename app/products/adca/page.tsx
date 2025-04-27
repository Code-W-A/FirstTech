import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function AdcaPage() {
  return (
    <div
      className="container py-12 md:py-24"
      style={{
        backgroundImage: "url('/images/adca/adca-valves.png')",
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
            <Image src="/images/adca/adca-valves.png" alt="ADCA Valves" fill className="object-cover opacity-25" />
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
              <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">VALSTEAM – ADCA – ADCAPure – ADCAMat</h2>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                ADCA – Complete range for steam and industrial fluid systems
              </h3>

              <h4 className="text-lg font-medium mt-6 mb-3">Steam Traps</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Thermodinamic DN10-25 / PN40 / 400˚C / threaded/flanged/welded ends / CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Float & Thermostatic DN15-100 / PN16-40 / 250˚C / threaded/flanged/welded ends / CI-CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Inverted Bucked DN15-50 / PN16-40 / 400˚C / threaded/flanged/welded ends / CI-CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Thermostatic DN10-50 / PN16-40 / 250˚C / threaded/flanged/welded ends / Brass-CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Bimetallic DN15-125 / PN16-100 / 525˚C / threaded/flanged/welded ends / CS-SS
                  </span>
                </li>
              </ul>

              <h4 className="text-lg font-medium mt-6 mb-3">Pressure Regulators</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Pressure reducing valves DN15-150 / PN16-40 / 250˚C / threaded/flanged/welded ends / CI-CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Pressure sustaining valves DN15-100 / PN16-40 / 300˚C / threaded/flanged/welded ends / CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Blanketing valves DN15-25 / PN16 / 130˚C / flanged ends / SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">Pressure reducing stations</span>
                </li>
              </ul>

              <h4 className="text-lg font-medium mt-6 mb-3">Control Valves</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    2-way control valves DN15-200 / PN16-40 / 400˚C / threaded/flanged ends / CI-CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    3-way control valves DN15-150 / PN16-40 / 300˚C / flanged ends / CI-CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Blow down valves DN20-50 / PN16-40 / 400˚C / flanged ends / CS-SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">TDS valves DN15-40 / PN16-40 / 400˚C / flanged ends / CS-SS</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Overflow valves DN15-80 / PN16-40 / 400˚C / flanged ends / CS-SS
                  </span>
                </li>
              </ul>

              <h4 className="text-lg font-medium mt-6 mb-3">Self-acting temperature control valves</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Direct acting TR valves DN15-25 / PN16-40 / 400˚C / flanged/threaded ends / CS-SS
                  </span>
                </li>
              </ul>

              <h4 className="text-lg font-medium mt-6 mb-3">Instrumentation</h4>
              <p className="text-shadow-light">
                Pressure transmitters, digital controllers, temperature probes, conductivity probes, 3/2 way solenoid
                valves, digital indicators, filter regulators, position indicators, etc.
              </p>

              <h4 className="text-lg font-medium mt-6 mb-3">Pipeline ancillaries</h4>
              <p className="text-shadow-light">
                Air & Gas vents, Strainers, Check valves, On-Off valves, Vacuum breakers, Sight glasses, Pressure &
                level gauges, Cocks & Siphones
              </p>

              <h4 className="text-lg font-medium mt-6 mb-3">Actuators</h4>
              <p className="text-shadow-light">Pneumatic and electric linear actuators & accessories</p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                ADCAPure – Complete range for Pharmaceutical, Food, Cosmetic, Fine chemical industries, clean steam,
                clean air, nitrogen, oxygen, WFI, etc.
              </h3>

              <h4 className="text-lg font-medium mt-6 mb-3">Steam Traps</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Thermostatic DN8-25 / PN6 / 165˚C / ASME-ISO-DIN Clamp ends / SS
                  </span>
                </li>
              </ul>

              <h4 className="text-lg font-medium mt-6 mb-3">Pressure Regulators</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Pressure reducing valves DN8-80 / PN8-16 / 180˚C / ASME-ISO-DIN Clamp ends / SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Pressure sustaining valves DN8-50 / PN8 / 180˚C / ASME-ISO-DIN Clamp ends / SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    Blanketing valves DN15-25 / PN6-16 / 130˚C / ASME-ISO-DIN Clamp ends / SS
                  </span>
                </li>
              </ul>

              <h4 className="text-lg font-medium mt-6 mb-3">Control Valves</h4>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    2-way control valves DN15-100 / PN16 / 170˚C / ASME Clamp or ETO ends / SS
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-shadow-light">
                    3-way control valves DN15-100 / PN16 / 170˚C / ASME Clamp or ETO ends / SS
                  </span>
                </li>
              </ul>

              <h4 className="text-lg font-medium mt-6 mb-3">Safety valves</h4>
              <p className="text-shadow-light">DN20-40 / PN16 / 180˚C / ASME Clamp ends / SS</p>

              <h4 className="text-lg font-medium mt-6 mb-3">Pipeline ancillaries</h4>
              <p className="text-shadow-light">
                Air vents, Check valves, On-Off valves, Vacuum breakers, Sight glasses, Pressure gauges
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">ADCAMat</h3>
              <p className="text-shadow-light">
                Mechanical or electric condensate recovery units, Flash steam heat recovery systems, Pressure reducing
                stations, Heat transfer stations, Sampling stations, Pumps & pump traps, Humidity separators, Steam
                injectors, Steam-water mixers, Packaged Units, Skids, Sample coolers, Direct steam humidifiers, etc.
              </p>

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
          <h3 className="text-xl font-semibold mb-6">ADCA Product Catalog</h3>
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <div className="aspect-[16/9] relative">
              <Image src="/images/adca/adca-valves.png" alt="ADCA Product Catalog" fill className="object-contain" />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive overview of ADCA valve models and options
          </p>
        </div>
      </div>
    </div>
  )
}

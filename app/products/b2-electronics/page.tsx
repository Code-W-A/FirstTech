import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function B2ElectronicsPage() {
  return (
    <div
      className="container py-12 md:py-24"
      style={{
        backgroundImage: "url('/images/b2-electronics-equipment.png')",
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
              src="/images/b2-electronics-equipment.png"
              alt="B2 Electronics Equipment"
              fill
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-white/60 to-white/40"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="mb-6">
              <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
                Testing & Monitoring
              </div>
              <h1 className="text-3xl font-bold text-shadow-strong">B2 Electronics</h1>
              <p className="text-xl text-muted-foreground mt-2 text-shadow-light">VLF Testing & Diagnostics</p>
            </div>

            <div className="prose max-w-none mb-8 border-b border-gray-200 pb-8">
              <p className="text-justify text-shadow-light">
                B2 Electronics GmbH with its business division B2 High-Voltage is an internationally operating company,
                which develops, manufactures and distributes practically oriented high voltage equipment for simple
                cable testing, cable diagnostics and on-site oil testing. Systems by B2 are benchmark worldwide for
                innovation, low weight, compact dimensions and usability and prove themselves with energy suppliers all
                over the world.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">The VLF diagnostics systems</h3>
              <p className="text-justify text-shadow-light">
                from B2 Electronics GmbH are extremely compact, portable and modular. They provide users with a clear
                statement about the quality and condition of a medium or high voltage network. The VLF high voltage
                generators (HVA) together with Partial Discharge and Tan Delta diagnostics systems provide a fully
                comprehensive testing and diagnostics system.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Tan Delta measurement systems</h3>
              <p className="text-justify text-shadow-light">
                Tan Delta – also called dissipation factor – is a proven, simple and reliable test method for confirming
                the overall dielectric condition of cables or other electrical plant and infrastructure. The VLF
                diagnostics system ca be upgrade to measure the dissipation factor of the medium and high voltage cable
                insulation.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">The PD measurement systems</h3>
              <p className="text-justify text-shadow-light">
                from B2 Electronics GmbH allows the precise localization of PD faults in medium and high voltage cables
                and their connections (joints and terminations), often caused by mechanical damage due to a faulty
                installation process.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">B2 Suite® Software</h3>
              <p className="text-justify text-shadow-light">
                provides a comprehensive "all-in-one" software solution for testing, diagnosis and management with a
                comprehensive database.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                The BA series of on-site oil testers
              </h3>
              <p className="text-justify text-shadow-light">
                from B2 have ultrafast switch-off time and offers a clear detection of breakdown. The use of modern
                mineral or silicon oils, as well as new ester-fluids generates new challenges for oil testing. An
                ultrafast switch-off time ({"<"} 5 µs) is essential, for reliable, trustworthy and repeatability of any
                series of tests performed. Moreover, the direct measurement of the output voltage and the oscillographic
                display of the arc event present a precise and reliable analysis of the breakdown. The test results
                enable plant operators to evaluate the condition of the insulating oil, allowing them to assess on the
                need for substitution of the oil.
              </p>

              {/* Certification Banner */}
              <div className="mt-8 mb-4">
                <p className="text-center mb-4 font-medium">
                  B2 Electronics is an ISO 9001:2015, CE certificated company.
                </p>
              </div>
            </div>

            {/* Additional Documentation */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3">Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">B2 Electronics Technical Specifications</p>
                      <p className="text-sm text-gray-500">1.2 MB • PDF Document</p>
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
              <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for B2 Electronics Solutions</h3>
              <p className="mb-6 text-justify text-shadow-light">
                For more information about B2 Electronics products and their applications, please contact our technical
                team. We can provide you with comprehensive product documentation, technical specifications, and
                customized solutions based on your specific requirements.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
              </div>
            </div>
          </div>
        </div>

        {/* Full-size diagram image */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6">B2 Electronics Testing Equipment</h3>
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <div className="aspect-[16/9] relative">
              <Image
                src="/images/b2-electronics-equipment.png"
                alt="B2 Electronics Testing Equipment"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive overview of B2 Electronics VLF testing and diagnostics equipment
          </p>
        </div>
      </div>
    </div>
  )
}

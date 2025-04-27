import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Download, FileText, CheckCircle } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function IneproPage() {
  return (
    <div
      className="container py-12 md:py-24"
      style={{
        backgroundImage: "url('/images/inepro/meter-red-1.jpeg')",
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
          {/* Background Image Grid */}
          <div className="absolute inset-0 z-0 grid grid-cols-3 grid-rows-2 gap-1">
            <div className="relative">
              <Image
                src="/images/inepro/meter-red-1.jpeg"
                alt="INEPRO Electricity Meter"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative">
              <Image
                src="/images/inepro/meter-red-2.jpeg"
                alt="INEPRO Electricity Meter"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative">
              <Image
                src="/images/inepro/dual-meters.jpeg"
                alt="INEPRO Dual Electricity Meters"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative">
              <Image
                src="/images/inepro/portable-meter.jpeg"
                alt="INEPRO Portable Electricity Meter"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative">
              <Image
                src="/images/inepro/current-transformer.jpeg"
                alt="INEPRO Current Transformer"
                fill
                className="object-contain"
              />
            </div>
            <div className="relative">
              <Image
                src="/images/inepro/meter-side.jpeg"
                alt="INEPRO Electricity Meter Side View"
                fill
                className="object-contain"
              />
            </div>
            <div className="absolute inset-0 bg-white/80"></div>
          </div>

          {/* Content */}
          <div className="relative z-10">
            <div className="mb-6">
              <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
                Testing & Monitoring
              </div>
              <h1 className="text-3xl font-bold text-shadow-strong">INEPRO</h1>
              <p className="text-xl text-muted-foreground mt-2 text-shadow-light">Electricity Metering Solutions</p>
            </div>

            <div className="prose max-w-none mb-8 border-b border-gray-200 pb-8">
              <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to Inepro Metering</h2>
              <p className="text-justify text-shadow-light">
                Discover our premium quality metering solutions and our OEM options. With more than 32 years of
                experience, our expert team is here to work with you to supply or develop innovative electricity meters
                tailored to your needs.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Ambition series electricity meters</h3>
              <p className="text-justify text-shadow-light">
                Our Ambition electricity meters are easy to install and have advanced communication capabilities through
                features such as the WAGO Push-in CAGE CLAMP® and Bluetooth. The Ambition series supports various wiring
                configurations, including 3-phase 4-wire, 3-phase 3-wire, Aron, Delta and single-phase 2-wire.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">PRO series electricity meters</h3>
              <p className="text-justify text-shadow-light">
                Our PRO series electricity meters are high-quality metering solutions designed for the top segment of
                the market. The meters are MID-approved for billing purposes and offer the accuracy and compliance
                required for professional applications. They can be produced with one, two or three modules, up to 100
                A, for monitoring the electric energy in single-phase or three phase circuits.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">N series electricity meters</h3>
              <p className="text-justify text-shadow-light">
                Our N series electricity meters have been developed with a focus on load balancing for EV charging,
                making them highly suitable for effective energy management in power distribution at different points in
                a building or facility. The N series electricity meters are the most economical single phase or three
                phase meters available in two variants: direct or indirect connection. Those high-performance meters
                features Modbus RTU-RS485 and is suitable for all applications requiring accuracy.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">PRO CT series current transformers</h3>
              <p className="text-justify text-shadow-light">
                In addition to our practical PRO CT current transformers, we developed the PRO CT Split Core for
                existing installations where removing rails and cable lugs makes installation challenging. Additionally,
                the PRO CT offers exceptional durability and low maintenance requirements. The user-centric design
                enhances operational efficiency, making it the perfect choice for reliable and straightforward
                electrical metering.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">PRO-Flex series electricity meters</h3>
              <p className="text-justify text-shadow-light">
                Discover our PRO-Flex electricity meters, which are ideal for mobile energy users at locations such as
                campsites or marinas, to accurately measure the energy consumption of different devices. The PRO-Flex
                electricity meter eliminates the need for expensive infrastructure in multiple locations. This electric
                meter actually offers the solution for measuring the energy consumption of mobile devices and mobile or
                changing users.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Certificates</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">MID Certification</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">CE Marking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">2014/32/EU Standard</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    IEC 62052-11, IEC 62053-21, IEC 62053-23 Standards
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">EN 50470-1 and EN 50470-3 Standards</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">ISO 9001:2015 Company Certification</span>
                </li>
              </ul>
            </div>

            {/* Additional Documentation */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3">Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">INEPRO Product Catalog</p>
                      <p className="text-sm text-gray-500">3.8 MB • PDF Document</p>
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
              <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for INEPRO Solutions</h3>
              <p className="mb-6 text-justify text-shadow-light">
                For more information about INEPRO products and their applications, please contact our technical team. We
                can provide you with comprehensive product documentation, technical specifications, and customized
                solutions based on your specific requirements.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

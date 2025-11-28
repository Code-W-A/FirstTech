import Link from "next/link"
import { ArrowLeft, CheckCircle } from "lucide-react"
import ContactButton from "@/components/contact-button"
import DocumentDownloadCard from "@/components/DocumentDownloadCard"
import Image from "next/image"

export default function AboValvePage() {
  return (
    <div className="container py-12 md:py-12">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/industrial-valves"
          className="inline-flex items-center text-primary hover:text-primary/80 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Industrial Valves
        </Link>

        <div className="industrial-card p-8 mb-8">
          <div className="mb-6">
            <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
              Industrial Valves
            </div>
            <h1 className="text-3xl font-bold text-shadow-strong">ABO Valve</h1>
            <p className="text-xl text-muted-foreground mt-2 text-shadow-light">
              Centric – bicentric – triple eccentric butterfly valves
            </p>
          </div>

          {/* Main Image */}
          <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 mb-8 h-[300px] md:h-[400px]">
            <Image
              src="/documents/ABO/main-picture-abo.png"
              fill
              alt="ABO Valve Industrial Solutions"
              className="object-contain"
            />
          </div>

          <div className="prose max-w-none border-b border-gray-200 pb-8">
            <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to ABO Valve</h2>
            <h3 className="text-xl font-semibold mb-4 text-shadow-strong">
              EUROPEAN engineering tradition on a global scale
            </h3>
            <p className="text-justify text-shadow-light">
              ABO Valve is the largest manufacturer of butterfly valves in the Czech Republic. We are shaping the future
              and operation of many industries involving the regulation of water, air, oil, fuel or chemicals. The high
              quality of our products and individual expert solutions for each customer, including thorough and prompt
              advice and communication, is our priority. Our company's most important goal is to build the trust of our
              customers for whom we will be the clear and only choice.
            </p>

            <p className="text-justify text-shadow-light">
              ABO Valves is a certified company ISO9001/14001/45001, our products come with CE, API, ATEX, etc
              certification.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
              Multi-industry butterfly valve solutions
            </h3>
            <p className="text-justify text-shadow-light">Our products are effectively used in many areas comprehending:</p>
            <p className="text-justify text-shadow-light">
              Waste- Potable-Heating water, Petroleum products, Fuel, Oil, Oil derivatives, Pulp, Paper stock, Gas, Steam,
              Condensate, Air, Bitumen, Beverage and Food, Sea water, etc.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Products</h3>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">
              Centric butterfly valves (Series 500/600/900)
            </h4>
            <p className="text-justify text-shadow-light mb-2">soft seat(class A) - bidirectional</p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Connection Waffer/LUG/Flanges – DN32-2200 - PN6/10/16/class 150 - Tmax 200°C
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Body GG25/GGG40/A216WCB/CF8M/LCC/C95500/C95800 - Disc CF8/CF8M/Brass/GGG40/etc
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Seat (class A) – NBR/EPDM/PTFE/Silicon/Hypalon/Viton/etc
                </span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">Bi-centric butterfly valves (Series 2E)</h4>
            <p className="text-justify text-shadow-light mb-2">
              soft seat(class A), metal-metal seat(class C) - bidirectional
            </p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Connection Waffer/LUG/Flanges – DN50-600 - PN6/10/16/25/40/class 150/300 - Tmax 325°C
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Body A216WCB/CF8M/LCC -Disc CF8/CF3M/CA-40 - Seat (class A/C) – R-PTFE/Inconnel
                </span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">
              Bi-centric butterfly valves (Series 2E3)
            </h4>
            <p className="text-justify text-shadow-light mb-2">metal seat(class A) - bidirectional</p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Connection Waffer/LUG/Flanges – DN150-2000 - PN6/10/16/25/40 - Tmax 80°C
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Body GGG40/GGG50 - Disc GGG40/GGG50 - Seat (class A) – 1.4301
                </span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">
              Triple eccentric butterfly valves (Series 3E)
            </h4>
            <p className="text-justify text-shadow-light mb-2">metal seat – unidirectional class A/B</p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Connection Waffer/LUG/Flanges – DN50-600 - PN6/10/16/25/40/class 150/300 - Tmax 500°C
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Body A216WCB/CF8M/AISI316/LCC/etc - Disc stainless steel - Seat (class A) / stainless steel+graphite
                </span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">Knife Gate Valves (Series 200/300)</h4>
            <p className="text-justify text-shadow-light mb-2">soft seat (class A), metal seat(class C) - unidirectional</p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Connection Waffer/LUG – DN50-1200 - PN6/10/16 - Tmax 200°C
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Body GG25/CF8M - Knife AISI304/316 - Seat (class A) / EPDM/NBR/Viton
                </span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">Swing Check Valves (Series 700/800)</h4>
            <p className="text-justify text-shadow-light mb-2">soft seat (class A), metal seat(class C) - unidirectional</p>
            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Connection Waffer – DN50-1200 - PN6/10/16/25 - Tmax 125°C
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-justify text-shadow-light">
                  Body GGG40/C95800 - Plate CF8/C95800 - Seat (class A) / EPDM/NBR/Lintegral
                </span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">Other Valves</h4>
            <p className="text-justify text-shadow-light">
              SS Ball Valves (DN15-100) / Ball Check valves (DN25-400) / Diaphragm Valves (DN15-300) / Y strainer
              (DN15-300)
            </p>
          </div>

          {/* Additional Documentation */}
          <div className="mt-6 pt-4 mb-8">
            <h4 className="text-sm font-medium mb-3 text-shadow-light">Additional Documentation</h4>

            <DocumentDownloadCard
              title={"ABO Valves Complete Catalogue"}
              fileName={"ABO Valves catalogue.pdf"}
              folder="ABO"
            />
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact us for ABO Valve solutions</h3>
            <p className="mb-6 text-justify text-shadow-light">
              For more information about ABO Valve products and their applications, please contact our technical team. We
              can provide you with comprehensive product documentation, technical specifications, and customized solutions
              based on your specific requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <ContactButton email="office@firsttech.ro" phone="+40723229022" label="Contact Sales Office" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


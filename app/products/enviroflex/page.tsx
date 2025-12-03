import Link from "next/link"
import { ArrowLeft, CheckCircle } from "lucide-react"
import ContactButton from "@/components/contact-button"
import DocumentDownloadCard from "@/components/DocumentDownloadCard"
import Image from "next/image"

export default function EnviroflexPage() {
  return (
    <div className="container py-12 md:py-12">
      <div className="max-w-5xl mx-auto">
        <Link href="/energy-testing" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Energy Testing
        </Link>

        <div className="industrial-card p-8 mb-8">
          <div className="mb-6">
            <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-red-100 text-red-800 border border-red-200">
              Oil Regeneration & Re-refining
            </div>
            <h1 className="text-3xl font-bold text-shadow-strong">ENVIROFLEX</h1>
            <p className="text-xl text-muted-foreground mt-2 text-shadow-light">
              Used Oil Treatment and Re-refining Technologies
            </p>
          </div>

          {/* Main Images */}
          <div className="space-y-6 mb-8">
            <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 h-[300px] md:h-[400px]">
              <Image
                src="/images/enviroflex/poza-1-enviroflex.png"
                fill
                alt="ENVIROFLEX Oil Treatment Systems"
                className="object-contain"
              />
            </div>
            <div className="relative rounded-lg overflow-hidden shadow-lg border border-gray-200 h-[300px] md:h-[400px]">
              <Image
                src="/images/enviroflex/poza-2-enviroflex.png"
                fill
                alt="ENVIROFLEX Regeneration Equipment"
                className="object-contain"
              />
            </div>
          </div>

          <div className="prose max-w-none border-b border-gray-200 pb-8">
            <p className="text-justify text-shadow-light">
              Enviroflex Altöltechnik GmbH is a leading provider of turnkey solutions for the re-refining of used motor
              and industrial lubricants. Our advanced systems include:
            </p>

            <ul className="space-y-2 mb-4">
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Water and light fuel separation by Distillation Towers
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Multi-stage Wiped Film or Short Path Evaporation under high vacuum (up to 0.1 mbar a)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Final decolorization and purification using reactivable Activated Bauxite Polishing Units by
                  reactivable Activated Bauxite (TURBOSORB)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  We are one of the few companies manufacturing oil polishing units for both black base oils
                  (POLISHLUBE) and transformer oils (REGENX), using reactivable bauxite that can be regenerated hundreds
                  of times. We also supply mixed and formulated Adsorbents for various applications.
                </span>
              </li>
            </ul>

            <p className="text-justify text-shadow-light">
              Enviroflex Group is certified according to ISO 9001:2015 and HSE-MS standards. All our equipment is
              manufactured in compliance with CE regulations and relevant European safety and quality standards.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Products</h3>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">
              Transformer Oil Purification & Regeneration Plant ReGenX/RePureX – Stationary or Mobile
            </h4>
            <p className="text-justify text-shadow-light mb-4 italic">
              (Other applications – Base oil upgrade, Hydraulic oil regeneration, Diesel treatment, Paraffin
              decolorization)
            </p>

            <p className="text-justify text-shadow-light font-semibold mt-4">Purification:</p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Capacity – 500…12000 l/h</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Off-line / In-line versions</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Water, combustible gas & air, particulate matter and dirt removal
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Tan Delta & Dielectric Strength improvement</span>
              </li>
            </ul>

            <p className="text-justify text-shadow-light font-semibold mt-4">Regeneration</p>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Regeneration of aged transformer oil to new condition according to IEC60422 & IEC60269
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Reducing Power Factor and gassing tendency</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Removal & Reduction of Silicon, Acidity, Sulfur odor & Color content
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Interfacial Tension & Oxidation stability</span>
              </li>
            </ul>

            <p className="text-justify text-shadow-light mt-4">
              Purification & regeneration plants can be delivered alone or combined.
            </p>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">
              Used Lubricant RE-refinery ReLubeX
            </h4>

            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Production of Base Lube Oil & Distilled Fuel from used motor oil & used lubricants
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Base Oil with API Group II</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Extracting light fuel and heavy distilled fuel (Diesel)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Heavy hydrocarbon Residue used at Asphalts Factories
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Evaporation/Distillation process under low & high vacuum by Vacuum distillation Towers & Short-path
                  Evaporators
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Different Base Oil viscosities by vacuum setting and several distillations Maximum base lube oil
                  recovery up to 82%
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">High Vacuum Pressure, up to 0.3 mbar a</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Low evaporation temperature, Max. 310° C (preventing any cracking)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Polishing/ Decolorization by Activated Sorbent</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Sorbent Reactivation hundreds of times</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Different plant feed amount Capacities, 1 ton/day up to 100 ton/day
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">
                  Product without any bad smell, Stable product, no color degradation, no emission, usage of chemical
                  scrubber, and activated carbon filter for preventing any air pollution
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-shadow-light mt-0.5">•</span>
                <span className="text-justify text-shadow-light">Short investment payback period (1-3 years)</span>
              </li>
            </ul>

            <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-strong">Other products</h4>
            <p className="text-justify text-shadow-light mb-2">
              Combined Belt Filter Press & Belt Thickener for municipal and industrial Sludge Dewatering
            </p>
            <p className="text-justify text-shadow-light">Composting plants and accessories</p>
          </div>

          {/* Additional Documentation */}
          <div className="mt-6 pt-4 mb-8">
            <h4 className="text-sm font-medium mb-3 text-shadow-light">Additional Documentation</h4>

            <div className="space-y-3">
              <DocumentDownloadCard title={"ReGenX Product Information"} fileName={"ReGenX.pdf"} folder="ENVIROFLEX" />

              <DocumentDownloadCard
                title={"RePureX Product Information"}
                fileName={"RePureX.pdf"}
                folder="ENVIROFLEX"
              />

              <DocumentDownloadCard
                title={"Used-Lubricant Re-refinery Solutions"}
                fileName={"Used-Lubricant Re-refinery.pdf"}
                folder="ENVIROFLEX"
              />
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact us for ENVIROFLEX solutions</h3>
            <p className="mb-6 text-justify text-shadow-light">
              For more information about ENVIROFLEX Valves products and their applications, please contact our technical
              team. We can provide you with comprehensive product documentation, technical specifications, and customized
              solutions based on your specific requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


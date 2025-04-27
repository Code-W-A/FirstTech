import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"
import ProductImageGallery from "@/components/product-image-gallery"

export default function AtagorPage() {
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
                  src: "/images/atagor/atagor-systems.png",
                  alt: "ATAGOR Anticorrosion Protection Systems",
                },
              ]}
            />
          </div>

          {/* Product Information */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="industrial-card p-8 h-full">
              <div className="mb-6">
                <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
                  Pipeline Protection
                </div>
                <h1 className="text-3xl font-bold text-shadow-strong">ATAGOR</h1>
                <p className="text-xl text-muted-foreground mt-2 text-shadow-light">
                  Active and passive corrosion protection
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
                        <p className="font-medium">ATAGOR Product Overview</p>
                        <p className="text-sm text-gray-500">3.6 MB • PDF Document</p>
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
                <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">
                  Active and passive corrosion protection for gas/power pipes & fittings
                </h2>
                <p className="text-justify text-shadow-light">
                  Since 15 years we proudly operate as leaders in our trade. We employ a variety of advanced
                  anticorrosive pipeline protection systems. We are proud that during the same time we induced many
                  technologies ingas and power industry, which become standards and significantly improved quality and
                  safety of key installations.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Key Technologies</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">
                      Inover Casing Filler technology which protects casing pipes
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">
                      Viscoelasting coatings with exceptional insulation capabilities
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">
                      Service repairs and pipeline reinforcement standards with use of composite materials
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">
                      PUPP first automatized method of mechanical protection of field joints, used in drilling
                      technology
                    </span>
                  </li>
                </ul>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Inover Wax</h3>
                <p className="text-justify text-shadow-light">
                  Cold applied petrolatum tape complies with PN EN12068 (world&apos;s first passive corrosion prevention
                  system for pipelines), -30…+50˚C, class A acc DIN30672 & EN12068.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Inover Casing Filler</h3>
                <p className="text-justify text-shadow-light">
                  Preventing solution for new pipelines prevents electrolytes from entering the casing pipes or
                  rehabilitation for existing pipelines by eliminating the electrolytic short circuits and stopping the
                  corrosion process. Inside or outside casing pipes. Ecological safety approved by Hygienic Institute.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">PUR Polyurethane Coatings</h3>
                <p className="text-justify text-shadow-light">
                  Hand or cartridge applied PUR secures steel and cast iron pipelines, welded connections, induction
                  bends, structures, containers and fittings in ground or above ground constructions. High abrasive,
                  mechanical and chemical resistance ({">"}13MPa).
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                  Pipes structural repair system – Composite & reinforcement materials
                </h3>
                <p className="text-justify text-shadow-light">
                  We provide both solutions that comply with EN ISO24817/2017 & ASME PCC-2
                </p>

                <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-light">MCU system (moisture cured)</h4>
                <p className="text-justify text-shadow-light">
                  A high strength water activated fiberglass composite pre-impregnated systems. It is designed for
                  restoring the structural strenght of degraded pipe varying geometries. It restores defects, adding up
                  to 80% thickness up to 10MPa. The system also includes filler & primer in hydrophobic version.
                </p>

                <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-light">Wet lay-up system</h4>
                <p className="text-justify text-shadow-light">
                  On-site applications that reinforce pipes in aggressive environments by containing hoop and axial
                  loads. The high-strength composite repair system uses an epoxy resin and tri-axial glass or carbon
                  fiber renforcement for customizable operations.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                  In field services and trenchless technologies
                </h3>
                <p className="text-justify text-shadow-light">
                  Live Leak Sealing – Coating & Rehab Jobs – Pipelines diagnostic & Survey
                  <br />
                  Inover & Inover F – in field or factory epoxy resin & glass fiber laminate of pipes
                  <br />
                  Cathodic protection
                  <br />
                  Centering spacers and accessories
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                  FiberFlo – Composite pipes and fittings system GRP for power generation & industry
                </h3>
                <p className="text-justify text-shadow-light">
                  GRP system benefits – high abrasion resistance, low pumping costs, low wight – low installing costs,
                  low coefficient of thermal linear expansion ({`<`}0.2%), +150˚C, max PN40, high chemical resistance,
                  long life service max 50 years, maintenance free.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">PRODUCTS</h3>

                <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-light">Pipes</h4>
                <p className="text-justify text-shadow-light">
                  DN25-2000, PN4-40, tmax 150 ˚C, connections flanged, laminated, glued, welding, type A, B, D & E
                  according DIN16965-4 & DIN16965-5, thermal insulation and leak monitoring.
                </p>

                <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-light">Fittings</h4>
                <p className="text-justify text-shadow-light">
                  Elbows 30-45-90˚ (DIN16966-2), reducers (DIN16966-5), T joints (DIN16966-4), plugs (DIN16966 &
                  EN1092-1), stub flanges (DIN16966-6 & EN1092-1), butt-joints (DIN16966-8), etc.
                </p>

                <h4 className="text-lg font-semibold mt-6 mb-3 text-shadow-light">Tanks & Vessels</h4>
                <p className="text-justify text-shadow-light">
                  DN600-4000, L 0.5-12 m, PN16, vertical & horizontal oriented.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Applications</h3>
                <p className="text-justify text-shadow-light">
                  Heating & Geothermal industry, Waste-Incineration plants, Cellulose & paper industry, Ship building,
                  Chemical industry, Sewage treatment, Water pumping stations, Mining, etc.
                </p>
              </div>

              {/* Additional Documentation */}
              <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
                <h4 className="text-sm font-medium mb-3 text-shadow-light">Additional Documentation</h4>
                <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FileText className="h-10 w-10 text-red-500 mr-3" />
                      <div>
                        <p className="font-medium">ATAGOR Technical Catalog</p>
                        <p className="text-sm text-gray-500">5.2 MB • PDF Document</p>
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
                <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for ATAGOR Solutions</h3>
                <p className="mb-6 text-justify text-shadow-light">
                  For more information about ATAGOR products and their applications, please contact our sales team. We
                  can provide you with comprehensive product documentation, technical specifications, and customized
                  solutions based on your specific requirements.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <ContactButton email="office@firsttech.ro" phone="+40723229022" label="Contact Sales Office" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-size diagram image */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6 text-shadow-strong">ATAGOR Anticorrosion Protection Systems</h3>
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <div className="aspect-[16/9] relative">
              <Image
                src="/images/atagor/atagor-systems.png"
                alt="ATAGOR Anticorrosion Protection Systems"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive overview of ATAGOR anticorrosion protection systems for pipelines and industrial applications
          </p>
        </div>
      </div>
    </div>
  )
}

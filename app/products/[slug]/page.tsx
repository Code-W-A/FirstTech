import { notFound } from "next/navigation"
import ContactButton from "@/components/contact-button"
import PDFLink from "@/components/pdf-link"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"

// This would typically come from a database or CMS
const products = [
  {
    slug: "omicron",
    name: "OMICRON",
    title: "HV Testing Equipments",
    description:
      "OMICRON is a global leader in innovative testing and diagnostic solutions for electrical power systems. Their comprehensive range of high voltage testing equipment ensures the reliability and safety of electrical infrastructure.",
    email: "tehnic@firsttech.ro",
    phone: "+40726722011",
    category: "testing",
    image: "/images/omicron-equipment.png",
    documents: [
      { href: "/documents/omicron-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/omicron-technical-specs.pdf", label: "Technical Specifications" },
      { href: "/documents/omicron-user-manual.pdf", label: "User Manual" },
    ],
    productLines: [
      {
        name: "Primary Testing Equipment",
        products: [
          {
            code: "CPC 100",
            description: "Universal primary injection test set for testing CTs, VTs, power transformers, and more",
            specs: ["Output current: up to 800 A", "Output voltage: up to 2 kV", "Frequency range: 15 Hz to 400 Hz"],
          },
          {
            code: "COMPANO 100",
            description: "Portable primary injection test set for basic testing tasks",
            specs: ["Output current: up to 100 A", "Output voltage: up to 230 V", "Frequency: DC or line frequency"],
          },
        ],
      },
      {
        name: "Secondary Testing Equipment",
        products: [
          {
            code: "CMC 356",
            description: "Universal relay test set and commissioning tool",
            specs: [
              "6 current outputs: up to 64 A / 860 VA",
              "4 voltage outputs: up to 300 V",
              "Frequency range: 0 to 3 kHz",
            ],
          },
          {
            code: "CMC 430",
            description: "Lightweight, portable protection test set",
            specs: ["6 current outputs: up to 12.5 A", "4 voltage outputs: up to 300 V", "Frequency range: 0 to 3 kHz"],
          },
        ],
      },
    ],
  },
  {
    slug: "eagle-eye",
    name: "EAGLE EYE",
    title: "Battery Testing & Monitoring",
    description:
      "EAGLE EYE provides advanced battery testing and monitoring solutions for critical power applications. Their systems ensure the reliability of backup power systems through continuous monitoring and diagnostics.",
    email: "tehnic@firsttech.ro",
    phone: "+40726722011",
    category: "testing",
    image: "/images/eagle-eye-system.png",
    documents: [
      { href: "/documents/eagle-eye-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/eagle-eye-manual.pdf", label: "User Manual" },
      { href: "/documents/eagle-eye-datasheet.pdf", label: "Technical Datasheet" },
    ],
    productLines: [
      {
        name: "Battery Monitoring Systems",
        products: [
          {
            code: "BMS-500",
            description: "Comprehensive battery monitoring system for large installations",
            specs: [
              "Monitors up to 500 cells",
              "Voltage range: 1.5V to 16V per cell",
              "Communication: Ethernet, Modbus",
            ],
          },
          {
            code: "BMS-100",
            description: "Compact battery monitoring system for small to medium installations",
            specs: [
              "Monitors up to 100 cells",
              "Voltage range: 1.5V to 16V per cell",
              "Communication: Ethernet, Modbus",
            ],
          },
        ],
      },
      {
        name: "Battery Testing Equipment",
        products: [
          {
            code: "BT-2000",
            description: "Portable battery tester for field service",
            specs: ["Test current: up to 100A", "Voltage range: 0-60V", "Internal resistance measurement"],
          },
          {
            code: "BT-5000",
            description: "Advanced battery analyzer for laboratory use",
            specs: ["Test current: up to 500A", "Voltage range: 0-300V", "Impedance spectroscopy"],
          },
        ],
      },
    ],
  },
  {
    slug: "ldm",
    name: "LDM",
    title: "Control & Regulating Valves",
    description:
      "LDM is a Czech export-oriented company with more than 220 employees. LDM industrial valves can be found worldwide particularly in power generation, industrial processes, heating, cooling and refrigeration. As an industry leader, LDM produces high-quality control valves, shut-off valves, safety valves, and other industrial valve solutions.",
    email: "office@firsttech.ro",
    phone: "+40723229022",
    category: "valves",
    image: "/images/ldm-valves.png",
    documents: [
      { href: "/documents/ldm-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/ldm-technical-data.pdf", label: "Technical Data Sheets" },
      { href: "/documents/ldm-selection-guide.pdf", label: "Selection Guide" },
    ],
    productLines: [
      {
        name: "Control & Shut-Off valves",
        products: [
          {
            code: "RV306",
            description: "2/3-ways, body material Cl-CS-SS, DN15-300, PN16-40, Tmax 550°C",
            specs: [
              "Sizes: DN15-300",
              "Pressure rating: PN16-40",
              "Temperature: up to 550°C",
              "Materials: Cast Iron, Carbon Steel, Stainless Steel",
            ],
          },
          {
            code: "RV805",
            description: "2-ways, body material CS-SS, DN15-600, PN16-400, Tmax 600°C",
            specs: [
              "Sizes: DN15-600",
              "Pressure rating: PN16-400",
              "Temperature: up to 600°C",
              "Materials: Carbon Steel, Stainless Steel",
            ],
          },
        ],
      },
      {
        name: "Control valves",
        products: [
          {
            code: "G92",
            description: "2-ways, body material CS-SS, DN15-150, PN16-40, Tmax 400°C",
            specs: [
              "Sizes: DN15-150",
              "Pressure rating: PN16-40",
              "Temperature: up to 400°C",
              "Materials: Carbon Steel, Stainless Steel",
            ],
          },
          {
            code: "G93",
            description: "3-ways, body material CS-SS, DN15-150, PN16-40, Tmax 400°C",
            specs: [
              "Sizes: DN15-150",
              "Pressure rating: PN16-40",
              "Temperature: up to 400°C",
              "Materials: Carbon Steel, Stainless Steel",
            ],
          },
        ],
      },
      {
        name: "Pressure & temperature regulators",
        products: [
          {
            code: "RD102",
            description: "2-ways, body material CS-SS, DN15-150, pressure ranges PN16-40, Tmax 350°C",
            specs: [
              "Sizes: DN15-150",
              "Pressure rating: PN16-40",
              "Temperature: up to 350°C",
              "Materials: Carbon Steel, Stainless Steel",
            ],
          },
          {
            code: "RD103",
            description: "3-ways, body material CS-SS, DN15-150, pressure ranges PN16-40, Tmax 350°C",
            specs: [
              "Sizes: DN15-150",
              "Pressure rating: PN16-40",
              "Temperature: up to 350°C",
              "Materials: Carbon Steel, Stainless Steel",
            ],
          },
        ],
      },
      {
        name: "Safety valves",
        products: [
          {
            code: "PV61",
            description: "body material CI-CS-SS, DN15-200, ranges PN16-100, Tmax 450°C, full lift open bonnet",
            specs: [
              "Sizes: DN15-200",
              "Pressure rating: PN16-100",
              "Temperature: up to 450°C",
              "Materials: Cast Iron, Carbon Steel, Stainless Steel",
            ],
          },
          {
            code: "PV62",
            description: "body material CI-CS-SS, DN15-200, ranges PN16-100, Tmax 450°C, full lift closed bonnet",
            specs: [
              "Sizes: DN15-200",
              "Pressure rating: PN16-100",
              "Temperature: up to 450°C",
              "Materials: Cast Iron, Carbon Steel, Stainless Steel",
            ],
          },
        ],
      },
      {
        name: "Check valves",
        products: [
          {
            code: "KV",
            description: "body material CS-SS, DN15-300, PN16-400, Tmax 600°C",
            specs: [
              "Sizes: DN15-300",
              "Pressure rating: PN16-400",
              "Temperature: up to 600°C",
              "Materials: Carbon Steel, Stainless Steel",
            ],
          },
          {
            code: "UV",
            description: "body material CS-SS, DN15-150, pressure ranges PN16-320, Tmax 550°C",
            specs: [
              "Sizes: DN15-150",
              "Pressure rating: PN16-320",
              "Temperature: up to 550°C",
              "Materials: Carbon Steel, Stainless Steel",
            ],
          },
        ],
      },
    ],
  },
  {
    slug: "elabo",
    name: "ELABO",
    title: "Specialized Working Stations",
    description: "ELABO provides ergonomic and customizable working stations for industrial environments.",
    email: "tehnic@firsttech.ro",
    phone: "+40726722011",
    category: "testing",
    image: "/images/testing-equipment.png",
    documents: [
      { href: "/documents/elabo-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/elabo-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
  {
    slug: "inepro",
    name: "INEPRO",
    title: "Electricity Metering Solutions",
    description: "INEPRO offers comprehensive metering solutions for energy management.",
    email: "tehnic@firsttech.ro",
    phone: "+40726722011",
    category: "testing",
    image: "/images/testing-equipment.png",
    documents: [
      { href: "/documents/inepro-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/inepro-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
  {
    slug: "ap-sensing",
    name: "AP SENSING",
    title: "Cable Monitoring Systems",
    description: "AP SENSING provides fiber optic sensing solutions for temperature and acoustic monitoring.",
    email: "tehnic@firsttech.ro",
    phone: "+40726722011",
    category: "testing",
    image: "/images/testing-equipment.png",
    documents: [
      { href: "/documents/ap-sensing-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/ap-sensing-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
  {
    slug: "b2",
    name: "B2",
    title: "VLF Testing Equipments",
    description: "B2 specializes in very low frequency testing equipment for medium voltage cables.",
    email: "tehnic@firsttech.ro",
    phone: "+40726722011",
    category: "testing",
    image: "/images/testing-equipment.png",
    documents: [
      { href: "/documents/b2-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/b2-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
  {
    slug: "adca",
    name: "ADCA",
    title: "Steam Expert",
    description: "ADCA provides specialized solutions for steam systems and applications.",
    email: "office@firsttech.ro",
    phone: "+40723229022",
    category: "valves",
    image: "/images/industrial-valves.png",
    documents: [
      { href: "/documents/adca-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/adca-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
  {
    slug: "tosaca",
    name: "TOSACA",
    title: "Safety Valves",
    description: "TOSACA designs safety valves for pressure relief in critical systems.",
    email: "office@firsttech.ro",
    phone: "+40723229022",
    category: "valves",
    image: "/images/industrial-valves.png",
    documents: [
      { href: "/documents/tosaca-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/tosaca-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
  {
    slug: "flow-mon",
    name: "FLOW-MON",
    title: "Flow Indicators",
    description: "FLOW-MON produces visual and electronic flow indicators for process monitoring.",
    email: "office@firsttech.ro",
    phone: "+40723229022",
    category: "valves",
    image: "/images/industrial-valves.png",
    documents: [
      { href: "/documents/flow-mon-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/flow-mon-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
  {
    slug: "atagor",
    name: "ATAGOR",
    title: "Anticorrosion Expert",
    description: "ATAGOR offers specialized solutions for corrosion prevention in industrial systems.",
    email: "office@firsttech.ro",
    phone: "+40723229022",
    category: "valves",
    image: "/images/industrial-valves.png",
    documents: [
      { href: "/documents/atagor-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/atagor-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
  {
    slug: "broen-lab",
    name: "BROEN LAB",
    title: "Emergency Showers",
    description: "BROEN LAB manufactures safety showers and eyewash stations for laboratory environments.",
    email: "office@firsttech.ro",
    phone: "+40723229022",
    category: "valves",
    image: "/images/industrial-valves.png",
    documents: [
      { href: "/documents/broen-lab-catalog.pdf", label: "Product Catalog" },
      { href: "/documents/broen-lab-manual.pdf", label: "User Manual" },
    ],
    productLines: [],
  },
]

export default function ProductPage({ params }: { params: { slug: string } }) {
  // Enhanced product lookup to handle different slug formats
  const product = products.find(
    (p) =>
      p.slug === params.slug ||
      p.slug.toLowerCase() === params.slug.toLowerCase() ||
      p.name.toLowerCase().replace(/\s+/g, "-") === params.slug.toLowerCase(),
  )

  if (!product) {
    notFound()
  }

  return (
    <div className="container py-12 md:py-24">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="industrial-card p-8 mb-8">
          <div className="mb-6">
            <div
              className={`inline-block rounded-md px-3 py-1 text-sm mb-3 ${
                product.category === "testing"
                  ? "bg-red-100 text-red-800 border border-red-200"
                  : "bg-blue-100 text-blue-800 border border-blue-200"
              }`}
            >
              {product.category === "testing" ? "Testing & Monitoring" : "Industrial Valves"}
            </div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-xl text-muted-foreground mt-2">{product.title}</p>
          </div>

          <div className="prose max-w-none mb-8 border-b border-gray-200 pb-8">
            <div className="grid md:grid-cols-2 gap-8 items-center mb-6">
              <div>
                <p className="text-lg">{product.description}</p>
                <p className="mt-6">
                  For more detailed information about {product.name} products and their applications, please contact our
                  technical team. We can provide you with comprehensive product documentation, technical specifications,
                  and customized solutions based on your specific requirements.
                </p>
              </div>
              <div className="relative h-64 rounded-lg overflow-hidden">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={`${product.name} products`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Product Lines Section */}
          {product.productLines && product.productLines.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-semibold mb-6">Product Lines</h2>

              <div className="space-y-8">
                {product.productLines.map((line, lineIndex) => (
                  <div key={lineIndex} className="border border-gray-200 rounded-md overflow-hidden">
                    <div className={`p-4 ${product.category === "testing" ? "bg-red-50" : "bg-blue-50"}`}>
                      <h3 className="text-xl font-medium">{line.name}</h3>
                    </div>

                    <div className="divide-y divide-gray-200">
                      {line.products.map((prod, prodIndex) => (
                        <div key={prodIndex} className="p-4 hover:bg-gray-50">
                          <div className="flex flex-col md:flex-row md:items-start gap-4">
                            <div className="md:w-1/4">
                              <div className="font-semibold text-lg">{prod.code}</div>
                              <div className="text-sm text-gray-500 mt-1">Product Code</div>
                            </div>

                            <div className="md:w-3/4">
                              <p className="text-gray-700 mb-3">{prod.description}</p>

                              <div className="bg-gray-50 p-3 rounded-md border border-gray-200">
                                <h4 className="text-sm font-medium text-gray-700 mb-2">Technical Specifications:</h4>
                                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                                  {prod.specs.map((spec, specIndex) => (
                                    <li key={specIndex}>{spec}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Key Features</h2>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                <span>High quality and reliability</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                <span>Advanced technology and innovation</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                <span>Comprehensive technical support</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                <span>Customizable solutions for specific requirements</span>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Documentation</h2>
            <div className="bg-gray-50 rounded-md border border-gray-200 p-4">
              <div className="space-y-2">
                {product.documents.map((doc, index) => (
                  <PDFLink key={index} href={doc.href} label={doc.label} />
                ))}
              </div>

              {/* Featured document with download button */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-medium mb-3">Featured Documentation</h4>
                <div className="p-4 bg-white rounded-md border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FileText className="h-10 w-10 text-red-500 mr-3" />
                      <div>
                        <p className="font-medium">{product.name} Complete Documentation</p>
                        <p className="text-sm text-gray-500">2.4 MB • PDF Document</p>
                      </div>
                    </div>
                    <a
                      href={`/documents/${product.slug}-complete-docs.pdf`}
                      download
                      className="flex items-center px-3 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <ContactButton email={product.email} phone={product.phone} label={`Contact us about ${product.name}`} />
          </div>
        </div>
      </div>
    </div>
  )
}

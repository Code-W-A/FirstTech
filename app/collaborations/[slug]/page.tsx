import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Mail, Phone, ExternalLink, CheckCircle } from "lucide-react"
import { notFound } from "next/navigation"

export default function CollaboratorPage({ params }: { params: { slug: string } }) {
  // Detailed collaborator data
  const collaborators = [
    {
      name: "IBC Valves",
      country: "Cz",
      slug: "ibc-valves",
      category: "Industrial valves EN/API",
      description: "EN/ANSI-CE-ISO-API-ATEX-3.1-EN12569 / threaded-flanges-wafer-welding ends",
      logo: "/placeholder.svg?height=120&width=300&text=IBC+VALVES",
      type: "valves",
      products: [
        "Gate Valves - DN8-1200/PN16-400/Tmax 550˚C",
        "Globe Valves - DN6-500/PN16-400/Tmax 550˚C",
        "Check Valves - DN8-1400/PN6-400/Tmax 550˚C",
        "Butterfly Valves - DN32-2000/PN6-100/Tmax 550˚C",
        "Ball Valves - DN8-1200/PN10-400/Tmax 550˚C",
        "Strainers - DN15-600/PN16-400/Tmax 550˚C",
      ],
      contact: "office@firsttech.ro",
      website: "https://www.ibc-valves.com",
      fullDescription:
        "IBC Valves is a leading manufacturer of industrial valves that meet EN/ANSI-CE-ISO-API-ATEX-3.1-EN12569 standards with threaded-flanges-wafer-welding ends. Their comprehensive range of valves is designed for high-performance applications in demanding industrial environments.",
    },
    {
      name: "Hove",
      country: "Dk",
      slug: "hove",
      category: "High-end Lubrication Tools and Grease Cartridge Solutions",
      description:
        "Portable lubrication pump for port cranes, Advanced solutions for lubricating mechanical bearings, primarily within the wind turbine industry, Portable Lubrication High Flow Pumps for direct and central lubrication systems, Prefilled Grease Cartridge of 1500, 3000 and 5000 ml.",
      logo: "/placeholder.svg?height=120&width=300&text=HOVE",
      type: "tools",
      products: [
        "Portable lubrication pump for port cranes",
        "Advanced solutions for lubricating mechanical bearings, primarily within the wind turbine industry",
        "Portable Lubrication High Flow Pumps for direct and central lubrication systems",
        "Prefilled Grease Cartridge of 1500, 3000 and 5000 ml",
      ],
      contact: "office@firsttech.ro",
      website: "https://www.hove.com",
      fullDescription:
        "Hove specializes in high-end lubrication tools and grease cartridge solutions. Their products include portable lubrication pumps for port cranes, advanced solutions for lubricating mechanical bearings (primarily within the wind turbine industry), portable lubrication high flow pumps for direct and central lubrication systems, and prefilled grease cartridges of 1500, 3000, and 5000 ml.",
    },
    {
      name: "BROEN SEI",
      country: "srl",
      slug: "broen-sei",
      category: "Specialized On/Off Ball Valves for District Heating & Gas",
      description: "CE-EHP-EN488-3.1-ISO / threaded-flanges-welding ends",
      logo: "/placeholder.svg?height=120&width=300&text=BROEN+SEI",
      type: "valves",
      products: [
        "District heating applications - DN15-1000/PN16-100/Tmax 250˚C",
        "Balancing Valves & Differential Pressure Transducers for district heating",
      ],
      contact: "sei@broen.ro",
      website: "https://www.broen.ro",
      fullDescription:
        "BROEN SEI srl specializes in on/off ball valves for district heating and gas applications. Their products comply with CE-EHP-EN488-3.1-ISO standards and are available with threaded-flanges-welding ends. They offer solutions for district heating applications with sizes ranging from DN15-1000, pressure ratings of PN16-100, and maximum temperatures of 250˚C. Their product line also includes balancing valves and differential pressure transducers specifically designed for district heating systems.",
    },
    {
      name: "Electromontaj",
      country: "SA",
      slug: "electromontaj",
      category: "Construction company on Romanian energy market",
      description:
        "Design and construction of electric power lines, Design and construction of power stations and substations, Design and manufacture of steel lattice towers, cables and accessories, Testing of steel lattice towers with height of up to 90 meters, Others special construction works in energy field.",
      logo: "/placeholder.svg?height=120&width=300&text=ELECTROMONTAJ",
      type: "construction",
      products: [
        "Design and construction of electric power lines",
        "Design and construction of power stations and substations",
        "Design and manufacture of steel lattice towers, cables and accessories",
        "Testing of steel lattice towers with height of up to 90 meters",
        "Others special construction works in energy field",
      ],
      contact: "office@electromontaj.ro",
      website: "https://www.electromontaj.ro",
      fullDescription:
        "Electromontaj SA is a leading construction company in the Romanian energy market. They specialize in the design and construction of electric power lines, power stations, and substations. Their expertise extends to the design and manufacture of steel lattice towers, cables, and accessories. They also provide testing services for steel lattice towers with heights of up to 90 meters, as well as other specialized construction works in the energy field.",
    },
    {
      name: "NKT Cables",
      country: "SRL",
      slug: "nkt-cables",
      category: "Power cable and accessories manufacturer",
      description:
        "Romanian subsidiary of NKT Cables GmbH Germany - producer of cable solutions, HV power cables systems, MV power cables systems, LV cable systems.",
      logo: "/placeholder.svg?height=120&width=300&text=NKT+CABLES",
      type: "cables",
      products: ["HV power cables systems", "MV power cables systems", "LV cable systems"],
      contact: "administration@nkt.com",
      website: "https://www.nkt.com",
      fullDescription:
        "NKT Cables SRL is the Romanian subsidiary of NKT Cables GmbH Germany, a leading producer of cable solutions. They manufacture a comprehensive range of power cable systems, including high voltage (HV), medium voltage (MV), and low voltage (LV) solutions. Their products are designed to meet the highest standards of quality and reliability for power transmission and distribution applications.",
    },
  ]

  const collaborator = collaborators.find((c) => c.slug === params.slug)

  if (!collaborator) {
    return notFound()
  }

  return (
    <div className="py-12 md:py-24 bg-gradient-to-b from-[#d8e0e9]/50 to-white">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/collaborations" className="inline-flex items-center text-primary hover:text-primary/80">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Collaborations
            </Link>
          </div>

          {/* Collaborator Header */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className={`h-2 ${collaborator.type === "valves" ? "bg-red-500" : "bg-primary"}`}></div>
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="md:w-1/3">
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 flex items-center justify-center h-40">
                    <Image
                      src={collaborator.logo || "/placeholder.svg"}
                      alt={`${collaborator.name} logo`}
                      width={200}
                      height={100}
                      className="object-contain"
                    />
                  </div>
                </div>

                <div className="md:w-2/3">
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-3xl font-bold">{collaborator.name}</h1>
                    <span className="text-gray-500">({collaborator.country})</span>
                  </div>

                  <div
                    className={`inline-block rounded-md px-3 py-1 text-sm mb-4 ${
                      collaborator.type === "valves"
                        ? "bg-red-100 text-red-800 border border-red-200"
                        : "bg-blue-100 text-blue-800 border border-blue-200"
                    }`}
                  >
                    {collaborator.category}
                  </div>

                  <p className="text-gray-700 mb-4 text-justify">{collaborator.fullDescription}</p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={`mailto:${collaborator.contact}`}
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80"
                    >
                      <Mail className="h-4 w-4" />
                      {collaborator.contact}
                    </a>

                    <a
                      href={collaborator.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80"
                    >
                      <ExternalLink className="h-4 w-4" />
                      Visit Website
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6">Products & Solutions</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {collaborator.products.map((product, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100">
                    <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span>{product}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
                <p className="mb-4">
                  For more information about {collaborator.name} products and solutions, please contact us:
                </p>

                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium">Email</h4>
                      <a href={`mailto:${collaborator.contact}`} className="text-primary hover:underline">
                        {collaborator.contact}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <h4 className="font-medium">Phone</h4>
                      <a href="tel:+40726722011" className="text-primary hover:underline">
                        +40 726 722 011
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

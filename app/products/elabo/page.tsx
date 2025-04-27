import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Download, FileText, CheckCircle } from "lucide-react"
import ContactButton from "@/components/contact-button"

export default function ElaboPage() {
  return (
    <div
      className="container py-12 md:py-24"
      style={{
        backgroundImage: "url('/images/elabo/laboratory-workstations.jpeg')",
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
          <div className="absolute inset-0 z-0 grid grid-rows-2 gap-1">
            <div className="relative">
              <Image
                src="/images/elabo/laboratory-workstations.jpeg"
                alt="ELABO Laboratory Workstations"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative">
              <Image
                src="/images/elabo/training-laboratory.jpeg"
                alt="ELABO Training Laboratory"
                fill
                className="object-cover"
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
              <h1 className="text-3xl font-bold text-shadow-strong">ELABO</h1>
              <p className="text-xl text-muted-foreground mt-2 text-shadow-light">Specialized Working Stations</p>
            </div>

            <div className="prose max-w-none mb-8 border-b border-gray-200 pb-8">
              <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to ELABO</h2>
              <p className="text-justify text-shadow-light">
                ELABO is the engine of innovation in the electrical engineering industry. We are the technology leader
                in developing and manufacturing intelligent measurement and test equipment for the electrical industry.
                Customers employ our high-quality devices, software, test systems and furniture for training, research
                and development, production and quality assurance, as well as customer service.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Workstation solutions</h3>
              <p className="text-justify text-shadow-light">
                ELABO designs, develops, and manufactures workstation systems for electrical laboratories, professional
                training, assembly, and process control stations.
              </p>

              <p className="text-justify text-shadow-light font-medium mt-4">Your advantages:</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Four decades of ELABO knowledge gained from practical experience
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">Cutting-edge ergonomics</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">Unbeatable cost-effectiveness</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">Maximum spatial efficiency</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    One-stop shopping with efficient hardware and software packages
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">Robust and durable system</span>
                </li>
              </ul>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Test systems</h3>
              <p className="text-justify text-shadow-light">
                ELABO is an international leader in the development and manufacture of systems for testing electrical
                devices and electrical components and subassemblies. Our measurement and testing devices are used for
                safety, quality, and function testing in electrical laboratories as well as in mass production. We also
                provide automated testing systems as individual workstations or as complex testing networks, for a wide
                range of industries and products.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                Training systems for electrical laboratory
              </h3>
              <p className="text-justify text-shadow-light">
                Realize hands-on training with ELABO and his classic state-of-the-art laboratory equipment.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Components</h3>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Primus Basic workstations with attached 3HU body
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">
                    Depth slide with 2 x DIN A4 interchangeable frame profiles
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">Safety device at each workstation</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">Mobile work tables for project work</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">DC supply EA</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-justify text-shadow-light">Interfaces (LAN, USB, compressed air)</span>
                </li>
              </ul>

              <p className="text-justify text-shadow-light mt-4">
                The Primus Basic laboratory benches with attached 3HU laboratory furniture enable state-of-the-art
                training. Each table is equipped with a reliable safety device.
              </p>

              <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Service and support</h3>
              <p className="text-justify text-shadow-light">
                Trained specialists will provide you with customer care through our support hotline. We will analyze
                your causes of failure via remote maintenance and offer solutions. If you opt for our service and
                maintenance agreement, you will be able to contact us even outside of regular business hours, depending
                on your chosen service level. Elabo is an ISO 9001:2015 certified company.
              </p>
            </div>

            {/* Additional Documentation */}
            <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
              <h4 className="text-sm font-medium mb-3">Documentation</h4>
              <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <FileText className="h-10 w-10 text-red-500 mr-3" />
                    <div>
                      <p className="font-medium">ELABO Product Catalog</p>
                      <p className="text-sm text-gray-500">4.5 MB • PDF Document</p>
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
              <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for ELABO Solutions</h3>
              <p className="mb-6 text-justify text-shadow-light">
                For more information about ELABO products and their applications, please contact our technical team. We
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

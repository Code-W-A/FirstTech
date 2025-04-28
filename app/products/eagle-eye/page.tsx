import Link from "next/link"
import { ArrowLeft, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"
import { ProductImageGallery } from "@/components/product-image-gallery"

export default function EagleEyePage() {
  return (
    <div className="container py-12 md:py-24">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="industrial-card p-8 mb-8">
          <div className="mb-6">
            <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
              Testing & Monitoring
            </div>
            <h1 className="text-3xl font-bold">EAGLE EYE</h1>
            <p className="text-xl text-muted-foreground mt-2">Battery Testing & Monitoring</p>
          </div>

          <div className="prose max-w-none mb-8 border-b border-gray-200 pb-8">
            <h2 className="text-2xl font-semibold mb-4">Welcome to Eagle Eye Power Solutions</h2>
            <p className="text-justify">
              Eagle Eye Mission is a producer for Battery Monitoring systems, Portable Testers and Load Banks. Eagle Eye
              has become the global leader when combining Critical DC Power Education, Solutions, and Services. The
              Eagler Eye Mission is to lead the industry in battery testing education, training, products and support.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4">Battery Monitoring System</h3>
            <p className="text-justify">
              The Battery Monitoring System is designed to measure the ageing status of up to 448 jars (or 448 cells) by
              measuring and recording: string voltage and current, as well as jar/cell voltage, internal resistance,
              connection resistance, and temperature. It ensures backup power systems are optimally maintained in
              large-scale environments.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4">Portable Battery Testers</h3>
            <p className="text-justify">
              The IBEX-Series portable battery testers are the fastest, smallest and most accurate battery testers in
              the industry today. Ensure reliability of backup power systems and prevent unexpected failures with the
              IBEX-Series. Eagle Eye Power Solutions offers multiple IBEX kit options to meet any company's needs and
              budget. Test Internal Ohmic Resistance (R) or Conductance (Siemens), Jar Voltage (V), Ripple Current,
              Temperature, and Strap Resistance to ensure you are testing per IEEE and NERC Recommendations.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4">Digital Hydrometer / Specific Gravity Tester</h3>
            <p className="text-justify">
              The digital hydrometer / specific gravity tester is specifically designed to quickly & safely measure the
              temperature-compensated specific gravity of your batteries. Such devices are critical in determining the
              charge level of lead-acid batteries, without touching any liquid or cumbersome cleaning. Single-handed
              automatic operation makes this method 10x faster than conventional glass hydrometer and thermometer
              methods. Measure specific gravity and temperature simultaneously with a press of a button.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4">DC/AC Load Banks</h3>
            <p className="text-justify">
              DC Load Banks are designed for discharge testing, battery capacity testing, acceptance testing, battery
              maintenance and other testing for DC power with a load. The LB-Series load banks are portable, economic,
              easy-to-use and come complete with DataView Software for data management and analysis. The AC Load Bank
              Series are the smallest AC load banks in the industry that offer unmatched capacities with rugged
              durability. Each load bank is fully self-contained and designed for portable AC load testing that can
              easily withstand harsh testing environments. Our patent-pending resistor design and assembly make it
              possible to achieve smaller portable load banks than anyone in the industry.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4">Ground Fault Locator</h3>
            <p className="text-justify">
              The ground fault locator is an essential instrument to pinpoint faulty grounding where electrical cables
              have breakage and lost to the ground. The unit deals with current leakage of DC systems with high
              resistance. The GFL-1000 is built based on years of field experience in different DC systems to
              fast-detect, track and locate virtual grounding faults.
            </p>
          </div>

          {/* Certification Banner */}
          <div className="mt-8 mb-4">
            <p className="text-center mb-4 font-medium">
              Eagle Eye Power Solutions LLC is an ISO 9001:2015 Certified company.
            </p>
          </div>
        </div>

        {/* Product Features Section */}
        <div className="industrial-card p-8 mb-8">
          <h3 className="text-xl font-semibold mb-6">Key Products</h3>
          <div className="space-y-6">
            <div>
              <h4 className="text-lg font-medium mb-2">Battery Monitoring System</h4>
              <p className="text-justify">
                The Battery Monitoring System is designed to measure the ageing status of up to 448 jars (or 448 cells)
                by measuring and recording: string voltage and current, as well as jar/cell voltage, internal
                resistance, connection resistance, and temperature. It ensures backup power systems are optimally
                maintained in large-scale environments.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-medium mb-2">Portable Battery Testers</h4>
              <p className="text-justify">
                The IBEX-Series portable battery testers are the fastest, smallest and most accurate battery testers in
                the industry today. Ensure reliability of backup power systems and prevent unexpected failures with the
                IBEX-Series. Eagle Eye Power Solutions offers multiple IBEX kit options to meet any company's needs and
                budget. Test Internal Ohmic Resistance (R) or Conductance (Siemens), Jar Voltage (V), Ripple Current,
                Temperature, and Strap Resistance to ensure you are testing per IEEE and NERC Recommendations.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-medium mb-2">Digital Hydrometer / Specific Gravity Tester</h4>
              <p className="text-justify">
                The digital hydrometer / specific gravity tester is specifically designed to quickly & safely measure
                the temperature-compensated specific gravity of your batteries. Such devices are critical in determining
                the charge level of lead-acid batteries, without touching any liquid or cumbersome cleaning.
                Single-handed automatic operation makes this method 10x faster than conventional glass hydrometer and
                thermometer methods. Measure specific gravity and temperature simultaneously with a press of a button.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-medium mb-2">DC/AC Load Banks</h4>
              <p className="text-justify">
                DC Load Banks are designed for discharge testing, battery capacity testing, acceptance testing, battery
                maintenance and other testing for DC power with a load. The LB-Series load banks are portable, economic,
                easy-to-use and come complete with DataView Software for data management and analysis. The AC Load Bank
                Series are the smallest AC load banks in the industry that offer unmatched capacities with rugged
                durability. Each load bank is fully self-contained and designed for portable AC load testing that can
                easily withstand harsh testing environments. Our patent-pending resistor design and assembly make it
                possible to achieve smaller portable load banks than anyone in the industry.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-medium mb-2">Ground Fault Locator</h4>
              <p className="text-justify">
                The ground fault locator is an essential instrument to pinpoint faulty grounding where electrical cables
                have breakage and lost to the ground. The unit deals with current leakage of DC systems with high
                resistance. The GFL-1000 is built based on years of field experience in different DC systems to
                fast-detect, track and locate virtual grounding faults.
              </p>
            </div>
          </div>
        </div>

        {/* Documentation Section */}
        <div className="industrial-card p-8 mb-8">
          <h3 className="text-xl font-semibold mb-6">Documentation</h3>
          <div className="p-4 bg-white rounded-md border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FileText className="h-10 w-10 text-red-500 mr-3" />
                <div>
                  <p className="font-medium">Eagle Eye Product Catalog</p>
                  <p className="text-sm text-gray-500">3.2 MB • PDF Document</p>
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

        {/* Contact Section */}
        <div className="industrial-card p-8 mb-8">
          <h3 className="text-xl font-semibold mb-4">Contact Us for EAGLE EYE Solutions</h3>
          <p className="mb-6 text-justify">
            For more information about EAGLE EYE products and their applications, please contact our technical team. We
            can provide you with comprehensive product documentation, technical specifications, and customized solutions
            based on your specific requirements.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
          </div>
        </div>

        {/* Product Images - Now below all content */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6">Product Images</h3>
          <ProductImageGallery
            images={[
              {
                src: "/images/eagle-eye/battery-monitoring-system.jpeg",
                alt: "Eagle Eye Battery Monitoring System",
              },
              {
                src: "/images/eagle-eye/battery-load-bank.jpeg",
                alt: "Eagle Eye Battery Load Bank",
              },
              {
                src: "/images/eagle-eye/portable-case.jpeg",
                alt: "Eagle Eye Portable Equipment Case",
              },
              {
                src: "/images/eagle-eye/specific-gravity-testers.jpeg",
                alt: "Eagle Eye Specific Gravity Testers",
              },
              {
                src: "/images/eagle-eye/monitoring-system-components.jpeg",
                alt: "Eagle Eye Monitoring System Components",
              },
              {
                src: "/images/eagle-eye/portable-battery-tester.jpeg",
                alt: "Eagle Eye Portable Battery Tester",
              },
            ]}
          />
        </div>
      </div>
    </div>
  )
}

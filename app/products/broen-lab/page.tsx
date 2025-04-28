import Link from "next/link"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"
import ProductImageGallery from "@/components/product-image-gallery"

export default function BroenLabPage() {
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
              Laboratory Solutions
            </div>
            <h1 className="text-3xl font-bold text-shadow-strong">BROEN-LAB</h1>
            <p className="text-xl text-muted-foreground mt-2 text-shadow-light">
              Laboratory Solutions & Emergency Shower Systems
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
                    <p className="font-medium">BROEN-LAB Product Overview</p>
                    <p className="text-sm text-gray-500">2.4 MB • PDF Document</p>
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
            <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">BROEN-LAB</h2>
            <p className="text-justify text-shadow-light">
              BROEN-LAB is a leading producer of laboratory solutions and emergency shower systems. Our customers are
              laboratories and industrial companies, primarily in the pharmaceutical, food & beverage and educational
              sectors. BROEN-LAB delivers premium solutions focused on functionality, flexibility, compliance,
              durability, and safety. For over 50 years, our products have been integrated into diverse workplaces,
              laboratories, hospitals, and industrial sites, offering flexible features and a range of options tailored
              to each location.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">Approvals</h3>
            <p className="text-justify text-shadow-light">ISO9001/14001/45001; BSI; WRAS; CSA; SEFA; DVGW; KIWA; etc</p>

            {/* Two-column layout for Emergency Showers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Emergency Showers & Eye Washes</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Hand-Held Eye Showers & Eye/Face Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Recessed Emergency Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Body Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Combination Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Emergency Showers in Stainless Steel</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Accessories for Emergency</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Connections for Emergency Showers</span>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4 text-shadow-strong">
                  Frost Protected Emergency Showers & Eye Washes
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Frost Protected Combination Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Frost Protected Body Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Frost Protected Eye/Face Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Heated Tank Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Mobile & Portable Emergency Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Accessories for Frost Protected Showers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">FALCON - A Cloud-Based Monitoring System</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Test Equipment for Emergency Showers</span>
                  </li>
                </ul>
              </div>
            </div>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
              BROEN-LAB Sensor Tap for Cold, Hot or Tepid Water
            </h3>
            <p className="text-justify text-shadow-light">
              The sensor tap offers handsfree distribution of potable cold, hot or tepid water. The sensor tap comes as
              a standalone version for a fixed water temperature or as a mixing version with either manual or
              thermostatic regulation of water temperature. It is coated with a chemical resistant polyester-based
              surface treatment, making it ideal for laboratories environments. The sensor tap has an automatic hygiene
              flush, which is automatically activated for 30 seconds 72 hours after the last use.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">BROEN-LAB UniFlex Fittings</h3>
            <p className="text-justify text-shadow-light">
              For Water, Burning Gases, Vacuum, 2.0 Technical Gases & Vacuum, 4.0 Technical Gases, Oxigen & Vacuum –
              Premium & Basic Versions
            </p>
            <p className="text-justify text-shadow-light mt-4">
              Premium fittings for water are designed for laboratory use. The operation and the configuration of the
              fittings are highly adapted to the requirements of a modern laboratory. The fittings are surface treated
              with BROEN-LAB POLYCOAT powder coating, which is highly resistant to most chemicals, UV fading and heat.
              Most water fittings are as standard delivered with a removable hose nozzle with a loose union nut which
              offers quick and effortless assembly and disassembly when a hose has been fixed to the nozzle. As an
              option it is possible to get water fittings with integrated check valve, which prevent backflow.
            </p>

            <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">BROEN-LAB QUICK CONNECT</h3>
            <p className="text-justify text-shadow-light">
              Technical gases Purity 2.0, 4.0 & 5.0 Vacuum • Burning gases • Water
            </p>
            <p className="text-justify text-shadow-light mt-4">
              BROEN-LAB Quick Connect is the new innovative and flexible lab solution, it has a compact design that
              increases the size of the "working area" and reduces the downtime of the laboratory. With BROEN-LAB Quick
              Connect you no longer have to finalise all processes in the laboratory layout from the outset. It lets you
              change both gas and fluid types as well as accessories, quickly and easily - with no need for external
              assistance. This flexibility means that you can convert for different types of tests or trials in the same
              room. In other words, it gives you several labs in one. This means that you are ready when the world
              changes.
            </p>
            <p className="text-justify text-shadow-light mt-4">
              BROEN-LAB QUICK CONNECT features • Easy to install - 7 different ways of mounting o BROEN-LAB UniFlex
              inlet connection • Non-return valve in the outlet - Closes when the plug is disengaged Materials: • Body:
              Brass Products prepared for 4.0 and 5.0, all wetted materials are ultrasonic cleaned and packed in sealed
              bags. • Adaptable for changes • Flexible lab solution - Wide range of accessories • 100% safe • Unique key
              system - Colour coded according to the EN 13792 or SEFA norm.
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
                    <p className="font-medium">BROEN-LAB Complete Catalog</p>
                    <p className="text-sm text-gray-500">5.8 MB • PDF Document</p>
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
            <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for BROEN-LAB Solutions</h3>
            <p className="mb-6 text-justify text-shadow-light">
              For more information about BROEN-LAB products and their applications, please contact our technical team.
              We can provide you with comprehensive product documentation, technical specifications, and customized
              solutions based on your specific requirements.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
            </div>
          </div>
        </div>

        {/* Product Images - Now below all content */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6">Product Images</h3>
          <ProductImageGallery
            images={[
              {
                src: "/images/broen-lab/broen-lab-background.png",
                alt: "BROEN-LAB Laboratory Solutions",
              },
            ]}
          />
        </div>
      </div>
    </div>
  )
}

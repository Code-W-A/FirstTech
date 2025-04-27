import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, CheckCircle, Download, FileText } from "lucide-react"
import ContactButton from "@/components/contact-button"
import ProductImageGallery from "@/components/product-image-gallery"

export default function OmicronPage() {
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
                  src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Omicron-9gPKAHyGPS8wvO8W14LqPWy8Z17CyA.png",
                  alt: "OMICRON Tailored Testing and Monitoring Solutions",
                },
              ]}
            />
          </div>

          {/* Product Information */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="industrial-card p-8 h-full">
              <div className="mb-6">
                <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
                  Testing & Monitoring
                </div>
                <h1 className="text-3xl font-bold text-shadow-strong">OMICRON</h1>
                <p className="text-xl text-muted-foreground mt-2 text-shadow-light">HV/MV/LV Testing Equipments</p>
              </div>

              {/* PDF Download Button - Top */}
              <div className="mt-6 pt-4 border-t border-gray-200 mb-8">
                <h4 className="text-sm font-medium mb-3 text-shadow-light">Featured Documentation</h4>
                <div className="p-4 bg-white/80 backdrop-blur-sm rounded-md border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FileText className="h-10 w-10 text-red-500 mr-3" />
                      <div>
                        <p className="font-medium">OMICRON Product Overview</p>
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
                <h2 className="text-2xl font-semibold mb-4 text-shadow-strong">Welcome to OMICRON world</h2>
                <p className="text-justify text-shadow-light">
                  OMICRON is an international company that works passionately on ideas for making electric power systems
                  safe and reliable. Our pioneering solutions are designed to meet our industry's current and future
                  challenges. We always go the extra mile to empower our customers: we react to their needs, provide
                  extraordinary local support, and share our expertise.
                </p>

                <p className="text-justify text-shadow-light">
                  Within the OMICRON group, we research and develop innovative technologies for all fields in electric
                  power systems. When it comes to electrical testing for medium- and high-voltage equipment, protection
                  testing, digital substation testing solutions, and cybersecurity solutions, customers all over the
                  world trust in the accuracy, speed, and quality of our user-friendly solutions.
                </p>

                <p className="text-justify text-shadow-light">
                  Founded in 1984, OMICRON draws on their decades of profound expertise in the field of electric power
                  engineering. A dedicated team of more than 1000 employees from more than 59 different nations provides
                  solutions with 24/7 support at 25 locations worldwide and serves customers in more than 170 countries.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">
                  Omicron Electronics offers high quality test devices for:
                </h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Protection and recloser control testing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">
                      IEC 61850 testing and cyber security in energy systems
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">
                      Testing of meters, transducers and power quality meters
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Data maintenance management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Power transformer testing and monitoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Instrument transformer testing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Circuit breaker / switchgear testing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Motor / generator testing and monitoring</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">
                      Partial discharge analysis and monitoring on electric insulating systems
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">
                      Medium and high voltage cable testing and monitoring
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Transmission line testing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-justify text-shadow-light">Grounding system testing</span>
                  </li>
                </ul>

                <p className="text-justify text-shadow-light mt-6">
                  By choosing OMICRON, you do not decide to simply buy a product. You also gain a partner with a stable
                  corporate philosophy and independent funding to support you with passion and energy throughout the
                  entire life cycle of your OMICRON product, and beyond.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">24/7 Technical Support</h3>
                <p className="text-justify text-shadow-light">
                  OMICRON offers free 24/7 technical support for our customers, where you can reach one of our highly
                  qualified and experienced engineers – immediately and directly via our technical support hotline. You
                  can benefit from our global support network with extensive product and application knowledge – 24
                  hours, 7 days a week.
                </p>

                <h3 className="text-xl font-semibold mt-8 mb-4 text-shadow-strong">OMICRON Academy</h3>
                <p className="text-justify text-shadow-light">
                  OMICRON Academy have a state-of-art training centers, where you can make use of hands-on training
                  possibilities in our well-equipped training centers all around the world and become familiar with both
                  the asset and the product. Also, we could offer customized on-site training, in the customer's
                  location and you could benefit from expert experienced trainers and high-quality training materials.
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
                        <p className="font-medium">OMICRON Complete Catalog</p>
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
                <h3 className="text-xl font-semibold mb-4 text-shadow-strong">Contact Us for OMICRON Solutions</h3>
                <p className="mb-6 text-justify text-shadow-light">
                  For more information about OMICRON products and their applications, please contact our technical team.
                  We can provide you with comprehensive product documentation, technical specifications, and customized
                  solutions based on your specific requirements.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <ContactButton email="tehnic@firsttech.ro" phone="+40726722011" label="Contact Technical Support" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-size diagram image */}
        <div className="industrial-card p-8">
          <h3 className="text-xl font-semibold mb-6 text-shadow-strong">
            OMICRON Tailored Testing and Monitoring Solutions
          </h3>
          <div className="relative rounded-lg overflow-hidden border border-gray-200">
            <div className="aspect-[16/9] relative">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Omicron-9gPKAHyGPS8wvO8W14LqPWy8Z17CyA.png"
                alt="OMICRON Tailored Testing and Monitoring Solutions"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-2 text-center">
            Comprehensive overview of OMICRON testing and monitoring solutions for electrical power systems
          </p>
        </div>
      </div>
    </div>
  )
}

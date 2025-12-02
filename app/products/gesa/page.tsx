"use client"

import Link from "next/link"
import { ArrowLeft, CheckCircle } from "lucide-react"
import ContactButton from "@/components/contact-button"
import DocumentDownloadCard from "@/components/DocumentDownloadCard"

export default function GesaPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="max-w-5xl mx-auto">
        <Link href="/industrial-valves" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Industrial Valves
        </Link>

        <div className="industrial-card p-5 md:p-8 mb-6 md:mb-8">
          <div className="mb-6">
            <div className="inline-block rounded-md px-3 py-1 text-sm mb-3 bg-blue-100 text-blue-800 border border-blue-200">
              Industrial Valves
            </div>
            <h1 className="text-3xl font-bold">GESA</h1>
            <p className="text-xl text-muted-foreground mt-2">Pressure, temperature & level measuring instruments</p>
          </div>

          <div className="prose max-w-none mb-8 pb-8">
            <h2 className="text-2xl font-semibold mb-4">Welcome to GESA</h2>
            <p className="text-justify">
              Our company is now serving 50 years of presence in the European market. From the very beginning we devoted
              ourselves to the manufacture and commercialization of precision instruments. We fabricate a wide range of
              standard instruments as well as under specification, but always according to standards such as DIN, ASTM,
              BS, etc.
            </p>
            <p className="text-justify">
              All internal standards used in the manufacture and issuance of certificates of calibration are traceable
              to ENAC (National Accreditation). Gesa is an ISO9001 certified company.
            </p>
          </div>

          <div className="prose max-w-none mb-8 pb-8">
            <h2 className="text-2xl font-semibold mb-4">Multi-industry temperature & pressure measuring solutions</h2>
            <p className="mb-4">Our products are effectively used in many areas comprehending:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Shipyards and fishing industry</li>
              <li>Heating and refrigeration</li>
              <li>Chemical and petrochemical facilities</li>
              <li>Food and catering</li>
              <li>Water, irrigation and drainage</li>
            </ul>
          </div>

          <div className="prose max-w-none mb-8 pb-8">
            <h2 className="text-2xl font-semibold mb-4">Analog pressure gauges</h2>
            <ul className="space-y-2">
              <li>- plastic, carbon steel, stainless steel case; display glass/polycarbonate/acrylic</li>
              <li>- dry or glycerin antivibration</li>
              <li>- radial/axial threaded connection BSP 1/4”-3/8”-1/2”; ø40-150 mm; -1…1000bar; IP65; class 1/1.6/2.5; Tmax 100˚C; EN837-1, EN837-3, EN562</li>
              <li>- diaphragm - seal PTFT; max 400˚C; max PN600; -1…600 bar; -40…+240˚C; 1/4-1/2” BSP</li>
            </ul>
          </div>

          <div className="prose max-w-none mb-8 pb-8">
            <h2 className="text-2xl font-semibold mb-4">Pressure transmitter (gauge or absolute)</h2>
            <ul className="space-y-2">
              <li>- stainless steel; 1/4”, ½” or M20x1.5 connection</li>
              <li>- accuracy 0.5%; -20…+80˚C; IP65; 4-20mA output; 12-28VDC input; 0-1000 bar range</li>
            </ul>
            <p>Accessories: pressure limiter; damper pressure; cooling tower; capillary; coil damper; valves; etc</p>
          </div>

          <div className="prose max-w-none mb-8 pb-8">
            <h2 className="text-2xl font-semibold mb-4">Analog thermometers</h2>
            <ul className="space-y-2">
              <li>- V-shaped thermometers – aluminum/polyamide case; prismatic glass insert; brass/stainless steel connection BSP/NPT/Bolt/M; straight-angle90˚-angle135˚-stem 25-500mm; alcohol or mercury; case size 110-200mm; DIN16181/16182/16185/16186/16189/16190/16195; -60…600˚C range</li>
              <li>- Accessories/Spare Parts – Glass inserts; Protection Sheaths; Thermowell; Cases</li>
              <li>- Glass thermometers with opal scale – stainless steel/brass case; glass insert; opal scale; brass/stainless steel connection BSP/NPT/M; straight-angle90˚-stem 40-300mm; alcohol or mercury; case size 145-260mm; DIN16167, 16174, 16168, 16175; -40…200˚C range</li>
              <li>- Solid stem thermometers: – 200-400mm; alcohol or mercury; -50…500˚C range</li>
              <li>- Bimetallic dial thermometers – stainless/zincked steel; glass display; brass/stainless steel connection BSP/NPT; fixed/orientable stem; ø63-150 mm; stem 50-300mm; EN13190; -40…400˚C range; class 1-2.5</li>
              <li>- Thermometers with capillary: – stainless/zincked steel; glass display; stainless steel connection BSP/NPT; stem 100-250mm; EN13190; 0…650˚C range; class 1.6; capillary length 3/5/8 m</li>
              <li>- Special applications thermometers – food, catering, refrigeration, etc industries</li>
            </ul>
          </div>

          <div className="prose max-w-none mb-8 pb-8">
            <h2 className="text-2xl font-semibold mb-4">Dataloggers & Digital Instruments</h2>
            <p>Temperature, pressure, level</p>
          </div>
        </div>

        {/* Documentation Section */}
        <div className="industrial-card p-5 md:p-8 mb-6 md:mb-8">
          <h3 className="text-xl font-semibold mb-6">Additional documentation</h3>
          <div className="space-y-4">
            <DocumentDownloadCard
              title={"General Catalogue Gesa"}
              fileName={"general-catalogue-gesa.pdf"}
              folder="GESA"
            />
          </div>
        </div>

        {/* Contact Section */}
        <div className="industrial-card p-5 md:p-8 mb-6 md:mb-8">
          <h3 className="text-xl font-semibold mb-4">Contact us for GESA solutions</h3>
          <p className="mb-6 text-justify">
            For more information about GESA products and their applications, please contact our technical team. We can
            provide you with comprehensive product documentation, technical specifications, and customized solution based
            on your specific requirements.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <ContactButton email="office@firsttech.ro" phone="+40723229022" label="Contact Sales Office" />
          </div>
        </div>
      </div>
    </div>
  )
}



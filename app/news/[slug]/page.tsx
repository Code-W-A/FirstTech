"use client"
import Link from "next/link"
import Image from "next/image"
import { useParams, notFound } from "next/navigation"
import { useState } from "react"
import { ArrowLeft, Calendar, Clock, Search } from "lucide-react"
import { ImageModal } from "@/components/image-modal"

export default function NewsArticlePage() {
  const params = useParams()
  const articleSlug = params.slug as string
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null)

  // This would typically come from a database or CMS
  const newsItems = [
    {
      id: 4,
      title: "Roadshow 2025 – Omicron",
      slug: "roadshow-2025-omicron",
      date: "2025-07-30",
      readTime: "6 min read",
      content: [
        {
          type: "text",
          value:
            "In perioada 14 – 20 iunie 2025, autobuzul de prezentare al partenerului nostru – Omicron Electronics GmbH, s-a aflat pe teritoriul Romaniei pentru un turneu de prezentare a noii truse de testare relee de protectie – CMC 500.\n\nAm avut prezentari ale acestui echipament, si al celorlalte truse de testare echipamente din domeniul energetic, aflate in portofoliul Omicron Electronics GmbH, in trei locatii: Sibiu, Galati si Bucuresti.",
        },
        {
          type: "image",
          src: "/revizuirepaginawebfirsttech-30-iulie/1 roadshow.JPG",
          alt: "Roadshow Omicron 2025 - Sesiune de prezentare",
        },
        {
          type: "text",
          value:
            "In Sibiu, au fost organizate trei sesiuni de prezentare, in data de 16.06.2025, la sediul Transelectrica SA – Sucursala Sibiu, iar la aceste prezentari au participat specialisti de la Transelectrica SA, Dispeceratul Energetic National, SMART SA si Distributie Energie Electrica Romania SA.",
        },
        {
          type: "image",
          src: "/revizuirepaginawebfirsttech-30-iulie/2 Roadshow.jpeg",
          alt: "Roadshow Omicron 2025 - Prezentare Sibiu",
        },
        {
          type: "text",
          value:
            "In Galati, au fost organizate doua sesiuni de prezentare in data de 18.06.2025, la sediul statiei electrice Garii 8, apartinand Distributie Energie Electrica Romania SA – Sucursala Galati. La aceste prezentari au participat doar specialisti ai DEER SA – Galati.\n\nIn Bucuresti, cu suportul Rectoratului Facultatii de Energetica din cadrul Universitatii Politehnice, au fost organizate doua sesiuni de prezentare in data de 19.06.2025, in locatia Facultatii de Energetica. La aceste prezentari au participat specialisti ai Transelectrica, Dispeceratul Energetic National, Enevo Group, profesori si studenti ai Facultatii de Energetica.",
        },
        {
          type: "image",
          src: "/revizuirepaginawebfirsttech-30-iulie/3 Roadshow.jpeg",
          alt: "Roadshow Omicron 2025 - Prezentare Bucuresti",
        },
      ],
      excerpt:
        "In perioada 14 – 20 iunie 2025, autobuzul de prezentare al partenerului nostru – Omicron Electronics GmbH, s-a aflat pe teritoriul Romaniei pentru un turneu de prezentare a noii truse de testare relee de protectie – CMC 500.",
      category: "Upcoming Events",
      image: "/revizuirepaginawebfirsttech-30-iulie/1 roadshow.JPG",
      featured: true,
    },
    {
      id: 3,
      title: "Premiera in Romania - HVA200/110kW",
      slug: "premiera-in-romania-hva200-110kw",
      date: "2025-07-30",
      readTime: "5 min read",
      content: [
        {
          type: "text",
          value:
            "Punere in functiune a primului sistem din Romania pentru incercari cu tensiune marita pentru cabluri de 110 kV – HVA 200, produs de B2 Electronics GmbH.\n\nIn perioada 24 – 27 Iunie 2025 a avut loc la sediul Distributie Energie Electrica SA – Sucursala Oradea, punerea in functiune a unui sistem de incercare cu tensiune marita in domeniul frecventelor foarte joase (VLF) – HVA 200, produs de partenerul nostru – B2 Electronics GmbH Austria. Acest sistem este singurul sistem vandut in Romania, capabil sa testeze cabluri de inalta tensiune de pana la 110 kV.",
        },
        {
          type: "image",
          src: "/revizuirepaginawebfirsttech-30-iulie/1 Oradea.jpeg",
          alt: "HVA 200 - Sistem de testare pentru cabluri de 110 kV",
        },
        {
          type: "text",
          value:
            "Punerea in functiune a acestui sistem s-a facut prin testarea unui cablu de 110 kV cu izolatie XLPE, avand o lungime de aproape 2 km. De asemenea, tot cu aceasta ocazie specialistii B2 Electronics au organizat la sediul DEER SA Oradea, un curs de specializare in utilizarea acestui sistem de incercari, la care au participat specialisti ai DEER SA Oradea si ai Electromontaj SA Craiova – compania care a castigat licitatia pentru montajul mai multor circuite de cablu de 110 kV, in municipiul Oradea.",
        },
        {
          type: "image",
          src: "/revizuirepaginawebfirsttech-30-iulie/2 Oradea.jpeg",
          alt: "Curs de specializare HVA 200 la DEER SA Oradea",
        },
        {
          type: "text",
          value:
            "Sistemul a testat cu succes cele trei faze ale circuitului testat, iar rezultatele testului au confirmat buna functionare a noului circuit de cablu.",
        },
        {
          type: "image",
          src: "/revizuirepaginawebfirsttech-30-iulie/3 Oradea.jpeg",
          alt: "Testarea cu succes a circuitului de cablu de 110 kV",
        },
      ],
      excerpt: "Punere in functiune a primului sistem din Romania pentru incercari cu tensiune marita pentru cabluri de 110 kV – HVA 200, produs de B2 Electronics GmbH.",
      category: "Product News",
      image: "/revizuirepaginawebfirsttech-30-iulie/1 Oradea.jpeg",
      featured: false,
    },
    {
      id: 2,
      title: "Inepro Metering news",
      slug: "inepro-metering-news",
      date: "2024-07-15",
      readTime: "2 min read",
      content: [
        {
          type: "text",
          value: "Our partner Inepro Metering is preparing to launch a new metering solution - PRO380-Eichrecht.",
        },
        {
          type: "images",
          images: [
            {
              src: "/images/news/inepro-meters.jpeg",
              alt: "Inepro Metering Equipment - PRO380 Series Meters",
            },
            {
              src: "/images/news/ev-charging.jpeg",
              alt: "Electric Vehicle Charging Station - Application for Inepro Metering Solutions",
            },
          ],
        },
        {
          type: "text",
          value:
            "Inepro Metering will soon introduce the PRO380-Eichrecht, their latest innovation built to meet the strict German Eichrecht regulations.\n\nMore than just a meter, the PRO380-Eichrecht is a complete solution: highly accurate, future-proof and ready for seamless integration. Backed by Inepro's end-to-end support - from regulatory guidance to system implementation - it is a powerful step towards fair, reliable EV charging everywhere.\nWith electric mobility becoming more widespread, fair and transparent charging is essential. Eichrecht is the German regulation that ensures drivers are only billed for the electricity they use. It replaces confusing time-based or fixed prices with transparency and fairness.\n\nThe official launch will be at the Smarter E Europe Exhibition, that will be in Munich, between 7th to 9th May 2025.",
        },
      ],
      excerpt: "Our partner Inepro Metering is preparing to launch a new metering solution - PRO380-Eichrecht.",
      category: "Product News",
      image: "/images/news/inepro-main.jpeg",
      featured: false,
    },
    {
      id: 1,
      title: "Omicron Electronics GmbH - Partner at FOREN 2024",
      slug: "omicron-electronics-gmbh-partner-at-foren-2024",
      date: "2024-06-19",
      readTime: "3 min read",
      content: [
        {
          type: "text",
          value:
            "Firsttech SRL participated together with our main partner – Omicron Electronics GmbH at the most important regional conference – FOREN 2024.\n\nThe WEC Central & Eastern Europe Energy Forum, organized every two years, is the most important regional event and exhibition hosted by the Romanian National Committee of the World Energy Council (WEC/RNC). It serves as a reference for energy specialists in Central and Eastern Europe. The Forum is organized under the auspices of the Romanian Government, with the coordination by the World Energy Council and the kind support of the WEC Member Committees (WEC MCs) in Central and Eastern Europe.\n\nThis conference took place at International Conference Center in Neptun, between 16th – 19th of June 2024, and Omicron Electronics GmbH participated at the International Exhibition of FOREN 2024, with the Roadshow truck, that was parked in from of the entrance of the revenue.",
        },
        {
          type: "images",
          images: [
            {
              src: "/images/news/omicron-roadshow-truck.png",
              alt: "Omicron Roadshow Truck at FOREN 2024",
            },
            {
              src: "/images/news/omicron-presentation.png",
              alt: "Omicron Presentation Inside Roadshow Truck",
            },
          ],
        },
        {
          type: "text",
          value:
            "The most important players in the energy field visited the Roadshow truck and saw the latest innovative test devices produced by Omicron.",
        },
        {
          type: "image",
          src: "/images/news/omicron-equipment.png",
          alt: "Omicron Testing Equipment Display",
        },
        {
          type: "image",
          src: "/images/news/poza4.jpg",
          alt: "Omicron Testing Equipment Close-up",
        },
      ],
      excerpt:
        "Firsttech SRL participated together with our main partner – Omicron Electronics GmbH at the most important regional conference – FOREN 2024.",
      category: "Partnership",
      image: "/images/news/foren-2024-logo.png",
      featured: false,
    },
  ]

  const article = newsItems.find((item) => item.slug === articleSlug)

  if (!article) {
    return notFound()
  }

  const openModal = (src: string, alt: string) => {
    setModalImage({ src, alt })
  }

  const closeModal = () => {
    setModalImage(null)
  }

  return (
    <div className="py-8 md:py-12 bg-gradient-to-b from-[#d8e0e9]/50 to-white">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-8">
            <Link href="/news" className="inline-flex items-center text-primary hover:text-primary/80">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to News
            </Link>
          </div>

          {/* Article Header */}
          <div className="mb-6 md:mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
                {article.category}
              </span>
              <div className="flex items-center text-gray-500 text-sm">
                <Calendar className="h-4 w-4 mr-1" />
                <time dateTime={article.date}>
                  {new Date(article.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              </div>
              <div className="flex items-center text-gray-500 text-sm">
                <Clock className="h-4 w-4 mr-1" />
                <span>{article.readTime}</span>
              </div>
            </div>

            <h1 className="text-3xl md:text-4xl font-bold mb-6">{article.title}</h1>
          </div>

          {/* Featured Image */}
          <div
            className="relative h-48 md:h-96 rounded-xl overflow-hidden mb-6 md:mb-8"
            onClick={() => openModal(article.image, article.title)}
          >
            <Image
        src={article.image}
        alt={article.title}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 800px"
            />
         
          </div>

          {/* Article Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-8 mb-8 md:mb-12">
            <div className="prose prose-lg max-w-none">
              {article.content.map((section, index) => {
                if (section.type === "text") {
                  return section.value.split("\n\n").map((paragraph, pIndex) => (
                    <p key={`${index}-${pIndex}`} className="mb-6 text-justify">
                      {paragraph}
                    </p>
                  ))
                } else if (section.type === "images") {
                  return (
                    <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6 md:my-8">
                      {section.images.map((img, imgIndex) => (
                        <div
                          key={imgIndex}
                          className="relative h-64 md:h-80 rounded-lg overflow-hidden group"
                          onClick={() => openModal(img.src, img.alt)}
                        >
                          <Image
                            src={img.src || "/placeholder.svg"}
                            alt={img.alt}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 400px"
                          />
                        
                        </div>
                      ))}
                    </div>
                  )
                } else if (section.type === "image") {
                  return (
                    <div
                      key={index}
                      className="relative h-64 md:h-96 rounded-lg overflow-hidden my-8 group"
                      onClick={() => openModal(section.src, section.alt)}
                    >
                      <Image
                        src={section.src || "/placeholder.svg"}
                        alt={section.alt}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                  
                    </div>
                  )
                }
                return null
              })}
            </div>
          </div>
        </div>
      </div>

   
    </div>
  )
}

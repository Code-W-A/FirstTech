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
      id: 3,
      title: "Roadshow OMICRON 2025 - Romania",
      slug: "roadshow-omicron-2025-romania",
      date: "2024-08-10",
      readTime: "3 min read",
      content: [
        {
          type: "text",
          value:
            "In 2025, Firsttech SRL together with our main partner – Omicron Electronics GmbH will organize Roadshow 2025, between 16th – 20th of June 2025. The Roadshow truck will be in Sibiu (Transelectrica/SMART location), Galati (DEER Galati location) and Bucharest (Polytechnic Institute), where all the interested specialists in testing solutions for energy, are welcome.\n\nThe Roadshow presentations are organized every two years, and the truck is visiting the Romanian customers for one week.\n\nThese presentations take place in the Roadshow truck, where the customers get in contact with the newest technologies in the electrical testing field and also can find information about the testing procedures that have to be followed to obtain the full usage of the Omicron's test device.\n\nDuring the visits at the customer locations, Omicron can make demonstration with the test devices from the Roadshow trucks, and the clients can get knowledge and support from the experienced Omicron specialists.",
        },
        {
          type: "image",
          src: "/images/news/omicron-roadshow-presentation.jpeg",
          alt: "Specialists attending a presentation inside the OMICRON Roadshow truck",
        },
        {
          type: "text",
          value:
            "The main purpose of the Roadshow 2025 is to present to the customers the newest state-of-the-art CMC test device for testing the protection relays – CMC 500.",
        },
        {
          type: "image",
          src: "/images/news/omicron-cmc500.png",
          alt: "OMICRON CMC 500 - The newest state-of-the-art test device for protection relays",
        },
      ],
      excerpt:
        "In 2025, Firsttech SRL together with our main partner – Omicron Electronics GmbH will organize Roadshow 2025, between 16th – 20th of June 2025.",
      category: "Upcoming Events",
      image: "/images/news/omicron-roadshow-truck-2025.jpeg",
      featured: true,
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
          src: "/images/news/omicron-equipment-2.png",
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
    <div className="py-8 md:py-24 bg-gradient-to-b from-[#d8e0e9]/50 to-white">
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
            className="relative h-48 md:h-96 rounded-xl overflow-hidden mb-6 md:mb-8 cursor-pointer"
            onClick={() => openModal(article.image, article.title)}
          >
            <Image
              src={article.image || "/placeholder.svg"}
              alt={article.title}
              fill
              className="object-contain"
              sizes="(max-width: 768px) 100vw, 800px"
            />
            <div className="absolute inset-0 bg-transparent hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
              <span className="bg-black/70 text-white px-4 py-2 rounded-full text-sm flex items-center gap-1">
                <Search size={16} /> View larger
              </span>
            </div>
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
                          className="relative h-64 md:h-80 rounded-lg overflow-hidden cursor-pointer group"
                          onClick={() => openModal(img.src, img.alt)}
                        >
                          <Image
                            src={img.src || "/placeholder.svg"}
                            alt={img.alt}
                            fill
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 400px"
                          />
                          <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <span className="bg-black/70 text-white px-4 py-2 rounded-full text-sm flex items-center gap-1">
                              <Search size={16} /> View larger
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                } else if (section.type === "image") {
                  return (
                    <div
                      key={index}
                      className="relative h-64 md:h-96 rounded-lg overflow-hidden my-8 cursor-pointer group"
                      onClick={() => openModal(section.src, section.alt)}
                    >
                      <Image
                        src={section.src || "/placeholder.svg"}
                        alt={section.alt}
                        fill
                        className="object-contain"
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                      <div className="absolute inset-0 bg-transparent group-hover:bg-black/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <span className="bg-black/70 text-white px-4 py-2 rounded-full text-sm flex items-center gap-1">
                          <Search size={16} /> View larger
                        </span>
                      </div>
                    </div>
                  )
                }
                return null
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {modalImage && (
        <ImageModal
          isOpen={!!modalImage}
          onClose={closeModal}
          src={modalImage.src || "/placeholder.svg"}
          alt={modalImage.alt}
        />
      )}
    </div>
  )
}

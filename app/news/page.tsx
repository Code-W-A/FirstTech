"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight } from "lucide-react"

export default function NewsPage() {
  // This would typically come from a database or CMS
  const newsItems = [
    {
      id: 6,
      title: "ENVIROFLEX - Used Oil Treatment and Re-refining Technologies",
      slug: "enviroflex-oil-treatment-technologies",
      date: "2025-11-28",
      excerpt:
        "Incepand cu Noiembrie 2025, pachetul nostru de produse pentru mentenanta echipamentelor din statiile de transformare si nu numai, se imbogateste cu produsele Enviroflex GmbH.",
      category: "Energy Solutions",
      image: "/images/enviroflex/poza-1-enviroflex.png",
      featured: true,
      readTime: 5,
    },
    {
      id: 5,
      title: "ABO Valve - European Butterfly Valve Solutions",
      slug: "abo-valve-butterfly-valves",
      date: "2025-11-28",
      excerpt:
        "Gama noastra de produse din domeniul robinetilor industriali devine mai bogata prin inceperea colaborarii cu cel mai mare producator ceh de vane fluture, ABO Valve sro.",
      category: "Industrial Valves",
      image: "/images/abo/poza-1-abo.png",
      featured: false,
      readTime: 4,
    },
    {
      id: 4,
      title: "Roadshow 2025 – Omicron",
      slug: "roadshow-2025-omicron",
      date: "2025-07-30",
      excerpt:
        "In perioada 14 – 20 iunie 2025, autobuzul de prezentare al partenerului nostru – Omicron Electronics GmbH, s-a aflat pe teritoriul Romaniei pentru un turneu de prezentare a noii truse de testare relee de protectie – CMC 500.",
      category: "Industrial Valves INFO",
      image: "/revizuirepaginawebfirsttech-30-iulie/1 roadshow.JPG",
      featured: false,
      readTime: 6, // 6 minutes read time
    },
    {
      id: 3,
      title: "Premiera in Romania - HVA200/110kW",
      slug: "premiera-in-romania-hva200-110kw",
      date: "2025-07-30",
      excerpt: "Punere in functiune a primului sistem din Romania pentru incercari cu tensiune marita pentru cabluri de 110 kV – HVA 200, produs de B2 Electronics GmbH.",
      category: "Product News",
      image: "/revizuirepaginawebfirsttech-30-iulie/1 Oradea.jpeg",
      featured: false,
      readTime: 5, // 5 minutes read time
    },
    {
      id: 2,
      title: "Inepro Metering news",
      slug: "inepro-metering-news",
      date: "2024-07-15",
      excerpt: "Our partner Inepro Metering is preparing to launch a new metering solution - PRO380-Eichrecht.",
      category: "Product News",
      image: "/images/news/inepro-main.jpeg",
      featured: false,
      readTime: 3, // 3 minutes read time
    },
    {
      id: 1,
      title: "Omicron Electronics GmbH - Partner at FOREN 2024",
      slug: "omicron-electronics-gmbh-partner-at-foren-2024",
      date: "2024-06-19",
      excerpt:
        "Firsttech SRL participated together with our main partner – Omicron Electronics GmbH at the most important regional conference – FOREN 2024.",
      category: "Partnership",
      image: "/images/news/foren-2024-logo.png",
      featured: false,
      readTime: 5, // 5 minutes read time
    },
  ]

  // Sort news items by date in descending order (newest first)
  const sortedNewsItems = [...newsItems].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })

  const featuredArticle = sortedNewsItems.find((item) => item.featured)
  const regularArticles = sortedNewsItems.filter((item) => !item.featured)

  return (
    <div className="py-8 md:py-12 bg-gradient-to-b from-[#d8e0e9]/50 to-white">
      <div className="container">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-12 text-center">Latest News</h1>

          {/* Featured Article */}
          {featuredArticle && (
            <div className="mb-16">
              <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 transition-all duration-300 hover:shadow-md">
                <div className="flex flex-col md:flex-row">
                  <div className="w-full md:w-1/2 relative h-48 md:h-auto">
                    <Image
                      src={featuredArticle.image || "/placeholder.svg"}
                      alt={featuredArticle.title}
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium">
                          {featuredArticle.category}
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-gray-500 text-sm">
                            {new Date(featuredArticle.date).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })}
                          </span>
                          <span className="text-gray-500 text-sm">•</span>
                          <span className="text-gray-500 text-sm">{featuredArticle.readTime} min read</span>
                        </div>
                      </div>

                      <h2 className="text-2xl font-bold mb-4">{featuredArticle.title}</h2>

                      <p className="text-gray-600 mb-6 line-clamp-3 text-justify">{featuredArticle.excerpt}</p>
                    </div>

                    <Link
                      href={`/news/${featuredArticle.slug}`}
                      className="inline-flex items-center text-primary font-medium hover:text-primary/80"
                    >
                      Read Full Article
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Regular Articles */}
          {regularArticles.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {regularArticles.map((item) => (
                <Link
                  key={item.id}
                  href={`/news/${item.slug}`}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group hover:-translate-y-1"
                >
                  <div className="relative h-48">
                    <Image src={item.image || "/placeholder.svg"} alt={item.title} fill className="object-contain" />
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs font-medium">
                        {item.category}
                      </span>
                      <div className="flex flex-wrap items-center gap-1">
                        <span>
                          {new Date(item.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </span>
                        <span>•</span>
                        <span>{item.readTime} min read</span>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 text-justify">{item.excerpt}</p>

                    <div className="flex items-center text-primary text-sm font-medium">
                      Read Article
                      <ChevronRight className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

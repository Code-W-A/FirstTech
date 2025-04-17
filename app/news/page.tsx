"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Calendar, Clock, ChevronRight } from "lucide-react"

export default function NewsPage() {
  const newsItems = [
    {
      id: 1,
      title:
        'F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> Announces New Partnership with OMICRON',
      date: "2023-11-15",
      readTime: "3 min read",
      content:
        "We are pleased to announce our new partnership with OMICRON, a leading provider of high voltage testing equipment. This partnership will allow us to offer an expanded range of testing solutions to our customers, enhancing our ability to meet the growing demands of the electrical testing industry. OMICRON's innovative products complement our existing portfolio and strengthen our position as a comprehensive provider of industrial equipment solutions.",
      excerpt:
        "We are pleased to announce our new partnership with OMICRON, a leading provider of high voltage testing equipment.",
      category: "Partnership",
      image: "/images/news-partnership.png",
      featured: true,
    },
    {
      id: 2,
      title:
        'F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> introduces a new product line of emergency showers from BROEN LAB',
      date: "2023-10-22",
      readTime: "4 min read",
      content:
        "F1RSTtech introduces a new product line of emergency showers from BROEN LAB, designed for laboratory and industrial safety applications. These high-quality emergency showers and eyewash stations provide immediate response to chemical exposures and injuries, ensuring workplace safety in hazardous environments. The BROEN LAB product line includes various models suitable for different applications, from standard laboratory settings to specialized industrial environments.",
      excerpt:
        'F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> introduces a new product line of emergency showers from BROEN LAB, designed for laboratory and industrial safety applications.',
      category: "Product Launch",
      image: "/images/news-partnership.png",
    },
    {
      id: 3,
      title: "Technical Seminar: Advanced Cable Monitoring Systems",
      date: "2023-09-18",
      readTime: "5 min read",
      content:
        "Join our technical seminar on advanced cable monitoring systems featuring the latest technologies from AP SENSING. The seminar will cover distributed temperature sensing (DTS) and distributed acoustic sensing (DAS) solutions for monitoring power cables, pipelines, and other critical infrastructure. Our experts will demonstrate how these technologies can enhance the reliability and safety of your infrastructure while reducing maintenance costs. The seminar will be held at our headquarters in Bucharest on October 5, 2023.",
      excerpt:
        "Join our technical seminar on advanced cable monitoring systems featuring the latest technologies from AP SENSING.",
      category: "Event",
      image: "/images/news-partnership.png",
    },
    {
      id: 4,
      title:
        'F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> Expands Operations to Eastern Europe',
      date: "2023-08-10",
      readTime: "4 min read",
      content:
        "We are excited to announce the expansion of our operations to Eastern Europe, with new offices opening in Poland and Hungary. This strategic expansion will allow us to better serve our growing customer base in these regions and provide more localized support. The new offices will be fully operational by the end of the year, with dedicated sales and technical support teams ready to assist customers with their industrial equipment needs.",
      excerpt:
        "We are excited to announce the expansion of our operations to Eastern Europe, with new offices opening in Poland and Hungary.",
      category: "Company News",
      image: "/images/news-partnership.png",
    },
    {
      id: 5,
      title: "Industry Insights: The Future of Industrial Valve Technology",
      date: "2023-07-25",
      readTime: "6 min read",
      content:
        "In this industry insights article, we explore the future of industrial valve technology and the innovations that are shaping the industry. From smart valves with IoT capabilities to advanced materials that enhance durability and performance, the industrial valve sector is experiencing significant technological advancements. Our experts discuss the trends and developments that are likely to impact the industry in the coming years and how F1RSTtech is staying at the forefront of these innovations.",
      excerpt:
        "In this industry insights article, we explore the future of industrial valve technology and the innovations that are shaping the industry.",
      category: "Industry Insights",
      image: "/images/news-partnership.png",
    },
    {
      id: 6,
      title: "Case Study: Implementing Advanced Testing Solutions for Power Utilities",
      date: "2023-06-30",
      readTime: "7 min read",
      content:
        "This case study examines how F1RSTtech implemented advanced testing solutions for a major power utility company, resulting in improved reliability and efficiency. The project involved the deployment of OMICRON testing equipment and custom-designed testing protocols to address the specific needs of the client. The results included a 30% reduction in testing time, improved accuracy of test results, and enhanced safety for testing personnel. The case study provides valuable insights for other power utilities looking to upgrade their testing capabilities.",
      excerpt:
        "This case study examines how F1RSTtech implemented advanced testing solutions for a major power utility company, resulting in improved reliability and efficiency.",
      category: "Case Study",
      image: "/images/news-partnership.png",
    },
  ]

  // Get featured article
  const featuredArticle = newsItems.find((item) => item.featured)

  return (
    <div className="py-12 md:py-24 bg-gradient-to-b from-[#d8e0e9]/50 to-white">
      <div className="container">
        {/* Header section */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <h1 className="text-4xl font-bold mb-4">News & Updates</h1>
          <p className="text-lg text-gray-700 max-w-2xl">
            Stay updated with the latest news, product releases, and industry developments from F
            <span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> and our partners.
          </p>
        </div>

        {/* Featured Article */}
        {featuredArticle && (
          <div className="mb-16">
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
              <div className="grid md:grid-cols-2 gap-0">
                <div className="relative h-64 md:h-auto">
                  <Image
                    src={featuredArticle.image || "/placeholder.svg"}
                    alt={featuredArticle.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">Featured</span>
                  </div>
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <time dateTime={featuredArticle.date}>
                        {new Date(featuredArticle.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </time>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      <span>{featuredArticle.readTime}</span>
                    </div>
                  </div>

                  <h2
                    className="text-2xl font-bold mb-3"
                    dangerouslySetInnerHTML={{ __html: featuredArticle.title }}
                  ></h2>
                  <p className="text-gray-600 mb-6">{featuredArticle.excerpt}</p>

                  <Link
                    href={`/news/${featuredArticle.id}`}
                    className="inline-flex items-center text-primary font-medium hover:text-primary/80 mt-auto"
                  >
                    Read Full Article
                    <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {newsItems
            .filter((item) => !item.featured)
            .map((item) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group hover:-translate-y-1"
              >
                <div className="relative h-48">
                  <Image
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-xs font-medium">
                      {item.category}
                    </span>
                    <div className="flex items-center">
                      <Calendar className="h-3.5 w-3.5 mr-1" />
                      <time dateTime={item.date}>
                        {new Date(item.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                    </div>
                  </div>

                  <h3
                    className="text-xl font-bold mb-3 group-hover:text-primary transition-colors"
                    dangerouslySetInnerHTML={{ __html: item.title }}
                  ></h3>
                  <p
                    className="text-gray-600 text-sm mb-4 line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: item.excerpt }}
                  ></p>

                  <div className="flex items-center text-primary font-medium">
                    Read More
                    <ChevronRight className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-primary to-primary/80 rounded-xl p-8 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-3">Subscribe to Our Newsletter</h2>
            <p className="text-white/90 mb-6">
              Stay updated with the latest news, product releases, and industry insights from F
              <span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="px-4 py-2 rounded-md flex-grow text-gray-800 focus:outline-none focus:ring-2 focus:ring-white/20"
              />
              <button className="bg-white text-primary hover:bg-gray-100 px-6 py-2 rounded-md font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

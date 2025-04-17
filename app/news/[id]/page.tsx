"use client"
import Link from "next/link"
import Image from "next/image"
import { useParams, notFound } from "next/navigation"
import { ArrowLeft, Calendar, Clock, Share2, ChevronRight } from "lucide-react"

export default function NewsArticlePage() {
  const params = useParams()
  const articleId = Number(params.id)

  // This would typically come from a database or CMS
  const newsItems = [
    {
      id: 1,
      title:
        'F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span> Announces New Partnership with OMICRON',
      date: "2023-11-15",
      readTime: "3 min read",
      content:
        'We are pleased to announce our new partnership with OMICRON, a leading provider of high voltage testing equipment. This partnership will allow us to offer an expanded range of testing solutions to our customers, enhancing our ability to meet the growing demands of the electrical testing industry. OMICRON\'s innovative products complement our existing portfolio and strengthen our position as a comprehensive provider of industrial equipment solutions.\n\nThe partnership with OMICRON brings several key benefits to our customers:\n\n1. **Expanded Product Range**: Access to OMICRON\'s complete line of testing equipment for protection, measurement, and control systems.\n\n2. **Enhanced Technical Support**: Our team has received specialized training from OMICRON to provide expert technical support for their products.\n\n3. **Integrated Solutions**: The ability to offer integrated testing solutions that combine OMICRON\'s equipment with our existing products.\n\n4. **Improved Service Capabilities**: Enhanced calibration and repair services for OMICRON equipment.\n\nOMICRON is known worldwide for their high-quality testing equipment and innovative solutions for the electrical industry. Their products are used by utilities, industrial plants, and service companies around the globe to ensure the reliability and safety of electrical systems.\n\n"We are excited to partner with OMICRON and bring their world-class testing solutions to our customers," said Alexandru Popescu, CEO of F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>. "This partnership aligns perfectly with our mission to provide innovative and reliable industrial equipment solutions that enhance the efficiency, safety, and productivity of our clients\' operations."\n\nThe OMICRON product line is now available through F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>. For more information about these products or to schedule a demonstration, please contact our technical team.',
      excerpt:
        "We are pleased to announce our new partnership with OMICRON, a leading provider of high voltage testing equipment.",
      category: "Partnership",
      image: "/images/news-partnership.png",
      featured: true,
    },
    {
      id: 2,
      title: "New Product Line: BROEN LAB Emergency Showers",
      date: "2023-10-22",
      readTime: "4 min read",
      content:
        'F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> introduces a new product line of emergency showers from BROEN LAB, designed for laboratory and industrial safety applications. These high-quality emergency showers and eyewash stations provide immediate response to chemical exposures and injuries, ensuring workplace safety in hazardous environments. The BROEN LAB product line includes various models suitable for different applications, from standard laboratory settings to specialized industrial environments.\n\nEmergency showers and eyewash stations are critical safety equipment in laboratories, chemical plants, and other industrial facilities where hazardous materials are handled. They provide immediate decontamination in case of chemical splashes or exposures, potentially preventing serious injuries.\n\nThe BROEN LAB emergency shower product line includes:\n\n- **Combination Units**: Combined shower and eyewash stations for comprehensive emergency response\n- **Ceiling-Mounted Showers**: Space-saving solutions for areas with limited floor space\n- **Wall-Mounted Eyewash Stations**: Easily accessible eyewash units for quick response\n- **Portable Eyewash Units**: Mobile solutions for temporary workspaces or areas without plumbed water\n- **Freeze-Protected Models**: Specially designed units for outdoor or unheated areas\n\nAll BROEN LAB emergency showers and eyewash stations comply with international safety standards, including ANSI Z358.1 and EN 15154, ensuring reliable performance when needed most.\n\n"Safety is a top priority in industrial and laboratory environments, and having reliable emergency response equipment is essential," said Maria Ionescu, Technical Director at F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>. "The BROEN LAB product line offers high-quality, standards-compliant solutions that can be tailored to the specific needs of each facility."\n\nF<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> provides complete services for BROEN LAB emergency showers, including consultation, installation, testing, and maintenance. Our technical team can help customers select the appropriate models for their specific applications and ensure proper installation and operation.\n\nFor more information about the BROEN LAB emergency shower product line or to schedule a consultation, please contact our sales team.',
      excerpt:
        'F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> introduces a new product line of emergency showers from BROEN LAB, designed for laboratory and industrial safety applications.',
      category: "Product Launch",
      image: "/images/news-partnership.png",
    },
    {
      id: 3,
      title: "Technical Seminar: Advanced Cable Monitoring Systems",
      date: "2023-09-18",
      readTime: "5 min read",
      content:
        'Join our technical seminar on advanced cable monitoring systems featuring the latest technologies from AP SENSING. The seminar will cover distributed temperature sensing (DTS) and distributed acoustic sensing (DAS) solutions for monitoring power cables, pipelines, and other critical infrastructure. Our experts will demonstrate how these technologies can enhance the reliability and safety of your infrastructure while reducing maintenance costs. The seminar will be held at our headquarters in Bucharest on October 5, 2023.\n\n### Seminar Details\n\n**Date**: October 5, 2023\n**Time**: 9:00 AM - 4:00 PM\n**Location**: F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> Headquarters, Bucharest\n**Cost**: Free (registration required)\n\n### Topics Covered\n\n- Introduction to distributed fiber optic sensing technologies\n- Principles of DTS and DAS systems\n- Applications in power cable monitoring\n- Pipeline leak detection and third-party interference monitoring\n- Fire detection in tunnels and industrial facilities\n- Case studies and success stories\n- Hands-on demonstrations with AP SENSING equipment\n\n### Who Should Attend\n\n- Power utility engineers and technicians\n- Pipeline operators and maintenance personnel\n- Industrial safety managers\n- Facility managers\n- Engineering consultants\n- Anyone interested in advanced monitoring technologies\n\nAP SENSING is a global leader in distributed fiber optic sensing solutions, with installations in more than 40 countries worldwide. Their systems provide real-time monitoring of temperature, strain, and acoustic events along the entire length of a fiber optic cable, enabling early detection of potential issues and preventing costly failures.\n\n"This seminar offers a unique opportunity to learn about cutting-edge monitoring technologies and how they can be applied to improve the reliability and safety of critical infrastructure," said Cristian Dumitrescu, Sales Director at F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>. "Participants will gain valuable insights from industry experts and see these technologies in action through live demonstrations."\n\nSpace is limited, so early registration is recommended. To register for the seminar or for more information, please contact our events team at events@firsttech.ro or call +40 726 722 011.',
      excerpt:
        "Join our technical seminar on advanced cable monitoring systems featuring the latest technologies from AP SENSING.",
      category: "Event",
      image: "/images/news-partnership.png",
    },
    {
      id: 4,
      title:
        'F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> Expands Operations to Eastern Europe',
      date: "2023-08-10",
      readTime: "4 min read",
      content:
        'We are excited to announce the expansion of our operations to Eastern Europe, with new offices opening in Poland and Hungary. This strategic expansion will allow us to better serve our growing customer base in these regions and provide more localized support. The new offices will be fully operational by the end of the year, with dedicated sales and technical support teams ready to assist customers with their industrial equipment needs.\n\nThe expansion into Poland and Hungary represents a significant milestone in F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>\'s growth strategy. These markets have shown strong demand for high-quality industrial equipment, particularly in the energy, manufacturing, and water treatment sectors.\n\n### Poland Office\n\nThe new office in Warsaw, Poland, will serve as our hub for the northern Eastern European region, covering Poland, the Baltic states, and neighboring countries. The facility includes a showroom for product demonstrations, training facilities, and a service center for equipment maintenance and repair.\n\n### Hungary Office\n\nLocated in Budapest, our Hungarian office will focus on the central Eastern European market, including Hungary, Slovakia, and parts of the Balkans. This location will also feature demonstration and training facilities, as well as technical support capabilities.\n\n"This expansion is a natural progression of our growth and commitment to serving our customers with local expertise and support," said Alexandru Popescu, CEO of F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>. "By establishing a physical presence in these key markets, we can provide faster response times, more personalized service, and better understanding of local requirements and regulations."\n\nBoth offices will offer the full range of F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> products and services, including:\n\n- HV/MV/LV Testing & Monitoring Systems\n- Industrial Valves & Accessories\n- Technical consultation and system design\n- Installation and commissioning services\n- Maintenance and repair services\n- Training and certification programs\n\nThe expansion will create approximately 30 new jobs across both locations, with hiring already underway for sales, technical support, and administrative positions.\n\nCustomers in Poland, Hungary, and surrounding regions can expect enhanced service capabilities, faster delivery times, and more localized support once the new offices are fully operational in December 2023.\n\nFor more information about our expansion or to inquire about services in these regions, please contact our international operations team.',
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
        'In this industry insights article, we explore the future of industrial valve technology and the innovations that are shaping the industry. From smart valves with IoT capabilities to advanced materials that enhance durability and performance, the industrial valve sector is experiencing significant technological advancements. Our experts discuss the trends and developments that are likely to impact the industry in the coming years and how F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> is staying at the forefront of these innovations.\n\n### Smart Valves and IoT Integration\n\nOne of the most significant developments in industrial valve technology is the integration of smart features and Internet of Things (IoT) capabilities. Smart valves equipped with sensors and communication modules can provide real-time data on valve position, flow rates, pressure, temperature, and other critical parameters. This data can be transmitted to control systems or cloud platforms for monitoring, analysis, and predictive maintenance.\n\n"The ability to monitor valve performance remotely and predict potential issues before they cause downtime is a game-changer for industrial operations," explains our valve technology expert. "We\'re seeing increasing demand for these smart solutions, particularly in critical applications where reliability is paramount."\n\n### Advanced Materials and Coatings\n\nInnovations in materials science are also driving improvements in valve performance and longevity. New alloys, composites, and ceramic materials offer enhanced resistance to corrosion, erosion, and extreme temperatures, extending valve life in harsh environments.\n\nSpecialized coatings and surface treatments further improve valve performance by reducing friction, preventing buildup, and enhancing chemical resistance. These advancements are particularly valuable in industries like chemical processing, oil and gas, and power generation, where valves are exposed to challenging conditions.\n\n### Additive Manufacturing\n\nAdditive manufacturing, or 3D printing, is revolutionizing valve production by enabling the creation of complex geometries that would be difficult or impossible to achieve with traditional manufacturing methods. This technology allows for optimized flow paths, reduced weight, and integrated features that enhance valve performance.\n\n"3D printing is opening up new possibilities in valve design," notes our manufacturing specialist. "We can now create custom valve solutions with internal geometries specifically tailored to the application, resulting in better efficiency and performance."\n\n### Energy Efficiency and Sustainability\n\nAs industries focus more on energy efficiency and sustainability, valve manufacturers are developing products that minimize leakage, reduce pressure drops, and optimize flow characteristics. These improvements not only enhance process efficiency but also reduce energy consumption and environmental impact.\n\nLow-emission valve designs that prevent fugitive emissions are becoming increasingly important in industries subject to strict environmental regulations. These valves incorporate advanced sealing technologies and materials to prevent the escape of harmful substances.\n\n### Digitalization and Valve Management\n\nDigital tools for valve selection, sizing, and management are streamlining the specification and maintenance processes. Advanced software can help engineers select the optimal valve for a specific application, predict performance under various conditions, and develop maintenance schedules based on operating parameters.\n\nDigital twins—virtual replicas of physical valves—allow for simulation and testing in a virtual environment, reducing the need for physical prototypes and enabling optimization before installation.\n\n### The Future of Valve Technology at F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>\n\nAt F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>, we are committed to staying at the forefront of these technological advancements. We work closely with our manufacturing partners to bring the latest valve innovations to our customers, providing solutions that enhance efficiency, reliability, and sustainability.\n\n"The industrial valve industry is evolving rapidly, and we\'re excited to be part of this transformation," says our Technical Director. "By embracing these innovations, we can help our customers improve their processes, reduce costs, and meet their sustainability goals."\n\nFor more information about the latest valve technologies available through F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span>, please contact our technical team.',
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
        'This case study examines how F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> implemented advanced testing solutions for a major power utility company, resulting in improved reliability and efficiency. The project involved the deployment of OMICRON testing equipment and custom-designed testing protocols to address the specific needs of the client. The results included a 30% reduction in testing time, improved accuracy of test results, and enhanced safety for testing personnel. The case study provides valuable insights for other power utilities looking to upgrade their testing capabilities.\n\n### Client Background\n\nOur client, a major power utility company in Eastern Europe, operates an extensive network of high-voltage transmission lines, substations, and distribution systems serving millions of customers. The company was facing challenges with their existing testing procedures, which were time-consuming, labor-intensive, and sometimes inconsistent in their results.\n\nThe utility\'s aging testing equipment required frequent calibration and repairs, leading to downtime and delays in maintenance schedules. Additionally, the manual nature of many testing processes increased the risk of human error and safety concerns for testing personnel working with high-voltage equipment.\n\n### Challenges\n\nThe key challenges identified at the beginning of the project included:\n\n1. **Inefficient Testing Processes**: Manual testing procedures were time-consuming and required extensive documentation.\n\n2. **Equipment Reliability Issues**: Aging testing equipment was becoming increasingly unreliable and difficult to maintain.\n\n3. **Safety Concerns**: Traditional testing methods exposed personnel to potential hazards when working with high-voltage equipment.\n\n4. **Data Management Problems**: Test results were recorded manually and stored in various formats, making trend analysis and historical comparisons difficult.\n\n5. **Compliance Requirements**: The utility needed to ensure compliance with evolving industry standards and regulatory requirements.\n\n### Solution Implementation\n\nAfter a comprehensive assessment of the utility\'s testing needs and existing infrastructure, F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> developed a customized solution based on OMICRON testing equipment and integrated software systems. The solution included:\n\n#### Equipment Deployment\n\n- **OMICRON CMC 356 Test Sets**: Multi-functional test equipment for protection relay testing and commissioning.\n\n- **OMICRON CPC 100 Primary Injection Test System**: For testing current transformers, power transformers, and grounding systems.\n\n- **OMICRON DIRANA**: Dielectric response analyzer for assessing insulation condition in transformers.\n\n- **OMICRON MPD 600**: Partial discharge measurement system for condition assessment of high-voltage equipment.\n\n#### Custom Testing Protocols\n\nF<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> developed standardized testing protocols tailored to the utility\'s specific equipment and requirements. These protocols incorporated industry best practices while addressing the unique aspects of the client\'s infrastructure.\n\n#### Training Program\n\nA comprehensive training program was implemented to ensure that the utility  Training Program\n\nA comprehensive training program was implemented to ensure that the utility\'s personnel could effectively use the new equipment and follow the standardized testing procedures. The training included both classroom sessions and hands-on practical exercises.\n\n#### Data Management System\n\nAn integrated data management system was implemented to automatically collect, store, and analyze test results. This system enabled trend analysis, historical comparisons, and automated reporting.\n\n### Results and Benefits\n\nThe implementation of the advanced testing solution delivered significant benefits to the utility:\n\n#### Efficiency Improvements\n\n- 30% reduction in overall testing time\n\n- 40% decrease in labor hours required for routine testing\n\n- Elimination of manual data entry and report generation\n\n#### Enhanced Reliability\n\n- Improved accuracy and consistency of test results\n\n- Early detection of potential equipment issues before failure\n\n- 25% reduction in unplanned outages due to equipment failures\n\n#### Safety Enhancements\n\n- Reduced exposure of personnel to high-voltage equipment\n\n- Automated safety checks and interlocks\n\n- Comprehensive safety protocols integrated into testing procedures\n\n#### Data Management Benefits\n\n- Centralized storage of all test results\n\n- Automated trend analysis and condition assessment\n\n- Improved decision-making for maintenance and replacement planning\n\n#### Compliance Assurance\n\n- Automated documentation for regulatory compliance\n\n- Standardized testing procedures meeting international standards\n\n- Comprehensive audit trail for all testing activities\n\n### Conclusion\n\nThe implementation of advanced testing solutions for this power utility demonstrates the significant benefits that can be achieved through modernizing testing equipment and procedures. By deploying OMICRON testing equipment and developing customized testing protocols, the utility achieved significant improvements in efficiency, reliability, safety, and compliance. The success of this project has led to similar implementations at other facilities within the utility\'s network.\n\nFor power utilities facing similar challenges, this case study demonstrates the value of investing in modern testing solutions. The initial investment in equipment and training is quickly offset by the operational benefits and reduced downtime costs.\n\nFor more information about how F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> can help your organization implement advanced testing solutions, please contact our technical team.',
      excerpt:
        'This case study examines how F<span className="text-red-600">1</span>RST<span class="font-normal italic">tech</span> implemented advanced testing solutions for a major power utility company, resulting in improved reliability and efficiency.',
      category: "Case Study",
      image: "/images/news-partnership.png",
    },
  ]

  const article = newsItems.find((item) => item.id === articleId)

  if (!article) {
    return notFound()
  }

  // Get related articles (excluding current article)
  const relatedArticles = newsItems.filter((item) => item.id !== articleId).slice(0, 3)

  // Format the content with paragraphs
  const formattedContent = article.content.split("\n\n").map((paragraph, index) => (
    <p key={index} className="mb-6">
      {paragraph}
    </p>
  ))

  return (
    <div className="py-12 md:py-24 bg-gradient-to-b from-[#d8e0e9]/50 to-white">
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
          <div className="mb-8">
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

            <h1
              className="text-3xl md:text-4xl font-bold mb-6"
              dangerouslySetInnerHTML={{ __html: article.title }}
            ></h1>
          </div>

          {/* Featured Image */}
          <div className="relative h-64 md:h-96 rounded-xl overflow-hidden mb-8">
            <Image src={article.image || "/placeholder.svg"} alt={article.title} fill className="object-cover" />
          </div>

          {/* Article Content */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8 mb-12">
            <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: article.content }}></div>

            {/* Share Article */}
            <div className="mt-12 pt-6 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-gray-600 font-medium">Share this article:</div>
                <div className="flex gap-3">
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Related Articles</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {relatedArticles.map((item) => (
                <Link
                  key={item.id}
                  href={`/news/${item.id}`}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden group hover:-translate-y-1"
                >
                  <div className="relative h-40">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-xs font-medium">
                        {item.category}
                      </span>
                    </div>

                    <h3
                      className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors"
                      dangerouslySetInnerHTML={{ __html: item.title }}
                    ></h3>

                    <div className="flex items-center text-primary text-sm font-medium">
                      Read Article
                      <ChevronRight className="h-4 w-4 ml-1 transform transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

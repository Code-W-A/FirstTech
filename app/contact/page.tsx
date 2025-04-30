import Link from "next/link"
import { ArrowLeft, Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="container py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        <Link href="/" className="inline-flex items-center text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        <div className="industrial-card p-5 md:p-8 mb-6 md:mb-8">
          <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

          <div className="grid gap-6 md:gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
                <p className="text-gray-600 mb-6 text-justify">
                  We're here to help with any questions about our products and services. Reach out to us using any of
                  the contact methods below.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Email</h4>
                    <div className="space-y-1 mt-1">
                      <p>
                        <a href="mailto:tehnic@firsttech.ro" className="text-blue-600 hover:underline">
                          tehnic@firsttech.ro
                        </a>
                        <span className="text-sm text-gray-500 ml-2">(Technical Support)</span>
                      </p>
                      <p>
                        <a href="mailto:comercial@firsttech.ro" className="text-blue-600 hover:underline">
                          comercial@firsttech.ro
                        </a>
                        <span className="text-sm text-gray-500 ml-2">(Commercial Dep)</span>
                      </p>
                      <p>
                        <a href="mailto:ofertare@firsttech.ro" className="text-blue-600 hover:underline">
                          ofertare@firsttech.ro
                        </a>
                        <span className="text-sm text-gray-500 ml-2">(General Inquiries)</span>
                      </p>
                      <p>
                        <a href="mailto:office@firsttech.ro" className="text-blue-600 hover:underline">
                          office@firsttech.ro
                        </a>
                        <span className="text-sm text-gray-500 ml-2">(Office)</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Phone</h4>
                    <div className="space-y-1 mt-1">
                      <p>
                        <a href="tel:+40726722011" className="text-blue-600 hover:underline">
                          +40 726 722 011
                        </a>
                        <span className="text-sm text-gray-500 ml-2">(Technical Support)</span>
                      </p>
                      <p>
                        <a href="tel:+40723687211" className="text-blue-600 hover:underline">
                          +40 723 687 211
                        </a>
                        <span className="text-sm text-gray-500 ml-2">(Commercial Dep)</span>
                      </p>
                      <p>
                        <a href="tel:+40723229022" className="text-blue-600 hover:underline">
                          +40 723 229 022
                        </a>
                        <span className="text-sm text-gray-500 ml-2">(General Inquiries)</span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Address</h4>
                    <p className="mt-1">
                      F<span className="text-red-600">1</span>RST<span className="font-normal italic">tech</span>
                      <br />
                      Prevederii 22, Sector 3, 032303 Bucuresti
                      <br />
                      Romania
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Business Hours</h4>
                    <p className="mt-1">
                      Monday - Friday: 9:00 AM - 5:00 PM
                      <br />
                      Saturday - Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 md:p-6 rounded-md border border-gray-200">
              <h3 className="text-xl font-semibold mb-4">Send Us a Message</h3>
              <form className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <input id="name" className="w-full p-2 border rounded-md" placeholder="Your name" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input id="email" type="email" className="w-full p-2 border rounded-md" placeholder="Your email" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </label>
                  <input id="subject" className="w-full p-2 border rounded-md" placeholder="Message subject" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full p-2 border rounded-md"
                    placeholder="Your message"
                  ></textarea>
                </div>

                <button type="submit" className="industrial-button w-full" style={{ minHeight: "44px" }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

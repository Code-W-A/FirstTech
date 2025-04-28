"use client"

import type React from "react"
import { useState, type FormEvent, useEffect } from "react"
import { CheckCircle, AlertCircle, X } from "lucide-react"

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  })

  const [status, setStatus] = useState({
    isSubmitting: false,
    isSuccess: false,
    isError: false,
    message: "",
  })

  const [showAlert, setShowAlert] = useState(false)

  // Auto-hide the alert after 5 seconds
  useEffect(() => {
    if (status.isSuccess || status.isError) {
      setShowAlert(true)
      const timer = setTimeout(() => {
        setShowAlert(false)
      }, 5000)
      return () => clearTimeout(timer)
    }
  }, [status.isSuccess, status.isError])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus({ isSubmitting: true, isSuccess: false, isError: false, message: "" })

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus({
          isSubmitting: false,
          isSuccess: true,
          isError: false,
          message: "Your message has been sent successfully. We will get back to you soon.",
        })
        setFormData({ name: "", email: "", subject: "", phone: "", message: "" })
      } else {
        setStatus({
          isSubmitting: false,
          isSuccess: false,
          isError: true,
          message: data.message || "Failed to send message. Please try again.",
        })
      }
    } catch (error) {
      setStatus({
        isSubmitting: false,
        isSuccess: false,
        isError: true,
        message: "An error occurred. Please try again later.",
      })
    }
  }

  return (
    <div className="relative">
      {/* Beautiful Alert Notification */}
      {showAlert && (
        <div
          className={`fixed top-4 right-4 z-50 max-w-md transform transition-all duration-500 ease-in-out ${
            showAlert ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
          } ${
            status.isSuccess
              ? "bg-gradient-to-r from-green-50 to-green-100 border-l-4 border-green-500"
              : "bg-gradient-to-r from-red-50 to-red-100 border-l-4 border-red-500"
          } rounded-md shadow-lg overflow-hidden w-[calc(100%-2rem)] sm:w-auto`}
        >
          <div className="p-4 flex items-start">
            <div className="flex-shrink-0">
              {status.isSuccess ? (
                <CheckCircle className="h-6 w-6 text-green-500" />
              ) : (
                <AlertCircle className="h-6 w-6 text-red-500" />
              )}
            </div>
            <div className="ml-3 w-0 flex-1 pt-0.5">
              <p className={`text-sm font-medium ${status.isSuccess ? "text-green-800" : "text-red-800"}`}>
                {status.isSuccess ? "Success!" : "Error!"}
              </p>
              <p className={`mt-1 text-sm ${status.isSuccess ? "text-green-700" : "text-red-700"}`}>{status.message}</p>
            </div>
            <div className="ml-4 flex-shrink-0 flex">
              <button
                className={`inline-flex text-gray-400 focus:outline-none focus:text-gray-500 transition ease-in-out duration-150`}
                onClick={() => setShowAlert(false)}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          {/* Animated progress bar for auto-dismiss */}
          <div className="w-full bg-gray-200 h-1">
            <div
              className={`${
                status.isSuccess ? "bg-green-500" : "bg-red-500"
              } h-1 transition-all duration-5000 ease-linear`}
              style={{ width: "0%" }}
            >
              <style jsx>{`
                @keyframes shrink {
                  0% {
                    width: 100%;
                  }
                  100% {
                    width: 0%;
                  }
                }
                div {
                  animation: shrink 5s linear forwards;
                }
              `}</style>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ minHeight: "44px" }}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              style={{ minHeight: "44px" }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
          <div>
            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>
        </div>

        <div>
          <button
            type="submit"
            disabled={status.isSubmitting}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 transition-colors"
            style={{ minHeight: "44px" }}
          >
            {status.isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </div>
      </form>
    </div>
  )
}

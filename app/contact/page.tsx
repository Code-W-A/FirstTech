// app/contact/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Phone, MapPin, Clock } from "lucide-react";

/*──────────────────────────────────────────────────────────*/

export default function ContactPage() {
  /* ── state ───────────────────────────────────────────────*/
  const [form, setForm] = useState({
    name: "", email: "", subject: "", message: "", phone: "",
  });
  const [status, setStatus] = useState<
    { type: "idle" | "sending" | "success" | "error"; message?: string }
  >({ type: "idle" });

  /* ── handlers ────────────────────────────────────────────*/
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.id]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "sending" });

    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok || !data.success) throw new Error(data.message);

      setStatus({ type: "success", message: "Mesaj trimis ✔️" });
      setForm({ name: "", email: "", subject: "", message: "", phone: "" });
    } catch (err: any) {
      setStatus({
        type: "error",
        message: err.message || "Eroare la trimitere",
      });
    }
  }

  /* ── UI ──────────────────────────────────────────────────*/
  return (
    <div className="container py-8 md:py-12">
      <div className="max-w-3xl mx-auto">
        {/* întoarcere la homepage */}
        <Link
          href="/"
          className="inline-flex items-center text-primary hover:text-primary/80 mb-8"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {/* card principal */}
        <div className="industrial-card p-5 md:p-8 mb-6 md:mb-8">
          <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

          <div className="grid gap-6 md:gap-8 md:grid-cols-2">
            {/* ────────── COL 1: informații de contact ────────── */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
                <p className="text-gray-600 mb-6 text-justify">
                  We're here to help with any questions about our products and
                  services. Reach out to us using any of the contact methods
                  below.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email */}
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Email</h4>
                    <div className="space-y-1 mt-1">
                      <p>
                        <a
                          href="mailto:tehnic@firsttech.ro"
                          className="text-blue-600 hover:underline"
                        >
                          tehnic@firsttech.ro
                        </a>
                        <span className="text-sm text-gray-500 ml-2">
                          (Technical Support)
                        </span>
                      </p>
                      <p>
                        <a
                          href="mailto:comercial@firsttech.ro"
                          className="text-blue-600 hover:underline"
                        >
                          comercial@firsttech.ro
                        </a>
                        <span className="text-sm text-gray-500 ml-2">
                          (Commercial Dep)
                        </span>
                      </p>
                      <p>
                        <a
                          href="mailto:ofertare@firsttech.ro"
                          className="text-blue-600 hover:underline"
                        >
                          ofertare@firsttech.ro
                        </a>
                        <span className="text-sm text-gray-500 ml-2">
                          (General Inquiries)
                        </span>
                      </p>
                      <p>
                        <a
                          href="mailto:office@firsttech.ro"
                          className="text-blue-600 hover:underline"
                        >
                          office@firsttech.ro
                        </a>
                        <span className="text-sm text-gray-500 ml-2">
                          (Office)
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Phone</h4>
                    <div className="space-y-1 mt-1">
                      <p>
                        <a
                          href="tel:+40726722011"
                          className="text-blue-600 hover:underline"
                        >
                          +40&nbsp;726&nbsp;722&nbsp;011
                        </a>
                        <span className="text-sm text-gray-500 ml-2">
                          (Technical Support)
                        </span>
                      </p>
                      <p>
                        <a
                          href="tel:+40723687211"
                          className="text-blue-600 hover:underline"
                        >
                          +40&nbsp;723&nbsp;687&nbsp;211
                        </a>
                        <span className="text-sm text-gray-500 ml-2">
                          (Commercial Dep)
                        </span>
                      </p>
                      <p>
                        <a
                          href="tel:+40723229022"
                          className="text-blue-600 hover:underline"
                        >
                          +40&nbsp;723&nbsp;229&nbsp;022
                        </a>
                        <span className="text-sm text-gray-500 ml-2">
                          (General Inquiries)
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Address</h4>
                    <p className="mt-1">
                      F<span className="text-red-600">1</span>RST
                      <span className="font-normal italic">tech</span>
                      <br />
                      Prevederii&nbsp;22, Sector&nbsp;3, 032303&nbsp;București
                      <br />
                      Romania
                    </p>
                  </div>
                </div>

                {/* Business hours */}
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-red-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Business Hours</h4>
                    <p className="mt-1">
                      Monday&nbsp;–&nbsp;Friday:&nbsp;9:00&nbsp;AM&nbsp;–&nbsp;5:00&nbsp;PM
                      <br />
                      Saturday&nbsp;–&nbsp;Sunday:&nbsp;Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* ────────── COL 2: formular ────────── */}
            <div className="bg-gray-50 p-4 md:p-6 rounded-md border border-gray-200">
              <h3 className="text-xl font-semibold mb-4">Send Us a Message</h3>

              {/* feedback status */}
              {status.type === "success" && (
                <p className="mb-4 text-green-600">{status.message}</p>
              )}
              {status.type === "error" && (
                <p className="mb-4 text-red-600">{status.message}</p>
              )}

              {/* formular */}
              <form className="space-y-4" onSubmit={handleSubmit}>
                {/* Name, Email, Subject */}
                {[
                  {
                    id: "name",
                    label: "Name",
                    type: "text",
                    required: true,
                  },
                  {
                    id: "email",
                    label: "Email",
                    type: "email",
                    required: true,
                  },
                  {
                    id: "subject",
                    label: "Subject",
                    type: "text",
                    required: false,
                  },
                ].map(({ id, label, type, required }) => (
                  <div key={id} className="space-y-2">
                    <label htmlFor={id} className="text-sm font-medium">
                      {label}
                    </label>
                    <input
                      id={id}
                      type={type}
                      value={(form as any)[id]}
                      onChange={handleChange}
                      required={required}
                      className="w-full p-2 border rounded-md"
                      placeholder={`Your ${label.toLowerCase()}`}
                    />
                  </div>
                ))}

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="Your message"
                  />
                </div>

                {/* poate vrei și Phone (opțional)
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    Phone&nbsp;(optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                    placeholder="+40…"
                  />
                </div> */}

                <button
                  type="submit"
                  disabled={status.type === "sending"}
                  className="industrial-button w-full disabled:opacity-60"
                  style={{ minHeight: "44px" }}
                >
                  {status.type === "sending" ? "Sending…" : "Send Message"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

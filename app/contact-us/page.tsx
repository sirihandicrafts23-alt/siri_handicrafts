import type { Metadata } from "next"
import Link from "next/link"
import { MapPin, Clock, Sparkles } from "lucide-react"
import { BsWhatsapp, BsTelephoneFill, BsInstagram } from "react-icons/bs"
import ContactForm from "@/app/contact-us/ContactForm"

export const metadata: Metadata = {
  title: "Contact Us | Siri Handicrafts",
  description:
    "Connect with Siri Handicrafts for custom hand-painted artwork inquiries, Dasavatara wooden relief panels, order support, or feedback.",
}

const WHATSAPP_NUMBER = "8847843759"
const INSTAGRAM_URL = "https://www.instagram.com/siri_handicrafts"

export default function ContactPage() {
  const prefilledWhatsApp = encodeURIComponent(
    "Hello Siri Handicrafts! I visited your Contact page and would like to connect with you."
  )

  return (
    <main className="min-h-dvh w-full bg-background px-4 pt-24 pb-16 text-foreground sm:px-6 sm:pt-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <header className="border-b border-primary/30 pb-8 text-center">
          <span className="font-serif text-xs tracking-[0.25em] text-primary uppercase">
            Studio &amp; Commissions
          </span>
          <h1 className="mt-2 font-cursive text-4xl font-normal tracking-wide text-foreground sm:text-5xl md:text-6xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            Have a question about our hand-painted creations, wish to commission
            a custom{" "}
            <strong className="font-semibold text-primary">Dasavatara</strong>{" "}
            panel, or need assistance with an order? Reach out to our studio
            directly.
          </p>
        </header>

        {/* Responsive 12-Column Split Layout */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Contact Channels & Studio Info */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-primary/25 bg-card/80 p-6 shadow-xl sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1">
                <Sparkles className="size-3.5 text-primary" />
                <span className="font-serif text-[10px] tracking-widest text-primary uppercase">
                  Direct Studio Connect
                </span>
              </div>

              <h2 className="mt-4 font-serif text-xl font-bold tracking-wide text-foreground sm:text-2xl">
                Speak With the Artist
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                Prefer a quick conversation on WhatsApp or phone? Connect with
                us directly for immediate guidance on sizes, framing, and
                timelines.
              </p>

              <div className="mt-6 space-y-3.5">
                {/* WhatsApp Card */}
                <Link
                  href={`https://wa.me/91${WHATSAPP_NUMBER}?text=${prefilledWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-primary/20 bg-neutral-950 p-4 transition-all hover:border-[#25D366]/70 hover:bg-neutral-900"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:border-[#25D366] group-hover:bg-[#25D366] group-hover:text-black">
                    <BsWhatsapp className="size-5" />
                  </span>
                  <div>
                    <p className="font-serif text-xs font-semibold tracking-wider text-foreground uppercase group-hover:text-[#25D366]">
                      WhatsApp Studio
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-neutral-300">
                      +91 {WHATSAPP_NUMBER}
                    </p>
                  </div>
                </Link>

                {/* Phone Card */}
                <Link
                  href={`tel:+91${WHATSAPP_NUMBER}`}
                  className="group flex items-center gap-4 rounded-xl border border-primary/20 bg-neutral-950 p-4 transition-all hover:border-primary/70 hover:bg-neutral-900"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-black">
                    <BsTelephoneFill className="size-4.5" />
                  </span>
                  <div>
                    <p className="font-serif text-xs font-semibold tracking-wider text-foreground uppercase group-hover:text-primary">
                      Direct Phone Call
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-neutral-300">
                      +91 {WHATSAPP_NUMBER}
                    </p>
                  </div>
                </Link>

                {/* Instagram Card */}
                <Link
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-primary/20 bg-neutral-950 p-4 transition-all hover:border-pink-500/60 hover:bg-neutral-900"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10 text-primary transition-all group-hover:border-pink-500 group-hover:bg-gradient-to-tr group-hover:from-amber-500 group-hover:via-pink-500 group-hover:to-purple-600 group-hover:text-white">
                    <BsInstagram className="size-5" />
                  </span>
                  <div>
                    <p className="font-serif text-xs font-semibold tracking-wider text-foreground uppercase group-hover:text-pink-400">
                      Instagram Portfolio
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-neutral-300">
                      @siri_handicrafts
                    </p>
                  </div>
                </Link>
              </div>

              {/* Studio Details Footer */}
              <div className="mt-6 space-y-3 border-t border-primary/20 pt-5 text-xs text-neutral-400">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>
                    Handcrafted in India • Pan-India Insured Courier Delivery
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>Monday – Saturday, 10:00 AM – 7:00 PM IST</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Column: Contact Form */}
          <section aria-label="Contact Inquiry Form" className="lg:col-span-7">
            <ContactForm />
          </section>
        </div>
      </div>
    </main>
  )
}

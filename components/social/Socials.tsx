"use client"

import Link from "next/link"
import { BsInstagram, BsWhatsapp, BsTelephoneFill } from "react-icons/bs"

const whatsAppNumber = "8847843759"
const instagramLink = "https://www.instagram.com/siri_handicrafts"
const message =
  "Hello Siri Handicrafts! I Just viewed your website and would like to connect with you.\nThank you"

export default function SocialsFloater() {
  const encodedMessage = encodeURIComponent(message)

  return (
    <aside
      aria-label="Social media and contact links for Siri Handicrafts"
      className="fixed right-4 bottom-6 z-50 transition-transform duration-300 sm:right-8 sm:bottom-8"
    >
      <div className="flex flex-col items-center gap-3 rounded-full border border-primary/35 bg-black/30 p-2 shadow-[0_8px_30px_rgba(0,0,0,0.85),0_0_20px_rgba(212,175,55,0.15)] backdrop-blur-lg sm:flex-row sm:px-3 sm:py-2">
        {/* Instagram */}
        <Link
          href={instagramLink}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit our Instagram page"
          className="group relative flex size-10 items-center justify-center rounded-full border border-primary/25 bg-neutral-950 text-primary transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-pink-500/60 hover:bg-linear-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:shadow-[0_0_15px_rgba(236,72,153,0.45)] sm:size-11"
        >
          <BsInstagram className="size-4.5 sm:size-5" />
          <span className="pointer-events-none absolute right-13 rounded-md border border-primary/30 bg-black/95 px-2.5 py-1 font-serif text-[11px] tracking-wider whitespace-nowrap text-primary opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 sm:-top-10 sm:right-auto sm:left-1/2 sm:-translate-x-1/2">
            Instagram
          </span>
        </Link>

        {/* WhatsApp with Live Pulse Dot */}
        <Link
          href={`https://wa.me/91${whatsAppNumber}?text=${encodedMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative flex size-10 items-center justify-center rounded-full border border-primary/25 bg-neutral-950 text-primary transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-[#25D366] hover:bg-[#25D366] hover:text-black hover:shadow-[0_0_18px_rgba(37,211,102,0.5)] sm:size-11"
        >
          {/* Subtle online indicator */}
          <span className="absolute top-0.5 right-0.5 flex size-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex size-2.5 rounded-full bg-[#25D366] ring-2 ring-black" />
          </span>

          <BsWhatsapp className="size-4.5 sm:size-5" />
          <span className="pointer-events-none absolute right-13 rounded-md border border-primary/30 bg-black/95 px-2.5 py-1 font-serif text-[11px] tracking-wider whitespace-nowrap text-primary opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 sm:-top-10 sm:right-auto sm:left-1/2 sm:-translate-x-1/2">
            WhatsApp Us
          </span>
        </Link>

        {/* Direct Phone Call */}
        <Link
          href={`tel:+91${whatsAppNumber}`}
          aria-label="Call us directly on phone"
          className="group relative flex size-10 items-center justify-center rounded-full border border-primary/25 bg-neutral-950 text-primary transition-all duration-300 hover:-translate-y-1 hover:scale-110 hover:border-primary hover:bg-primary hover:text-black hover:shadow-[0_0_18px_rgba(212,175,55,0.5)] sm:size-11"
        >
          <BsTelephoneFill className="size-4 transition-transform duration-300 group-hover:rotate-12 sm:size-4.5" />
          <span className="pointer-events-none absolute right-13 rounded-md border border-primary/30 bg-black/95 px-2.5 py-1 font-serif text-[11px] tracking-wider whitespace-nowrap text-primary opacity-0 shadow-lg transition-all duration-200 group-hover:opacity-100 sm:-top-10 sm:right-auto sm:left-1/2 sm:-translate-x-1/2">
            Call Now
          </span>
        </Link>
      </div>
    </aside>
  )
}

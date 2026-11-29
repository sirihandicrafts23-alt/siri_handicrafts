"use client"

import { useState } from "react"
import Link from "next/link"
import {
  BsInstagram,
  BsWhatsapp,
  BsTelephoneFill,
  BsChatDotsFill,
  BsXLg,
} from "react-icons/bs"
import { cn } from "@/lib/utils"

const whatsAppNumber = "8847843759"
const instagramLink = "https://www.instagram.com/siri_handicrafts"
const message =
  "Hello Siri Handicrafts! I Just viewed your website and would like to connect with you.\nThank you"

export default function SocialsFloater() {
  const [open, setOpen] = useState(false)
  const encodedMessage = encodeURIComponent(message)

  return (
    <aside
      aria-label="Connect with Siri Handicrafts"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="fixed right-5 bottom-6 z-50 flex flex-col items-end gap-3 sm:right-8 sm:bottom-8"
    >
      {/* Expandable Action Items */}
      <div
        className={cn(
          "flex flex-col items-end gap-2.5 transition-all duration-300",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        )}
      >
        {/* Instagram */}
        <Link
          href={instagramLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 rounded-full border border-primary/35 bg-black/90 py-2 pr-2.5 pl-4 shadow-xl backdrop-blur-md transition-all hover:border-pink-500/70"
        >
          <span className="font-serif text-xs tracking-wider text-neutral-200 group-hover:text-white">
            Instagram
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white">
            <BsInstagram className="size-4" />
          </span>
        </Link>

        {/* WhatsApp */}
        <Link
          href={`https://wa.me/91${whatsAppNumber}?text=${encodedMessage}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 rounded-full border border-primary/35 bg-black/90 py-2 pr-2.5 pl-4 shadow-xl backdrop-blur-md transition-all hover:border-[#25D366]"
        >
          <span className="font-serif text-xs tracking-wider text-neutral-200 group-hover:text-white">
            WhatsApp
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-[#25D366] text-black">
            <BsWhatsapp className="size-4" />
          </span>
        </Link>

        {/* Phone Call */}
        <Link
          href={`tel:+91${whatsAppNumber}`}
          className="group flex items-center gap-2.5 rounded-full border border-primary/35 bg-black/90 py-2 pr-2.5 pl-4 shadow-xl backdrop-blur-md transition-all hover:border-primary"
        >
          <span className="font-serif text-xs tracking-wider text-neutral-200 group-hover:text-white">
            Call Studio
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-black">
            <BsTelephoneFill className="size-4" />
          </span>
        </Link>
      </div>

      {/* Main Gold Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close contact menu" : "Open contact menu"}
        className="relative flex size-13 cursor-pointer items-center justify-center rounded-full border border-primary bg-black text-primary shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        {!open && (
          <span className="absolute inset-0 animate-ping rounded-full border border-primary/50 opacity-40" />
        )}
        {open ? (
          <BsXLg className="size-5 transition-transform duration-300" />
        ) : (
          <BsChatDotsFill className="size-5 transition-transform duration-300" />
        )}
      </button>
    </aside>
  )
}

"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface ArtistImage {
  src: string
  alt: string
}

interface ArtistImageSwitcherProps {
  images?: [ArtistImage, ArtistImage]
  intervalMs?: number
}

const DEFAULT_IMAGES: [ArtistImage, ArtistImage] = [
  {
    src: "/about/about_pic1.webp",
    alt: "Srirangam Amruta — Founder and Lead Artist at Siri Handicrafts",
  },
  {
    src: "/about/about_pic2.webp",
    alt: "Srirangam Amruta crafting traditional hand-painted art at Siri Handicrafts studio",
  },
]

export default function ArtistImageSwitcher({
  images = DEFAULT_IMAGES,
  intervalMs = 4000,
}: ArtistImageSwitcherProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [isPaused, setIsPaused] = useState<boolean>(false)

  useEffect(() => {
    if (isPaused) return

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev === 0 ? 1 : 0))
    }, intervalMs)

    return () => clearInterval(timer)
  }, [isPaused, intervalMs])

  const toggleImage = () => {
    setActiveIndex((prev) => (prev === 0 ? 1 : 0))
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={toggleImage}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          toggleImage()
        }
      }}
      aria-label="Switch between artist photos"
      className="group relative aspect-4/5 w-full cursor-pointer overflow-hidden rounded-xl border border-primary/20 bg-neutral-950 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
    >
      {images.map((img, index) => {
        const isActive = index === activeIndex
        return (
          <div
            key={img.src}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-all duration-1500 ease-in-out",
              isActive
                ? "z-10 scale-100 opacity-100"
                : "pointer-events-none z-0 scale-105 opacity-0"
            )}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              priority={index === 0}
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 448px, 420px"
              className="object-cover object-top"
            />
          </div>
        )
      })}

      {/* Gold Switcher Indicator Pills */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-primary/30 bg-black/70 px-3 py-1.5 backdrop-blur-sm"
      >
        {images.map((img, index) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show photo ${index + 1}`}
            aria-pressed={activeIndex === index}
            className={cn(
              "h-1.5 cursor-pointer rounded-full transition-all duration-500",
              activeIndex === index
                ? "w-6 bg-primary"
                : "w-1.5 bg-neutral-500 hover:bg-primary/60"
            )}
          />
        ))}
      </div>
    </div>
  )
}

import Link from "next/link"
import { Mail, Sparkles } from "lucide-react"
import { BsWhatsapp, BsTelephoneFill } from "react-icons/bs"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ContactUsProps {
  title?: string
  description?: string
  whatsappMessage?: string
  className?: string
}

const WHATSAPP_NUMBER = "8847843759"

export default function ContactUs({
  title = "Have Questions About This Policy?",
  description = "Whether you need clarification on crafting timelines, delivery details, or support with an existing order, our studio is happy to assist you.",
  whatsappMessage = "Hello Siri Handicrafts! I was reviewing your policy page and would like some assistance.",
  className,
}: ContactUsProps) {
  const encodedMessage = encodeURIComponent(whatsappMessage)

  return (
    <section
      aria-labelledby="policy-contact-heading"
      className={cn(
        "mt-10 rounded-2xl border border-primary/30 bg-card/80 p-6 text-center shadow-xl sm:mt-12 sm:p-8",
        className
      )}
    >
      {/* Top Badge */}
      <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1">
        <Sparkles className="size-3.5 text-primary" />
        <span className="font-serif text-[10px] tracking-[0.2em] text-primary uppercase sm:text-[11px]">
          Need Assistance?
        </span>
      </div>

      {/* Heading & Copy */}
      <h2
        id="policy-contact-heading"
        className="mt-3 font-cursive text-3xl font-normal tracking-wide text-foreground sm:text-4xl"
      >
        {title}
      </h2>
      <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-neutral-300 sm:text-sm">
        {description}
      </p>

      {/* Responsive Action Buttons */}
      <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        {/* Primary CTA: Contact Form Page */}
        <Button
          nativeButton={false}
          render={<Link href="/contact-us" />}
          className="h-11 cursor-pointer gap-2 bg-primary px-6 font-serif text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-colors hover:bg-primary/90"
        >
          <Mail className="size-4" />
          <span>Contact Us</span>
        </Button>

        {/* Secondary CTA: Pre-filled WhatsApp Chat */}
        <Button
          variant="outline"
          nativeButton={false}
          render={
            <Link
              href={`https://wa.me/91${WHATSAPP_NUMBER}?text=${encodedMessage}`}
              target="_blank"
              rel="noopener noreferrer"
            />
          }
          className="h-11 cursor-pointer gap-2 border-primary/30 bg-neutral-950 px-6 font-serif text-xs font-medium tracking-widest text-foreground uppercase transition-all hover:border-[#25D366] hover:bg-[#25D366]/10 hover:text-[#25D366]"
        >
          <BsWhatsapp className="size-4 text-[#25D366]" />
          <span>WhatsApp Studio</span>
        </Button>

        {/* Tertiary CTA: Direct Phone Call */}
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href={`tel:+91${WHATSAPP_NUMBER}`} />}
          className="h-11 cursor-pointer gap-2 border-primary/30 bg-neutral-950 px-6 font-serif text-xs font-medium tracking-widest text-foreground uppercase transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
        >
          <BsTelephoneFill className="size-3.5 text-primary" />
          <span>Call +91 {WHATSAPP_NUMBER}</span>
        </Button>
      </div>
    </section>
  )
}

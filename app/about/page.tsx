import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Palette, Sparkles, ShieldCheck, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import ArtistImageSwitcher from "./ArtistImageswitcher"

export const metadata: Metadata = {
  title: "About | Siri Handicrafts",
  description:
    "Discover the story, traditional craftsmanship, and artistic vision behind Siri Handicrafts by Srirangam Amruta.",
}

const CRAFT_PILLARS = [
  {
    icon: Palette,
    title: "100% Handcrafted",
    description:
      "Every contour, relief carving, and brushstroke is executed entirely by hand—never mass-produced or machine-printed.",
  },
  {
    icon: Sparkles,
    title: "Temple & Heritage Inspired",
    description:
      "Rooted in classical Indian iconography, including our signature hand-carved Dasavatara wooden relief panels and gold-accented art.",
  },
  {
    icon: ShieldCheck,
    title: "Made Exclusively For You",
    description:
      "Each piece begins only after your order is confirmed, allowing proper natural drying, curing, and protective sealing.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-dvh w-full bg-background px-4 pt-24 pb-16 text-foreground sm:px-6 sm:pt-28 lg:px-8">
      <article className="mx-auto max-w-6xl">
        {/* Page Header */}
        <header className="border-b border-primary/30 pb-8 text-center">
          <span className="font-serif text-xs tracking-[0.25em] text-primary uppercase">
            The Artist &amp; Vision
          </span>
          <h1 className="mt-2 font-cursive text-4xl font-normal tracking-wide text-foreground sm:text-5xl md:text-6xl">
            About Siri Handicrafts
          </h1>
          <p className="mx-auto mt-3 max-w-2xl font-serif text-xs tracking-widest text-neutral-400 uppercase sm:text-sm">
            Where Traditional Indian Artistry Meets Devotion &amp; Patience
          </p>
        </header>

        {/* Split Artist Bio Section: Stacked on Mobile, Side-by-Side on Laptop */}
        <section
          aria-labelledby="artist-story-heading"
          className="mt-10 grid grid-cols-1 items-center gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Column: Artist Portrait Frame */}
          <div className="mx-auto w-full max-w-sm sm:max-w-md lg:col-span-5 lg:max-w-none">
            <div className="rounded-2xl border border-primary/30 bg-card/80 p-3 shadow-2xl shadow-primary/5 sm:p-4">
              <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl border border-primary/20 bg-neutral-950">
                <ArtistImageSwitcher />
              </div>

              {/* Artist Nameplate */}
              <div className="mt-3 border-t border-primary/20 pt-3 text-center">
                <p className="font-serif text-base font-semibold tracking-wider text-foreground sm:text-lg">
                  Srirangam Amruta
                </p>
                <p className="font-serif text-[11px] tracking-[0.2em] text-primary uppercase">
                  Founder &amp; Artisan
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Craft Philosophy */}
          <div className="space-y-5 text-center lg:col-span-7 lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1">
              <span className="text-[10px] text-primary">◆</span>
              <span className="font-serif text-[11px] tracking-widest text-primary uppercase">
                My Story
              </span>
            </div>

            <h2
              id="artist-story-heading"
              className="font-serif text-2xl leading-snug font-bold tracking-wide text-foreground sm:text-3xl md:text-4xl"
            >
              Bringing Sacred Heritage &amp; Hand-Painted Stories to Life
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                <strong className="font-semibold text-primary">
                  Siri Handicrafts
                </strong>{" "}
                was born from a deep reverence for India&apos;s timeless
                artistic traditions—where every carved arch, mineral pigment,
                and delicate gold highlight carries spiritual and cultural
                meaning.
              </p>
              <p>
                Led by artist{" "}
                <strong className="font-semibold text-white">
                  Srirangam Amruta
                </strong>
                , our studio specializes in hand-carved and hand-painted wooden
                relief panels—such as our signature{" "}
                <strong className="font-semibold text-white">Dasavatara</strong>{" "}
                collection—alongside bespoke hand-painted textiles, tote bags,
                pouches, and keepsake bookmarks.
              </p>
              <p>
                In an era of instant digital prints, we choose the slow,
                deliberate path of true handicraft. Every creation is started
                fresh upon order confirmation, passing through surface
                preparation, freehand outlining, multi-layered brushwork, and
                natural curing so that the piece you welcome into your home is
                genuinely one of a kind.
              </p>
            </div>

            {/* Artist Quote */}
            <blockquote className="mx-auto max-w-xl border-l-2 border-primary bg-card/60 py-3 pr-4 pl-4 text-left text-xs leading-relaxed text-neutral-300 italic sm:text-sm lg:mx-0">
              &ldquo;Handmade art holds the quiet patience of the hands that
              shaped it. When you bring a handcrafted piece home, you
              aren&apos;t just decorating a wall—you are preserving a living
              tradition.&rdquo;
            </blockquote>
          </div>
        </section>

        {/* Decorative Divider */}
        <div className="my-14 flex w-full items-center justify-center sm:my-16">
          <div className="h-px flex-1 bg-linear-to-r from-transparent via-primary/40 to-primary" />
          <span className="px-4 font-serif text-xs text-primary">◆ ◆ ◆</span>
          <div className="h-px flex-1 bg-linear-to-l from-transparent via-primary/40 to-primary" />
        </div>

        {/* Three Craftsmanship Pillars */}
        <section aria-label="Our Craftsmanship Values">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CRAFT_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-primary/20 bg-card/80 p-6 text-center shadow-lg transition-all duration-300 hover:border-primary/50 sm:p-7"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold tracking-wide text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400 sm:text-sm">
                    {pillar.description}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Bottom Call-to-Action */}
        <section className="mt-14 rounded-2xl border border-primary/30 bg-card/80 p-6 text-center shadow-xl sm:mt-16 sm:p-10">
          <h2 className="font-cursive text-3xl text-primary sm:text-4xl">
            Explore Our Handcrafted Collections
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-neutral-300 sm:text-sm">
            Browse our Dasavatara wooden relief panels or reach out directly for
            custom commissions and personalized gifting inquiries.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Button
              nativeButton={false}
              render={<Link href="/" />}
              className="h-11 cursor-pointer gap-2 bg-primary px-6 font-serif text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-colors hover:bg-primary/90"
            >
              <span>View Collections</span>
              <ArrowRight className="size-4" />
            </Button>

            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/made-to-order-policy" />}
              className="h-11 cursor-pointer border-primary/30 bg-neutral-950 px-6 font-serif text-xs font-medium tracking-widest text-foreground uppercase transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
            >
              <span>Our Crafting Process</span>
            </Button>
          </div>
        </section>
      </article>
    </main>
  )
}

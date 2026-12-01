import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Clock, ArrowRight, Tv, Sparkles } from "lucide-react"
import { BLOG_POSTS } from "@/lib/blogData"
import { LinkPendingDot } from "@/components/LinkPendingDot"
import ContactUs from "@/components/footerpolicy/ContactUs"

export const metadata: Metadata = {
  title: "Journal & Stories | Siri Handicrafts",
  description:
    "Explore traditional Indian art stories, Dasavatara panel craftsmanship, artwork care guides, and studio updates from Siri Handicrafts.",
}

export default function BlogPage() {
  const [featuredPost, ...remainingPosts] = BLOG_POSTS

  return (
    <main className="min-h-dvh w-full bg-background px-4 pt-24 pb-16 text-foreground sm:px-6 sm:pt-28 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Page Header */}
        <header className="border-b border-primary/30 pb-8 text-center">
          <span className="font-serif text-xs tracking-[0.25em] text-primary uppercase">
            Studio Journal &amp; Heritage Stories
          </span>
          <h1 className="mt-2 py-1 font-samarkan text-4xl leading-none tracking-wide text-primary sm:text-5xl md:text-6xl">
            Artisan Chronicles
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            Stories from our studio—discover the traditions behind{" "}
            <strong className="font-semibold text-primary">Dasavatara</strong>{" "}
            wooden panels, natural pigments, artwork care, and bespoke
            commissions.
          </p>
        </header>

        {/* Responsive Blog Grid */}
        <section
          aria-label="Blog articles"
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {/* Elevated Full-Width Featured Post (News Achievement) */}
          {featuredPost && (
            <article className="sm:col-span-2 lg:col-span-3">
              <Link
                href={`/blog/${featuredPost.slug}`}
                prefetch
                className="group relative grid touch-manipulation grid-cols-1 overflow-hidden rounded-2xl border-2 border-primary/50 bg-linear-to-br from-card via-card to-primary/10 shadow-[0_0_35px_rgba(212,175,55,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-[0_0_45px_rgba(212,175,55,0.24)] active:scale-[0.99] lg:grid-cols-12"
              >
                {/* Left Column: Featured Cover Image */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-neutral-950 lg:col-span-7 lg:aspect-auto lg:min-h-95">
                  <Image
                    src={featuredPost.coverImage}
                    alt={featuredPost.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Subtle Vignette */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent lg:bg-linear-to-r lg:from-transparent lg:via-transparent lg:to-black/40" />

                  {/* Top Badges: News Spotlight + Category */}
                  <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary bg-primary px-3.5 py-1 font-serif text-[10px] font-bold tracking-widest text-primary-foreground uppercase shadow-md">
                      <Tv className="size-3.5" />
                      Featured in News
                    </span>
                    <span className="rounded-full border border-primary/40 bg-black/85 px-3 py-1 font-serif text-[10px] font-medium tracking-widest text-primary uppercase backdrop-blur-md">
                      {featuredPost.category}
                    </span>
                  </div>
                </div>

                {/* Right Column: Elevated Editorial Summary */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-9">
                  <div>
                    {/* Spotlight Eyebrow */}
                    <div className="inline-flex items-center gap-1.5 font-serif text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
                      <Sparkles className="size-3.5" />
                      <span>Media Spotlight</span>
                    </div>

                    {/* Date & Reading Time */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-neutral-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="size-3.5 text-primary" />
                        {featuredPost.publishedAt}
                      </span>
                      <span aria-hidden="true" className="text-primary/40">
                        •
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="size-3.5 text-primary" />
                        {featuredPost.readTime}
                      </span>
                    </div>

                    {/* Featured Title */}
                    <h2 className="mt-3.5 font-serif text-xl leading-snug font-bold tracking-wide text-foreground transition-colors duration-200 group-hover:text-primary sm:text-2xl lg:text-3xl">
                      {featuredPost.title}
                    </h2>

                    {/* Summary */}
                    <p className="mt-3.5 line-clamp-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
                      {featuredPost.summary}
                    </p>
                  </div>

                  {/* Elevated CTA Footer */}
                  <div className="mt-6 flex items-center justify-between border-t border-primary/25 pt-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/15 px-4 py-2 font-serif text-xs font-semibold tracking-widest text-primary uppercase transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <span>Read Full Feature</span>
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                      <LinkPendingDot />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          )}

          {/* Remaining Posts in Standard 3-Column Grid */}
          {remainingPosts.map((post) => (
            <article key={post.slug} className="h-full">
              <Link
                href={`/blog/${post.slug}`}
                prefetch
                className="group flex h-full touch-manipulation flex-col overflow-hidden rounded-2xl border border-primary/25 bg-card/85 shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/70 hover:shadow-2xl hover:shadow-primary/10 active:scale-[0.99]"
              >
                {/* Cover Image */}
                <div className="relative aspect-16/10 w-full overflow-hidden bg-neutral-950">
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Subtle Bottom Vignette */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />

                  {/* Category Badge */}
                  <span className="absolute top-3 left-3 rounded-full border border-primary/40 bg-black/85 px-3 py-1 font-serif text-[10px] font-medium tracking-widest text-primary uppercase backdrop-blur-md">
                    {post.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {/* Date & Reading Time */}
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-neutral-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-primary" />
                      {post.publishedAt}
                    </span>
                    <span aria-hidden="true" className="text-primary/40">
                      •
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-3.5 text-primary" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="mt-3 font-serif text-lg leading-snug font-bold tracking-wide text-foreground transition-colors duration-200 group-hover:text-primary sm:text-xl">
                    {post.title}
                  </h2>

                  {/* Summary */}
                  <p className="mt-2.5 line-clamp-3 flex-1 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                    {post.summary}
                  </p>

                  {/* Card Footer CTA */}
                  <div className="mt-5 flex items-center justify-between border-t border-primary/15 pt-3.5">
                    <span className="font-serif text-[11px] font-semibold tracking-widest text-primary uppercase">
                      Read Article
                    </span>
                    <span className="inline-flex items-center text-primary transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowRight className="size-4" />
                      <LinkPendingDot />
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </section>

        {/* Studio Inquiry CTA */}
        <ContactUs
          title="Have a Topic or Artwork in Mind?"
          description="Want to know more about a painting technique or commission a custom handcrafted piece for your space? Reach out to our studio."
          whatsappMessage="Hello Siri Handicrafts! I was reading your studio journal and would like to connect with you."
        />
      </div>
    </main>
  )
}

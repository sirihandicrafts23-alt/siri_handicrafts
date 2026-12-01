import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Calendar, Clock, Sparkles, Tv } from "lucide-react"
import { BLOG_POSTS } from "@/lib/blogData"
import { LinkPendingDot } from "../LinkPendingDot"

export default function FeaturedBlogSpotlight() {
  const featuredPost = BLOG_POSTS[0]

  if (!featuredPost) return null

  return (
    <section
      aria-labelledby="featured-blog-heading"
      className="relative w-full border-y border-primary/30 bg-black/40 px-4 py-12 backdrop-blur-xl sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
          <div className="flex items-center gap-2.5">
            <span
              className="h-5 w-1 rounded-full bg-primary"
              aria-hidden="true"
            />
            <span className="font-serif text-xs font-semibold tracking-[0.25em] text-primary uppercase sm:text-sm">
              Featured Studio Milestone
            </span>
          </div>

          <Link
            href="/blog"
            prefetch
            className="group inline-flex touch-manipulation items-center gap-1.5 font-serif text-xs font-medium tracking-widest text-neutral-300 uppercase transition-colors hover:text-primary"
          >
            <span>View All Stories</span>
            <ArrowRight className="size-3.5 text-primary transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Clickable Featured Post Card */}
        <article>
          <Link
            href={`/blog/${featuredPost.slug}`}
            prefetch
            className="group grid touch-manipulation grid-cols-1 overflow-hidden rounded-2xl border-2 border-primary/45 bg-neutral-950 shadow-[0_0_35px_rgba(212,175,55,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-primary hover:shadow-[0_0_45px_rgba(212,175,55,0.25)] active:scale-[0.99] lg:grid-cols-12"
          >
            {/* Left Column: Crisp, Unobscured Event Cover Photo */}
            <div className="relative aspect-16/10 w-full overflow-hidden bg-black lg:col-span-6 lg:aspect-auto lg:min-h-90">
              <Image
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {/* Solid Top-Left Badges */}
              <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary bg-primary px-3.5 py-1 font-serif text-[10px] font-bold tracking-widest text-primary-foreground uppercase shadow-md">
                  <Tv className="size-3.5" />
                  Featured in News
                </span>
                <span className="rounded-full border border-primary/40 bg-black px-3 py-1 font-serif text-[10px] font-medium tracking-widest text-primary uppercase">
                  {featuredPost.category}
                </span>
              </div>
            </div>

            {/* Right Column: Editorial Summary & CTA */}
            <div className="flex flex-col justify-between bg-neutral-950 p-6 sm:p-8 lg:col-span-6 lg:p-9">
              <div>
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

                {/* Post Heading */}
                <h2
                  id="featured-blog-heading"
                  className="mt-3.5 font-serif text-xl leading-snug font-bold tracking-wide text-white transition-colors duration-200 group-hover:text-primary sm:text-2xl lg:text-3xl"
                >
                  {featuredPost.title}
                </h2>

                {/* Post Summary */}
                <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {featuredPost.summary}
                </p>
              </div>

              {/* Action Footer */}
              <div className="mt-6 flex items-center justify-between border-t border-primary/20 pt-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-primary/15 px-5 py-2.5 font-serif text-xs font-semibold tracking-widest text-primary uppercase transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <span>Read Full Feature</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  <LinkPendingDot />
                </span>
              </div>
            </div>
          </Link>
        </article>
      </div>
    </section>
  )
}

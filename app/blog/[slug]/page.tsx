import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  Sparkles,
  Tv,
  User,
} from "lucide-react"
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blogData"
import { LinkPendingDot } from "@/components/LinkPendingDot"
import ContactUs from "@/components/footerpolicy/ContactUs"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return {
      title: "Article Not Found | Siri Handicrafts",
    }
  }

  return {
    title: `${post.title} | Siri Handicrafts Journal`,
    description: post.summary,
  }
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = BLOG_POSTS.filter(
    (item) => item.slug !== post.slug
  ).slice(0, 2)

  return (
    <main className="min-h-dvh w-full bg-background px-4 pt-24 pb-16 text-foreground sm:px-6 sm:pt-28 lg:px-8">
      <article className="mx-auto max-w-4xl">
        {/* Back Navigation */}
        <div className="mb-6">
          <Link
            href="/blog"
            prefetch
            className="group inline-flex touch-manipulation items-center gap-2 rounded-full border border-primary/30 bg-card/80 px-4 py-2 font-serif text-xs tracking-widest text-neutral-200 uppercase transition-all hover:border-primary hover:text-primary"
          >
            <ArrowLeft className="size-3.5 text-primary transition-transform group-hover:-translate-x-1" />
            <span>Back to Journal</span>
            <LinkPendingDot />
          </Link>
        </div>

        {/* Article Header */}
        <header className="border-b border-primary/25 pb-7">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1 font-serif text-[11px] tracking-widest text-primary uppercase">
            <Sparkles className="size-3" />
            {post.category}
          </span>

          <h1 className="mt-4 font-serif text-2xl leading-tight font-bold tracking-wide text-foreground sm:text-4xl md:text-5xl">
            {post.title}
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
            {post.subtitle}
          </p>

          {/* Author & Metadata */}
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5 text-neutral-200">
              <User className="size-3.5 text-primary" />
              {post.author}
            </span>
            <span aria-hidden="true" className="text-primary/40">
              •
            </span>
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
        </header>

        {/* Featured Hero Image */}
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-primary/30 bg-neutral-950 shadow-2xl">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {/* Official News Article Callout */}
        {post.externalLink && (
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-primary/45 bg-linear-to-r from-card via-card to-primary/15 p-5 shadow-lg sm:flex-row sm:items-center sm:px-6">
            <div className="flex items-start gap-3.5 sm:items-center">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary">
                <Tv className="size-5" />
              </span>
              <div>
                <p className="font-serif text-[11px] font-semibold tracking-[0.2em] text-primary uppercase">
                  Published Media Coverage
                </p>
                <p className="mt-0.5 text-xs text-neutral-200 sm:text-sm">
                  Featured on{" "}
                  <strong className="font-semibold text-white">
                    {post.externalLink.sourceName}
                  </strong>
                </p>
              </div>
            </div>

            <a
              href={post.externalLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 shrink-0 touch-manipulation items-center justify-center gap-2 rounded-full bg-primary px-5 font-serif text-xs font-semibold tracking-widest text-primary-foreground uppercase transition-all hover:bg-primary/90 active:scale-[0.98]"
            >
              <span>{post.externalLink.label}</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        )}

        {/* Key Highlights Box */}
        {post.highlights.length > 0 && (
          <aside className="mt-8 rounded-2xl border border-primary/25 bg-card/80 p-5 sm:p-6">
            <h2 className="font-serif text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Key Highlights
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-neutral-200 sm:text-sm">
              {post.highlights.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span className="mt-1 text-[10px] text-primary">◆</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </aside>
        )}

        {/* Article Sections */}
        <div className="mt-8 space-y-8">
          {post.sections.map((section) => (
            <section
              key={section.heading}
              className="rounded-2xl border border-primary/20 bg-card/60 p-6 sm:p-8"
            >
              <h2 className="font-serif text-xl font-bold tracking-wide text-primary sm:text-2xl">
                {section.heading}
              </h2>

              <div className="mt-3.5 space-y-4 text-sm leading-relaxed text-neutral-200 sm:text-base">
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {section.quote && (
                <blockquote className="mt-5 border-l-2 border-primary bg-neutral-950/90 px-4 py-3 font-serif text-sm text-amber-200/90 italic sm:text-base">
                  &ldquo;{section.quote}&rdquo;
                </blockquote>
              )}
            </section>
          ))}
        </div>

        {/* Event Photo Gallery */}
        {post.galleryImages && post.galleryImages.length > 0 && (
          <section
            aria-label="Event photographs"
            className="mt-8 rounded-2xl border border-primary/25 bg-card/70 p-6 sm:p-8"
          >
            <div className="border-b border-primary/20 pb-4">
              <span className="font-serif text-[11px] tracking-[0.2em] text-primary uppercase">
                Event Moments
              </span>
              <h2 className="mt-1 font-serif text-xl font-bold tracking-wide text-foreground sm:text-2xl">
                Glimpses From the Programme
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {post.galleryImages.map((photo, index) => (
                <figure
                  key={photo.src + index}
                  className="group overflow-hidden rounded-xl border border-primary/30 bg-neutral-950 shadow-lg"
                >
                  <div className="relative aspect-4/3 w-full overflow-hidden bg-black">
                    <Dialog>
                      <DialogTrigger
                        render={
                          <button
                            type="button"
                            className="relative block h-full w-full cursor-zoom-in text-left focus:outline-none"
                            aria-label={`View full size of ${photo.caption ?? photo.alt}`}
                          >
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                              className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </button>
                        }
                      />

                      <DialogContent className="max-w-2xl border border-primary/35 bg-black/95 p-4 text-white shadow-[0_0_40px_rgba(212,175,55,0.15)] sm:max-w-3xl sm:p-6">
                        <DialogHeader>
                          <DialogTitle className="pr-6 font-serif text-base leading-relaxed tracking-wide text-foreground sm:text-lg">
                            {photo.caption ?? post.title}
                          </DialogTitle>
                        </DialogHeader>

                        <div className="relative aspect-10/11 max-h-[65vh] w-full overflow-hidden rounded-xl border border-primary/20 bg-neutral-950 sm:max-h-[70vh]">
                          <Image
                            src={photo.src}
                            alt={photo.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 800px"
                            className="object-contain"
                            priority
                          />
                        </div>

                        {post.location && (
                          <DialogFooter className="mt-1 flex flex-col gap-3 rounded-xl border border-primary/25 bg-neutral-950 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-4 sm:py-3">
                            <div className="flex items-start gap-3 text-left sm:items-center">
                              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary">
                                <MapPin className="size-4" />
                              </span>
                              <div className="min-w-0">
                                <p className="font-serif text-xs font-semibold tracking-wide text-foreground sm:text-sm">
                                  {post.location.name}
                                </p>
                                <p className="mt-0.5 text-[11px] tracking-wide text-neutral-400 sm:text-xs">
                                  {post.location.city}, {post.location.district}{" "}
                                  •{" "}
                                  <span className="font-medium text-primary">
                                    {post.location.state}
                                  </span>
                                </p>
                              </div>
                            </div>

                            <a
                              href={post.location.mapurl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex h-9 w-full shrink-0 touch-manipulation items-center justify-center gap-1.5 rounded-full border border-primary/50 bg-primary/15 px-4 font-serif text-[11px] font-semibold tracking-widest text-primary uppercase transition-all hover:bg-primary hover:text-primary-foreground active:scale-[0.98] sm:w-auto"
                            >
                              <span>View on Map</span>
                              <ExternalLink className="size-3" />
                            </a>
                          </DialogFooter>
                        )}
                      </DialogContent>
                    </Dialog>
                  </div>

                  {photo.caption && (
                    <figcaption className="border-t border-primary/15 px-4 py-3 text-xs leading-relaxed text-neutral-300">
                      {photo.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section
            aria-label="More articles from Siri Handicrafts"
            className="mt-12 border-t border-primary/25 pt-10"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-lg font-bold tracking-wider text-foreground uppercase sm:text-xl">
                More From the Studio
              </h2>
              <Link
                href="/blog"
                prefetch
                className="font-serif text-xs tracking-widest text-primary uppercase hover:underline"
              >
                View All
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  prefetch
                  className="group flex flex-col overflow-hidden rounded-2xl border border-primary/25 bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-950">
                    <Image
                      src={related.coverImage}
                      alt={related.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 420px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <span className="font-serif text-[10px] tracking-widest text-primary uppercase">
                      {related.category}
                    </span>
                    <h3 className="mt-1.5 font-serif text-base font-bold text-foreground transition-colors group-hover:text-primary">
                      {related.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1.5 font-serif text-[11px] font-medium tracking-wider text-primary uppercase">
                      Read Story
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Reusable Contact CTA */}
        <ContactUs
          title="Inspired by This Craft?"
          description="Inquire about available hand-painted artworks or commission a custom Dasavatara panel tailored to your home."
          whatsappMessage={`Hello Siri Handicrafts! I just read "${post.title}" on your blog and would like to inquire about your artworks.`}
        />
      </article>
    </main>
  )
}

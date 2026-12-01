import DasAvatar from "@/components/das_avatar/DasAvatar"
import HeroComponent from "@/components/hero/Hero"
import FeaturedBlogSpotlight from "@/components/blog/FeatureBlogSpltlight"

export default function Page() {
  return (
    <>
      {/* Pinned Hero behind everything */}
      <div className="fixed inset-0 z-0 flex min-h-dvh w-full flex-col">
        <HeroComponent />
      </div>

      {/* 1 Viewport Spacer */}
      <div className="pointer-events-none h-dvh w-full" />

      {/* Content wrapper flying OVER the hero */}
      <div className="relative z-10 w-full shadow-2xl">
        {/* Solid black featured blog section glides cleanly over the fixed hero */}
        <FeaturedBlogSpotlight />

        {/* DasAvatar blurs the fixed hero beneath it */}
        <DasAvatar />
      </div>
    </>
  )
}

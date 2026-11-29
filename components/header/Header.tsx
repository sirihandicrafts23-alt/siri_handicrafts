import Link from "next/link"
import Image from "next/image"
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
} from "../ui/navigation-menu"
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "../ui/drawer"
import { Button } from "../ui/button"
import { Rows3Icon } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [open, setOpen] = useState(false)

  const handleSlider = () => {
    setOpen((prev) => !prev)
  }

  return (
    <header className="fixed top-0 left-0 z-50 flex h-16 w-full items-center justify-between border-b border-border bg-black px-4 text-white sm:px-6">
      <Link
        href="/"
        className="group flex items-center gap-3 focus-visible:outline-none sm:gap-3.5"
      >
        {/* Gold-Rimmed Logo Emblem */}
        <div className="relative size-10 shrink-0 overflow-hidden rounded-full border border-primary/50 bg-neutral-950 p-0.5 shadow-[0_0_15px_rgba(212,175,55,0.18)] transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_20px_rgba(212,175,55,0.35)] sm:size-11">
          <div className="relative h-full w-full overflow-hidden rounded-full">
            <Image
              src="/logo/siri logo final.jpg"
              alt="Siri Handicrafts Logo"
              fill
              priority
              sizes="44px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Subtle Vertical Gold Divider */}
        <span
          aria-hidden="true"
          className="hidden h-6 w-px bg-primary/35 transition-colors duration-300 group-hover:bg-primary/70 sm:block"
        />

        {/* Unified Samarkan Brand Name */}
        <span
          className="bg-linear-to-r from-amber-200 via-primary to-amber-400 bg-clip-text font-samarkan text-2xl tracking-wider whitespace-nowrap text-transparent drop-shadow-[0_2px_8px_rgba(212,175,55,0.25)] transition-all duration-300 group-hover:from-amber-100 group-hover:via-amber-300 group-hover:to-primary sm:text-3xl"
          title="Siri Handicrafts"
        >
          Siri Handicrafts
        </span>
      </Link>

      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList className="flex gap-10">
          <NavigationMenuItem>
            <Link href="/" className="text-white hover:text-primary">
              Home
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/blog" className="text-white hover:text-primary">
              Blog
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/about" className="text-white hover:text-primary">
              About
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/contact-us" className="text-white hover:text-primary">
              Contact
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/admin" className="text-white hover:text-primary">
              Admin Page
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="md:hidden">
        <Drawer open={open} onOpenChange={handleSlider}>
          <DrawerTrigger
            render={
              <Button variant="ghost" size="icon" className="text-white">
                <Rows3Icon className="h-6 w-6" />
              </Button>
            }
          />
          <DrawerContent className="h-min-[33%] border-neutral-800 bg-neutral-950 text-white">
            <DrawerHeader>
              <DrawerTitle className="flex items-center gap-3 border-b border-primary/30 pb-3.5 text-left">
                <span className="relative size-9 shrink-0 overflow-hidden rounded-full border border-primary/50 bg-neutral-950 p-0.5 shadow-[0_0_12px_rgba(212,175,55,0.2)]">
                  <span className="relative block h-full w-full overflow-hidden rounded-full">
                    <Image
                      src="/logo/siri logo final.jpg"
                      alt="Siri Handicrafts Logo"
                      fill
                      sizes="36px"
                      className="object-cover"
                    />
                  </span>
                </span>

                <span
                  className="bg-linear-to-r from-amber-200 via-primary to-amber-400 bg-clip-text font-samarkan text-2xl tracking-wider whitespace-nowrap text-transparent drop-shadow-[0_2px_8px_rgba(212,175,55,0.25)] transition-all duration-300 group-hover:from-amber-100 group-hover:via-amber-300 group-hover:to-primary sm:text-3xl"
                  title="Siri Handicrafts"
                >
                  Siri Handicrafts
                </span>
              </DrawerTitle>
            </DrawerHeader>
            <nav className="flex flex-col gap-4 p-4 text-lg">
              <Link
                href="/"
                className="transition-colors hover:text-primary"
                onClick={handleSlider}
              >
                Home
              </Link>
              <Link
                href="/blog"
                className="transition-colors hover:text-primary"
                onClick={handleSlider}
              >
                Blog
              </Link>
              <Link
                href="/about"
                className="transition-colors hover:text-primary"
                onClick={handleSlider}
              >
                About
              </Link>

              <Link
                href="/contact-us"
                className="transition-colors hover:text-primary"
                onClick={handleSlider}
              >
                Contact
              </Link>

              <Link
                href="/admin"
                className="transition-colors hover:text-primary"
                onClick={handleSlider}
              >
                Admin Page
              </Link>
            </nav>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  )
}

"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Rows3Icon, X } from "lucide-react"
import { Fragment, useState } from "react"
import { cn } from "@/lib/utils"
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
import { LinkPendingDot } from "../LinkPendingDot"

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact-us", label: "Contact" },
  { href: "/admin", label: "Admin Page" },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 z-50 flex h-16 w-full items-center justify-between border-b border-border bg-black px-4 text-white sm:px-6">
      {/* Brand Lockup */}
      <Link
        href="/"
        prefetch={true}
        className="group flex touch-manipulation items-center gap-3 focus-visible:outline-none sm:gap-3.5"
      >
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

        <span
          aria-hidden="true"
          className="hidden h-6 w-px bg-primary/35 transition-colors duration-300 group-hover:bg-primary/70 sm:block"
        />

        <span
          className="bg-linear-to-r from-amber-200 via-primary to-amber-400 bg-clip-text py-1 font-samarkan text-2xl leading-none tracking-wide whitespace-nowrap text-transparent drop-shadow-[0_2px_8px_rgba(212,175,55,0.25)] transition-all duration-300 group-hover:from-amber-100 group-hover:via-amber-300 group-hover:to-primary lg:text-3xl"
          title="Siri Handicrafts"
        >
          Siri Handicrafts
        </span>
      </Link>

      {/* Desktop Navigation */}
      <NavigationMenu className="hidden md:flex">
        <NavigationMenuList className="flex items-center gap-6 lg:gap-10">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.href
            return (
              <NavigationMenuItem key={item.href}>
                <Link
                  href={item.href}
                  prefetch
                  className={cn(
                    "touch-manipulation text-sm font-medium tracking-wide transition-colors hover:text-primary",
                    isActive ? "text-primary" : "text-white"
                  )}
                >
                  {item.label}
                </Link>
                <LinkPendingDot />
              </NavigationMenuItem>
            )
          })}
        </NavigationMenuList>
      </NavigationMenu>

      {/* Mobile Drawer */}
      <div className="md:hidden">
        <Drawer open={open} onOpenChange={setOpen}>
          <DrawerTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="cursor-pointer text-white hover:bg-primary/10 hover:text-primary"
              >
                <Rows3Icon className="size-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            }
          />
          <DrawerContent className="min-h-[42dvh] border-primary/30 bg-black text-white">
            <DrawerHeader className="border-b border-primary/25 pb-3.5">
              <div className="flex items-center justify-between">
                <DrawerTitle className="flex items-center gap-3 text-left">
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
                    className="bg-linear-to-r from-amber-200 via-primary to-amber-400 bg-clip-text py-1 font-samarkan text-xl leading-none tracking-wide whitespace-nowrap text-transparent drop-shadow-[0_2px_8px_rgba(212,175,55,0.25)] sm:text-2xl"
                    title="Siri Handicrafts"
                  >
                    Siri Handicrafts
                  </span>
                </DrawerTitle>

                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="size-8 cursor-pointer rounded-full border border-primary/25 text-neutral-400 hover:border-primary hover:bg-primary/10 hover:text-primary"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </DrawerHeader>

            <nav
              aria-label="Mobile navigation"
              className="flex flex-col gap-1.5 p-4"
            >
              {NAV_LINKS.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Fragment key={item.href}>
                    <Link
                      href={item.href}
                      prefetch
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex touch-manipulation items-center justify-between rounded-xl px-4 py-3 font-serif text-sm tracking-widest uppercase transition-all",
                        isActive
                          ? "border border-primary/40 bg-primary/15 font-semibold text-primary"
                          : "text-neutral-200 hover:bg-neutral-900 hover:text-primary"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="text-[10px] text-primary">◆</span>
                      )}
                    </Link>
                    <LinkPendingDot />
                  </Fragment>
                )
              })}
            </nav>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  )
}

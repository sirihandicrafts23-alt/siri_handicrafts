import Link from "next/link"
import { Truck, IndianRupeeIcon, CartonIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LinkPendingDot } from "../LinkPendingDot"

export default function FooterPolicyBar() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 border-t border-primary/20 pt-6 text-center">
      <div className="flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:gap-5">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link prefetch href="/shippingpolicy" />}
            className="h-10 cursor-pointer touch-manipulation gap-2 border-primary/30 bg-neutral-950 px-5 font-serif text-xs font-medium tracking-widest text-foreground uppercase transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
          >
            <Truck className="size-4 text-primary" />
            <span>Shipping Policy</span>
            <LinkPendingDot />
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link prefetch href="/refundpolicy" />}
            className="h-10 min-w-20 cursor-pointer touch-manipulation gap-2 border-primary/30 bg-neutral-950 px-5 font-serif text-xs font-medium tracking-widest text-foreground uppercase transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
          >
            <IndianRupeeIcon className="size-4 text-primary" />
            <span>Refund Policy</span>
            <LinkPendingDot />
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="outline"
            nativeButton={false}
            render={<Link prefetch href="/made-to-order-policy" />}
            className="h-10 min-w-20 cursor-pointer touch-manipulation gap-2 border-primary/30 bg-neutral-950 px-5 font-serif text-xs font-medium tracking-widest text-foreground uppercase transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
          >
            <CartonIcon className="size-4 text-primary" />
            <span>Order Policy</span>
            <LinkPendingDot />
          </Button>
        </div>
      </div>
    </div>
  )
}

import Link from "next/link"
import { Truck } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function FooterPolicyBar() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4 border-t border-primary/20 pt-6 text-center">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/shippingpolicy" />}
          className="h-10 cursor-pointer gap-2 border-primary/30 bg-neutral-950 px-5 font-serif text-xs font-medium tracking-widest text-foreground uppercase transition-all hover:border-primary hover:bg-primary/10 hover:text-primary"
        >
          <Truck className="size-4 text-primary" />
          <span>Shipping Policy</span>
        </Button>
      </div>
    </div>
  )
}

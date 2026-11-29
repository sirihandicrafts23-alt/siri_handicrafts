import ContactUs from "@/components/footerpolicy/ContactUs"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Refund Policy | Siri Handicrafts",
  description:
    "Order cancellations, returns, exchanges, and refund guidelines for handcrafted creations by Siri Handicrafts.",
}

export default function RefundPolicyPage() {
  return (
    <main className="min-h-dvh w-full bg-background px-4 pt-24 pb-16 text-foreground sm:px-6 sm:pt-28 lg:px-8">
      <article className="mx-auto max-w-4xl">
        {/* Page Header */}
        <header className="border-b border-primary/30 pb-8 text-center">
          <span className="font-serif text-xs tracking-[0.25em] text-primary uppercase">
            Policies &amp; Care
          </span>
          <h1 className="mt-2 font-cursive text-4xl font-normal tracking-wide text-foreground sm:text-5xl md:text-6xl">
            Refund Policy
          </h1>
          <div className="mx-auto mt-4 max-w-2xl space-y-2 text-sm leading-relaxed text-neutral-300 sm:text-base">
            <p>
              At{" "}
              <strong className="font-semibold text-primary">
                Siri Handicrafts
              </strong>
              , each product is thoughtfully hand-painted after your order is
              placed. Every piece reflects the charm and individuality of
              handmade art.
            </p>
            <p className="text-xs text-neutral-400 sm:text-sm">
              We encourage you to review product details, dimensions, and
              photographs carefully before placing your order.
            </p>
          </div>
        </header>

        {/* Policy Sections */}
        <div className="mt-10 space-y-6 sm:space-y-8">
          {/* 1. Order Cancellations */}
          <section
            aria-labelledby="policy-cancellations"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-cancellations"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                1
              </span>
              <span>Order Cancellations</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                At{" "}
                <strong className="font-semibold text-white">
                  Siri Handicrafts
                </strong>
                , each creation is individually hand-painted after an order is
                confirmed.
              </p>
              <p>
                As our products are{" "}
                <strong className="font-semibold text-white">
                  made to order
                </strong>
                , we do not generally accept order cancellations or
                modifications once an order has been placed and confirmed.
              </p>
              <p>
                We kindly request customers to review their selected products,
                designs, quantities, and shipping details carefully before
                completing their purchase.
              </p>
              <p>
                If you have made an error while placing your order, please
                contact us as soon as possible. We will review the request and
                assist wherever feasible.
              </p>
              <p>
                If we are unable to fulfill an order, or if a cancellation or
                refund is required under applicable consumer protection laws, we
                will provide an appropriate resolution.
              </p>
              <p className="border-l-2 border-primary/60 pl-3 text-xs text-neutral-400 italic sm:text-sm">
                Thank you for understanding and supporting our small handmade
                business.
              </p>
            </div>
          </section>

          {/* 2. Returns & Exchanges */}
          <section
            aria-labelledby="policy-returns"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-returns"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                2
              </span>
              <span>Returns &amp; Exchanges</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                Since our products are individually hand-painted after an order
                is placed, we generally do not accept returns or exchanges for:
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>Change of mind or personal preference.</li>
                <li>
                  Minor variations in hand-painted designs, brushstrokes, or
                  patterns.
                </li>
                <li>
                  Slight differences in colours due to screen settings,
                  photography, or lighting.
                </li>
              </ul>
              <p>
                Such minor variations are a natural characteristic of handmade
                products and make every creation unique.
              </p>
              <p className="border-l-2 border-primary/60 pl-3 text-xs text-neutral-400 italic sm:text-sm">
                This does not affect your rights if a product is defective,
                damaged, incorrect, or materially different from its
                description.
              </p>
            </div>
          </section>

          {/* 3. Damaged, Defective or Incorrect Products */}
          <section
            aria-labelledby="policy-damaged"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-damaged"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                3
              </span>
              <span>Damaged, Defective or Incorrect Products</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                We take great care in painting, inspecting, and packaging every
                product.
              </p>
              <p>
                If you receive an item that is damaged, defective, or different
                from what you ordered, please contact us as soon as possible,
                preferably within{" "}
                <strong className="font-semibold text-white">
                  48 hours of delivery
                </strong>
                , so we can assist you promptly.
              </p>
              <p className="font-medium text-white">Please include:</p>
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>Your order number ( if applicable ).</li>
                <li>
                  Clear photographs of the product and packaging, where
                  possible.
                </li>
                <li>A brief description of the issue.</li>
              </ul>
              <p>
                We will review your concern and work towards an appropriate
                resolution, which may include a replacement, return, or refund,
                as applicable.
              </p>
              <p className="border-l-2 border-primary/60 pl-3 text-xs text-neutral-400 italic sm:text-sm">
                The suggested 48-hour reporting period helps us investigate
                shipping-related concerns promptly and does not limit your
                statutory consumer rights.
              </p>
            </div>
          </section>

          {/* 4. Refunds */}
          <section
            aria-labelledby="policy-refunds"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-refunds"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                4
              </span>
              <span>Refunds</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                For eligible cancellations and approved returns, refunds will be
                initiated to the{" "}
                <strong className="font-semibold text-white">
                  original payment method
                </strong>
                .
              </p>
              <p>
                Refund processing times may vary depending on your bank or
                payment provider.
              </p>
              <p>
                Where a product is defective, damaged, incorrect, or not as
                described, we will provide an appropriate remedy in accordance
                with applicable consumer protection laws.
              </p>
            </div>
          </section>

          {/* 5. Return Shipping */}
          <section
            aria-labelledby="policy-return-shipping"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-return-shipping"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                5
              </span>
              <span>Return Shipping</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                If a return is required because a product is defective, damaged,
                or incorrectly supplied, we will arrange or cover reasonable
                return shipping as applicable.
              </p>
              <p>
                For any other return request that we agree to accept, return
                shipping arrangements and any applicable charges will be
                communicated before the return is initiated.
              </p>
            </div>
          </section>
          <ContactUs
            title="Refund Policy"
            whatsappMessage="Hello! Siri handicrafts, I have a question regarding your Refund ploicy, can we get in touch to discuss more on this?"
            description="Have any additional questions regarding our Refund policy? we are Happy to help."
          />
        </div>
      </article>
    </main>
  )
}

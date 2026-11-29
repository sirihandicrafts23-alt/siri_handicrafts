import ContactUs from "@/components/footerpolicy/ContactUs"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Shipping Policy | Siri Handicrafts",
  description:
    "Order processing, dispatch timelines, and pan-India shipping policy for handcrafted creations by Siri Handicrafts.",
}

export default function ShippingPolicyPage() {
  return (
    <main className="min-h-dvh w-full bg-background px-4 pt-24 pb-16 text-foreground sm:px-6 sm:pt-28 lg:px-8">
      <article className="mx-auto max-w-4xl">
        {/* Page Header */}
        <header className="border-b border-primary/30 pb-8 text-center">
          <span className="font-serif text-xs tracking-[0.25em] text-primary uppercase">
            Policies &amp; Care
          </span>
          <h1 className="mt-2 font-cursive text-4xl font-normal tracking-wide text-foreground sm:text-5xl md:text-6xl">
            Shipping Policy
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            At{" "}
            <strong className="font-semibold text-primary">
              Siri Handicrafts
            </strong>
            , every creation is individually hand-painted with care and
            attention to detail. As each piece is made especially for you, we
            appreciate your patience while we bring your order to life.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="mt-10 space-y-6 sm:space-y-8">
          {/* 1. Order Processing & Dispatch */}
          <section
            aria-labelledby="policy-processing"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-processing"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                1
              </span>
              <span>Order Processing &amp; Dispatch</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                All our hand-painted products, including tote bags, pouches,
                bookmarks, and other creations, are made to order.
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>
                  Orders are generally processed and dispatched within{" "}
                  <strong className="font-semibold text-white">
                    7–10 working days
                  </strong>{" "}
                  from the date of order confirmation.
                </li>
                <li>
                  This time allows us to paint, dry, finish, quality-check, and
                  carefully package your products.
                </li>
                <li>
                  Working days exclude Saturdays, Sundays, and public holidays.
                </li>
              </ul>
              <p className="border-l-2 border-primary/60 pl-3 text-xs text-neutral-400 italic sm:text-sm">
                Please note that dispatch refers to when your order is handed
                over to our courier partner, not when it reaches your address.
              </p>
            </div>
          </section>

          {/* 2. Shipping & Delivery */}
          <section
            aria-labelledby="policy-delivery"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-delivery"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                2
              </span>
              <span>Shipping &amp; Delivery</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                We currently ship{" "}
                <strong className="font-semibold text-white">
                  across India
                </strong>
                . International shipping is not available at this time.
              </p>
              <p>
                Once your order is dispatched, delivery is estimated to take
                approximately{" "}
                <strong className="font-semibold text-white">
                  5–7 additional working days
                </strong>
                , depending on your location, PIN code, and courier service.
              </p>
              <p>
                The total estimated time from placing an order to receiving it
                is therefore approximately{" "}
                <strong className="font-semibold text-primary">
                  12–17 working days
                </strong>
                .
              </p>
              <p className="text-xs text-neutral-400 sm:text-sm">
                Delivery timelines are estimates and may vary depending on
                courier operations and circumstances beyond our control.
              </p>
            </div>
          </section>

          {/* 3. Shipping Charges */}
          <section
            aria-labelledby="policy-charges"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-charges"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                3
              </span>
              <span>Shipping Charges</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                Shipping charges are calculated based on the delivery location,
                package weight, and applicable courier rates.
              </p>
              <p>
                The final shipping charge will be displayed at checkout before
                you complete your purchase.
              </p>
              <p>
                We currently do not offer complimentary shipping unless
                explicitly stated as part of a promotion.
              </p>
            </div>
          </section>

          {/* 4. Order Tracking */}
          <section
            aria-labelledby="policy-tracking"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-tracking"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                4
              </span>
              <span>Order Tracking</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                Once your order has been dispatched, tracking information will
                be shared through email or other available communication
                channels, where supported by our courier partner.
              </p>
              <p>
                You can use these details to follow the progress of your
                shipment.
              </p>
            </div>
          </section>

          {/* 5. Delivery Attempts & Undelivered Orders */}
          <section
            aria-labelledby="policy-attempts"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-attempts"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                5
              </span>
              <span>Delivery Attempts &amp; Undelivered Orders</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                Our courier partners will attempt delivery to the shipping
                address provided at checkout.
              </p>
              <p>
                Please ensure that your{" "}
                <strong className="font-semibold text-white">address</strong>,{" "}
                <strong className="font-semibold text-white">PIN code</strong>,
                and{" "}
                <strong className="font-semibold text-white">
                  contact number
                </strong>{" "}
                are accurate and complete.
              </p>
              <p>
                If delivery is unsuccessful, additional attempts may be made
                according to the courier partner&apos;s delivery policy.
              </p>
              <p>
                If a shipment is returned due to an incorrect address or
                repeated unsuccessful delivery attempts, please contact us to
                discuss redelivery arrangements and any applicable additional
                shipping charges.
              </p>
            </div>
          </section>

          {/* 6. Delays & Unforeseen Circumstances */}
          <section
            aria-labelledby="policy-delays"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-delays"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                6
              </span>
              <span>Delays &amp; Unforeseen Circumstances</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                As a small, independent art business, we make every effort to
                dispatch orders within the stated timeframe.
              </p>
              <p>
                However, unexpected circumstances, high order volumes, public
                holidays, weather conditions, or courier disruptions may
                occasionally affect processing or delivery timelines.
              </p>
              <p>
                If we anticipate a significant delay in dispatching your order,
                we will make reasonable efforts to inform you and discuss
                available options.
              </p>
            </div>
          </section>
          <ContactUs
            title="Shipping Policy"
            whatsappMessage="Hello! Siri handicrafts, I have a question regarding your shipping ploicy, can we get in touch to discuss more on this?"
            description="Have any additional questions regarding our shipping policy or need any custom shipment or gift wrapping option? we are Happy to help."
          />
        </div>
      </article>
    </main>
  )
}

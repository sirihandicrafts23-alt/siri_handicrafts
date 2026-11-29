import ContactUs from "@/components/footerpolicy/ContactUs"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Made-to-Order & Crafting Policy | Siri Handicrafts",
  description:
    "Learn how every artwork at Siri Handicrafts is handcrafted after order confirmation, including creation stages, drying times, and estimated crafting timelines.",
}

export default function MadeToOrderPolicyPage() {
  return (
    <main className="min-h-dvh w-full bg-background px-4 pt-24 pb-16 text-foreground sm:px-6 sm:pt-28 lg:px-8">
      <article className="mx-auto max-w-4xl">
        {/* Page Header */}
        <header className="border-b border-primary/30 pb-8 text-center">
          <span className="font-serif text-xs tracking-[0.25em] text-primary uppercase">
            Artisan Process &amp; Timelines
          </span>
          <h1 className="mt-2 font-cursive text-4xl font-normal tracking-wide text-foreground sm:text-5xl md:text-6xl">
            Made-to-Order Policy
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-neutral-300 sm:text-base">
            At{" "}
            <strong className="font-semibold text-primary">
              Siri Handicrafts
            </strong>
            , we do not mass-produce or hold pre-printed factory stock. Every
            painting, wooden relief panel, and hand-painted accessory is begun
            exclusively after your order is confirmed, honoring the patience and
            precision that traditional Indian craftsmanship demands.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="mt-10 space-y-6 sm:space-y-8">
          {/* 1. Creation Begins Upon Order Confirmation */}
          <section
            aria-labelledby="policy-confirmation"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-confirmation"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                1
              </span>
              <span>Crafted Exclusively After Order Confirmation</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                Once your order and payment are confirmed, a dedicated artisan
                slot is reserved for your piece. Sourcing the base material,
                sketching, relief work, and hand-painting commence only after
                confirmation.
              </p>
              <p>
                Because each creation is started specifically for you, we
                request customers to allow sufficient studio time so the artwork
                can be completed without rushing any stage of the process.
              </p>
            </div>
          </section>

          {/* 2. Why Sufficient Crafting & Drying Time Matters */}
          <section
            aria-labelledby="policy-stages"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-stages"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                2
              </span>
              <span>Stages of Handcrafted Development</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                True handmade art cannot be accelerated without compromising
                longevity and finish. Depending on the artwork, your order
                passes through multiple deliberate stages:
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>
                  <strong className="font-semibold text-white">
                    Surface Preparation:
                  </strong>{" "}
                  Seasoning, sanding, priming wood panels, or pre-treating
                  fabric surfaces so pigments bond cleanly.
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Hand-Sketching &amp; Relief Detailing:
                  </strong>{" "}
                  Freehand outlining, traditional motif work, or raised relief
                  sculpting prior to colour application.
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Multi-Layer Painting &amp; Natural Curing:
                  </strong>{" "}
                  Applying successive coats of paint and metallic gold accents,
                  with mandatory air drying between layers to prevent smudging
                  or cracking.
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Protective Sealing &amp; Quality Inspection:
                  </strong>{" "}
                  Applying protective varnish or fixatives, allowing full
                  curing, and inspecting every detail before safe packaging.
                </li>
              </ul>
            </div>
          </section>

          {/* 3. Estimated Crafting Timelines */}
          <section
            aria-labelledby="policy-timelines"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-timelines"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                3
              </span>
              <span>Estimated Crafting Timelines</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                Creation time depends on the size, medium, and intricacy of the
                artwork ordered:
              </p>
              <ul className="list-disc space-y-2 pl-5 marker:text-primary">
                <li>
                  <strong className="font-semibold text-white">
                    Standard Hand-Painted Creations:
                  </strong>{" "}
                  Tote bags, pouches, bookmarks, and smaller decor items
                  typically require{" "}
                  <strong className="font-semibold text-primary">
                    7–10 working days
                  </strong>{" "}
                  to paint, cure, and finish.
                </li>
                <li>
                  <strong className="font-semibold text-white">
                    Intricate Relief Panels &amp; Custom Commissions:
                  </strong>{" "}
                  Detailed wooden relief panels (such as the Dasavatara
                  collection), multi-panel sets, or bespoke custom sizes may
                  require{" "}
                  <strong className="font-semibold text-primary">
                    14–21 working days
                  </strong>
                  , which will be confirmed with you upon order placement.
                </li>
              </ul>
              <p className="border-l-2 border-primary/60 pl-3 text-xs text-neutral-400 italic sm:text-sm">
                Working days exclude Saturdays, Sundays, and public holidays.
                Crafting timelines cover studio creation up to dispatch and are
                separate from courier transit times outlined in our Shipping
                Policy.
              </p>
            </div>
          </section>

          {/* 4. Queue Priority & Seasonal Demand */}
          <section
            aria-labelledby="policy-queue"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-queue"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                4
              </span>
              <span>Order Queue &amp; Time-Sensitive Gifting</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                Orders are crafted strictly in the sequence they are confirmed.
                During festive seasons, exhibitions, or periods of high
                commission volume, studio lead times may extend slightly.
              </p>
              <p>
                If you are ordering for a wedding, housewarming, festival, or
                specific event date, please reach out to us via WhatsApp or
                phone{" "}
                <strong className="font-semibold text-white">
                  before placing your order
                </strong>{" "}
                so we can confirm schedule availability.
              </p>
            </div>
          </section>

          {/* 5. The Beauty of Handmade Individuality */}
          <section
            aria-labelledby="policy-individuality"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-individuality"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                5
              </span>
              <span>Authenticity &amp; Natural Variations</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                Because every line, relief contour, and brush stroke is executed
                by hand rather than replicated by a machine, no two pieces are
                ever identical.
              </p>
              <p>
                Subtle variations in brushwork, hand-blended shades, gold
                leafing, or natural wood grain are hallmarks of authentic
                handcrafted art and make your piece truly one-of-a-kind.
              </p>
            </div>
          </section>

          {/* 6. Progress Updates */}
          <section
            aria-labelledby="policy-updates"
            className="rounded-2xl border border-primary/20 bg-card/80 p-5 shadow-lg sm:p-8"
          >
            <h2
              id="policy-updates"
              className="flex items-center gap-3 font-serif text-lg font-semibold tracking-wide text-primary sm:text-xl"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-xs font-bold text-primary">
                6
              </span>
              <span>Studio Updates &amp; Inquiries</span>
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              <p>
                We value your trust while waiting for your artwork to take
                shape. You are welcome to connect with us using your order
                number on WhatsApp or email to check on the stage of your piece
                at any point during the creation window.
              </p>
            </div>
          </section>
          <ContactUs
            title="Order Policy"
            whatsappMessage="Hello! Siri handicrafts, I have a question regarding your order ploicy, can we get in touch to discuss more on this?"
            description="Have any additional questions regarding our order policy? we are Happy to help."
          />
        </div>
      </article>
    </main>
  )
}

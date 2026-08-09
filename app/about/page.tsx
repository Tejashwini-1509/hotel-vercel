/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import FeedbackForm from "@/components/FeedbackForm";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "About — Malgudi's Naati Style Hotel, BTM 2nd Stage",
  description:
    "About Malgudi's Naati Style Hotel, BTM 2nd Stage, Bengaluru — authentic naati-style food. Share your feedback with us.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* page hero band */}
        <section className="leaf-texture relative bg-leaf-deep py-16 text-center text-rice">
          <div className="relative mx-auto max-w-3xl px-6">
            <p className="section-eyebrow !text-turmeric">About Us</p>
            <h1 className="mb-4 font-display text-[clamp(2rem,4.4vw,3.2rem)] font-normal leading-tight">
              The Malgudi&apos;s story
            </h1>
            <p className="text-rice/75">{site.tagline}</p>
          </div>
        </section>
        <div className="kolam-edge" />

        {/* about content */}
        <section className="py-16 max-sm:py-10">
          <div className="mx-auto grid max-w-6xl grid-cols-[1.1fr_0.9fr] items-start gap-10 px-6 max-md:grid-cols-1">
            <Reveal>
              <h2 className="mb-4 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-normal leading-tight">
                Authentic naati-style food, made the village way
              </h2>
              <div className="space-y-4 text-ink-soft">
                <p>
                  Malgudi&apos;s Naati Style Hotel in {site.branch}, Bengaluru
                  serves traditional naati (village-style) Karnataka food —
                  rustic, homely and full of flavour, the way it&apos;s cooked
                  in the countryside.
                </p>
                <p>
                  For us, {site.tagline.toLowerCase()}. From everyday meals to
                  special occasions, every dish is prepared fresh with
                  traditional recipes and served with warmth.
                </p>
                <p>
                  We also deliver to your doorstep within 1.5 km for just ₹50 —
                  no third-party delivery apps, so you save time and extra
                  charges. For functions, parties and events, our catering team
                  is just a booking away.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3.5">
                <Link href="/#menu" className="btn-primary">
                  See our menu
                </Link>
                <Link href="/#catering" className="btn-ghost">
                  Catering booking
                </Link>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="leaf-texture relative rounded-leaf border border-turmeric/30 bg-leaf p-7 text-rice shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
                <h3 className="mb-5 font-display text-[1.15rem] font-normal">
                  Visit us
                </h3>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-turmeric">
                      Address
                    </dt>
                    <dd className="text-rice/85">{site.address}</dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-turmeric">
                      Timings
                    </dt>
                    <dd className="text-rice/85">{site.timings}</dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-turmeric">
                      Phone
                    </dt>
                    <dd>
                      <a href={site.phoneTel} className="text-rice/85 underline-offset-2 hover:text-turmeric hover:underline">
                        {site.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="mb-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-turmeric">
                      Email
                    </dt>
                    <dd>
                      <a href={site.emailHref} className="break-words text-rice/85 underline-offset-2 hover:text-turmeric hover:underline">
                        {site.email}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>
        </section>

        {/* feedback form */}
        <section className="bg-rice-dim py-16 max-sm:py-10" id="feedback">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mx-auto mb-10 max-w-2xl text-center">
              <p className="section-eyebrow">Feedback Form</p>
              <h2 className="mb-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-tight">
                Tell us how we did
              </h2>
              <p className="text-ink-soft">
                Rate your experience and write a short review — it goes
                straight to our management.
              </p>
              <div className="kolam mt-5" />
            </Reveal>
            <div className="mx-auto max-w-2xl">
              <Reveal>
                <FeedbackForm />
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

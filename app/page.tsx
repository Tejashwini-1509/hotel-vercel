// /* eslint-disable @next/next/no-img-element */
// import Link from "next/link";
// import SiteHeader from "@/components/SiteHeader";
// import SiteFooter from "@/components/SiteFooter";
// import Reveal from "@/components/Reveal";
// import CateringForm from "@/components/CateringForm";
// import {
//   PhoneIcon,
//   WhatsAppIcon,
//   MapIcon,
//   MailIcon,
//   FileIcon,
// } from "@/components/Icons";
// import {
//   site,
//   contactlessBooking,
//   menuImages,
//   contactSection,
// } from "@/lib/content";

// export default function Home() {
//   return (
//     <>
//       <SiteHeader />

//       <main id="home">
//         {/* ================= HERO ================= */}
//         <section className="leaf-texture relative overflow-hidden bg-leaf-deep text-rice">
//           <div
//             className="pointer-events-none absolute inset-0"
//             style={{
//               background:
//                 "radial-gradient(900px 480px at 85% -10%, rgba(46,107,58,0.55), transparent 65%)",
//             }}
//           />
//           <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-[1.2fr_0.8fr] items-center gap-12 px-6 pb-16 pt-20 max-md:grid-cols-1 max-md:pb-14 max-md:pt-16">
//             <div>
//               <p className="mb-5 inline-flex items-center gap-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-turmeric before:h-0.5 before:w-8 before:bg-turmeric before:content-['']">
//                 {site.branch} · Bengaluru
//               </p>
//               <h1 className="mb-5 font-display text-[clamp(2.3rem,5.2vw,4rem)] font-normal leading-[1.08]">
//                 Food is not just fuel;{" "}
//                 <em className="not-italic text-turmeric">
//                   it&apos;s an experience
//                 </em>
//               </h1>
//               <p className="mb-2.5 max-w-[46ch] text-rice/80">{site.address}</p>
//               <p className="mb-7 mt-2 inline-block rounded-full border-[1.5px] border-dashed border-turmeric px-4 py-2 text-[0.95rem] font-semibold text-turmeric">
//                 {site.timings}
//               </p>
//               <div className="flex flex-wrap items-center gap-3.5">
//                 <Link href="#menu" className="btn-primary">
//                   Digital Menu
//                 </Link>
//                 <Link href="/gallery" className="btn-outline-light">
//                   View Gallery
//                 </Link>
//                 <a
//                   href={site.whatsapp}
//                   className="btn-outline-light"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   Order on WhatsApp
//                 </a>
//               </div>
//             </div>

//             <aside className="leaf-texture relative rounded-leaf border border-turmeric/30 bg-leaf p-7 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
//               <h3 className="mb-4 font-display text-[1.15rem] font-normal text-rice">
//                 Reach us directly
//               </h3>
//               <div className="grid grid-cols-2 gap-3">
//                 {[
//                   { href: site.phoneTel, label: "Call us", icon: <PhoneIcon /> },
//                   { href: site.whatsapp, label: "WhatsApp", icon: <WhatsAppIcon />, ext: true },
//                   { href: site.mapsUrl, label: "Google Maps", icon: <MapIcon />, ext: true },
//                   { href: site.emailHref, label: "Email us", icon: <MailIcon /> },
//                 ].map((item) => (
//                   <a
//                     key={item.label}
//                     href={item.href}
//                     target={item.ext ? "_blank" : undefined}
//                     rel={item.ext ? "noopener noreferrer" : undefined}
//                     className="flex items-center gap-2.5 rounded-2xl border border-rice/15 bg-leaf-deep/55 px-3.5 py-3 text-sm font-medium text-rice no-underline transition hover:-translate-y-0.5 hover:border-turmeric hover:bg-leaf-deep/85"
//                   >
//                     <span className="grid h-[34px] w-[34px] flex-shrink-0 place-items-center rounded-full bg-turmeric text-leaf-deep [&_svg]:h-[17px] [&_svg]:w-[17px]">
//                       {item.icon}
//                     </span>
//                     {item.label}
//                   </a>
//                 ))}
//               </div>
//             </aside>
//           </div>
//         </section>

//         {/* ================= TAGLINE TICKER ================= */}
//         <div
//           className="overflow-hidden whitespace-nowrap border-y-[3px] border-leaf-deep bg-turmeric text-leaf-deep"
//           aria-hidden="true"
//         >
//           <div className="ticker-track py-3">
//             {Array.from({ length: 8 }).map((_, i) => (
//               <span
//                 key={i}
//                 className="inline-flex items-center gap-9 px-4 font-display text-[1.05rem] after:text-[0.85rem] after:content-['✦']"
//               >
//                 {site.tagline}
//               </span>
//             ))}
//           </div>
//         </div>

//         {/* ================= DIGITAL MENU ================= */}
//         <section className="py-20 max-sm:py-14" id="menu">
//           <div className="mx-auto max-w-6xl px-6">
//             <Reveal className="mx-auto mb-12 max-w-2xl text-center">
//               <p className="section-eyebrow">Digital Menu</p>
//               <h2 className="mb-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-tight">
//                 Straight from the naati kitchen
//               </h2>
//               <p className="text-ink-soft">
//                 Browse our menu and specials below — tap any card to view it
//                 full size.
//               </p>
//               <div className="kolam mt-5" />
//             </Reveal>
//             <div className="grid grid-cols-4 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1">
//               {menuImages.map((img, i) => (
//                 <Reveal key={img.src} delay={i * 90}>
//                   <a
//                     className="block overflow-hidden rounded-3xl border border-leaf-deep/10 bg-white shadow-card transition duration-200 hover:-translate-y-1.5 hover:-rotate-[0.4deg] hover:shadow-cardlg"
//                     href={img.src}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                   >
//                     <img
//                       src={img.src}
//                       alt={img.alt}
//                       loading="lazy"
//                       className="aspect-[600/849] w-full object-cover"
//                     />
//                   </a>
//                 </Reveal>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* ================= CONTACTLESS BOOKING ================= */}
//         <section className="bg-rice-dim py-20 max-sm:py-14" id="booking">
//           <div className="mx-auto max-w-6xl px-6">
//             <Reveal>
//               <div className="leaf-texture relative flex flex-wrap items-center justify-between gap-7 overflow-hidden rounded-3xl bg-leaf-deep p-10 text-rice max-sm:p-6">
//                 <div className="relative">
//                   <h3 className="mb-2 font-display text-2xl font-normal">
//                     {contactlessBooking.title}
//                   </h3>
//                   <span className="inline-flex items-center gap-2 rounded-full border border-kumkum/55 bg-kumkum/20 px-4 py-1.5 text-sm font-semibold text-[#f2b1a4] before:h-2 before:w-2 before:rounded-full before:bg-kumkum before:content-['']">
//                     {contactlessBooking.status}
//                   </span>
//                 </div>
//                 <a
//                   href={contactlessBooking.guideUrl}
//                   className="btn-outline-light relative"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                 >
//                   <span className="[&_svg]:h-4 [&_svg]:w-4">
//                     <FileIcon />
//                   </span>
//                   {contactlessBooking.guideLabel}
//                 </a>
//               </div>
//             </Reveal>
//           </div>
//         </section>

//         {/* ================= CATERING BOOKING ================= */}
//         <section className="py-20 max-sm:py-14" id="catering">
//           <div className="mx-auto max-w-6xl px-6">
//             <Reveal className="mx-auto mb-12 max-w-2xl text-center">
//               <p className="section-eyebrow">Catering Booking</p>
//               <h2 className="mb-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-tight">
//                 Naati-style catering for your occasion
//               </h2>
//               <p className="text-ink-soft">
//                 Select your booking category — Function, Party, Marriage and
//                 more — fill in the details, and our team will get back to you.
//               </p>
//               <div className="kolam mt-5" />
//             </Reveal>
//             <div className="mx-auto max-w-3xl">
//               <Reveal>
//                 <CateringForm />
//               </Reveal>
//             </div>
//           </div>
//         </section>

//         {/* ================= CONTACT / DELIVERY ================= */}
//         <section className="bg-rice-dim py-20 max-sm:py-14" id="contact">
//           <div className="mx-auto max-w-6xl px-6">
//             <Reveal className="mx-auto mb-12 max-w-2xl text-center">
//               <p className="section-eyebrow">Thank You</p>
//               <h2 className="mb-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-tight">
//                 {contactSection.heading}
//               </h2>
//               <p className="text-ink-soft">{contactSection.intro}</p>
//               <div className="kolam mt-5" />
//             </Reveal>

//             <div className="grid grid-cols-[1.05fr_0.95fr] items-start gap-10 max-md:grid-cols-1">
//               <Reveal>
//                 <div className="rounded-3xl border border-leaf-deep/10 border-l-[6px] border-l-turmeric bg-white p-8 shadow-card">
//                   <h4 className="mb-3 font-display text-[1.2rem] font-normal">
//                     Home delivery within 1.5 km
//                   </h4>
//                   <p className="text-ink-soft">{contactSection.deliveryNote}</p>
//                 </div>
//                 <div className="mt-7 flex flex-col gap-1.5">
//                   <span className="text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
//                     Call
//                   </span>
//                   <a
//                     href={site.phoneTel}
//                     className="break-words font-display text-[clamp(1.2rem,2.6vw,1.7rem)] text-leaf-deep no-underline transition hover:text-kumkum"
//                   >
//                     {site.phoneDisplay}
//                   </a>
//                   <span className="mt-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
//                     Email
//                   </span>
//                   <a
//                     href={site.emailHref}
//                     className="break-words font-display text-[clamp(1.2rem,2.6vw,1.7rem)] text-leaf-deep no-underline transition hover:text-kumkum"
//                   >
//                     {site.email}
//                   </a>
//                 </div>
//               </Reveal>

//               <Reveal delay={120}>
//                 <div className="flex flex-col gap-3.5">
//                   {contactSection.ctas.map((cta) => (
//                     <a
//                       key={cta.label}
//                       href={cta.href}
//                       className={
//                         cta.variant === "primary"
//                           ? "btn-primary"
//                           : cta.variant === "secondary"
//                           ? "btn-secondary"
//                           : "btn-ghost"
//                       }
//                       target={cta.href.startsWith("http") ? "_blank" : undefined}
//                       rel={
//                         cta.href.startsWith("http")
//                           ? "noopener noreferrer"
//                           : undefined
//                       }
//                     >
//                       {cta.label}
//                     </a>
//                   ))}
//                 </div>
//               </Reveal>
//             </div>
//           </div>
//         </section>
//       </main>

//       <SiteFooter />
//     </>
//   );
// }












////////////////


/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveal from "@/components/Reveal";
import CateringForm from "@/components/CateringForm";
import {
  PhoneIcon,
  WhatsAppIcon,
  MapIcon,
  MailIcon,
} from "@/components/Icons";
import { site, menuImages, contactSection } from "@/lib/content";

const services = [
  {
    emoji: "🍛",
    title: "Dine-in & Table Booking",
    text: "Enjoy authentic naati-style food at our BTM 2nd Stage hotel. Book a table or take away in one message.",
    linkLabel: "Book a table",
    href: site.whatsapp,
    ext: true,
  },
  {
    emoji: "🛵",
    title: "Home Delivery within 1.5 km",
    text: "Hot food at your doorstep for just ₹50 delivery charge — no third-party apps, no extra charges.",
    linkLabel: "Order on WhatsApp",
    href: site.whatsapp,
    ext: true,
  },
  {
    emoji: "🎉",
    title: "Catering for Events",
    text: "Functions, parties, marriages and more — naati-style catering planned around your occasion.",
    linkLabel: "Book catering",
    href: "#catering",
    ext: false,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main id="home">
        {/* ================= HERO ================= */}
        <section className="leaf-texture relative overflow-hidden bg-leaf-deep text-rice">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(900px 480px at 85% -10%, rgba(46,107,58,0.55), transparent 65%)",
            }}
          />
          <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-[1.2fr_0.8fr] items-center gap-12 px-6 pb-16 pt-20 max-md:grid-cols-1 max-md:pb-14 max-md:pt-16">
            <div>
              <p className="mb-5 inline-flex items-center gap-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-turmeric before:h-0.5 before:w-8 before:bg-turmeric before:content-['']">
                {site.branch} · Bengaluru
              </p>
              <h1 className="mb-5 font-display text-[clamp(2.3rem,5.2vw,4rem)] font-normal leading-[1.08]">
                Food is not just fuel;{" "}
                <em className="not-italic text-turmeric">
                  it&apos;s an experience
                </em>
              </h1>
              <p className="mb-2.5 max-w-[46ch] text-rice/80">{site.address}</p>
              <p className="mb-7 mt-2 inline-block rounded-full border-[1.5px] border-dashed border-turmeric px-4 py-2 text-[0.95rem] font-semibold text-turmeric">
                {site.timings}
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Link href="#menu" className="btn-primary">
                  Digital Menu
                </Link>
                <Link href="/gallery" className="btn-outline-light">
                  View Gallery
                </Link>
                <a
                  href={site.whatsapp}
                  className="btn-outline-light"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Order on WhatsApp
                </a>
              </div>
            </div>

            <aside className="leaf-texture relative rounded-leaf border border-turmeric/30 bg-leaf p-7 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <h3 className="mb-4 font-display text-[1.15rem] font-normal text-rice">
                Reach us directly
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { href: site.phoneTel, label: "Call us", icon: <PhoneIcon /> },
                  { href: site.whatsapp, label: "WhatsApp", icon: <WhatsAppIcon />, ext: true },
                  { href: site.mapsUrl, label: "Google Maps", icon: <MapIcon />, ext: true },
                  { href: site.emailHref, label: "Email us", icon: <MailIcon /> },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.ext ? "_blank" : undefined}
                    rel={item.ext ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2.5 rounded-2xl border border-rice/15 bg-leaf-deep/55 px-3.5 py-3 text-sm font-medium text-rice no-underline transition hover:-translate-y-0.5 hover:border-turmeric hover:bg-leaf-deep/85"
                  >
                    <span className="grid h-[34px] w-[34px] flex-shrink-0 place-items-center rounded-full bg-turmeric text-leaf-deep [&_svg]:h-[17px] [&_svg]:w-[17px]">
                      {item.icon}
                    </span>
                    {item.label}
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </section>

        {/* ================= TAGLINE TICKER ================= */}
        <div
          className="overflow-hidden whitespace-nowrap border-y-[3px] border-leaf-deep bg-turmeric text-leaf-deep"
          aria-hidden="true"
        >
          <div className="ticker-track py-3">
            {Array.from({ length: 8 }).map((_, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-9 px-4 font-display text-[1.05rem] after:text-[0.85rem] after:content-['✦']"
              >
                {site.tagline}
              </span>
            ))}
          </div>
        </div>

        {/* ================= DIGITAL MENU ================= */}
        <section className="py-20 max-sm:py-14" id="menu">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center">
              <p className="section-eyebrow">Digital Menu</p>
              <h2 className="mb-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-tight">
                Straight from the naati kitchen
              </h2>
              <p className="text-ink-soft">
                Browse our menu and specials below — tap any card to view it
                full size.
              </p>
              <div className="kolam mt-5" />
            </Reveal>
            <div className="grid grid-cols-4 gap-5 max-md:grid-cols-2 max-sm:grid-cols-1">
              {menuImages.map((img, i) => (
                <Reveal key={img.src} delay={i * 90}>
                  <a
                    className="block overflow-hidden rounded-3xl border border-leaf-deep/10 bg-white shadow-card transition duration-200 hover:-translate-y-1.5 hover:-rotate-[0.4deg] hover:shadow-cardlg"
                    href={img.src}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="aspect-[600/849] w-full object-cover"
                    />
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= OUR SERVICES ================= */}
        <section className="bg-rice-dim py-20 max-sm:py-14" id="services">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center">
              <p className="section-eyebrow">Our Services</p>
              <h2 className="mb-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-tight">
                From our kitchen to your table
              </h2>
              <p className="text-ink-soft">
                Dine in, get it delivered, or let us cater your next occasion.
              </p>
              <div className="kolam mt-5" />
            </Reveal>

            <div className="grid grid-cols-3 gap-6 max-md:grid-cols-1">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <div className="flex h-full flex-col rounded-3xl border border-leaf-deep/10 border-t-[6px] border-t-turmeric bg-white p-7 shadow-card transition hover:-translate-y-1.5 hover:shadow-cardlg">
                    <span
                      className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-leaf-deep text-2xl"
                      aria-hidden="true"
                    >
                      {s.emoji}
                    </span>
                    <h3 className="mb-2.5 font-display text-[1.2rem] font-normal">
                      {s.title}
                    </h3>
                    <p className="mb-6 flex-1 text-sm text-ink-soft">{s.text}</p>
                    <a
                      href={s.href}
                      target={s.ext ? "_blank" : undefined}
                      rel={s.ext ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 self-start font-semibold text-kumkum no-underline transition hover:gap-3 hover:text-leaf-deep"
                    >
                      {s.linkLabel} <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================= CATERING BOOKING ================= */}
        <section className="py-20 max-sm:py-14" id="catering">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center">
              <p className="section-eyebrow">Catering Booking</p>
              <h2 className="mb-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-tight">
                Naati-style catering for your occasion
              </h2>
              <p className="text-ink-soft">
                Select your booking category — Function, Party, Marriage and
                more — fill in the details, and our team will get back to you.
              </p>
              <div className="kolam mt-5" />
            </Reveal>
            <div className="mx-auto max-w-3xl">
              <Reveal>
                <CateringForm />
              </Reveal>
            </div>
          </div>
        </section>

        {/* ================= CONTACT / DELIVERY ================= */}
        <section className="bg-rice-dim py-20 max-sm:py-14" id="contact">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal className="mx-auto mb-12 max-w-2xl text-center">
              <p className="section-eyebrow">Thank You</p>
              <h2 className="mb-4 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-normal leading-tight">
                {contactSection.heading}
              </h2>
              <p className="text-ink-soft">{contactSection.intro}</p>
              <div className="kolam mt-5" />
            </Reveal>

            <div className="grid grid-cols-[1.05fr_0.95fr] items-start gap-10 max-md:grid-cols-1">
              <Reveal>
                <div className="rounded-3xl border border-leaf-deep/10 border-l-[6px] border-l-turmeric bg-white p-8 shadow-card">
                  <h4 className="mb-3 font-display text-[1.2rem] font-normal">
                    Home delivery within 1.5 km
                  </h4>
                  <p className="text-ink-soft">{contactSection.deliveryNote}</p>
                </div>
                <div className="mt-7 flex flex-col gap-1.5">
                  <span className="text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                    Call
                  </span>
                  <a
                    href={site.phoneTel}
                    className="break-words font-display text-[clamp(1.2rem,2.6vw,1.7rem)] text-leaf-deep no-underline transition hover:text-kumkum"
                  >
                    {site.phoneDisplay}
                  </a>
                  <span className="mt-3.5 text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-ink-soft">
                    Email
                  </span>
                  <a
                    href={site.emailHref}
                    className="break-words font-display text-[clamp(1.2rem,2.6vw,1.7rem)] text-leaf-deep no-underline transition hover:text-kumkum"
                  >
                    {site.email}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="flex flex-col gap-3.5">
                  {contactSection.ctas.map((cta) => (
                    <a
                      key={cta.label}
                      href={cta.href}
                      className={
                        cta.variant === "primary"
                          ? "btn-primary"
                          : cta.variant === "secondary"
                          ? "btn-secondary"
                          : "btn-ghost"
                      }
                      target={cta.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        cta.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {cta.label}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
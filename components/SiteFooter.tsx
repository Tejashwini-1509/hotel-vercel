/* eslint-disable @next/next/no-img-element */
import { site, designer } from "@/lib/content";
import { PhoneIcon, MailIcon, WhatsAppIcon } from "@/components/Icons";

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-leaf-deep pb-8 pt-14 text-rice/75">
      <div className="kolam-edge absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-9 flex flex-wrap items-start justify-between gap-8">
          <div className="flex items-center gap-3.5 text-rice">
            <img
              src={site.logo}
              alt=""
              aria-hidden="true"
              className="h-13 w-13 rounded-full border-2 border-turmeric bg-rice"
              style={{ width: 52, height: 52 }}
            />
            <div>
              <div className="font-display text-[1.1rem] leading-tight">{site.name}</div>
              <div className="text-[0.8rem] text-rice/60">{site.branch}, Bengaluru</div>
            </div>
          </div>

          <div className="text-right text-sm max-md:text-left">
            <span className="mb-1.5 block text-[0.68rem] uppercase tracking-[0.2em] text-rice/50">
              {designer.credit}
            </span>
            <a
              href={designer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base font-semibold text-turmeric no-underline hover:underline"
            >
              {designer.name}
            </a>
            <div className="mt-2.5 flex justify-end gap-2.5 max-md:justify-start">
              {[
                { href: designer.phone, label: "Call V Business Solutions", icon: <PhoneIcon /> },
                { href: designer.email, label: "Email V Business Solutions", icon: <MailIcon /> },
                { href: designer.whatsapp, label: "WhatsApp V Business Solutions", icon: <WhatsAppIcon />, ext: true },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  aria-label={l.label}
                  target={l.ext ? "_blank" : undefined}
                  rel={l.ext ? "noopener noreferrer" : undefined}
                  className="grid h-[34px] w-[34px] place-items-center rounded-full border border-rice/25 text-rice transition hover:border-turmeric hover:bg-turmeric/20 [&_svg]:h-[15px] [&_svg]:w-[15px]"
                >
                  {l.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-rice/15 pt-5 text-[0.85rem]">
          <span>{site.copyright}</span>
          <span>{site.address}</span>
        </div>
      </div>
    </footer>
  );
}

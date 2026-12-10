import Link from "next/link";
import { serviceAreas, services, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-gradient-to-b from-night to-night-2 text-cream">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid size-10 place-items-center rounded-xl bg-cream text-sm font-bold text-ink">
                MS
              </span>
              <span className="font-display text-base font-semibold">
                MS Infotech Solution
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-cream/60">
              Website and mobile app development, CCTV installation and repair,
              server setup and management — for businesses in Tamil Nadu and
              clients across the US &amp; UK.
            </p>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-cream/40">
              Services
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/70">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="transition-colors hover:text-cream"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-cream/40">
              Service areas
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/70">
              {serviceAreas.map((area) => (
                <li key={area.city}>{area.city}</li>
              ))}
              <li>United States</li>
              <li>United Kingdom</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-cream/40">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/70">
              <li>
                <a href={site.phoneHref} className="hover:text-cream">
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="hover:text-cream">
                  {site.email}
                </a>
              </li>
              <li>
                {site.address.street}, {site.address.city},{" "}
                {site.address.region} {site.address.postalCode}
              </li>
              <li>{site.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {site.name}. All rights reserved.
          </p>
          <p>
            Websites · Mobile Apps · CCTV · Servers — Tirupur · Coimbatore ·
            Vellakovil · Erode · Kangayam
          </p>
        </div>
      </div>
    </footer>
  );
}

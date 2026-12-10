import Image from "next/image";
import Link from "next/link";
import { serviceAreas, services, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="bg-night text-cream">
      <div className="container-page py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label={site.name} className="inline-flex bg-white px-4 py-2 shadow-md">
              <Image src="/images/logo.png" alt={site.name} width={677} height={581} className="h-12 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-cream/60">
              Website and mobile app development, CCTV installation and repair,
              server setup and management — serving Tirupur, Coimbatore,
              Vellakovil, Erode and Kangayam.
            </p>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="mt-6 inline-flex items-center gap-2 bg-brand px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-brand-dark"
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
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-amber"
                >
                  {site.address.street}, {site.address.city},{" "}
                  {site.address.region} {site.address.postalCode}
                </a>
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

import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { Eyebrow } from "@/components/ui";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { serviceAreas, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Request a Quote in Erode, Tirupur & Tamil Nadu",
  description:
    "Contact MS Infotech Solution (+91 63791 38533 / msinfotecherode@gmail.com) in Thandampalayam, Sivagiri (Via), Erode for mobile app & website development, IT support, networking, CCTV, servers and AMC across Tamil Nadu, the US and the UK.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd("Contact", "/contact")),
        }}
      />
      <section className="container-page pt-12 pb-16 sm:pt-16">
        <div className="max-w-2xl">
          <Eyebrow>Contact us</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Tell us what you need. We&apos;ll take it from there.
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink-soft">
            Free consultation, honest advice and a fixed quote. Reach us by
            phone, WhatsApp or email — whichever is easiest for you.
          </p>
        </div>
      </section>

      <section className="container-page pb-20 sm:pb-24">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-8">
          <div className="flex flex-col gap-6">
            <div className="rounded-[1.75rem] bg-ink p-7 text-cream sm:p-8">
              <h2 className="font-display text-xl font-semibold">
                Direct contact
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li>
                  <p className="text-xs uppercase tracking-wider text-cream/40">
                    Phone
                  </p>
                  <a
                    href={site.phoneHref}
                    className="mt-1 block font-display text-lg font-medium hover:text-mint"
                  >
                    {site.phone}
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-cream/40">
                    WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    className="mt-1 block font-display text-lg font-medium hover:text-mint"
                  >
                    Chat with an engineer
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-cream/40">
                    Email
                  </p>
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-1 block break-all font-display text-lg font-medium hover:text-mint"
                  >
                    {site.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-cream/40">
                    Office
                  </p>
                  <p className="mt-1 leading-6 text-cream/75">
                    {site.address.street}, {site.address.city},{" "}
                    {site.address.region} {site.address.postalCode}, India
                  </p>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 font-semibold text-amber hover:text-cream"
                  >
                    View on Google Maps →
                  </a>
                </li>
                <li>
                  <p className="text-xs uppercase tracking-wider text-cream/40">
                    Working hours
                  </p>
                  <p className="mt-1 leading-6 text-cream/75">{site.hours}</p>
                </li>
              </ul>
            </div>

            <div className="rounded-[1.75rem] bg-mint-soft p-7 ring-1 ring-ink/5 sm:p-8">
              <h2 className="font-display text-lg font-semibold">
                On-site service areas
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink-soft">
                On-site IT support, desktop/network setup, CCTV installation &amp;
                repair, and AMC across Tamil Nadu:
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {serviceAreas.map((area) => (
                  <span
                    key={area.city}
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-medium ring-1 ring-ink/5"
                  >
                    {area.city}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-5 text-ink-soft">
                Website, app and server projects are delivered remotely to
                clients across India, the US and the UK.
              </p>
            </div>
          </div>

          <div className="rounded-[1.75rem] bg-white p-7 ring-1 ring-ink/5 sm:p-8">
            <h2 className="font-display text-xl font-semibold">
              Request a free quote
            </h2>
            <p className="mt-2 text-sm text-ink-soft">
              Fill in the details and we will get back to you within one working
              day.
            </p>
            <div className="mt-6">
              <Suspense
                fallback={
                  <div className="grid gap-4" aria-hidden>
                    <div className="h-20 rounded-xl bg-cream-2" />
                    <div className="h-20 rounded-xl bg-cream-2" />
                    <div className="h-36 rounded-xl bg-cream-2" />
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

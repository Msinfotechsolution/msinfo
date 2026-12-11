import type { Metadata } from "next";
import Image from "next/image";
import {
  ButtonLink,
  CheckIcon,
  CTASection,
  Eyebrow,
  SectionHeading,
} from "@/components/ui";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { appCapabilities, serviceAreas, services, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services — IT Support, App & Web Development, CCTV, Servers & AMC",
  description:
    "Mobile apps (Android, iOS, Flutter), websites, custom software, ERP support, desktop & laptop support, network & firewall setup, Microsoft 365, antivirus & backup, CCTV, servers and AMC plans in Erode, Tirupur, Coimbatore, Kangeyam, Vellakovil and across Tamil Nadu — plus remote delivery for US & UK clients.",
  keywords: [
    "IT services Erode",
    "IT services Tirupur",
    "IT services Coimbatore",
    "mobile app development Tamil Nadu",
    "website development Tamil Nadu",
    "CCTV installation Tamil Nadu",
    "server management Tamil Nadu",
    "AMC support Erode",
    "network firewall setup Coimbatore",
    "ERP dashboards online offline sync",
    "IT support UK",
  ],
  alternates: { canonical: "/services" },
};

const toneSurface = {
  mint: "bg-mint-soft",
  lav: "bg-lav-soft",
  amber: "bg-amber-soft",
  ink: "bg-ink text-cream",
} as const;

export default function ServicesPage() {
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Services by MS Infotech Solution",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        description: service.description,
        areaServed: [...serviceAreas.map((area) => area.city), "United States", "United Kingdom"],
        provider: { "@type": "ProfessionalService", name: site.name },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd("Services", "/services")),
        }}
      />

      <section className="container-page pt-12 pb-14 sm:pt-16">
        <div className="max-w-3xl">
          <Eyebrow>Our services</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Complete IT solutions, apps &amp; infrastructure for home and business.
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink-soft">
            From mobile apps, websites and custom software to desktops, laptops,
            printers, networks, firewalls, antivirus, backups, CCTV, servers and
            AMC plans — one accountable team, one point of contact.
          </p>
        </div>
      </section>

      <div className="container-page space-y-6 pb-20 sm:space-y-8 sm:pb-24">
        {services.map((service, index) => (
          <section
            key={service.slug}
            id={service.slug}
            className={`scroll-mt-28 overflow-hidden rounded-[2rem] sm:rounded-[2.75rem] ${toneSurface[service.tone]}`}
          >
            <div
              className={`grid items-center gap-0 lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="p-7 sm:p-10 lg:p-12">
                <p
                  className={`text-[11px] font-semibold uppercase tracking-[0.18em] ${
                    service.tone === "ink" ? "text-mint" : "text-ink/50"
                  }`}
                >
                  Service 0{index + 1}
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  {service.title}
                </h2>
                <p
                  className={`mt-4 max-w-lg leading-7 ${
                    service.tone === "ink" ? "text-cream/65" : "text-ink-soft"
                  }`}
                >
                  {service.description}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                          service.tone === "ink"
                            ? "bg-mint text-ink"
                            : "bg-ink text-cream"
                        }`}
                      >
                        <CheckIcon className="size-3" />
                      </span>
                      <span
                        className={
                          service.tone === "ink" ? "text-cream/80" : "text-ink/80"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={`/contact?service=${service.slug}`}
                  variant={service.tone === "ink" ? "light" : "primary"}
                  className="mt-8"
                >
                  Request a quote
                </ButtonLink>
              </div>
              <div className="relative min-h-64 lg:min-h-[30rem]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="container-page pb-16 sm:pb-20">
        <div className="rounded-[2rem] bg-ink p-7 text-cream sm:rounded-[2.75rem] sm:p-12">
          <SectionHeading
            eyebrow="App & software studio"
            title="Turning your ideas into powerful apps — from concept to launch"
            intro="Android + iOS + Web | All Types of Apps built with modern engineering, clean UI/UX design and scalable backend APIs."
            dark
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {appCapabilities.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-night-2 p-5 ring-1 ring-white/10"
              >
                <p className="font-display font-semibold text-amber">
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-6 text-cream/70">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-20 sm:pb-24">
        <div className="rounded-[2rem] bg-white p-7 ring-1 ring-ink/5 sm:rounded-[2.75rem] sm:p-12">
          <SectionHeading
            eyebrow="Service coverage"
            title="On-site support across Tamil Nadu (All Areas)"
            intro="Desktop, printer, network, CCTV installation/repair and server hardware work gets an engineer on the ground quickly across western Tamil Nadu and all areas of the state."
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {serviceAreas.map((area) => (
              <div
                key={area.city}
                className="rounded-2xl bg-cream px-5 py-4 ring-1 ring-ink/5"
              >
                <p className="font-display font-semibold">{area.city}</p>
                <p className="mt-1 text-xs text-ink-soft">{area.note}</p>
              </div>
            ))}
            <div className="rounded-2xl bg-ink px-5 py-4 text-cream">
              <p className="font-display font-semibold">US &amp; UK</p>
              <p className="mt-1 text-xs text-cream/60">
                Remote web, app &amp; server delivery
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

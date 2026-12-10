import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ButtonLink,
  CheckIcon,
  CTASection,
  SectionHeading,
  StarIcon,
} from "@/components/ui";
import {
  faqs,
  projects,
  serviceAreas,
  services,
  site,
  stats,
  testimonials,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Web, App, CCTV & Server Solutions in Tirupur & Coimbatore",
  description:
    "MS Infotech Solution builds mobile apps and websites, installs and repairs CCTV, and sets up and manages servers for businesses in Tirupur, Coimbatore, Vellakovil, Erode, Kangayam and across the US & UK.",
  alternates: { canonical: "/" },
};

const toneClasses = {
  mint: "bg-mint-soft",
  lav: "bg-lav-soft",
  amber: "bg-amber-soft",
  ink: "bg-ink text-cream",
} as const;

const promises = [
  {
    title: "One team, every layer",
    text: "Design, development, cabling and servers handled in-house — no chasing multiple vendors.",
  },
  {
    title: "Built mobile-first",
    text: "Every website and app is designed for the phone first, then scaled up to desktop.",
  },
  {
    title: "Local support, global clients",
    text: "On-site engineers across western Tamil Nadu and remote support for US & UK time zones.",
  },
  {
    title: "Fixed quotes, clear timelines",
    text: "You approve a scoped plan and price before work starts. No surprise invoices.",
  },
];

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-night text-cream">
        {/* Ambient glows */}
        <div
          aria-hidden
          className="animate-orb-drift pointer-events-none absolute -left-32 -top-32 size-[26rem] rounded-full bg-violet-600/35 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-float-y-slow pointer-events-none absolute -right-24 top-1/3 size-[22rem] rounded-full bg-teal-400/25 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 left-1/3 size-[20rem] rounded-full bg-amber-400/15 blur-3xl"
        />
        <div className="container-page relative pt-8 pb-16 sm:pt-16 lg:pb-24">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            {/* Image first on mobile, right side on desktop */}
            <div
              data-reveal
              className="relative order-1 mx-auto w-full max-w-lg lg:order-2 lg:max-w-none"
            >
              <div
                aria-hidden
                className="absolute -inset-6 rounded-[3rem] bg-gradient-to-tr from-violet-600/30 via-teal-400/20 to-amber-400/20 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-night-2 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/10">
                <Image
                  src="/images/hero-dashboard.jpg"
                  alt="Laptop and smartphone showing a modern analytics dashboard"
                  width={1184}
                  height={880}
                  priority
                  sizes="(max-width: 1024px) 90vw, 46vw"
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="animate-float-y absolute -left-2 top-5 rounded-2xl bg-white px-4 py-3 shadow-2xl ring-1 ring-ink/5 sm:-left-6">
                <p className="text-[11px] font-medium uppercase tracking-wider text-ink-soft">
                  Website speed
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-ink">
                  98<span className="text-sm font-normal text-ink-soft">/100</span>
                </p>
              </div>

              <div className="animate-float-y-slow absolute -right-2 bottom-10 rounded-2xl bg-mint px-4 py-3 shadow-2xl sm:-right-5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-night/60">
                  CCTV uptime
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-night">
                  24/7
                </p>
              </div>

              <div className="animate-float-y absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-2xl ring-1 ring-ink/5 sm:left-8">
                <span className="grid size-9 place-items-center rounded-full bg-amber text-night">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6l7-3Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 11.5l2 2 4-4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Managed &amp; monitored
                  </p>
                  <p className="text-[11px] text-ink-soft">
                    Backups · Security · Support
                  </p>
                </div>
              </div>
            </div>

            <div data-reveal className="order-2 lg:order-1">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/85 backdrop-blur">
                <span className="size-1.5 rounded-full bg-mint" />
                IT services · Tirupur, Tamil Nadu
              </span>
              <h1 className="mt-6 font-display text-[2.65rem] font-semibold leading-[1.02] tracking-[-0.03em] text-balance-tight sm:text-6xl lg:text-[4.3rem]">
                Websites, apps,
                <br />
                CCTV &amp; servers.
                <span className="mt-2 block bg-gradient-to-r from-mint via-teal-300 to-amber bg-clip-text text-transparent">
                  Built right the first time.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-cream/65 sm:text-lg sm:leading-8">
                {site.name} is a professional mobile and web development
                company in Tirupur — also your on-site partner for CCTV
                installation, server setup and server management. Serving
                Coimbatore, Vellakovil, Erode and Kangayam.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/contact" variant="light">
                  Get a free quote
                </ButtonLink>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-cream transition-transform hover:-translate-y-0.5 hover:bg-white/10"
                >
                  Explore services
                  <span aria-hidden>→</span>
                </Link>
              </div>

              <dl className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-6 border-t border-white/10 pt-8 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-display text-2xl font-semibold text-cream sm:text-3xl">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-xs leading-5 text-cream/50">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* City marquee */}
      <section className="overflow-hidden bg-night py-5 text-cream">
        <div className="animate-marquee flex w-max items-center gap-10 pr-10 text-xs font-semibold uppercase tracking-[0.2em] text-cream/70 sm:text-sm">
          {[...serviceAreas, ...serviceAreas].map((area, index) => (
            <span key={`${area.city}-${index}`} className="flex items-center gap-10">
              <span>{area.city}</span>
              <span aria-hidden className="text-mint">
                ✦
              </span>
            </span>
          ))}
          <span className="flex items-center gap-10 text-cream/40">
            <span>On-site across western Tamil Nadu</span>
            <span aria-hidden className="text-amber">
              ✦
            </span>
          </span>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-page py-20 sm:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Four services.
                <br className="hidden sm:block" /> One reliable partner.
              </>
            }
            intro="From the first pixel of a website to the server rack in your office, MS Infotech Solution covers the technology your business runs on."
          />
          <ButtonLink href="/services" variant="outline" className="shrink-0">
            All services
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((service, index) => (
            <Link
              key={service.slug}
              href={`/services#${service.slug}`}
              data-reveal
              className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 ${toneClasses[service.tone]}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p
                    className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      service.tone === "ink" ? "text-mint" : "text-ink/50"
                    }`}
                  >
                    0{index + 1} — {service.short}
                  </p>
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                </div>
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${
                    service.tone === "ink"
                      ? "bg-cream text-ink"
                      : "bg-white text-ink"
                  }`}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M7 17L17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              <p
                className={`mt-4 max-w-md text-sm leading-6 ${
                  service.tone === "ink" ? "text-cream/65" : "text-ink-soft"
                }`}
              >
                {service.description}
              </p>

              <div className="relative mt-6 overflow-hidden rounded-2xl">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  width={1184}
                  height={880}
                  sizes="(max-width: 640px) 90vw, 45vw"
                  className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] sm:h-52"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="container-page pb-20 sm:pb-24">
        <div className="grid gap-10 rounded-[2rem] bg-white p-7 ring-1 ring-ink/5 sm:rounded-[2.75rem] sm:p-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <SectionHeading
              eyebrow="Why MS Infotech"
              title="Technology that works on day one — and on day one thousand."
              intro="We keep the process simple: understand your business, design for your customers, build it properly, then maintain what we built."
            />
            <ButtonLink href="/about" className="mt-8">
              Meet the company
            </ButtonLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {promises.map((promise) => (
              <div
                key={promise.title}
                data-reveal
                className="rounded-2xl bg-cream p-5"
              >
                <span className="grid size-8 place-items-center rounded-full bg-ink text-cream">
                  <CheckIcon />
                </span>
                <h3 className="mt-4 font-semibold">{promise.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {promise.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="container-page pb-20 sm:pb-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Recent work"
            title="Projects we have shipped"
            intro="A snapshot of websites, apps, surveillance systems and servers delivered for local and international clients."
          />
          <ButtonLink href="/projects" variant="outline" className="shrink-0">
            View all projects
          </ButtonLink>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {projects.slice(0, 2).map((project) => (
            <Link
              key={project.title}
              href="/projects"
              data-reveal
              className="group overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ink/5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1184}
                  height={880}
                  sizes="(max-width: 640px) 90vw, 45vw"
                  className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] sm:h-72"
                />
              </div>
              <div className="p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {project.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Service areas */}
      <section className="container-page pb-20 sm:pb-24">
        <div className="grid gap-10 rounded-[2rem] bg-lav-soft p-7 sm:rounded-[2.75rem] sm:p-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <SectionHeading
              eyebrow="Where we work"
              title="Local to Tirupur. Available across Tamil Nadu and the world."
              intro="Our engineers reach you on-site in under an hour across Tirupur, Coimbatore, Vellakovil, Erode and Kangayam. Web, app and server projects are delivered remotely anywhere."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Book an on-site visit</ButtonLink>
              <a
                href={site.phoneHref}
                className="inline-flex items-center rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold hover:bg-white/60"
              >
                Call {site.phone}
              </a>
            </div>
          </div>

          <ul className="grid gap-3">
            {serviceAreas.map((area, index) => (
              <li
                key={area.city}
                data-reveal
                className="flex items-center justify-between gap-4 rounded-2xl bg-white/80 px-5 py-4 ring-1 ring-ink/5"
              >
                <div className="flex items-center gap-4">
                  <span className="font-display text-sm font-semibold text-ink/35">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="font-semibold">{area.city}</p>
                    <p className="text-xs text-ink-soft">{area.note}</p>
                  </div>
                </div>
                <span aria-hidden className="text-brand">
                  →
                </span>
              </li>
            ))}
            <li
              data-reveal
              className="flex items-center justify-between gap-4 rounded-2xl bg-ink px-5 py-4 text-cream"
            >
              <div className="flex items-center gap-4">
                <span className="font-display text-sm font-semibold text-cream/40">
                  06
                </span>
                <div>
                  <p className="font-semibold">United States &amp; United Kingdom</p>
                  <p className="text-xs text-cream/55">
                    Remote delivery &amp; support
                  </p>
                </div>
              </div>
              <span aria-hidden>🌐</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page pb-20 sm:pb-24">
        <SectionHeading
          eyebrow="Client feedback"
          title="Trusted by business owners"
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              data-reveal
              className="flex flex-col justify-between rounded-[1.5rem] bg-white p-6 ring-1 ring-ink/5"
            >
              <div>
                <div className="flex gap-0.5 text-amber">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span key={index} className="text-amber drop-shadow-[0_1px_2px_rgba(255,196,77,0.6)]">
                      <StarIcon />
                    </span>
                  ))}
                </div>
                <blockquote className="mt-4 text-sm leading-6 text-ink-soft">
                  “{item.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-mint font-semibold">
                  {item.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold">{item.name}</p>
                  <p className="text-xs text-ink-soft">{item.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-page pb-20 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, answered"
            intro="Still unsure about something? Message us on WhatsApp and we will reply personally."
          />
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-medium sm:text-lg">
                  {faq.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-transform duration-200 group-open:rotate-45">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M12 5v14M5 12h14"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 max-w-xl text-sm leading-7 text-ink-soft">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

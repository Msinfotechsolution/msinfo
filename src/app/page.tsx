import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ButtonLink,
  CTASection,
  CheckIcon,
  SectionHeading,
  StarIcon,
} from "@/components/ui";
import {
  faqs,
  projects,
  serviceAreas,
  services,
  site,
  testimonials,
  whyHighlights,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "IT Solutions, App & Web Development, CCTV & Servers in Erode & Tamil Nadu",
  description:
    "MS Infotech Solution is your complete IT partner for home and business: mobile apps, websites, desktop & laptop support, network & firewall setup, CCTV, servers and AMC plans across Erode, Tirupur, Coimbatore and all of Tamil Nadu.",
  alternates: { canonical: "/" },
};

const aboutFeatures = [
  {
    title: "Managed Tech Solution",
    text: "Servers, websites and CCTV monitored and maintained for you, every single day.",
  },
  {
    title: "IT Consulting Solution",
    text: "Honest advice on the right software, hardware and security for your budget.",
  },
];

const aboutPoints = [
  "One partner for apps, web, IT support, networking, CCTV & servers",
  "On-site engineers in Erode, Tirupur, Coimbatore, Vellakovil, Kangayam & across Tamil Nadu",
  "Affordable AMC plans, fixed quotes and quick response",
];

const whyFeatures = [
  {
    icon: "cpu",
    title: "Executing the Right Strategies with Precision",
    text: "Every project starts with a scoped plan, fixed quote and milestone timeline — no surprises later.",
  },
  {
    icon: "shield",
    title: "Smooth Solutions for Your Tech Troubles",
    text: "CCTV repairs, server issues or a slow website — one WhatsApp message and we are on it.",
  },
];

function PhoneMini() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 3.5h2l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4 1.5v2c0 1.1-.9 2-2 2A16.5 16.5 0 0 1 4.5 5.5c0-1.1.9-2 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TrophyIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M7 6H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 6h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ServiceBadge({ slug }: { slug: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (slug === "mobile-app-development") {
    return (
      <svg {...common}>
        <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
        <path d="M11 18.5h2" />
      </svg>
    );
  }
  if (slug === "website-development") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5s1.2-6.2 3.6-8.5Z" />
      </svg>
    );
  }
  if (slug === "cctv-installation-repair") {
    return (
      <svg {...common}>
        <path d="M3 8.5 14 5v9L3 10.5v-2Z" />
        <path d="M14 9.5 20 6v12l-6-3.5" />
      </svg>
    );
  }
  if (slug === "desktop-laptop-printer-support") {
    return (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path d="M8 20h8M12 16v4" />
      </svg>
    );
  }
  if (slug === "network-wifi-firewall") {
    return (
      <svg {...common}>
        <path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" />
      </svg>
    );
  }
  if (slug === "antivirus-backup-security") {
    return (
      <svg {...common}>
        <path d="m12 3 7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6l7-3Z" />
        <path d="m9.5 12 2 2 3.5-4" />
      </svg>
    );
  }
  if (slug === "annual-maintenance-contract") {
    return (
      <svg {...common}>
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.7-3.7a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.7 3.7Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3.5" y="4" width="17" height="6.5" rx="1.5" />
      <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5" />
      <path d="M7 7.2h.01M7 16.7h.01" />
    </svg>
  );
}

function WhyIcon({ icon }: { icon: string }) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  return icon === "cpu" ? (
    <svg {...common}>
      <rect x="6" y="6" width="12" height="12" rx="1.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
    </svg>
  ) : (
    <svg {...common}>
      <path d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6l7-3Z" />
      <path d="M9 11.8l2.2 2.2L15.5 9.5" />
    </svg>
  );
}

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

      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden bg-night text-cream">
        {/* Layer 1: photo background + gradients */}
        <div aria-hidden className="absolute inset-0">
          <Image
            src="/images/hero-team.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-night via-night/85 to-night/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/60" />
        </div>

        {/* Layer 2: glow orbs, grid pattern, rings, diagonal accent */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="animate-orb-drift absolute -left-24 -top-24 size-80 rounded-full bg-brand/35 blur-3xl" />
          <div className="animate-float-y-slow absolute right-[8%] top-16 size-64 rounded-full bg-amber/20 blur-3xl" />
          <div className="absolute -bottom-24 right-1/3 size-72 rounded-full bg-brand/20 blur-3xl" />
          <div className="absolute inset-y-0 right-[22%] hidden w-px bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />
          <div className="absolute inset-y-0 right-[26%] hidden w-px bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />
          <div className="absolute -right-8 top-1/3 hidden size-[420px] rounded-full border border-white/10 lg:block" />
          <div className="absolute -right-16 top-1/3 hidden size-[420px] translate-y-10 rounded-full border border-dashed border-amber/25 lg:block" />
          <div className="absolute -left-10 bottom-24 hidden size-24 rotate-12 border-2 border-amber/40 lg:block" />
          <div className="absolute right-[5%] top-10 hidden -skew-x-12 bg-brand px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-white lg:block">
            Est. {site.foundingYear}
          </div>
          <div className="absolute right-6 top-24 hidden gap-1.5 lg:grid" aria-hidden>
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="size-1.5 rounded-full bg-white/25" />
            ))}
          </div>
        </div>

        <div className="container-page relative pb-28 pt-12 sm:pt-20 lg:pb-36 lg:pt-24">
          <div data-reveal className="max-w-2xl">
            <p className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.24em] text-amber backdrop-blur sm:text-xs">
              <span aria-hidden className="text-brand">––</span> IT Solutions · App Development · Tamil Nadu
            </p>
            <h1 className="mt-6 font-display text-[2.6rem] font-extrabold uppercase leading-[1.05] tracking-tight text-balance-tight sm:text-6xl lg:text-[4.4rem]">
              Your Complete
              <br />
              IT Partner <span className="bg-gradient-to-r from-brand to-amber bg-clip-text text-transparent">&amp; App Studio</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-cream/70 sm:text-lg sm:leading-8">
              {site.name} delivers mobile apps, websites &amp; custom software,
              desktop &amp; network support, firewalls, CCTV, servers and AMC
              plans for home &amp; business across Tamil Nadu (All Areas).
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/services" variant="light" className="px-7 shadow-[0_14px_30px_-10px_rgba(255,106,0,0.65)]">
                Discover More
              </ButtonLink>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 border border-cream/40 bg-night/30 px-7 py-3.5 text-sm font-semibold uppercase tracking-wide text-cream backdrop-blur transition-transform hover:-translate-y-0.5 hover:bg-white/10"
              >
                Take Service
              </Link>
            </div>

            {/* Trust row */}
            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-cream/60 sm:text-sm">
              <span className="flex items-center gap-1.5">
                <span className="flex text-amber" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon key={i} />
                  ))}
                </span>
                Rated by local businesses
              </span>
              <span aria-hidden className="hidden size-1 rounded-full bg-brand sm:block" />
              <span>Response within 1 working day</span>
              <span aria-hidden className="hidden size-1 rounded-full bg-brand sm:block" />
              <span>Free consultation</span>
            </div>
          </div>

          {/* Layer 3: floating glass cards on the right (desktop) */}
          <div aria-hidden className="pointer-events-none absolute right-6 top-24 hidden xl:block">
            <div className="animate-float-y w-60 border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
              <p className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-cream/60">
                Server monitoring <span className="flex items-center gap-1 text-mint"><span className="size-1.5 animate-pulse rounded-full bg-mint" />Live</span>
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold text-cream">24/7 <span className="text-sm font-semibold text-amber">online</span></p>
              <div className="mt-3 flex items-end gap-1">
                {[35, 55, 40, 70, 52, 80, 64, 92].map((bar, i) => (
                  <span key={i} style={{ height: `${bar * 0.32}px` }} className={`w-4 ${i % 3 === 0 ? "bg-amber" : "bg-brand/80"}`} />
                ))}
              </div>
            </div>
          </div>
          <div aria-hidden className="pointer-events-none absolute bottom-40 right-16 hidden xl:block">
            <div className="animate-float-y-slow flex w-64 items-center gap-3 border border-white/15 bg-night/70 p-4 shadow-2xl backdrop-blur-md">
              <span className="grid size-11 shrink-0 place-items-center bg-amber text-black">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="m12 3 7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6l7-3Z" />
                  <path d="M9 11.8l2.2 2.2L15.5 9.5" />
                </svg>
              </span>
              <span>
                <span className="block font-display text-sm font-bold text-cream">Secure &amp; Managed</span>
                <span className="block text-xs text-cream/60">Backups · CCTV · Support</span>
              </span>
            </div>
          </div>

          {/* Orange stat boxes overlapping the hero bottom edge */}
          <div
            data-reveal
            className="absolute inset-x-5 bottom-0 grid translate-y-1/2 grid-cols-2 gap-0 sm:left-auto sm:right-auto sm:mx-auto sm:max-w-md lg:max-w-lg"
            style={{ marginInline: "auto" }}
          >
            <div className="bg-brand px-5 py-5 text-black sm:px-7">
              <p className="font-display text-2xl font-extrabold sm:text-4xl">250+</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-black/70 sm:text-xs">
                Projects Delivered
              </p>
            </div>
            <div className="bg-amber px-5 py-5 text-black sm:px-7">
              <p className="font-display text-2xl font-extrabold sm:text-4xl">100%</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-black/70 sm:text-xs">
                Client Satisfaction
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section className="overflow-hidden bg-cream pb-20 pt-28 sm:pt-32">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div data-reveal className="relative mx-auto w-full max-w-xl">
            <div
              aria-hidden
              className="absolute -bottom-5 -left-5 size-44 bg-amber sm:size-56"
            />
            <div className="relative overflow-hidden shadow-2xl">
              <Image
                src="/images/team-work.jpg"
                alt="MS Infotech team working together around laptops and monitors in the office"
                width={1184}
                height={880}
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -right-2 top-6 bg-ink px-4 py-3 text-cream shadow-xl sm:-right-5">
              <p className="font-display text-lg font-bold text-amber">10+ Years</p>
              <p className="text-[11px] uppercase tracking-wider text-cream/60">
                Of Experience
              </p>
            </div>
          </div>

          <div data-reveal>
            <SectionHeading
              eyebrow="About Us"
              title="Provide the Best Easy Solution for Your IT Problem"
              intro="From the first pixel of a website to the camera on your factory wall, MS Infotech Solution handles the complete technology stack of your business — designed, built, installed and maintained by one accountable team."
            />

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {aboutFeatures.map((feature) => (
                <div key={feature.title} className="flex gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-amber">
                    <CheckIcon />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold">{feature.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-ink-soft">{feature.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <ul className="mt-7 space-y-2.5">
              {aboutPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-ink-soft">
                  <span className="mt-0.5 text-brand">
                    <CheckIcon />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-4 border-t border-ink/10 pt-7 sm:flex-row sm:items-center">
              <a href={site.phoneHref} className="flex items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center bg-brand text-white">
                  <PhoneMini />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-wider text-ink-soft">
                    Call us anytime
                  </span>
                  <span className="block font-display text-base font-bold">{site.phone}</span>
                </span>
              </a>
              <div className="flex items-center gap-3 sm:ml-2">
                <span className="grid size-12 shrink-0 place-items-center bg-amber text-black">
                  <TrophyIcon />
                </span>
                <span className="font-display text-sm font-bold leading-5">
                  Trusted IT Partner
                  <span className="block text-xs font-medium text-ink-soft">
                    Since {site.foundingYear}
                  </span>
                </span>
              </div>
              <ButtonLink href="/about" className="sm:ml-auto">
                Discover More
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES ---------- */}
      <section id="services" className="bg-night py-20 text-cream sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Services"
            title="Services We're Providing to Our Customers"
            align="center"
            dark
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services#${service.slug}`}
                data-reveal
                className="group relative flex flex-col bg-night-2 ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    width={1184}
                    height={880}
                    sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 22vw"
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>
                <span className="absolute left-1/2 top-44 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-amber text-black shadow-lg ring-4 ring-night-2">
                  <ServiceBadge slug={service.slug} />
                </span>
                <div className="flex flex-1 flex-col px-6 pb-14 pt-11 text-center">
                  <h3 className="font-display text-lg font-bold uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-cream/60">
                    {service.short}
                  </p>
                </div>
                <span
                  aria-hidden
                  className="absolute bottom-0 right-0 grid size-10 place-items-center bg-brand text-xl font-light text-white transition-colors group-hover:bg-amber group-hover:text-black"
                >
                  +
                </span>
              </Link>
            ))}
          </div>

          <p data-reveal className="mt-10 text-center">
            <ButtonLink href="/services" variant="light">
              All Services
            </ButtonLink>
          </p>
        </div>
      </section>

      {/* ---------- WHY CHOOSE US ---------- */}
      <section className="relative overflow-hidden bg-night">
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 hidden w-[57%] bg-cream lg:block"
        />
        <div className="container-page relative grid lg:grid-cols-2">
          <div data-reveal className="bg-cream py-16 pr-0 sm:py-20 lg:py-24 lg:pr-14">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Why You Should Choose Our Technology Company?"
              intro="One accountable team for your website, app, cameras and servers — so nothing falls between vendors when something goes wrong."
            />

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {whyHighlights.map((item) => (
                <div
                  key={item.title}
                  className="border border-ink/10 bg-white px-4 py-3.5"
                >
                  <p className="font-display text-sm font-bold text-ink">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-ink-soft">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              {whyFeatures.map((feature) => (
                <Link
                  key={feature.title}
                  href="/contact"
                  className="group flex items-center gap-4 border border-ink/10 bg-white p-4 transition-colors hover:border-brand/40 sm:p-5"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-white">
                    <WhyIcon icon={feature.icon} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-sm font-bold leading-5 sm:text-base">
                      {feature.title}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-ink-soft">
                      {feature.text}
                    </span>
                  </span>
                  <span
                    aria-hidden
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-brand text-brand transition-all group-hover:bg-brand group-hover:text-white"
                  >
                    →
                  </span>
                </Link>
              ))}
            </div>

            <ButtonLink href="/contact" className="mt-9">
              Get In Touch
            </ButtonLink>
          </div>

          <div className="relative min-h-72 lg:min-h-full">
            <div
              aria-hidden
              className="absolute inset-y-0 left-0 z-10 hidden w-9 -skew-x-12 bg-brand lg:block"
              style={{ transformOrigin: "center" }}
            />
            <Image
              src="/images/why-us-team.jpg"
              alt="MS Infotech team members reviewing work together on a laptop"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ---------- TESTIMONIALS ---------- */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Testimonial"
            title="What Customers Are Saying?"
            align="center"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure
                key={item.name}
                data-reveal
                className="relative flex flex-col justify-between border border-ink/10 bg-white p-7 shadow-[0_18px_40px_-24px_rgba(20,19,17,0.35)]"
              >
                <div>
                  <div className="flex gap-0.5 text-amber">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <StarIcon key={index} />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm leading-6 text-ink-soft">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-7 flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-full bg-amber font-display text-sm font-bold text-black">
                    {item.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-display text-sm font-bold">{item.name}</span>
                    <span className="block text-xs text-ink-soft">{item.role}</span>
                  </span>
                </figcaption>
                <span
                  aria-hidden
                  className="absolute bottom-5 right-6 font-display text-4xl font-bold leading-none text-brand/25"
                >
                  ”
                </span>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PROJECTS ---------- */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Latest Project"
            title="Our Recently Completed Latest Projects"
            align="center"
          />
          <div className="relative mt-14">
            <div
              aria-hidden
              className="absolute -left-3 -top-3 hidden size-40 bg-amber sm:block lg:-left-5 lg:-top-5"
            />
            <div className="relative grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {projects.map((project) => (
                <Link
                  key={project.title}
                  href="/projects"
                  data-reveal
                  className="group overflow-hidden border border-ink/10 bg-cream transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className="overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={1184}
                      height={880}
                      sizes="(max-width: 640px) 90vw, (max-width: 1280px) 45vw, 22vw"
                      className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand">
                      {project.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-ink-soft">{project.summary}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          <p data-reveal className="mt-10 text-center">
            <ButtonLink href="/projects" variant="outline">
              View All Projects
            </ButtonLink>
          </p>
        </div>
      </section>

      {/* ---------- SERVICE AREAS ---------- */}
      <section className="bg-cream py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <SectionHeading
              eyebrow="Where We Work"
              title="Based in Erode. On-site across Tamil Nadu."
              intro="From our office in Thandampalayam, Sivagiri (Via), Erode, our engineers serve homes and businesses across Erode, Tirupur, Coimbatore, Vellakovil, Kangayam and all areas of Tamil Nadu. Web, app and server projects are delivered remotely anywhere."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Book an On-Site Visit</ButtonLink>
              <a
                href={site.phoneHref}
                className="inline-flex items-center border border-ink/25 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors hover:bg-ink/5"
              >
                Call {site.phone}
              </a>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center border border-ink/25 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors hover:bg-ink/5"
              >
                Office Location
              </a>
            </div>
          </div>

          <ul className="grid gap-3">
            {serviceAreas.map((area, index) => (
              <li
                key={area.city}
                data-reveal
                className="flex items-center justify-between gap-4 border border-ink/10 bg-white px-5 py-4"
              >
                <div className="flex items-center gap-4">
                  <span className="font-display text-sm font-bold text-brand">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="font-display font-bold">{area.city}</p>
                    <p className="text-xs text-ink-soft">{area.note}</p>
                  </div>
                </div>
                <span aria-hidden className="text-brand">
                  →
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, Answered"
            intro="Still unsure about something? Message us on WhatsApp and we will reply personally."
          />
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold sm:text-lg">
                  {faq.q}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-brand text-brand transition-transform duration-200 group-open:rotate-45">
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
                <p className="mt-3 max-w-xl text-sm leading-7 text-ink-soft">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

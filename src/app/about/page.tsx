import type { Metadata } from "next";
import Image from "next/image";
import { ButtonLink, CTASection, Eyebrow, SectionHeading } from "@/components/ui";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { serviceAreas, site, stats } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us — IT Company in Erode & Tamil Nadu",
  description:
    "MS Infotech Solution is an Erode-based IT company in Thandampalayam, Sivagiri offering mobile app & web development, IT support, networking, CCTV, servers and AMC across Tamil Nadu (All Areas) and for clients in the US & UK.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Plain language",
    text: "No jargon, no upsells. We explain the options, the costs and the trade-offs in words that make sense.",
  },
  {
    title: "Craft over shortcuts",
    text: "Clean code, tidy cabling, documented servers. Work that holds up long after the invoice is paid.",
  },
  {
    title: "Answer the phone",
    text: "Support is part of the service. When something breaks, you reach a real engineer — not a ticket queue.",
  },
  {
    title: "Long-term partners",
    text: "Most of our clients stay for years. We grow with your business instead of disappearing after launch.",
  },
];

const timeline = [
  {
    year: "2016",
    title: "Started IT & web solutions",
    text: "Began as a hands-on web and IT support studio helping local businesses in Erode and Tirupur get online and stay connected.",
  },
  {
    year: "2019",
    title: "CCTV & on-site services",
    text: "Expanded into surveillance installation and repair, with engineers serving Coimbatore and Erode.",
  },
  {
    year: "2022",
    title: "Mobile apps & servers",
    text: "Added app development and managed server services, supporting clients with cloud migrations.",
  },
  {
    year: "Today",
    title: "Local roots, global clients",
    text: "Serving businesses across western Tamil Nadu and delivering remote projects for clients in the US & UK.",
  },
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd("About Us", "/about")),
        }}
      />
      <section className="container-page pt-12 pb-16 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <Eyebrow>About MS Infotech Solution</Eyebrow>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
              A technology partner that picks up the phone.
            </h1>
            <p className="mt-6 text-lg leading-8 text-ink-soft">
              We are a hands-on IT company based in Thandampalayam, Sivagiri (Via), Erode, working with homes, shops,
              factories, schools and growing companies since {site.foundingYear}.
              Our work sits at the practical end of technology: websites and
              mobile apps people love to use, reliable desktops, networks and
              firewalls, cameras that keep recording, and servers that stay online.
            </p>
            <p className="mt-4 leading-7 text-ink-soft">
              Whether you need a new website, CCTV for your premises, or someone
              dependable to look after your servers, you deal directly with the
              people doing the work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Talk to us</ButtonLink>
              <ButtonLink href="/projects" variant="outline">
                See our work
              </ButtonLink>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-45px_rgba(11,13,18,0.5)]">
              <Image
                src="/images/team.jpg"
                alt="The MS Infotech Solution team working together in the office"
                width={1184}
                height={880}
                sizes="(max-width: 1024px) 90vw, 46vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-6 rounded-2xl bg-mint px-5 py-4 shadow-xl">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink/60">
                Serving since
              </p>
              <p className="font-display text-2xl font-semibold">
                {site.foundingYear}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/8 bg-cream-2/70">
        <dl className="container-page grid grid-cols-2 gap-8 py-10 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="font-display text-3xl font-semibold sm:text-4xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-ink-soft">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-page py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="How we work"
            title="Values we actually practise"
            intro="Small team, high standards. These are the rules we hold ourselves to on every project."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => (
              <div
                key={value.title}
                data-reveal
                className="rounded-2xl bg-white p-6 ring-1 ring-ink/5"
              >
                <span className="font-display text-sm font-semibold text-ink/30">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-soft">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-20 sm:pb-24">
        <SectionHeading
          eyebrow="Our journey"
          title="Growing with our clients"
          align="center"
        />
        <ol className="mx-auto mt-12 max-w-3xl">
          {timeline.map((item) => (
            <li
              key={item.year}
              data-reveal
              className="relative flex gap-6 pb-10 last:pb-0 sm:gap-10"
            >
              <div className="flex flex-col items-center">
                <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-semibold text-cream">
                  {item.year}
                </span>
                <span
                  aria-hidden
                  className="mt-2 w-px flex-1 bg-ink/10 last:hidden"
                />
              </div>
              <div className="pb-2">
                <h3 className="font-display text-lg font-semibold sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-ink-soft sm:text-base">
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="container-page pb-20 sm:pb-24">
        <div className="rounded-[2rem] bg-lav-soft p-7 sm:rounded-[2.75rem] sm:p-12">
          <SectionHeading
            eyebrow="Coverage"
            title="Close to home, comfortable with distance"
            intro="Head office in Thandampalayam, Sivagiri (Via), Erode. On-site engineers across Tamil Nadu (All Areas). Remote delivery for clients in the US and UK."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            {serviceAreas.map((area) => (
              <span
                key={area.city}
                className="rounded-full bg-white/80 px-4 py-2 text-sm font-medium ring-1 ring-ink/5"
              >
                {area.city}
              </span>
            ))}
            <span className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-cream">
              United States
            </span>
            <span className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-cream">
              United Kingdom
            </span>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}

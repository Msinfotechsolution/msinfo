import type { Metadata } from "next";
import Image from "next/image";
import { CTASection, Eyebrow, ButtonLink } from "@/components/ui";
import { breadcrumbJsonLd } from "@/lib/json-ld";
import { projects, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects — Websites, Apps, ERP Dashboards & Online-Offline Sync",
  description:
    "Real projects by MS Infotech Solution: lab testing portals, matrimony platforms, ERP support with dashboards, mobile apps and online/offline sync systems for clients in Tamil Nadu, the US and the UK.",
  alternates: { canonical: "/projects" },
};

const categoryTone: Record<string, string> = {
  "Web Application": "bg-mint text-ink",
  "Mobile App": "bg-lav text-ink",
  "ERP & Dashboard": "bg-amber text-ink",
  "Server Management": "bg-ink text-cream",
};

export default function ProjectsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd("Projects", "/projects")),
        }}
      />
      <section className="container-page pt-12 pb-14 sm:pt-16">
        <div className="max-w-3xl">
          <Eyebrow>Our work</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Real projects, built for real businesses.
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink-soft">
            Live platforms, mobile apps, ERP support and dashboards that solve
            real business problems — including online/offline sync systems for
            teams that work without constant internet. A selection of what we
            have designed, built and installed for clients in Tamil Nadu and
            overseas.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {[
              "Mobile Apps",
              "ERP Support",
              "Real Problem Dashboards",
              "Online-Offline Sync",
              "Web Platforms",
            ].map((item) => (
              <li
                key={item}
                className="rounded-full bg-cream-2 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page pb-20 sm:pb-24">
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              data-reveal
              className="group flex flex-col overflow-hidden rounded-[1.75rem] bg-white ring-1 ring-ink/5"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1184}
                  height={880}
                  sizes="(max-width: 640px) 90vw, 45vw"
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-[1.04] sm:h-72"
                />
                <span
                  className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                    categoryTone[project.category] ?? "bg-white text-ink"
                  }`}
                >
                  {project.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="font-display text-xl font-semibold">
                  {project.title}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-6 text-ink-soft">
                  {project.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-cream-2 px-3 py-1 text-xs text-ink-soft"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container-page pb-20 sm:pb-24">
        <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-mint-soft p-7 sm:flex-row sm:items-center sm:justify-between sm:rounded-[2.75rem] sm:p-12">
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Your project could be next.
            </h2>
            <p className="mt-2 max-w-xl text-ink-soft">
              Tell us the problem you need solved and we will suggest the
              simplest, most reliable way to build it — for {site.name} clients
              anywhere in {site.address.region} or overseas.
            </p>
          </div>
          <ButtonLink href="/contact">Start a project</ButtonLink>
        </div>
      </section>

      <CTASection />
    </>
  );
}

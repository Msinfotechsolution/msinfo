import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

export function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] ${
        dark ? "text-amber" : "text-brand"
      }`}
    >
      <span aria-hidden>––</span>
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      {eyebrow ? <Eyebrow dark={dark}>{eyebrow}</Eyebrow> : null}
      <h2
        className={`mt-3.5 font-display text-3xl font-bold uppercase leading-[1.15] tracking-tight text-balance-tight sm:text-4xl md:text-[2.6rem] ${
          dark ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-4 text-base leading-7 sm:text-lg sm:leading-8 ${
            dark ? "text-cream/60" : "text-ink-soft"
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "light";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-transform hover:-translate-y-0.5";
  const variants = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    outline: "border border-ink/25 text-ink hover:bg-ink/5",
    light: "bg-brand text-white hover:bg-brand-dark",
  } as const;

  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <ArrowIcon />
    </Link>
  );
}

export function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className={className}
    >
      <path
        d="M5 12.5l4.2 4.2L19 7"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="m12 2.5 2.9 6.1 6.6.9-4.8 4.6 1.2 6.6-5.9-3.2-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9L12 2.5Z" />
    </svg>
  );
}

export function CTASection() {
  return (
    <section className="container-page pb-20 sm:pb-24">
      <div
        data-reveal
        className="relative overflow-hidden bg-night px-6 py-14 text-cream sm:px-12 sm:py-16 lg:px-16"
      >
        <div
          aria-hidden
          className="animate-orb-drift pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-brand/30 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/3 size-72 rounded-full bg-amber/20 blur-3xl"
        />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber">
              Free consultation
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold uppercase leading-[1.15] tracking-tight text-balance-tight sm:text-4xl">
              Let&apos;s build something your business can rely on.
            </h2>
            <p className="mt-4 text-cream/65">
              Tell us what you need — a website, an app, CCTV for your premises,
              or a server that just works. We&apos;ll reply with a clear plan and
              a fixed quote.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="light">
              Get a free quote
            </ButtonLink>
            <a
              href={`https://wa.me/${site.whatsapp}`}
              className="inline-flex items-center justify-center gap-2 border border-cream/30 px-6 py-3.5 text-sm font-semibold uppercase tracking-wide text-cream transition-colors hover:bg-cream/10"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

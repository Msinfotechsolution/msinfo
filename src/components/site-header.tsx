"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Lock body scroll while the drawer is open, and close it with Escape.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Close the drawer when the viewport grows to desktop size.
  useEffect(() => {
    if (!open) return;
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const close = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 text-cream">
        {/* Top utility bar */}
        <div className="hidden bg-night text-[11px] text-cream/70 sm:block">
          <div className="container-page flex h-8 items-center justify-between gap-4">
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-amber">
              {site.email}
            </a>
            <div className="flex items-center gap-5">
              <span className="hidden md:inline">Tirupur · Tamil Nadu</span>
              <a href={site.phoneHref} className="inline-flex items-center gap-1.5 font-medium text-cream transition-colors hover:text-amber">
                <PhoneIcon />
                {site.phone}
              </a>
            </div>
          </div>
        </div>
        <div className="border-b border-white/10 bg-ink/95 backdrop-blur-md">
        <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px]">
          <Link
            href="/"
            onClick={close}
            className="flex min-w-0 items-center gap-2.5"
            aria-label={site.name}
          >
            <span className="grid size-9 shrink-0 place-items-center bg-brand text-sm font-extrabold tracking-tight text-black sm:size-10">
              MS
            </span>
            <span className="font-display text-[15px] font-bold uppercase leading-tight tracking-wide sm:text-base">
              MS Infotech
              <span className="block text-[10px] font-semibold tracking-[0.28em] text-amber">
                Solution
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b-2 pb-1 text-[13px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  isActive(item.href)
                    ? "border-amber text-amber"
                    : "border-transparent text-cream/80 hover:text-cream"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/contact"
              className="hidden bg-brand px-5 py-2.5 text-[13px] font-semibold uppercase tracking-wide text-white transition-transform hover:-translate-y-0.5 hover:bg-brand-dark md:inline-flex"
            >
              Take Solution
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              className="grid size-10 place-items-center border border-white/25 bg-white/5 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
        </div>
      </header>

      {/*
        The drawer is rendered OUTSIDE the sticky header on purpose: the
        header's backdrop-blur creates a containing block for fixed
        descendants, which would position the drawer relative to the
        header box instead of the viewport and break it on mobile.
      */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="animate-scrim-in absolute inset-0 cursor-default bg-black/70 backdrop-blur-[2px]"
          />
          <div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="animate-drawer-in absolute inset-y-0 right-0 flex w-[86vw] max-w-sm flex-col overflow-y-auto bg-night text-cream shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
              <span className="flex items-center gap-2.5">
                <span className="grid size-9 place-items-center bg-brand text-sm font-extrabold text-black">
                  MS
                </span>
                <span className="font-display text-[15px] font-bold uppercase leading-tight tracking-wide">
                  MS Infotech
                  <span className="block text-[10px] font-semibold tracking-[0.28em] text-amber">
                    Solution
                  </span>
                </span>
              </span>
              <button
                type="button"
                autoFocus
                onClick={close}
                aria-label="Close menu"
                className="grid size-10 shrink-0 place-items-center border border-white/20 bg-white/5"
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col gap-1 px-5 py-5">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center justify-between border-l-2 px-4 py-3.5 font-display text-lg uppercase transition-colors ${
                    isActive(item.href)
                      ? "border-amber bg-white/5 text-amber"
                      : "border-transparent text-cream hover:bg-white/5"
                  }`}
                >
                  {item.label}
                  <ChevronRight />
                </Link>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3 border-t border-white/10 px-5 py-6">
              <Link
                href="/contact"
                onClick={close}
                className="bg-brand px-6 py-3.5 text-center font-semibold uppercase tracking-wide text-white hover:bg-brand-dark"
              >
                Get a free quote
              </Link>
              <a
                href={site.phoneHref}
                className="flex items-center justify-center gap-2 border border-white/20 bg-white/5 px-6 py-3.5 font-medium"
              >
                <PhoneIcon />
                {site.phone}
              </a>
              <p className="pt-2 text-center text-sm leading-6 text-cream/55">
                Serving Tirupur, Coimbatore, Vellakovil, Erode and Kangayam.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="m9 5 7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 3.5h2l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 4 1.5v2c0 1.1-.9 2-2 2A16.5 16.5 0 0 1 4.5 5.5c0-1.1.9-2 2-2Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}

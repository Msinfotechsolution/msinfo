import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { serviceAreas, site } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Web, App, CCTV & Server Solutions`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "MS Infotech Solution",
    "website development Tirupur",
    "mobile app development Coimbatore",
    "CCTV installation Tirupur",
    "CCTV repair Erode",
    "server setup Coimbatore",
    "server management Tamil Nadu",
    "IT company Vellakovil",
    "web design Kangayam",
    "software company Tirupur",
    "IT services US UK",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Web, App, CCTV & Server Solutions`,
    description: site.shortDescription,
    images: [
      {
        url: "/images/og-cover.jpg",
        width: 1392,
        height: 752,
        alt: `${site.name} — IT services`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Web, App, CCTV & Server Solutions`,
    description: site.shortDescription,
    images: ["/images/og-cover.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phone,
  image: `${site.url}/images/og-cover.jpg`,
  logo: `${site.url}/images/og-cover.jpg`,
  foundingDate: String(site.foundingYear),
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: [
    ...serviceAreas.map((area) => ({ "@type": "City", name: area.city })),
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:30",
    closes: "19:00",
  },
  sameAs: Object.values(site.socials),
  knowsAbout: [
    "Website Development",
    "Mobile App Development",
    "CCTV Installation",
    "CCTV Repair",
    "Server Setup",
    "Server Management",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  publisher: { "@id": `${site.url}/#business` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${sora.variable} h-full antialiased`}
    >
      {/* Browser extensions (e.g. ColorZilla's `cz-shortcut-listen`) mutate body
          attributes before hydration, so ignore attribute mismatches there. */}
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-cream font-sans text-ink"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <ScrollReveal />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

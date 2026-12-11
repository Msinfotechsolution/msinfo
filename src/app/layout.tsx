import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import Script from "next/script";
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
    default: `${site.name} | IT Solutions, App & Web Development, CCTV & Servers`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "MS Infotech Solution",
    "MS Infotech Erode",
    "IT support Erode",
    "IT support Tirupur",
    "IT support Coimbatore",
    "mobile app development Tamil Nadu",
    "Flutter React Native app development",
    "website development Erode Tirupur Coimbatore",
    "software company Erode",
    "desktop laptop repair Erode",
    "network Wi-Fi firewall setup",
    "Microsoft 365 Windows support",
    "AMC IT maintenance Tamil Nadu",
    "CCTV installation Erode Tirupur Coimbatore",
    "server setup Coimbatore",
    "antivirus endpoint security backup",
    "ERP support Tamil Nadu",
    "online offline sync software India",
    "IT services UK",
    "web development United Kingdom",
    "Kangeyam Kangayam Vellakovil IT services",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: site.name,
  },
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

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f2" },
    { media: "(prefers-color-scheme: dark)", color: "#171614" },
  ],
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
    { "@type": "State", name: "Tamil Nadu" },
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "United Kingdom" },
  ],
  hasMap: site.mapsUrl,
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
    "Mobile App Development (Android, iOS, Flutter, React Native)",
    "Website Development & Custom Software",
    "Desktop, Laptop & Printer Support",
    "Network, Wi-Fi & Firewall Setup",
    "Server Installation & Maintenance",
    "Microsoft 365 & Windows Support",
    "Antivirus, Endpoint Security & Backup",
    "Annual Maintenance Contract (AMC)",
    "CCTV Installation & Repair",
    "UI/UX Design & API Backend Services",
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
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0LKX5MRB01"
          strategy="afterInteractive"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-0LKX5MRB01');`,
          }}
        />
        <ScrollReveal />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

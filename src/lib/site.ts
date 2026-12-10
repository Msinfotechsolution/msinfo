export const site = {
  name: "MS Infotech Solution",
  legalName: "MS Infotech Solution",
  tagline: "Mobile apps, websites, CCTV and server solutions",
  description:
    "MS Infotech Solution is a professional IT company delivering mobile app and website development, CCTV installation and repair, server setup and server management for businesses in Tirupur, Coimbatore, Vellakovil, Erode, Kangayam and across the US & UK.",
  shortDescription:
    "Website & mobile app development, CCTV installation, server setup and management — serving Tirupur, Coimbatore, Vellakovil, Erode, Kangayam, and clients in the US & UK.",
  url: "https://www.msinfotechsolution.com",
  email: "hello@msinfotechsolution.com",
  phone: "+91 63791 38533",
  phoneHref: "tel:+916379138533",
  whatsapp: "916379138533",
  address: {
    street: "16/20 Perichipalayam, Thandampalayam (PO)",
    city: "Erode",
    region: "Tamil Nadu",
    postalCode: "638109",
    country: "IN",
  },
  mapsUrl: "https://maps.app.goo.gl/ykSSnL1wN7XvrHmG6",
  hours: "Mon–Sat, 9:30 AM – 7:00 PM IST",
  foundingYear: 2016,
  socials: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
  },
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  image: string;
  imageAlt: string;
  features: string[];
  tone: "mint" | "lav" | "amber" | "ink";
};

export const services: Service[] = [
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    short: "Android & iOS apps built to convert",
    description:
      "Custom mobile apps for Android and iOS, from first concept to Play Store and App Store launch. Built with Flutter and React Native so one codebase gives you a fast, polished app on both platforms.",
    image: "/images/mobile-app.jpg",
    imageAlt: "Two smartphones showing a modern mobile app interface",
    features: [
      "Android & iOS from one codebase",
      "Clean, intuitive UI/UX design",
      "Play Store & App Store deployment",
      "Maintenance and version updates",
    ],
    tone: "lav",
  },
  {
    slug: "website-development",
    title: "Website Development",
    short: "Fast, mobile-first business websites",
    description:
      "Responsive business websites and e-commerce stores engineered for speed, security and Google search. Every site is mobile-first, SEO-ready and easy for your team to update.",
    image: "/images/web-design.jpg",
    imageAlt: "Laptop and phone showing a responsive website design",
    features: [
      "Mobile-first responsive design",
      "SEO-optimised structure and speed",
      "E-commerce and payment integration",
      "Domain, hosting and SSL setup",
    ],
    tone: "amber",
  },
  {
    slug: "cctv-installation-repair",
    title: "CCTV Installation & Repair",
    short: "Watch your business, day and night",
    description:
      "CCTV camera installation and repair for shops, factories, schools and homes. HD IP cameras, remote mobile viewing, DVR/NVR configuration and quick on-site service across western Tamil Nadu.",
    image: "/images/cctv.jpg",
    imageAlt: "Modern security camera installed on a building wall",
    features: [
      "HD & IP camera installation",
      "DVR / NVR setup and storage",
      "Mobile and remote viewing",
      "Repair, upgrades and AMC",
    ],
    tone: "mint",
  },
  {
    slug: "server-setup-management",
    title: "Server Setup & Management",
    short: "Reliable infrastructure that stays up",
    description:
      "Server setup, migration and day-to-day management for growing businesses. Linux and Windows servers, cloud instances, backups, security hardening and 24/7 monitoring so your systems keep running.",
    image: "/images/servers.jpg",
    imageAlt: "Modern server room with neatly arranged server racks",
    features: [
      "Linux & Windows server setup",
      "Cloud and on-premise hosting",
      "Backups, security and monitoring",
      "Email and file server management",
    ],
    tone: "ink",
  },
];

export const serviceAreas = [
  { city: "Tirupur", note: "On-site support & installations" },
  { city: "Coimbatore", note: "Apps, websites & servers" },
  { city: "Vellakovil", note: "CCTV & IT support" },
  { city: "Erode", note: "Head office, web & app development" },
  { city: "Kangayam", note: "CCTV & on-site service" },
];

export type Project = {
  title: string;
  category: string;
  summary: string;
  image: string;
  imageAlt: string;
  tags: string[];
  tone: "mint" | "lav" | "amber";
};

export const projects: Project[] = [
  {
    title: "Textile ERP Dashboard",
    category: "Web Application",
    summary:
      "Order, stock and production tracking dashboard for a Tirupur garment exporter, replacing spreadsheets with live reporting.",
    image: "/images/hero-devices.jpg",
    imageAlt: "Dashboard shown on laptop and phone",
    tags: ["Next.js", "ERP", "Dashboard"],
    tone: "mint",
  },
  {
    title: "Delivery Partner App",
    category: "Mobile App",
    summary:
      "Android delivery app with live order assignment, route tracking and proof of delivery for a Coimbatore logistics team.",
    image: "/images/mobile-app.jpg",
    imageAlt: "Mobile delivery app on two phones",
    tags: ["Flutter", "Android", "Maps"],
    tone: "lav",
  },
  {
    title: "Factory CCTV Network",
    category: "CCTV",
    summary:
      "24-camera HD surveillance across two factory floors with remote monitoring and 30-day footage retention.",
    image: "/images/cctv.jpg",
    imageAlt: "Security camera mounted on a wall",
    tags: ["IP Cameras", "NVR", "Remote View"],
    tone: "amber",
  },
  {
    title: "Cloud Server Migration",
    category: "Server Management",
    summary:
      "Migrated an accounting firm's legacy server to a managed cloud setup with automated backups and zero downtime.",
    image: "/images/servers.jpg",
    imageAlt: "Server racks in a data centre",
    tags: ["Linux", "Cloud", "Backups"],
    tone: "mint",
  },
];

export const testimonials = [
  {
    quote:
      "Our new website finally brings enquiries from Google. The team handled design, hosting and SEO — all in one place.",
    name: "Karthik R.",
    role: "Garment exporter, Tirupur",
  },
  {
    quote:
      "They installed CCTV across our showroom and warehouse and set up mobile viewing in a single day. Very responsive.",
    name: "Priya S.",
    role: "Retail owner, Erode",
  },
  {
    quote:
      "Server migration was smooth and our billing software has not gone down since. Support answers on WhatsApp quickly.",
    name: "Arun M.",
    role: "Accounts firm, Coimbatore",
  },
];

export const faqs = [
  {
    q: "Which areas do you serve?",
    a: "We are based in Erode (Perichipalayam) and provide on-site IT services across Tirupur, Coimbatore, Vellakovil, Erode and Kangayam. Website, mobile app and server projects are delivered remotely to clients across India, the US and the UK.",
  },
  {
    q: "How long does a website or mobile app take?",
    a: "A standard business website takes 2–4 weeks. Mobile apps typically take 4–10 weeks depending on features. You get a clear timeline and milestone plan before we start.",
  },
  {
    q: "Do you repair existing CCTV systems?",
    a: "Yes. We repair and upgrade existing cameras, DVRs and NVRs, fix recording and remote-viewing issues, and offer annual maintenance contracts.",
  },
  {
    q: "Do you provide support after launch?",
    a: "Every project includes post-launch support. We also offer monthly maintenance plans covering updates, backups, security and monitoring.",
  },
];

export const stats = [
  { value: "10+", label: "Years in IT services" },
  { value: "250+", label: "Projects delivered" },
  { value: "5", label: "Cities served on-site" },
  { value: "24/7", label: "Server monitoring" },
];

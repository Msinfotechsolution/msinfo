export const site = {
  name: "MS Infotech Solution",
  legalName: "MS Infotech Solution",
  tagline: "Your Complete IT Partner for Home & Business",
  description:
    "MS Infotech Solution is a full-service IT company delivering mobile apps (Android, iOS & Flutter), websites & custom software, desktop & laptop support, network & firewall setup, CCTV installation, server management and AMC plans across Tamil Nadu (All Areas) and clients in the US & UK.",
  shortDescription:
    "Mobile apps, websites, custom software, IT support, networking, CCTV, servers & AMC plans — serving Erode, Tirupur, Coimbatore, Tamil Nadu (All Areas), and clients in the US & UK.",
  url: "https://msinfotechsolution.com",
  email: "msinfotecherode@gmail.com",
  phone: "+91 63791 38533",
  phoneHref: "tel:+916379138533",
  whatsapp: "916379138533",
  address: {
    street: "16/20 Perichipalayam, Thandampalayam (PO), Sivagiri (Via)",
    city: "Erode",
    region: "Tamil Nadu",
    postalCode: "638109",
    country: "IN",
  },
  mapsUrl: "https://share.google/CFBA1rFGzM6gjxUfP",
  hours: "Mon–Sat, 9:30 AM – 7:00 PM IST",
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
    short: "Android, iOS & cross-platform apps",
    description:
      "Custom Android, iOS, business, e-commerce, social & chat, location-based and game apps from concept to launch. Built with Flutter and React Native so one codebase delivers fast, polished performance everywhere.",
    image: "/images/mobile-app.jpg",
    imageAlt: "Two smartphones showing a modern mobile app interface",
    features: [
      "Android & iOS (Flutter / React Native)",
      "Business, E-Commerce & Social/Chat apps",
      "Location-based & Game development",
      "UI/UX design, APIs & Store launch",
    ],
    tone: "lav",
  },
  {
    slug: "website-development",
    title: "Website & Custom Software",
    short: "Web apps, e-commerce, APIs & UI/UX",
    description:
      "Responsive business websites, modern web applications, custom software and scalable API & backend services engineered for speed, security and Google search — tailored to your unique workflow.",
    image: "/images/web-design.jpg",
    imageAlt: "Laptop and phone showing a responsive website design",
    features: [
      "Responsive web apps & UI/UX design",
      "Custom software & API / backend services",
      "E-commerce and payment integration",
      "SEO-ready structure, domain & SSL",
    ],
    tone: "amber",
  },
  {
    slug: "cctv-installation-repair",
    title: "CCTV Installation & Repair",
    short: "Watch your business, day and night",
    description:
      "CCTV camera installation and repair for shops, factories, schools and homes. HD IP cameras, remote mobile viewing, DVR/NVR configuration and quick on-site service across Tamil Nadu.",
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
    short: "Windows & Linux infrastructure that stays up",
    description:
      "Windows Server and Linux installation, updates, migration and day-to-day management for growing businesses. Cloud and on-premise hosting, automated backups, security hardening and 24/7 monitoring.",
    image: "/images/servers.jpg",
    imageAlt: "Modern server room with neatly arranged server racks",
    features: [
      "Windows Server & Linux setup",
      "Cloud and on-premise hosting",
      "Updates, monitoring and maintenance",
      "Email and file server management",
    ],
    tone: "ink",
  },
  {
    slug: "desktop-laptop-printer-support",
    title: "Desktop, Laptop & Hardware Support",
    short: "Repair, printers & Microsoft 365 setup",
    description:
      "Complete IT support for homes and offices: desktop and laptop troubleshooting, repair and performance optimization, printer and hardware driver support, plus Microsoft 365 & Windows installation and user support.",
    image: "/images/it-support.jpg",
    imageAlt: "Modern office workstation with desktop monitor, laptop and wireless printer",
    features: [
      "Desktop & laptop repair and optimization",
      "Printer & hardware driver support",
      "Microsoft 365 & Windows support",
      "On-site troubleshooting for home & office",
    ],
    tone: "amber",
  },
  {
    slug: "network-wifi-firewall",
    title: "Network, Wi-Fi & Firewall Setup",
    short: "Secure networks & IT infrastructure",
    description:
      "Complete IT infrastructure planning and setup for offices, factories and institutions — reliable wired & Wi-Fi networks, structured cabling, and proper firewall configuration to keep your business connected and secure.",
    image: "/images/network-firewall.jpg",
    imageAlt: "Enterprise network switch, firewall appliance and wireless access point",
    features: [
      "Secure Network & Wi-Fi installation",
      "Firewall configuration & support",
      "Complete IT infrastructure planning",
      "Router, switch & structured cabling",
    ],
    tone: "mint",
  },
  {
    slug: "antivirus-backup-security",
    title: "Antivirus, Security & Backup",
    short: "Endpoint protection & data backups",
    description:
      "Protect business computers, servers and critical files with enterprise antivirus / endpoint security against viruses, malware and online threats, backed by regular automated backup and data protection plans.",
    image: "/images/cybersecurity-backup.jpg",
    imageAlt: "3D security shield and cloud data backup illustration on studio pedestal",
    features: [
      "Antivirus & endpoint threat protection",
      "Automated backup & data recovery",
      "Malware & ransomware prevention",
      "Scheduled cloud & local backups",
    ],
    tone: "lav",
  },
  {
    slug: "annual-maintenance-contract",
    title: "Annual Maintenance Contract (AMC)",
    short: "Affordable continuous IT & hardware care",
    description:
      "Cost-effective Annual Maintenance Contract (AMC) plans for continuous IT support — preventive checkups, quick on-site response, desktop/network/server care and priority support so your operations never stall.",
    image: "/images/amc-support.jpg",
    imageAlt: "IT support engineer inspecting office workstations and servers with a tablet",
    features: [
      "Cost-effective AMC plans",
      "Priority on-site & remote support",
      "Quick response & preventive checks",
      "Covers PCs, printers, network & servers",
    ],
    tone: "ink",
  },
];

export const appCapabilities = [
  {
    title: "Android & iOS Apps",
    detail: "Custom Android & high-performance iOS apps built for your business.",
  },
  {
    title: "Cross-Platform (Flutter / React Native)",
    detail: "Build once, run everywhere with native speed and smooth UI.",
  },
  {
    title: "Business & E-Commerce Apps",
    detail: "Work smarter and sell online with order, billing and catalog apps.",
  },
  {
    title: "Social, Chat & Location Apps",
    detail: "Real-time chat, community feeds, GPS tracking and map discovery.",
  },
  {
    title: "Game Development",
    detail: "Engaging mobile and cross-platform games from concept to launch.",
  },
  {
    title: "Web Apps, APIs & Custom Software",
    detail: "Responsive web solutions, scalable backend APIs and clean UI/UX design.",
  },
];

export const whyHighlights = [
  { title: "On-site Support", detail: "Engineers at your doorstep across Tamil Nadu" },
  { title: "Quick Response", detail: "Fast turnaround via phone, WhatsApp & remote" },
  { title: "Professional Service", detail: "Reliable IT support, software & infrastructure" },
  { title: "Affordable AMC Plans", detail: "Cost-effective annual maintenance for peace of mind" },
];

export const serviceAreas = [
  { city: "Erode", note: "Head office — Thandampalayam, Sivagiri (Via)" },
  { city: "Tirupur", note: "On-site support & installations" },
  { city: "Coimbatore", note: "Apps, websites, IT & servers" },
  { city: "Vellakovil", note: "CCTV, hardware & IT support" },
  { city: "Kangayam", note: "CCTV & on-site service" },
  { city: "Tamil Nadu (All Areas)", note: "On-site & remote IT solutions" },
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
    title: "Krishi Analytical Lab",
    category: "Web Application",
    summary:
      "Certificate of Analysis portal for a Kangeyam agro & food testing lab — water, vegetable oil, ghee, animal feed and rice bran samples tracked from intake to a fast, digital COA report.",
    image: "/images/hero-dashboard.jpg",
    imageAlt: "Laboratory test report dashboard shown on a laptop screen",
    tags: ["Web Portal", "COA Reports", "Dashboard", "Lab Testing"],
    tone: "mint",
  },
  {
    title: "Diya Matrimony",
    category: "Mobile App",
    summary:
      "Privacy-first matchmaking platform with verified bride & groom profiles filtered by community, education, career and family values — web plus mobile app delivery.",
    image: "/images/mobile-app.jpg",
    imageAlt: "Matchmaking profile screens shown on two smartphones",
    tags: ["Mobile App", "Web Platform", "Verified Profiles"],
    tone: "lav",
  },
  {
    title: "Ungalkalyanam",
    category: "Web Application",
    summary:
      "Matrimony platform with verified profiles, secure in-app conversations and meaningful matches — built to stay fast and simple on mobile networks.",
    image: "/images/web-design.jpg",
    imageAlt: "Matrimony website displayed on a laptop and phone",
    tags: ["Matrimony", "Web App", "Secure Chat"],
    tone: "amber",
  },
  {
    title: "Shriee Laxmi Group ERP",
    category: "ERP & Dashboard",
    summary:
      "Real business problem solved: depots, godowns and transport fleets across Kangeyam & Tiruchirappalli run on an ERP with dashboards for stock, orders and billing — with online/offline sync so entries made without internet sync up automatically.",
    image: "/images/hero-devices.jpg",
    imageAlt: "ERP stock and billing dashboard on laptop and phone",
    tags: ["ERP Support", "Dashboard", "Online-Offline Sync", "Transport & Godown"],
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
    a: "We are based in Thandampalayam, Sivagiri (Via), Erode (638109) and provide on-site IT, CCTV, desktop/laptop, network and AMC support across Erode, Tirupur, Coimbatore, Vellakovil, Kangayam and all areas of Tamil Nadu. Website, mobile app and server projects are delivered remotely across India, the US and the UK.",
  },
  {
    q: "How long does a website or mobile app take?",
    a: "A standard business website takes 2–4 weeks. Custom Android, iOS or cross-platform (Flutter / React Native) mobile apps typically take 4–10 weeks depending on features. You get a clear timeline and milestone plan from concept to launch.",
  },
  {
    q: "Do you offer Annual Maintenance Contracts (AMC) and on-site IT support?",
    a: "Yes. We offer affordable AMC plans for homes and businesses covering desktops, laptops, printers, Microsoft 365, Windows Server, Wi-Fi networks, firewalls, antivirus/endpoint security, backups and CCTV systems.",
  },
  {
    q: "Do you repair existing CCTV systems and provide post-launch support?",
    a: "Yes. We repair and upgrade existing cameras, DVRs and NVRs, fix recording and remote-viewing issues, and provide continuous post-launch support and maintenance plans.",
  },
];

export const stats = [
  { value: "5+", label: "Cities covered in Tamil Nadu" },
  { value: "250+", label: "Projects delivered" },
  { value: "TN", label: "All areas served" },
  { value: "24/7", label: "Server & IT care" },
];

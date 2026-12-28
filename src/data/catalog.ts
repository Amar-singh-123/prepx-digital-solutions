import {
  heroEngineeringStudioImg,
  hospitalReceptionDeskImg,
  mobileFieldInspectionImg,
  schoolAdminOfficeImg,
  softwareTeamDeskImg,
} from "@/data/illustrations";

export {
  heroEngineeringStudioImg,
  softwareTeamDeskImg,
  schoolAdminOfficeImg,
  hospitalReceptionDeskImg,
  mobileFieldInspectionImg,
};

export interface HeroSlide {
  id: string;
  imageUrl: string;
  altText: string;
  order: number;
}

export interface ServiceSummary {
  id?: string;
  icon: string;
  title: string;
  desc: string;
  link: string;
  order: number;
}

export interface ServiceItem {
  title: string;
  desc: string;
  link?: string;
}

export interface ServiceCategory {
  id?: string;
  label: string;
  items: ServiceItem[];
  order: number;
}

export interface TechStackGroup {
  id?: string;
  label: string;
  items: string[];
  order: number;
}

export interface IndustryItem {
  id?: string;
  name: string;
  icon: string;
  desc?: string;
  color?: string;
  order: number;
}

export interface CaseStudy {
  id: string;
  slug?: string;
  iconName: string;
  title: string;
  category: string;
  clientType?: string;
  timeline?: string;
  liveUrl?: string;
  description: string;
  tech: string[];
  color: string;
  image: string;
  details: {
    overview: string;
    challenge: string;
    solution: string;
    modules?: string[];
    results: string[];
  };
}

export interface ProductFeature {
  name: string;
  icon: string;
  desc: string;
}

export interface SaaSProduct {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  color: string;
  badge: string;
  features: ProductFeature[];
  order: number;
}

export const slugifyProjectTitle = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const cleanProjectCopy = (text?: string): string => {
  if (!text) return "";
  return text
    .replace(/^#{1,6}\s*(Our Solution|Overview|Challenge|Solution)?\s*/gim, "")
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
};

const projectPlayStoreLinks: Array<{ match: RegExp; url: string }> = [
  {
    match: /nepconnect/i,
    url: "https://play.google.com/store/apps/details?id=com.mascot.nepconnect&pcampaignid=web_share",
  },
  {
    match: /chiku\s*cab/i,
    url: "https://play.google.com/store/apps/details?id=com.techi.chikucab&hl=en_IN",
  },
  {
    match: /shalin[ei]\s*cabs?/i,
    url: "https://play.google.com/store/apps/details?id=com.techi.shalinecabs&hl=en_IN",
  },
  {
    match: /ms\s*university/i,
    url: "https://play.google.com/store/apps/details?id=com.mascot.msuniversity",
  },
  {
    match: /giftaras/i,
    url: "https://play.google.com/store/apps/details?id=com.giftaras.voucher&hl=en_IN",
  },
  {
    match: /liquor\s*manager/i,
    url: "https://play.google.com/store/apps/details?id=com.liquor.manager&hl=en_IN",
  },
  {
    match: /ja(?:bm|mb|m)u\s*zoo/i,
    url: "https://play.google.com/store/apps/details?id=com.abhi531.jambuzoo&hl=en_IN",
  },
];

export const getProjectLiveUrl = (title?: string, explicitUrl?: string): string | undefined => {
  if (explicitUrl) return explicitUrl;
  if (!title) return undefined;
  return projectPlayStoreLinks.find((entry) => entry.match.test(title))?.url;
};

export const getDisplayImageUrl = (url?: string, fallback = heroEngineeringStudioImg): string => {
  if (!url) return fallback;
  if (
    url.includes("drive.google.com/") ||
    url.includes("lh3.googleusercontent.com/d/")
  ) {
    return fallback;
  }
  if (url.includes("play-lh.googleusercontent.com") && /=s\d+(-rw)?/.test(url)) {
    return url.replace(/=s\d+(-rw)?/, "=s512-rw");
  }
  return url;
};

export const isAppIconUrl = (url?: string): boolean =>
  Boolean(url && url.includes("play-lh.googleusercontent.com"));

export const defaultHeroSlides: HeroSlide[] = [
  {
    id: "slide-school-saas",
    imageUrl: schoolAdminOfficeImg,
    altText: "School administrator operating digital student fee and attendance system",
    order: 1,
  },
  {
    id: "slide-coaching-saas",
    imageUrl: softwareTeamDeskImg,
    altText: "PrepX engineering team reviewing web and mobile platform modules",
    order: 2,
  },
  {
    id: "slide-restaurant-saas",
    imageUrl: heroEngineeringStudioImg,
    altText: "PrepX Infotech software studio collaborating on client production deployments",
    order: 3,
  },
];

export const defaultServices: ServiceSummary[] = [
  {
    id: "mobile-app-dev",
    icon: "Smartphone",
    title: "Mobile App Dev",
    desc: "Native Android, iOS & Flutter apps built for production stability and field speed.",
    link: "/services/mobile-app-development",
    order: 1,
  },
  {
    id: "staff-aug",
    icon: "Users",
    title: "Dedicated Engineering Teams",
    desc: "Pre-vetted full-stack, mobile, and QA engineers embedded directly into your sprints.",
    link: "/hire-developers",
    order: 2,
  },
  {
    id: "mvp-dev",
    icon: "Rocket",
    title: "MVP & Product Launches",
    desc: "Architecture-first MVPs shipped in 6–8 weeks with clean handoff and IP ownership.",
    link: "/mvp-development",
    order: 3,
  },
  {
    id: "custom-software",
    icon: "MonitorPlay",
    title: "Custom Software Development",
    desc: "Tailor-built internal portals, billing engines, and operational workflows.",
    link: "/services/custom-software",
    order: 4,
  },
  {
    id: "saas-dev",
    icon: "Cloud",
    title: "SaaS & Multi-Tenant Platforms",
    desc: "Subscription billing, tenant isolation, role permissions, and cloud deployment.",
    link: "/services/saas-development",
    order: 5,
  },
  {
    id: "it-consulting",
    icon: "Brain",
    title: "IT Consulting & Integrations",
    desc: "Payment gateways, WhatsApp APIs, GST billing pipelines, and legacy modernization.",
    link: "/services/it-consulting",
    order: 6,
  },
];

export const defaultTechStacks: TechStackGroup[] = [
  { label: "Mobile", items: ["Flutter", "Android (Kotlin/Java)", "iOS (Swift)", "React Native"], order: 1 },
  { label: "Frontend", items: ["React", "Next.js", "TypeScript", "HTML5, CSS3 & Tailwind"], order: 2 },
  { label: "Backend", items: ["Node.js", "PHP", "Laravel", ".NET", "Java"], order: 3 },
  { label: "Database", items: ["MySQL", "MongoDB", "SQLite", "Firebase & PostgreSQL"], order: 4 },
  { label: "Integrations & APIs", items: ["REST APIs", "Firebase", "UPI / Razorpay", "WhatsApp & Third-Party APIs"], order: 5 },
];

export const defaultIndustries: IndustryItem[] = [
  {
    name: "Education & EdTech",
    icon: "GraduationCap",
    desc: "School ERP, coaching portals, fee ledgers, attendance, and student apps.",
    color: "from-blue-600 to-blue-700",
    order: 1,
  },
  {
    name: "E-Commerce & Retail",
    icon: "ShoppingBag",
    desc: "Storefronts, inventory sync, voucher systems, payments, and POS terminals.",
    color: "from-slate-700 to-slate-800",
    order: 2,
  },
  {
    name: "Healthcare",
    icon: "HeartPulse",
    desc: "Hospital OPD/IPD systems, pathology lab workflows, and pharmacy billing.",
    color: "from-blue-600 to-slate-700",
    order: 3,
  },
  {
    name: "Fintech & Billing",
    icon: "Banknote",
    desc: "GST invoicing, ledger reconciliation, UPI integrations, and audit reports.",
    color: "from-slate-700 to-blue-700",
    order: 4,
  },
  {
    name: "Travel & Mobility",
    icon: "Plane",
    desc: "Cab dispatch, driver tracking, fare calculators, and booking applications.",
    color: "from-blue-600 to-blue-800",
    order: 5,
  },
  {
    name: "Manufacturing & Mining",
    icon: "Factory",
    desc: "Weighbridge tracking, challan management, dispatch, and supply-chain ERP.",
    color: "from-slate-700 to-slate-800",
    order: 6,
  },
  {
    name: "Hospitality & Food",
    icon: "Gamepad2",
    desc: "Restaurant table management, kitchen display sync, and digital menus.",
    color: "from-blue-700 to-slate-800",
    order: 7,
  },
  {
    name: "Logistics & Fleet",
    icon: "Truck",
    desc: "Route monitoring, driver advances, diesel logs, and delivery confirmation.",
    color: "from-slate-700 to-blue-800",
    order: 8,
  },
  {
    name: "Public Sector & Field Ops",
    icon: "Building2",
    desc: "Offline-first inspection apps, geo-tagged verification, and compliance portals.",
    color: "from-blue-600 to-slate-700",
    order: 9,
  },
];

export const defaultServiceCategories: ServiceCategory[] = [
  {
    label: "A. Product & MVP Development",
    order: 1,
    items: [
      { title: "MVP Development", desc: "Validate your product with a lean, production-ready MVP built in structured sprints.", link: "/mvp-development" },
      { title: "Startup Product Development", desc: "End-to-end engineering from schema design to investor-ready deployment.", link: "/mvp-development" },
      { title: "End-to-End Product Development", desc: "Discovery, UI architecture, API engineering, QA, and post-launch maintenance.", link: "/services/product-engineering" },
      { title: "Product Engineering", desc: "Maintainable systems engineered for clear domain boundaries and horizontal growth.", link: "/services/product-engineering" },
      { title: "Product Modernization & Support", desc: "Upgrade legacy stacks, tune database performance, and retain dedicated SLAs.", link: "/staff-augmentation" },
    ],
  },
  {
    label: "B. Mobile Development",
    order: 2,
    items: [
      { title: "Mobile App Development", desc: "Native Android, iOS, and Flutter applications tested across Indian network conditions.", link: "/mobile-app-development" },
      { title: "Android App Development", desc: "Kotlin/Java Android apps optimized for Play Store compliance and field reliability.", link: "/mobile-app-development" },
      { title: "iPhone App Development", desc: "Swift native iOS apps meeting Apple's performance and interface standards.", link: "/mobile-app-development" },
      { title: "Cross-Platform Development", desc: "Flutter and React Native builds for shared iOS and Android release pipelines.", link: "/flutter-app-development" },
    ],
  },
  {
    label: "C. Staff Augmentation & Hiring",
    order: 3,
    items: [
      { title: "Staff Augmentation", desc: "Embed experienced React, Node.js, or Flutter engineers into your team within 48 hours.", link: "/staff-augmentation" },
      { title: "Dedicated Engineering Teams", desc: "A full pod — frontend, backend, mobile, and QA — aligned to your sprint cadence.", link: "/hire-developers" },
      { title: "Hire Developers", desc: "Flexible monthly engagements with full source code ownership and transparent reporting.", link: "/hire-developers" },
    ],
  },
  {
    label: "D. Software & Web Development",
    order: 4,
    items: [
      { title: "Custom Software Development", desc: "Tailor-built internal portals, operations dashboards, and custom workflow automation.", link: "/custom-software-development" },
      { title: "Full Stack Development", desc: "TypeScript, React, Node.js, Python, and PostgreSQL delivered with automated deployments.", link: "/website-development" },
      { title: "Web Application Development", desc: "Fast, role-secured browser portals engineered for multi-branch operations.", link: "/website-development" },
      { title: "Website Design & Engineering", desc: "Clean corporate web platforms focused on readability, speed, and technical SEO.", link: "/website-development" },
      { title: "Enterprise Application Development", desc: "Integration-ready applications supporting GST billing, ERP sync, and role audits.", link: "/custom-software-development" },
    ],
  },
  {
    label: "E. Business Platforms",
    order: 5,
    items: [
      { title: "School & College ERP", desc: "Admissions, attendance, fee ledgers, report cards, and parent mobile apps.", link: "/school-erp-software" },
      { title: "Hospital & Clinic Management", desc: "OPD token queues, diagnostics lab tracking, doctor portals, and pharmacy billing.", link: "/hospital-management-software" },
      { title: "HRMS & Payroll Software", desc: "Geo-fenced field check-ins, shift rosters, leave workflows, and automated payslips.", link: "/hrms-software" },
      { title: "SaaS & Business Management", desc: "Multi-tenant platforms, CRM pipelines, and online marketplace infrastructure.", link: "/services/saas-development" },
    ],
  },
  {
    label: "F. Consulting & Integrations",
    order: 6,
    items: [
      { title: "API & Payment Integrations", desc: "Razorpay, Stripe, WhatsApp Business API, biometric hardware, and third-party ERPs.", link: "/services/it-consulting" },
      { title: "IT & Architecture Consulting", desc: "Database schema audits, cloud migration planning, and build-vs-buy advisory.", link: "/services/technology-consulting" },
      { title: "UI/UX Systems Design", desc: "Structured interfaces designed around daily operator speed and clarity.", link: "/services/ui-ux-design" },
    ],
  },
];

export const defaultProjects: CaseStudy[] = [
  {
    id: "educonnect-lms",
    slug: "educonnect-lms",
    iconName: "GraduationCap",
    title: "EduConnect LMS",
    category: "EdTech Platform",
    description:
      "Complete learning management system with live classes, assignments, auto-grading, and parent portals.",
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    color: "from-slate-800 to-slate-900",
    image: schoolAdminOfficeImg,
    details: {
      overview:
        "EduConnect was built to bridge the gap between traditional classrooms and remote learning, serving over 10,000 active students daily.",
      challenge:
        "The client struggled with server crashes during peak exam hours and a fragmented communication system between teachers and parents.",
      solution:
        "We engineered a scalable services architecture on AWS and developed real-time classroom sync and grading workflows.",
      results: [
        "99.99% uptime during peak exam schedules",
        "300% increase in weekly parent portal engagement",
        "Reduced manual grading turnaround by 40%",
      ],
    },
  },
  {
    id: "schoolsync-mobile",
    slug: "schoolsync-mobile",
    iconName: "Smartphone",
    title: "SchoolSync Mobile",
    category: "Mobile Application",
    description:
      "Cross-platform mobile app for school management — attendance tracking, fee payments, and instant parent alerts.",
    tech: ["Flutter", "Firebase", "Razorpay", "FCM"],
    color: "from-slate-700 to-slate-800",
    image: schoolAdminOfficeImg,
    details: {
      overview:
        "A unified mobile application allowing school administrators, teachers, and parents to stay aligned with daily campus operations.",
      challenge:
        "Legacy native builds doubled maintenance overhead and left parents without real-time fee receipts or attendance alerts.",
      solution:
        "We built a single Flutter codebase backed by Firebase push alerts and UPI/card fee settlement.",
      results: [
        "Simultaneous Android and iOS rollout in 8 weeks",
        "Automated fee receipts eliminating counter queues",
        "Sub-minute daily class attendance capture",
      ],
    },
  },
  {
    id: "marketpulse-dashboard",
    slug: "marketpulse-dashboard",
    iconName: "ShoppingBag",
    title: "MarketPulse Dashboard",
    category: "SaaS Analytics",
    description:
      "Real-time analytics portal for retail businesses to track orders, inventory turnover, and channel margins.",
    tech: ["Next.js", "Python", "PostgreSQL", "Redis"],
    color: "from-blue-600 to-slate-700",
    image: softwareTeamDeskImg,
    details: {
      overview:
        "MarketPulse gives commercial operators a single command view across storefronts, ad channels, and inventory batches.",
      challenge:
        "Operations teams were merging CSV exports manually from multiple marketplaces and payment gateways.",
      solution:
        "We built an automated Python ingestion pipeline backed by Redis caching and a fast Next.js reporting UI.",
      results: [
        "Saves reporting teams 15+ hours weekly",
        "Sub-200ms cached ledger & margin lookups",
        "Automated low-stock alerts across warehouses",
      ],
    },
  },
  {
    id: "travelnest-platform",
    slug: "travelnest-platform",
    iconName: "Globe",
    title: "TravelNest Platform",
    category: "Web Application",
    description:
      "Booking platform with seasonal pricing rules, operator inventory calendars, and integrated payment splits.",
    tech: ["React", "Django", "MongoDB", "Razorpay"],
    color: "from-slate-700 to-blue-700",
    image: heroEngineeringStudioImg,
    details: {
      overview:
        "A direct booking engine designed for regional hotel groups and tour operators to manage direct reservations.",
      challenge:
        "Manual spreadsheet availability tracking caused overbookings during holiday windows.",
      solution:
        "Implemented a real-time room & itinerary inventory engine in Django with automated Razorpay settlement.",
      results: [
        "Direct bookings share increased by 65%",
        "Zero double-booking incidents during peak season",
        "Automated GST invoice PDFs per reservation",
      ],
    },
  },
];

export const legacyAliasProjects: CaseStudy[] = [
  {
    id: "government-inspection-app",
    slug: "government-inspection-app",
    iconName: "ShieldCheck",
    title: "District Field Inspection & Audit App",
    category: "Government Inspection App",
    clientType: "Public Sector Monitoring Program",
    timeline: "10 Weeks",
    description:
      "Offline-first Android inspection app with geo-tagged photo capture, timestamp locks, and district-level review dashboards.",
    tech: ["Kotlin", "Android", "Node.js", "PostgreSQL"],
    color: "from-slate-700 to-slate-800",
    image: mobileFieldInspectionImg,
    details: {
      overview:
        "Field officers conducting site verifications across rural blocks needed a reliable way to submit standardized inspection checklists even without mobile data coverage.",
      challenge:
        "Paper forms took weeks to reach district headquarters, photos lacked verifiable GPS coordinates, and officers frequently lost unsaved entries in low-network zones.",
      solution:
        "We built an offline-capable Android app with encrypted local storage, automatic GPS and timestamp watermarking on inspection photos, and background queue synchronization once connectivity returns.",
      modules: [
        "Role-based officer and district supervisor login",
        "Offline checklist storage with auto-retry sync queue",
        "Camera-only geo-tagged photo capture",
        "Web review dashboard with block-wise completion reports",
      ],
      results: [
        "Eliminated manual re-entry of paper inspection sheets",
        "Every site visit backed by verified coordinates and timestamps",
        "District review turnaround reduced from weeks to same-day",
      ],
    },
  },
  {
    id: "hrms-attendance-platform",
    slug: "hrms-attendance-platform",
    iconName: "Users",
    title: "Multi-Branch HRMS & Geo-Attendance Suite",
    category: "HRMS & Attendance",
    clientType: "Multi-Location Services Enterprise",
    timeline: "8 Weeks",
    description:
      "Workforce attendance, field check-in verification, leave approvals, and monthly payroll sheet automation for distributed staff.",
    tech: ["Flutter", "React", "Node.js", "PostgreSQL"],
    color: "from-blue-600 to-slate-800",
    image: softwareTeamDeskImg,
    details: {
      overview:
        "Managing attendance across office branches and travelling field executives using messaging chats and spreadsheets created constant payroll mismatches every month-end.",
      challenge:
        "HR teams spent 4–5 days reconciling late marks, field visits, and leave balances before salary processing.",
      solution:
        "We delivered a Flutter employee app paired with a React HR portal supporting GPS geo-fenced check-ins, shift rosters, and direct payroll exports.",
      modules: [
        "GPS geo-fenced selfie check-in and shift roster rules",
        "Two-level leave, regularization, and travel claim approvals",
        "Automated overtime, PF/ESIC deductions, and payslip PDFs",
        "Branch-wise daily attendance summary for managers",
      ],
      results: [
        "Cut monthly payroll preparation from 5 days to under half a day",
        "Transparent leave balances and digital salary slips on mobile",
        "Unified attendance tracking across office and field teams",
      ],
    },
  },
  {
    id: "school-erp-suite",
    slug: "school-erp-suite",
    iconName: "GraduationCap",
    title: "Integrated School ERP & Parent Mobile App",
    category: "School ERP Application",
    clientType: "K-12 Educational Institutions",
    timeline: "9 Weeks",
    description:
      "Unified school administration portal handling admissions, fee collection, daily attendance, report cards, and parent alerts.",
    tech: ["React", "Flutter", "Node.js", "Razorpay"],
    color: "from-slate-800 to-slate-900",
    image: schoolAdminOfficeImg,
    details: {
      overview:
        "Schools managing 800 to 3,000 students often juggle separate fee registers, broadcast groups, and manual mark-sheet Excel templates.",
      challenge:
        "Parents struggled to track pending fee installments or daily absence alerts, while office clerks spent hours tallying receipts.",
      solution:
        "We built a role-separated School ERP with an admin web console, a teacher attendance app, and a parent app supporting UPI receipts.",
      modules: [
        "Student admission, class promotion, and TC generation",
        "Installment-wise fee ledger with online UPI and cash receipts",
        "1-tap class attendance with instant SMS/app parent alerts",
        "Term-wise exam marks entry and PDF report cards",
      ],
      results: [
        "Faster fee counter reconciliation with zero receipt mismatch",
        "Higher on-time fee collection via automated due reminders",
        "Teachers mark class attendance in under 60 seconds",
      ],
    },
  },
  {
    id: "mining-enterprise-software",
    slug: "mining-enterprise-software",
    iconName: "Truck",
    title: "Mining Weighbridge, Dispatch & Fleet Portal",
    category: "Mining & Enterprise Software",
    clientType: "Mineral & Aggregate Logistics Operator",
    timeline: "12 Weeks",
    description:
      "End-to-end weighbridge slip tracking, royalty/permit reconciliation, trip billing, and diesel expense logging for fleet operations.",
    tech: ["React", "Node.js", "PostgreSQL", "Docker"],
    color: "from-slate-700 to-slate-800",
    image: heroEngineeringStudioImg,
    details: {
      overview:
        "Aggregate and mineral transport operators deal with high daily truck volumes, weighbridge slips, party-wise credit ledgers, and driver diesel advances.",
      challenge:
        "Manual challan registers caused billing leakage and delayed customer invoicing.",
      solution:
        "We engineered a custom dispatch and billing system capturing vehicle number, material grade, tare/gross weight, permit reference, and GST invoicing.",
      modules: [
        "Weighbridge challan entry with tare/gross weight validation",
        "Party-wise rate contracts, credit limits, and GST invoicing",
        "Fleet trip register, driver advance, and fuel consumption logs",
        "Daily dispatch & outstanding receivables summary",
      ],
      results: [
        "Eliminated unbilled trips and duplicate challan entries",
        "Weekly party billing generated in minutes instead of manual tallying",
        "Clear visibility into per-truck fuel cost vs. trip revenue",
      ],
    },
  },
  {
    id: "hospital-opd-billing",
    slug: "hospital-opd-billing",
    iconName: "HeartPulse",
    title: "Clinic & Hospital OPD, Lab & Billing System",
    category: "Healthcare Software",
    clientType: "Multi-Specialty Hospital & Diagnostics",
    timeline: "10 Weeks",
    description:
      "Patient registration, OPD token queue, doctor prescription templates, pathology test reports, and pharmacy billing.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    color: "from-blue-600 to-slate-700",
    image: hospitalReceptionDeskImg,
    details: {
      overview:
        "Growing hospitals and diagnostic clinics need receptionists, doctors, lab technicians, and pharmacy counters working off one shared patient record.",
      challenge:
        "Separate billing software for OPD and pharmacy led to lost patient history and long waiting queues.",
      solution:
        "We built a browser-based Hospital Management System with UHID patient tracking, live OPD token screens, prescription printing, and pharmacy expiry alerts.",
      modules: [
        "OPD/IPD registration with unique patient UHID history",
        "Doctor queue screen and customizable prescription templates",
        "Pathology & radiology order tracking with PDF reports",
        "Pharmacy batch, expiry, and GST billing management",
      ],
      results: [
        "Reduced patient registration and billing wait times",
        "Unified patient visit history accessible to consulting doctors",
        "Proactive low-stock and near-expiry medicine alerts",
      ],
    },
  },
];

export const defaultProducts: SaaSProduct[] = [
  {
    id: "coaching",
    title: "Coaching & Institute Software",
    description:
      "A comprehensive platform to digitize, streamline, and scale coaching centers and educational institutes.",
    image: softwareTeamDeskImg,
    icon: "BookOpen",
    color: "from-slate-800 to-slate-900",
    badge: "EdTech SaaS",
    order: 1,
    features: [
      { name: "Admin Panel", icon: "LayoutDashboard", desc: "Centralized student database, batch schedules, fee invoicing, and growth analytics." },
      { name: "User / Student App", icon: "Smartphone", desc: "Live timetable access, study material downloads, mock tests, and online fee payments." },
    ],
  },
  {
    id: "school",
    title: "School Management System",
    description:
      "An end-to-end ERP solution that digitizes school administration and bridges teachers, students, and parents.",
    image: schoolAdminOfficeImg,
    icon: "GraduationCap",
    color: "from-slate-800 to-slate-900",
    badge: "School ERP",
    order: 2,
    features: [
      { name: "Admin Panel", icon: "ShieldCheck", desc: "Automated admissions, HR & payroll, exam report cards, and transport tracking." },
      { name: "Teacher App", icon: "CheckSquare", desc: "Digital attendance, homework uploads, student grading, and leave management." },
      { name: "Student / Parent App", icon: "Users", desc: "Real-time progress tracking, parent-teacher notices, circulars, and fee reminders." },
    ],
  },
  {
    id: "restaurant",
    title: "Restaurant Management Suite",
    description:
      "A modern POS and operations platform that accelerates service, tracks inventory, and manages kitchen orders.",
    image: heroEngineeringStudioImg,
    icon: "UtensilsCrossed",
    color: "from-slate-800 to-slate-900",
    badge: "Hospitality POS",
    order: 3,
    features: [
      { name: "Admin Panel / POS", icon: "Monitor", desc: "Live table management, recipe costing, KDS sync, and multi-branch sales reports." },
      { name: "Customer App", icon: "QrCode", desc: "Digital menu & ordering, table reservations, loyalty rewards, and order tracking." },
    ],
  },
];

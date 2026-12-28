export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServiceDeliverable {
  title: string;
  desc: string;
}

export interface DedicatedServiceData {
  slug: string;
  eyebrow: string;
  h1: string;
  highlight: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  deliverablesTitle: string;
  deliverables: ServiceDeliverable[];
  processSteps: { step: string; title: string; desc: string }[];
  techStack: string[];
  idealFor: string[];
  relatedCaseStudySlug: string;
  relatedCaseStudyLabel: string;
  relatedServices: { label: string; to: string }[];
  faqs: ServiceFAQ[];
}

export const dedicatedServices: Record<string, DedicatedServiceData> = {
  "custom-software-development": {
    slug: "custom-software-development",
    eyebrow: "Custom Software Development",
    h1: "Custom Software Development",
    highlight: "Services",
    subtitle:
      "When off-the-shelf tools force awkward workarounds, we build custom billing, ERP, inspection, and workflow portals shaped around your business processes.",
    seoTitle: "Custom Software Development Company India | PREPX INFOTECH",
    seoDescription:
      "PREPX INFOTECH PRIVATE LIMITED builds custom business software, internal operational portals, GST billing systems, and enterprise applications in India.",
    keywords:
      "Custom Software Development Company India, Enterprise Software Development, Business Workflow Software, Billing Software India",
    overviewTitle: "Software built around your operations—not the other way around",
    overviewParagraphs: [
      "Generic SaaS tools often break down when your organization relies on multi-branch approvals, custom rate contracts, weighbridge dispatch slips, or regulatory reporting. Teams end up exporting data into multiple spreadsheets just to close daily accounts.",
      "PREPX INFOTECH engineers tailored web and enterprise business applications that replace fragmented Excel registers with role-based permissions, clean audit trails, GST-ready invoicing, and automated reports.",
    ],
    deliverablesTitle: "Custom software systems we deliver",
    deliverables: [
      {
        title: "GST Billing & Party Ledger Systems",
        desc: "Custom rate contracts, credit limits, challan generation, and outstanding receivables reporting.",
      },
      {
        title: "Operations & Approval Portals",
        desc: "Multi-level workflow software connecting field submissions with regional and head-office approval queues.",
      },
      {
        title: "Inventory, Dispatch & Fleet Logs",
        desc: "Stock movement tracking, weighbridge/trip reconciliation, fuel expense registers, and branch transfers.",
      },
      {
        title: "Legacy Data & Spreadsheet Modernization",
        desc: "Structured migration of existing Excel registers into centralized SQL databases with role access control.",
      },
    ],
    processSteps: [
      { step: "01", title: "Requirement Analysis", desc: "Review your existing registers, approvals, and operational bottlenecks with key staff." },
      { step: "02", title: "Architecture & Data Modeling", desc: "Design normalized MySQL/PostgreSQL schemas, user roles, and report structures." },
      { step: "03", title: "Iterative Module Delivery", desc: "Ship testable staging modules so operators can validate workflows with sample data early." },
      { step: "04", title: "Deployment & Maintenance", desc: "Staff training, cloud or VPS rollout, automated backups, and ongoing technical support." },
    ],
    techStack: ["React", "Node.js", "PHP / Laravel", ".NET", "Java", "MySQL", "PostgreSQL", "REST APIs"],
    idealFor: [
      "Enterprises replacing disconnected Excel sheets and manual registers",
      "Logistics, mining, and manufacturing teams managing dispatch & billing",
      "Organizations requiring multi-branch approval hierarchies and audit logs",
    ],
    relatedCaseStudySlug: "marketpulse-dashboard",
    relatedCaseStudyLabel: "Case Study: MarketPulse Analytics Dashboard",
    relatedServices: [
      { label: "ERP Development", to: "/erp-development" },
      { label: "Web Application Development", to: "/web-application-development" },
      { label: "API Development", to: "/api-development" },
    ],
    faqs: [
      {
        q: "Can custom software run on our own cloud server or VPS?",
        a: "Yes. We deploy cleanly on AWS, DigitalOcean, GCP, or your organization's dedicated VPS with full credential and code ownership.",
      },
      {
        q: "How do you migrate our existing Excel or legacy records?",
        a: "We prepare validation and import scripts to clean and load your customer masters, product catalogs, and opening balances prior to go-live.",
      },
    ],
  },

  "website-development": {
    slug: "website-development",
    eyebrow: "Website Development",
    h1: "Corporate & Business",
    highlight: "Website Development",
    subtitle:
      "Fast, mobile-responsive corporate websites, institutional portals, and lead-generation platforms engineered for clarity and technical SEO.",
    seoTitle: "Website Development Company India | PREPX INFOTECH",
    seoDescription:
      "PREPX INFOTECH builds fast, SEO-structured corporate websites, institutional portals, and dynamic web platforms across India.",
    keywords:
      "Website Development Company India, Corporate Website Design, Business Website Development, Institutional Web Portals",
    overviewTitle: "Websites built for credibility, speed, and enquiries",
    overviewParagraphs: [
      "A business website must present clear capabilities, load reliably on mobile data connections across India, and route enquiries smoothly to your sales or administrative desk.",
      "We build corporate websites using React, Next.js, and structured CMS/backend APIs with clean semantic HTML, proper heading structure, technical SEO meta configuration, and fast Core Web Vitals.",
    ],
    deliverablesTitle: "What our website builds include",
    deliverables: [
      {
        title: "Corporate & Institutional Layouts",
        desc: "Structured pages for services, case studies, compliance notices, careers, and branch locations.",
      },
      {
        title: "Technical SEO Foundations",
        desc: "Clean URL hierarchy, XML sitemaps, OpenGraph tags, canonical rules, and Organization schema markup.",
      },
      {
        title: "Dynamic CMS & Enquiry Routing",
        desc: "Manageable service directories, news/blog updates, and validated contact forms routed to email or CRM.",
      },
      {
        title: "Performance & Mobile Responsiveness",
        desc: "Tested cleanly across desktop monitors, laptops, and budget Android mobile screens.",
      },
    ],
    processSteps: [
      { step: "01", title: "Sitemap & Content Structure", desc: "Organize navigation and page hierarchy around buyer clarity." },
      { step: "02", title: "Design & Wireframes", desc: "Approve clean typography, corporate color system, and responsive layouts." },
      { step: "03", title: "Frontend & CMS Build", desc: "Implement fast, accessible pages with form validation and backend hooks." },
      { step: "04", title: "SEO & Production Launch", desc: "Verify SSL, Search Console indexing, and cross-browser rendering." },
    ],
    techStack: ["React", "Next.js", "TypeScript", "PHP / Laravel", "Node.js", "MySQL", "Firebase"],
    idealFor: [
      "IT, industrial, and B2B companies establishing corporate credibility",
      "Schools, colleges, and hospitals publishing admissions & department information",
      "Growing firms upgrading slow, outdated template websites",
    ],
    relatedCaseStudySlug: "travelnest-platform",
    relatedCaseStudyLabel: "Case Study: TravelNest Web Platform",
    relatedServices: [
      { label: "Web Application Development", to: "/web-application-development" },
      { label: "React and Backend Development", to: "/react-and-backend-development" },
      { label: "Maintenance and Support", to: "/maintenance-and-support" },
    ],
    faqs: [
      {
        q: "Can our team update service pages, notices, or blogs ourselves?",
        a: "Yes. We provide a clean admin console or structured content layer so non-technical staff can update announcements and pages.",
      },
      {
        q: "Do you build responsive websites compatible with mobile browsers?",
        a: "Every website is verified across desktop, tablet, and mobile viewports with zero horizontal overflow.",
      },
    ],
  },

  "web-application-development": {
    slug: "web-application-development",
    eyebrow: "Web Application Development",
    h1: "Web Application",
    highlight: "Development",
    subtitle:
      "Multi-role enterprise browser applications, operational dashboards, and departmental portals engineered for security and daily productivity.",
    seoTitle: "Web Application Development Company India | PREPX INFOTECH",
    seoDescription:
      "Build scalable browser-based enterprise portals, operational dashboards, and multi-role web applications with PREPX INFOTECH.",
    keywords:
      "Web Application Development India, Enterprise Web Portal Development, React Web App Development, Custom Portal Developers",
    overviewTitle: "Browser-based business systems accessible from any branch",
    overviewParagraphs: [
      "Web applications let distributed branches, managers, and partner organizations work from one centralized database without installing software on individual office PCs.",
      "PREPX INFOTECH designs role-secured React web portals backed by Node.js, Laravel, Java, or .NET services—handling complex data tables, document uploads, PDF exports, and multi-stage approvals cleanly.",
    ],
    deliverablesTitle: "Web application capabilities",
    deliverables: [
      {
        title: "Role-Based Access Control (RBAC)",
        desc: "Granular permissions separating operators, supervisors, finance reviewers, and system administrators.",
      },
      {
        title: "Reporting & Document Exports",
        desc: "Filterable data ledgers with server-generated Excel/CSV exports and printable GST or compliance PDFs.",
      },
      {
        title: "Multi-Branch Real-Time Sync",
        desc: "Centralized branch data updates eliminating end-of-day manual file consolidation.",
      },
      {
        title: "Audit Trails & Security Hardening",
        desc: "Logged user actions, validated inputs, encrypted sessions, and scheduled database backups.",
      },
    ],
    processSteps: [
      { step: "01", title: "Workflow & Role Mapping", desc: "Define user roles, status transitions, and report outputs." },
      { step: "02", title: "UI Prototyping & Schema", desc: "Review dashboard tables and normalized database tables." },
      { step: "03", title: "API & Portal Engineering", desc: "Develop frontend modules and REST APIs in structured sprints." },
      { step: "04", title: "QA & Cloud Deployment", desc: "Load testing, security checks, and staff onboarding." },
    ],
    techStack: ["React", "TypeScript", "Node.js", "PHP / Laravel", ".NET", "Java", "MySQL", "MongoDB"],
    idealFor: [
      "Organizations connecting regional branches to one central portal",
      "Departmental asset, AMC, and project monitoring systems",
      "B2B client and dealer order management portals",
    ],
    relatedCaseStudySlug: "educonnect-lms",
    relatedCaseStudyLabel: "Case Study: EduConnect LMS Portal",
    relatedServices: [
      { label: "React and Backend Development", to: "/react-and-backend-development" },
      { label: "Custom Software Development", to: "/custom-software-development" },
      { label: "API Development", to: "/api-development" },
    ],
    faqs: [
      {
        q: "Can existing desktop software workflows move to a web application?",
        a: "Yes. We routinely migrate legacy single-PC systems into browser-based portals so branch offices and management can access live records securely.",
      },
    ],
  },

  "android-application-development": {
    slug: "android-application-development",
    eyebrow: "Android Application Development",
    h1: "Android Application",
    highlight: "Development",
    subtitle:
      "Native Kotlin and Java Android applications engineered for field reliability, offline SQLite sync, hardware integration, and Play Store success.",
    seoTitle: "Android Application Development Company India | PREPX INFOTECH",
    seoDescription:
      "Hire Android app developers in India at PREPX INFOTECH. Native Kotlin & Java mobile apps for field inspections, cab dispatch, education, and consumer commerce.",
    keywords:
      "Android Application Development India, Kotlin App Development, Field Inspection Android App, Play Store App Development",
    overviewTitle: "Native Android applications built for real Indian network conditions",
    overviewParagraphs: [
      "Field officers, drivers, delivery teams, and everyday consumers across India primarily rely on Android devices—often operating across fluctuating 4G connections and mid-range hardware.",
      "Our native Android engineers build clean Kotlin and Java applications featuring offline SQLite queues, background GPS tracking, camera geo-tagging, payment SDKs, and compliant Google Play Console releases.",
    ],
    deliverablesTitle: "Android engineering deliverables",
    deliverables: [
      {
        title: "Native Kotlin & Java Architecture",
        desc: "MVVM/Clean Architecture builds optimized for memory efficiency and smooth scrolling on mid-range devices.",
      },
      {
        title: "Offline SQLite / Room Queues",
        desc: "Store checklists, photos, and forms locally when offline and synchronize cleanly when connectivity resumes.",
      },
      {
        title: "GPS, Camera & Hardware Bridges",
        desc: "Location verification, photo timestamp watermarking, Bluetooth thermal printing, and QR/barcode scanning.",
      },
      {
        title: "Google Play Console Publishing",
        desc: "Keystore management, data safety declarations, release builds, and Play Store review compliance.",
      },
    ],
    processSteps: [
      { step: "01", title: "Device & Workflow Scoping", desc: "Confirm Android OS targets, offline rules, and hardware needs." },
      { step: "02", title: "UI Screens & API Spec", desc: "Design ergonomic mobile screens and backend REST contracts." },
      { step: "03", title: "Weekly APK Builds", desc: "Install testable APKs on physical Android devices every sprint." },
      { step: "04", title: "QA & Play Store Launch", desc: "Matrix device testing and Play Store production release." },
    ],
    techStack: ["Android (Kotlin / Java)", "SQLite / Room", "Firebase", "REST APIs", "Google Maps SDK", "Razorpay"],
    idealFor: [
      "Government and enterprise field inspection & audit teams",
      "Fleet, cab dispatch, and logistics driver applications",
      "Consumer Android apps published on Google Play Store",
    ],
    relatedCaseStudySlug: "chiku-cab-taxi-booking-application",
    relatedCaseStudyLabel: "Case Study: Chiku Cab Android Application",
    relatedServices: [
      { label: "iOS Application Development", to: "/ios-application-development" },
      { label: "Flutter Development", to: "/flutter-app-development" },
      { label: "API Development", to: "/api-development" },
    ],
    faqs: [
      {
        q: "Have you shipped live Android apps to the Google Play Store?",
        a: "Yes. Our portfolio includes live production Android applications including Chiku Cab, Shalini Cabs, NepConnect, MS University, Giftaras, Liquor Manager, and Jabmu Zoo.",
      },
    ],
  },

  "ios-application-development": {
    slug: "ios-application-development",
    eyebrow: "iOS Application Development",
    h1: "iOS Application",
    highlight: "Development",
    subtitle:
      "Clean, responsive native Swift iOS applications for iPhone and iPad designed around Apple security, UI standards, and App Store guidelines.",
    seoTitle: "iOS Application Development Company India | PREPX INFOTECH",
    seoDescription:
      "Native iOS and iPhone app development services by PREPX INFOTECH. Swift applications for enterprise teams, executives, and consumer platforms.",
    keywords:
      "iOS Application Development India, iPhone App Development, Swift App Developers, App Store Publishing India",
    overviewTitle: "Reliable iPhone & iPad apps engineered for executive and consumer use",
    overviewParagraphs: [
      "Whether equipping enterprise executives with live approval dashboards or reaching iOS customers alongside Android, native Swift builds deliver crisp responsiveness, biometric security, and consistent Apple ecosystem integration.",
      "We manage UI design, REST/Firebase backend integration, push notifications (APNs), TestFlight beta distribution, and App Store review submissions end-to-end.",
    ],
    deliverablesTitle: "iOS development scope",
    deliverables: [
      {
        title: "Native Swift / SwiftUI & UIKit",
        desc: "Modern iOS architectures built for crisp typography, safe-area responsiveness, and low battery draw.",
      },
      {
        title: "Biometric & Secure Keychain Storage",
        desc: "Face ID / Touch ID authentication and encrypted token persistence.",
      },
      {
        title: "APNs & Real-Time Backend Sync",
        desc: "Instant push alerts, approval notifications, and smooth API pagination.",
      },
      {
        title: "TestFlight & App Store Deployment",
        desc: "Managed Apple Developer provisioning, TestFlight testing, and App Store Connect submission.",
      },
    ],
    processSteps: [
      { step: "01", title: "iOS UX & API Planning", desc: "Align app navigation with Apple Human Interface standards." },
      { step: "02", title: "Swift Module Implementation", desc: "Build views, offline caching, and API integration." },
      { step: "03", title: "TestFlight Previews", desc: "Stakeholders test live builds directly on iPhone devices." },
      { step: "04", title: "App Store Release", desc: "Privacy labels, screenshots, and App Store approval support." },
    ],
    techStack: ["iOS (Swift)", "SwiftUI", "SQLite / CoreData", "Firebase", "REST APIs", "APNs"],
    idealFor: [
      "Organizations deploying executive management & approval apps on iOS",
      "Consumer startups launching synchronized iOS and Android experiences",
      "SaaS products extending companion capabilities to iPhone and iPad users",
    ],
    relatedCaseStudySlug: "shalini-cabs-cab-booking-ride-management-app",
    relatedCaseStudyLabel: "Case Study: Shalini Cabs Mobility App",
    relatedServices: [
      { label: "Flutter Development", to: "/flutter-app-development" },
      { label: "Android Application Development", to: "/android-application-development" },
      { label: "Mobile App Development", to: "/mobile-app-development" },
    ],
    faqs: [
      {
        q: "Should we build native iOS in Swift or choose Flutter for both iOS and Android?",
        a: "If you want one codebase for both platforms with standard business UI, Flutter reduces effort by 30–40%. Choose native Swift when deep iOS hardware/OS APIs or Apple-specific ergonomics are top priority.",
      },
    ],
  },

  "mobile-app-development": {
    slug: "mobile-app-development",
    eyebrow: "Mobile App Development",
    h1: "Mobile Application",
    highlight: "Development",
    subtitle:
      "End-to-end Android, iOS, and Flutter mobile apps engineered for reliable performance, offline sync, payments, and store publication.",
    seoTitle: "Mobile App Development Company India | PREPX INFOTECH",
    seoDescription:
      "PREPX INFOTECH builds reliable Android, iOS, and Flutter mobile apps for startups, enterprises, schools, and field teams across India.",
    keywords:
      "Mobile App Development Company India, Android App Developer, iOS App Development, Flutter App Development",
    overviewTitle: "Mobile apps engineered for everyday field and customer usage",
    overviewParagraphs: [
      "A mobile app must perform reliably not just in office Wi-Fi demos, but across fluctuating 4G mobile networks and everyday Android or iOS handsets.",
      "PREPX INFOTECH delivers full-lifecycle mobile engineering covering UI prototypes, native Android/iOS or Flutter development, backend APIs, payment/OTP integrations, and Play Store / App Store release support.",
    ],
    deliverablesTitle: "What we deliver in a mobile engagement",
    deliverables: [
      {
        title: "Native Android (Kotlin) & iOS (Swift)",
        desc: "Ideal for background GPS tracking, camera geo-tagging, or hardware device integrations.",
      },
      {
        title: "Cross-Platform Flutter Builds",
        desc: "Single Dart codebase compiling cleanly for both Android and iOS stores.",
      },
      {
        title: "Offline-First Sync & Local Storage",
        desc: "SQLite local queues preventing data loss for field staff in low-connectivity zones.",
      },
      {
        title: "Admin Web Console & REST APIs",
        desc: "Every mobile application ships with an administrative web console and role security.",
      },
    ],
    processSteps: [
      { step: "01", title: "Scope & User Flows", desc: "Map screens, user roles, offline requirements, and external APIs." },
      { step: "02", title: "UI/UX Prototype", desc: "Review interactive mobile layouts before core development." },
      { step: "03", title: "Weekly APK / TestFlight Builds", desc: "Verify working builds on physical phones each week." },
      { step: "04", title: "QA & Store Launch", desc: "Device matrix testing and Play Store / App Store rollout." },
    ],
    techStack: ["Flutter", "Android (Kotlin/Java)", "iOS (Swift)", "React Native", "Node.js", "Firebase", "MySQL"],
    idealFor: [
      "Companies launching customer booking, commerce, or loyalty apps",
      "Enterprises automating field inspections, cab dispatch, and HRMS check-ins",
      "Schools & hospitals providing parent, teacher, and patient mobile apps",
    ],
    relatedCaseStudySlug: "nepconnect",
    relatedCaseStudyLabel: "Case Study: NepConnect Mobile Platform",
    relatedServices: [
      { label: "Android Application Development", to: "/android-application-development" },
      { label: "iOS Application Development", to: "/ios-application-development" },
      { label: "Flutter Development", to: "/flutter-app-development" },
    ],
    faqs: [
      {
        q: "Do we get full ownership of source code and store accounts?",
        a: "Yes. Source code resides in your Git repository and builds are published under your company's Play Console and Apple Developer accounts.",
      },
    ],
  },

  "flutter-app-development": {
    slug: "flutter-app-development",
    eyebrow: "Flutter Development",
    h1: "Flutter App",
    highlight: "Development",
    subtitle:
      "Ship polished Android and iOS mobile apps from one unified Dart codebase with predictable maintenance and lower release overhead.",
    seoTitle: "Flutter App Development Company India | PREPX INFOTECH",
    seoDescription:
      "Hire Flutter developers at PREPX INFOTECH. Build cross-platform Android and iOS mobile apps with clean state architecture and REST APIs.",
    keywords:
      "Flutter Development India, Cross Platform App Development, Hire Flutter Developers, Dart Mobile Apps",
    overviewTitle: "One codebase, dual-platform store releases",
    overviewParagraphs: [
      "Maintaining separate Android and iOS engineering teams increases cost and slows feature parity. Flutter compiles natively for both platforms from a unified codebase while keeping UI consistent.",
      "Our Flutter engineers structure builds using clean Riverpod/Bloc architecture, modular API layers, offline SQLite/Hive persistence, and hardware method channels when needed.",
    ],
    deliverablesTitle: "How we architect Flutter builds",
    deliverables: [
      {
        title: "Clean State & Navigation Layers",
        desc: "Maintainable Riverpod/Bloc architecture suited for growing module complexity.",
      },
      {
        title: "Responsive Dual-Platform UI",
        desc: "Verified across compact Android handsets, tablets, and current iOS screen sizes.",
      },
      {
        title: "Hardware & Payment Integrations",
        desc: "UPI/Razorpay checkout, QR scanners, thermal receipt printing, and biometric sign-in.",
      },
      {
        title: "Backend & Offline Sync",
        desc: "Seamless REST API and Firebase Cloud Messaging integration with local caching.",
      },
    ],
    processSteps: [
      { step: "01", title: "Architecture & UI Review", desc: "Confirm screen inventory, API contracts, and platform nuances." },
      { step: "02", title: "Core App & API Integration", desc: "Build authentication, navigation, and primary modules." },
      { step: "03", title: "Real-Device Testing", desc: "Profile frame rendering and responsiveness on Android and iOS." },
      { step: "04", title: "Dual-Store Release", desc: "Prepare signing keys and publish to Play Store and App Store." },
    ],
    techStack: ["Flutter", "Dart", "SQLite", "Firebase", "Node.js", "PHP / Laravel", "MySQL"],
    idealFor: [
      "Organizations launching Android and iOS apps simultaneously",
      "HRMS employee self-service, School ERP, and delivery companion apps",
      "Teams upgrading legacy hybrid applications to modern native-compiled UI",
    ],
    relatedCaseStudySlug: "schoolsync-mobile",
    relatedCaseStudyLabel: "Case Study: SchoolSync Mobile App",
    relatedServices: [
      { label: "Android Application Development", to: "/android-application-development" },
      { label: "iOS Application Development", to: "/ios-application-development" },
      { label: "HRMS Software", to: "/hrms-software" },
    ],
    faqs: [
      {
        q: "Can you maintain or extend an existing Flutter codebase?",
        a: "Yes. We frequently audit, upgrade Flutter SDK versions, fix store compliance issues, and ship new modules on existing Flutter apps.",
      },
    ],
  },

  "react-and-backend-development": {
    slug: "react-and-backend-development",
    eyebrow: "React & Backend Engineering",
    h1: "React and Backend",
    highlight: "Development",
    subtitle:
      "Clean, responsive React interfaces paired with structured Node.js, PHP/Laravel, Java, or .NET server backends and relational databases.",
    seoTitle: "React & Backend Development Company India | PREPX INFOTECH",
    seoDescription:
      "Full-stack React frontend and Node.js, PHP, Laravel, .NET, Java backend development services by PREPX INFOTECH.",
    keywords:
      "React Development Company India, Node.js Backend Development, Laravel Development India, Full Stack Software Engineers",
    overviewTitle: "Reliable full-stack engineering built for long-term maintainability",
    overviewParagraphs: [
      "Enterprise web applications require clear separation between user-facing React interfaces and structured backend business logic, security checks, and database transactions.",
      "Our engineers match the backend stack—Node.js, PHP/Laravel, .NET, or Java—to your team's preferences and infrastructure environment, delivering modular, clean code ready for internal handover.",
    ],
    deliverablesTitle: "Full-stack engineering capabilities",
    deliverables: [
      {
        title: "Component-Driven React Interfaces",
        desc: "Accessible, TypeScript-typed dashboards, complex filters, and responsive enterprise tables.",
      },
      {
        title: "Node.js, Laravel, .NET & Java Backends",
        desc: "Clean REST APIs, role permissions, scheduled background jobs, and transaction integrity.",
      },
      {
        title: "Relational & NoSQL Persistence",
        desc: "Normalized MySQL and PostgreSQL schemas alongside MongoDB and Redis where appropriate.",
      },
      {
        title: "Automated Builds & Code Handover",
        desc: "Structured Git workflows, environment documentation, and clean deployment pipelines.",
      },
    ],
    processSteps: [
      { step: "01", title: "Stack & Schema Design", desc: "Select backend runtime and design normalized tables." },
      { step: "02", title: "API Contracts & Auth", desc: "Define documented REST endpoints and RBAC middleware." },
      { step: "03", title: "Frontend Integration", desc: "Connect React modules with error boundaries and validation." },
      { step: "04", title: "QA & Server Deployment", desc: "Verify production performance, backups, and security." },
    ],
    techStack: ["React", "TypeScript", "Node.js", "PHP", "Laravel", ".NET", "Java", "MySQL", "MongoDB"],
    idealFor: [
      "Companies building custom SaaS products or enterprise portals",
      "Teams hiring dedicated full-stack React + Node/Laravel engineers",
      "Organizations modernizing legacy PHP or desktop web interfaces",
    ],
    relatedCaseStudySlug: "marketpulse-dashboard",
    relatedCaseStudyLabel: "Case Study: MarketPulse Dashboard",
    relatedServices: [
      { label: "Web Application Development", to: "/web-application-development" },
      { label: "API Development", to: "/api-development" },
      { label: "Hire Developers", to: "/hire-developers" },
    ],
    faqs: [
      {
        q: "Which backend technology do you recommend for our project?",
        a: "Node.js works great for unified TypeScript teams and API-heavy apps; PHP/Laravel excels for rapid business portals; Java and .NET suit enterprise environments with existing JVM/.NET infrastructure.",
      },
    ],
  },

  "erp-development": {
    slug: "erp-development",
    eyebrow: "Enterprise Resource Planning",
    h1: "Enterprise ERP",
    highlight: "Development",
    subtitle:
      "Integrated business resource planning systems unifying procurement, inventory, GST billing, AMC maintenance, multi-branch accounts, and management reporting.",
    seoTitle: "ERP Development Company India | Custom Business ERP | PREPX INFOTECH",
    seoDescription:
      "Custom ERP software development by PREPX INFOTECH. Unify inventory, procurement, billing, multi-branch operations, and approvals in one ERP.",
    keywords:
      "ERP Development Company India, Custom ERP Software, Multi Branch ERP India, Enterprise Resource Planning Software",
    overviewTitle: "Purpose-built ERP tailored to your operational rules",
    overviewParagraphs: [
      "Rigid off-the-shelf ERP packages either cost a fortune in per-user licenses or force operations teams into complex workarounds that leave staff reverting to Excel.",
      "PREPX INFOTECH builds modular custom ERP platforms structured around your exact departments—combining purchase orders, warehouse inventory, AMC tracking, dispatch challans, HR/payroll, and GST billing under one login.",
    ],
    deliverablesTitle: "ERP modules we engineer",
    deliverables: [
      {
        title: "Procurement & Inventory Control",
        desc: "Vendor PO workflows, GRN stock inwarding, multi-warehouse transfers, and low-stock alerts.",
      },
      {
        title: "Sales, Dispatch & GST Invoicing",
        desc: "Party rate masters, quotation-to-challan conversion, GST tax splits, and credit limits.",
      },
      {
        title: "Asset & AMC Tracking",
        desc: "Equipment registers, preventive service schedules, warranty alerts, and technician logs.",
      },
      {
        title: "Branch & Executive Dashboards",
        desc: "Consolidated daily collection, stock valuation, and pending approval reports across units.",
      },
    ],
    processSteps: [
      { step: "01", title: "Departmental Process Audit", desc: "Map inventory, finance, and dispatch workflows across branches." },
      { step: "02", title: "Master Data Architecture", desc: "Structure item masters, vendor ledgers, and tax rules." },
      { step: "03", title: "Phased Module Rollout", desc: "Launch core billing/inventory first, followed by HR and reporting." },
      { step: "04", title: "Staff Onboarding & SLA", desc: "Hands-on training for branch clerks and continuous support." },
    ],
    techStack: ["React", "Node.js", "PHP / Laravel", ".NET", "Java", "MySQL", "PostgreSQL", "Flutter"],
    idealFor: [
      "Manufacturing, distribution, and multi-branch trading companies",
      "Infrastructure & AMC operators managing distributed assets",
      "Organizations consolidating disparate branch software tools",
    ],
    relatedCaseStudySlug: "liquor-manager",
    relatedCaseStudyLabel: "Case Study: Liquor Manager Inventory & POS",
    relatedServices: [
      { label: "Custom Software Development", to: "/custom-software-development" },
      { label: "HRMS Software", to: "/hrms-software" },
      { label: "School Management Software", to: "/school-management-software" },
    ],
    faqs: [
      {
        q: "Are we locked into per-user monthly license fees with custom ERP?",
        a: "No. When we develop a custom ERP for your organization, you own the codebase and deploy it for your branches without escalating per-seat SaaS fees.",
      },
    ],
  },

  "school-management-software": {
    slug: "school-management-software",
    eyebrow: "School Management Software",
    h1: "School Management",
    highlight: "Software & ERP",
    subtitle:
      "Streamline admissions, fee collection, student attendance, exam results, transport routes, and parent-teacher communication in one dependable ERP.",
    seoTitle: "School Management Software & School ERP India | PREPX INFOTECH",
    seoDescription:
      "Complete School Management Software & School ERP in India by PREPX INFOTECH. Manage admissions, fee ledgers, attendance, report cards, and parent mobile apps.",
    keywords:
      "School Management Software India, School ERP Software, School Fee Management System, Parent Teacher App",
    overviewTitle: "Built around how Indian schools and colleges operate",
    overviewParagraphs: [
      "Administrative offices spend excessive time reconciling fee registers, printing defaulter notices, generating CBSE/ICSE/State Board report cards, and handling parent enquiries manually.",
      "PREPX INFOTECH's School Management Software connects principal oversight, accounts counters, teachers, and parents on one cohesive platform—across desktop browsers and dedicated Android/iOS mobile apps.",
    ],
    deliverablesTitle: "Core School ERP modules",
    deliverables: [
      {
        title: "Admissions & Student Directory",
        desc: "Enquiry follow-ups, admission forms, section allocation, ID card printing, and Transfer Certificates (TC).",
      },
      {
        title: "Fee Ledger & Online UPI Payments",
        desc: "Class-wise fee structures, sibling/transport concessions, instant PDF receipts, and due reminders.",
      },
      {
        title: "Daily Attendance & Homework App",
        desc: "Teachers mark attendance in seconds; absent alerts and homework files reach parents immediately.",
      },
      {
        title: "Exam Marks & Report Cards",
        desc: "Subject-wise marks entry, grading rules, and customizable printable progress cards.",
      },
      {
        title: "Staff Payroll & Leave Tracking",
        desc: "Teacher attendance logs, substitute scheduling, leave approvals, and monthly salary registers.",
      },
      {
        title: "Transport & Circular Broadcasts",
        desc: "Stop-wise transport fee mapping and official notice distribution to parents.",
      },
    ],
    processSteps: [
      { step: "01", title: "Fee & Class Mapping", desc: "Import existing student lists, classes, and fee slabs cleanly." },
      { step: "02", title: "School Branding & Roles", desc: "Configure logo, receipt headers, and admin/accountant/teacher permissions." },
      { step: "03", title: "Office & Teacher Training", desc: "Hands-on walkthroughs with clerks and faculty before rollout." },
      { step: "04", title: "Parent App Rollout", desc: "Launch parent mobile access with full academic-year support." },
    ],
    techStack: ["React", "Flutter", "Node.js", "MySQL", "Razorpay / UPI", "SMS & WhatsApp APIs"],
    idealFor: [
      "K-12 schools digitizing admissions, fee counters, and report cards",
      "Multi-branch educational trusts seeking consolidated fee dashboards",
      "Colleges and coaching institutes managing student batches and installments",
    ],
    relatedCaseStudySlug: "school-erp-suite",
    relatedCaseStudyLabel: "Case Study: Integrated School ERP & App",
    relatedServices: [
      { label: "Products Overview", to: "/products" },
      { label: "HRMS Software", to: "/hrms-software" },
      { label: "Mobile App Development", to: "/mobile-app-development" },
    ],
    faqs: [
      {
        q: "Can we customize report cards and fee receipts to match our school format?",
        a: "Yes. We configure your school's emblem, grading rules, fee heads, and printable receipt layout during onboarding.",
      },
      {
        q: "Does the fee module support both cash counters and online UPI?",
        a: "Yes. Accounts clerks record cash/cheque payments at the counter alongside automated online UPI payments via the parent app.",
      },
    ],
  },

  "hospital-management-software": {
    slug: "hospital-management-software",
    eyebrow: "Hospital Management Software",
    h1: "Hospital Management",
    highlight: "Software",
    subtitle:
      "Connect reception UHID registration, OPD consultations, pathology lab reports, IPD ward beds, and pharmacy billing into one clinical system.",
    seoTitle: "Hospital Management Software India | Clinic & HMS | PREPX INFOTECH",
    seoDescription:
      "Hospital Management Software and Clinic OPD/IPD billing systems in India by PREPX INFOTECH. Manage patient UHID, doctor queues, lab reports, and pharmacy stock.",
    keywords:
      "Hospital Management Software, Clinic Management System India, OPD Billing Software, Pharmacy Inventory Software",
    overviewTitle: "Faster patient flow with structured clinical and billing records",
    overviewParagraphs: [
      "Disconnected tools at reception, consulting cabins, pathology labs, and pharmacy counters slow patient turnaround and obscure daily cash/UPI reconciliation and medicine expiry.",
      "Our Hospital Management Software gives every department one live patient UHID profile—from token booking at reception to diagnostic lab PDFs and itemized IPD discharge summaries.",
    ],
    deliverablesTitle: "Hospital & clinic modules included",
    deliverables: [
      {
        title: "Patient Registration & OPD Queue",
        desc: "Fast UHID creation, repeat visit lookup by phone, doctor scheduling, and OPD token displays.",
      },
      {
        title: "Doctor E-Prescription Console",
        desc: "Diagnosis templates, visit history, vitals recording, and clean printed prescriptions.",
      },
      {
        title: "Pathology & Diagnostic Lab",
        desc: "Sample tracking, reference-range test templates, pathologist validation, and PDF report sharing.",
      },
      {
        title: "Pharmacy Stock & Batch Billing",
        desc: "Batch-number and near-expiry alerts, purchase bills, GST retail invoicing, and returns.",
      },
      {
        title: "IPD Ward & Bed Billing",
        desc: "Admission notes, daily room/nursing charges, advance deposits, and itemized discharge bills.",
      },
      {
        title: "Management Collection Reports",
        desc: "Shift-wise cash, UPI, and card reconciliation across OPD, lab, pharmacy, and IPD.",
      },
    ],
    processSteps: [
      { step: "01", title: "Department Audit", desc: "Map OPD, IPD, diagnostic lab, and pharmacy billing flows." },
      { step: "02", title: "Master Data Setup", desc: "Load doctor schedules, lab test catalogs, room tariffs, and medicine masters." },
      { step: "03", title: "Staff Pilot Runs", desc: "Train front-desk, lab technicians, and pharmacy operators." },
      { step: "04", title: "Go-Live & Technical Support", desc: "Production rollout with daily backups and support SLA." },
    ],
    techStack: ["React", "TypeScript", "Node.js", "MySQL", "PostgreSQL", "PDF Engine", "WhatsApp API"],
    idealFor: [
      "Hospitals replacing paper registers or disconnected desktop software",
      "Multi-specialty polyclinics and diagnostic centers",
      "Healthcare groups standardizing billing and UHID records across branches",
    ],
    relatedCaseStudySlug: "hospital-opd-billing",
    relatedCaseStudyLabel: "Case Study: Hospital OPD, Lab & Billing",
    relatedServices: [
      { label: "Custom Software Development", to: "/custom-software-development" },
      { label: "HRMS Software", to: "/hrms-software" },
      { label: "Maintenance and Support", to: "/maintenance-and-support" },
    ],
    faqs: [
      {
        q: "Can we start with OPD and Billing first and enable IPD or Pharmacy later?",
        a: "Yes. Our HMS is modular, allowing clinics to deploy OPD + Lab first and activate Pharmacy or IPD modules whenever required.",
      },
    ],
  },

  "hrms-software": {
    slug: "hrms-software",
    eyebrow: "HRMS Software",
    h1: "HRMS & Payroll",
    highlight: "Software",
    subtitle:
      "Replace manual registers and month-end Excel reconciliation with GPS geo-fenced mobile attendance, leave approvals, and automated payroll.",
    seoTitle: "HRMS Software India | Attendance & Payroll System | PREPX INFOTECH",
    seoDescription:
      "Enterprise HRMS Software in India by PREPX INFOTECH. Geo-fenced mobile attendance, field staff tracking, shift rosters, leave approvals, and payroll.",
    keywords:
      "HRMS Software India, Employee Attendance App, Geo-Fenced HRMS, Payroll Management Software India",
    overviewTitle: "Accurate workforce attendance and clean month-end payroll",
    overviewParagraphs: [
      "Whether employees work across branch offices or travel daily for client visits and site inspections, reliable attendance tracking prevents payroll disputes and administrative delays.",
      "Backed by our custom HRMS & payroll architecture, we deliver mobile attendance apps paired with centralized HR portals handling geo-fenced check-ins, biometric sync, leave approvals, travel claims, and structured monthly salary sheets.",
    ],
    deliverablesTitle: "Key HRMS & payroll capabilities",
    deliverables: [
      {
        title: "Geo-Fenced & Field Attendance",
        desc: "Verify branch punches within office GPS boundaries and record field visit check-ins accurately.",
      },
      {
        title: "Shift Rosters & Overtime Rules",
        desc: "Configure branch shifts, grace minutes, half-day thresholds, and automatic overtime calculation.",
      },
      {
        title: "Leave & Expense Workflows",
        desc: "Employees submit leave and travel bills from mobile; managers review and approve rapidly.",
      },
      {
        title: "Automated Payroll & Payslips",
        desc: "Compute gross earnings, PF/ESIC/TDS deductions, salary advances, and generate PDF payslips.",
      },
    ],
    processSteps: [
      { step: "01", title: "Policy & Salary Mapping", desc: "Configure shifts, leave balances, holiday calendars, and pay heads." },
      { step: "02", title: "Branch & Staff Onboarding", desc: "Import employee directory, managers, and branch GPS coordinates." },
      { step: "03", title: "Mobile App Rollout", desc: "Deploy Android/iOS attendance app across office and field teams." },
      { step: "04", title: "Payroll Verification", desc: "Validate monthly salary register calculations alongside HR." },
    ],
    techStack: ["Flutter", "React", "Node.js", "MySQL", "GPS Geo-fencing", "PDF Payslip Engine"],
    idealFor: [
      "Multi-branch organizations managing office and field employees",
      "Inspection, logistics, sales, and service teams tracking field visits",
      "Enterprises needing custom approval tiers and biometric synchronization",
    ],
    relatedCaseStudySlug: "liquor-manager",
    relatedCaseStudyLabel: "Case Study: Liquor Manager Business Suite",
    relatedServices: [
      { label: "Flutter Development", to: "/flutter-app-development" },
      { label: "ERP Development", to: "/erp-development" },
      { label: "Custom Software Development", to: "/custom-software-development" },
    ],
    faqs: [
      {
        q: "Can it support both in-office staff and travelling field employees?",
        a: "Yes. Office staff mark attendance within branch geo-fence boundaries or biometric devices, while field staff record timestamped client/site visits.",
      },
    ],
  },

  "api-development": {
    slug: "api-development",
    eyebrow: "API Development & Integrations",
    h1: "API Development",
    highlight: "& System Integration",
    subtitle:
      "Secure RESTful API layers, payment gateway webhooks, WhatsApp Business automation, SMS/OTP services, and third-party enterprise bridges.",
    seoTitle: "API Development & Integration Services India | PREPX INFOTECH",
    seoDescription:
      "REST API development, Razorpay/UPI payment integration, WhatsApp API automation, and third-party system integration services by PREPX INFOTECH.",
    keywords:
      "API Development Company India, REST API Integration, Payment Gateway Integration, WhatsApp API Integration",
    overviewTitle: "Reliable backend APIs connecting mobile apps, web portals, and external services",
    overviewParagraphs: [
      "Modern software rarely operates in isolation. Mobile apps, web portals, payment providers, SMS gateways, biometric hardware, and accounting packages must exchange data consistently and securely.",
      "PREPX INFOTECH engineers documented REST APIs with token authentication, webhook signature verification, rate limiting, and resilient retry queues so your systems stay synchronized.",
    ],
    deliverablesTitle: "API & integration deliverables",
    deliverables: [
      {
        title: "RESTful Application APIs",
        desc: "Versioned, schema-validated endpoints serving web admin dashboards, Android, iOS, and Flutter apps.",
      },
      {
        title: "Payment & UPI Gateways",
        desc: "Production Razorpay, Stripe, PayU, and webhook reconciliation for fees, invoices, and bookings.",
      },
      {
        title: "WhatsApp, SMS & Email Automation",
        desc: "Automated fee alerts, OTP verification, appointment reminders, and PDF document delivery.",
      },
      {
        title: "Biometric & Third-Party Bridges",
        desc: "Synchronization adapters for biometric attendance devices, GPS trackers, and external ERPs.",
      },
    ],
    processSteps: [
      { step: "01", title: "Contract & Auth Spec", desc: "Define endpoints, JWT/OAuth security, and payload schemas." },
      { step: "02", title: "Service Implementation", desc: "Build controller logic, validation, and error handling." },
      { step: "03", title: "Webhook & Sandbox QA", desc: "Test payment callbacks, timeouts, and edge-case retries." },
      { step: "04", title: "Documentation & Monitoring", desc: "Deliver OpenAPI/Postman specs and uptime logging." },
    ],
    techStack: ["REST APIs", "Node.js", "PHP / Laravel", ".NET", "Java", "Firebase", "Razorpay", "WhatsApp Cloud API"],
    idealFor: [
      "Companies unifying web and mobile apps onto a single API backend",
      "Platforms integrating UPI, automated invoicing, or WhatsApp notifications",
      "Organizations connecting legacy software to modern cloud services",
    ],
    relatedCaseStudySlug: "chiku-cab-taxi-booking-application",
    relatedCaseStudyLabel: "Case Study: Chiku Cab API & Dispatch System",
    relatedServices: [
      { label: "React and Backend Development", to: "/react-and-backend-development" },
      { label: "SaaS Development", to: "/saas-development" },
      { label: "Maintenance and Support", to: "/maintenance-and-support" },
    ],
    faqs: [
      {
        q: "Do you provide Postman collections or API documentation after build?",
        a: "Yes. Every API project ships with clear endpoint documentation, authentication examples, and environment setup notes.",
      },
    ],
  },

  "saas-development": {
    slug: "saas-development",
    eyebrow: "SaaS Development",
    h1: "SaaS Product",
    highlight: "Development",
    subtitle:
      "Multi-tenant cloud software platforms featuring subscription billing, organization isolation, role-based access, and modular scalability.",
    seoTitle: "SaaS Application Development Company India | PREPX INFOTECH",
    seoDescription:
      "Build multi-tenant SaaS products, B2B cloud platforms, and subscription software with PREPX INFOTECH.",
    keywords:
      "SaaS Development Company India, Multi Tenant SaaS Architecture, B2B SaaS Developers, Startup Product Engineering",
    overviewTitle: "Product-minded SaaS engineering from MVP to multi-tenant scale",
    overviewParagraphs: [
      "Because PREPX INFOTECH builds and operates our own vertical SaaS products, we understand tenant data isolation, onboarding friction, subscription billing edges, and ongoing release discipline firsthand.",
      "We help founders and software businesses launch B2B and vertical SaaS products built with clean domain boundaries, automated onboarding, and predictable cloud infrastructure costs.",
    ],
    deliverablesTitle: "SaaS engineering deliverables",
    deliverables: [
      {
        title: "Multi-Tenant Data Isolation",
        desc: "Clean organization scoping ensuring zero cross-tenant data leakage across admin and user roles.",
      },
      {
        title: "Subscription & Plan Enforcement",
        desc: "Tiered feature limits, automated invoicing, renewal webhooks, and usage tracking.",
      },
      {
        title: "Tenant Onboarding & White-Labeling",
        desc: "Custom organization branding, subdomain support, and guided workspace setup.",
      },
      {
        title: "Super-Admin Operations Console",
        desc: "Manage tenants, monitor adoption, handle billing exceptions, and track platform health.",
      },
    ],
    processSteps: [
      { step: "01", title: "Product & Tenant Modeling", desc: "Define subscription plans, tenant boundaries, and MVP scope." },
      { step: "02", title: "UX & Dashboard Prototyping", desc: "Design clean onboarding and core operator workflows." },
      { step: "03", title: "Multi-Tenant Build", desc: "Engineer APIs, web portal, and optional companion mobile apps." },
      { step: "04", title: "Cloud Launch & Iteration", desc: "Deploy cleanly and support post-launch feature sprints." },
    ],
    techStack: ["React", "Next.js", "Node.js", "PostgreSQL", "MySQL", "MongoDB", "Firebase", "REST APIs"],
    idealFor: [
      "Founders launching vertical B2B SaaS products in India or globally",
      "Service firms packaging internal tools into subscription software",
      "Organizations migrating single-tenant client builds to multi-tenant cloud",
    ],
    relatedCaseStudySlug: "educonnect-lms",
    relatedCaseStudyLabel: "Case Study: EduConnect SaaS LMS",
    relatedServices: [
      { label: "MVP Development", to: "/mvp-development" },
      { label: "React and Backend Development", to: "/react-and-backend-development" },
      { label: "Products Overview", to: "/products" },
    ],
    faqs: [
      {
        q: "How fast can we launch an initial v1 SaaS product?",
        a: "Focused single-workflow SaaS MVPs typically launch in 6 to 8 weeks, while broader multi-role ecosystems run 10 to 16 weeks.",
      },
    ],
  },

  "maintenance-and-support": {
    slug: "maintenance-and-support",
    eyebrow: "Maintenance & Technical Support",
    h1: "Software Maintenance",
    highlight: "& Technical Support",
    subtitle:
      "Structured post-launch SLA support covering bug resolution, server & database backups, OS/Play Store updates, and continuous feature enhancements.",
    seoTitle: "Software Maintenance & Application Support Services India | PREPX INFOTECH",
    seoDescription:
      "Reliable application maintenance, bug fixes, server backups, Play Store/App Store updates, and technical support contracts by PREPX INFOTECH.",
    keywords:
      "Software Maintenance Services India, Mobile App Support SLA, Legacy Codebase Maintenance, Dedicated Support Developers",
    overviewTitle: "Keep business-critical software stable long after launch",
    overviewParagraphs: [
      "Software deployments require ongoing care as Android and iOS versions evolve, third-party payment or WhatsApp APIs update, tax rules shift, and organizational needs expand.",
      "PREPX INFOTECH offers structured monthly SLA and hourly maintenance engagements—taking over codebases we built or auditing and stabilizing existing applications from prior vendors.",
    ],
    deliverablesTitle: "Maintenance & support coverage",
    deliverables: [
      {
        title: "Application Monitoring & Bug Fixes",
        desc: "Root-cause debugging across frontend, backend APIs, and mobile crash logs.",
      },
      {
        title: "Play Store & App Store Compliance",
        desc: "SDK target updates, keystore renewals, and store policy compliance upgrades.",
      },
      {
        title: "Database Optimization & Backups",
        desc: "Scheduled automated snapshots, query indexing, and server disk/memory monitoring.",
      },
      {
        title: "Incremental Feature Enhancements",
        desc: "Dedicated monthly or hourly engineering capacity for new reports, roles, or UI updates.",
      },
    ],
    processSteps: [
      { step: "01", title: "Codebase & Server Audit", desc: "Review repositories, hosting setup, dependencies, and open issues." },
      { step: "02", title: "Backup & Monitoring Setup", desc: "Secure automated database backups and error tracking." },
      { step: "03", title: "SLA Ticket Workflow", desc: "Prioritize bug fixes and enhancement requests cleanly." },
      { step: "04", title: "Monthly Health Reporting", desc: "Share summary logs of resolved tickets and system uptime." },
    ],
    techStack: ["Flutter", "Android", "iOS", "React", "Node.js", "PHP / Laravel", ".NET", "MySQL", "MongoDB"],
    idealFor: [
      "Businesses running mission-critical ERPs, school, or hospital systems",
      "Companies taking over existing apps needing stabilization and SDK upgrades",
      "Organizations wanting predictable monthly technical support without full-time hires",
    ],
    relatedCaseStudySlug: "cloudops-automation",
    relatedCaseStudyLabel: "Case Study: CloudOps Automation & SLA",
    relatedServices: [
      { label: "Engagement Models", to: "/engagement-models" },
      { label: "Hire Developers", to: "/hire-developers" },
      { label: "Custom Software Development", to: "/custom-software-development" },
    ],
    faqs: [
      {
        q: "Can you maintain a mobile app or web portal built by another company?",
        a: "Yes. We begin with a brief repository and server audit to document dependencies and stabilize critical bugs before entering a regular support SLA.",
      },
    ],
  },

  "staff-augmentation": {
    slug: "staff-augmentation",
    eyebrow: "Dedicated Engineering Teams",
    h1: "IT Staff Augmentation &",
    highlight: "Dedicated Developers",
    subtitle:
      "Embed vetted React, Node.js, PHP/Laravel, Flutter, Android, or QA engineers directly into your team's daily workflow and Git repositories.",
    seoTitle: "IT Staff Augmentation & Dedicated Developers India | PREPX INFOTECH",
    seoDescription:
      "Scale your engineering team with PREPX INFOTECH staff augmentation. Hire vetted React, Node.js, Laravel, Flutter, and Android developers on flexible terms.",
    keywords:
      "Staff Augmentation India, Hire Dedicated Developers, Remote Engineering Team India, Contract Software Developers",
    overviewTitle: "Reliable engineers without months of hiring overhead",
    overviewParagraphs: [
      "Hiring full-time software engineers often stalls product roadmaps through months of screening and notice periods.",
      "Through PREPX INFOTECH's flexible hiring models, you interview pre-vetted engineers who work directly inside your Slack/Teams, task tracker, and Git repository on monthly, full-time, part-time, or hourly terms.",
    ],
    deliverablesTitle: "How our developer engagement works",
    deliverables: [
      {
        title: "48-Hour Profile Shortlisting",
        desc: "Matched engineer profiles aligned to your stack, seniority, and project context.",
      },
      {
        title: "Direct Technical Screening",
        desc: "Interview shortlisted engineers directly before confirming onboarding.",
      },
      {
        title: "Direct Workflow Integration",
        desc: "Developers participate in your daily standups, Jira/Trello boards, and Git reviews.",
      },
      {
        title: "Transparent Engagement Terms",
        desc: "Choose monthly dedicated, full-time, part-time, hourly, or white-label partnerships.",
      },
    ],
    processSteps: [
      { step: "01", title: "Share Role & Stack", desc: "Outline required technologies, experience level, and engagement model." },
      { step: "02", title: "Review Shortlist", desc: "Receive curated developer profiles within 48 hours." },
      { step: "03", title: "Interview Candidates", desc: "Assess technical capability and communication fit directly." },
      { step: "04", title: "Onboard & Deliver", desc: "Start active sprint contributions inside one week." },
    ],
    techStack: ["React", "Node.js", "PHP / Laravel", ".NET", "Java", "Flutter", "Android", "iOS", "MySQL", "MongoDB"],
    idealFor: [
      "Companies accelerating product delivery without long hiring cycles",
      "Agencies seeking reliable white-label development capacity",
      "Engineering leaders expanding mobile or backend bandwidth",
    ],
    relatedCaseStudySlug: "shalini-cabs-cab-booking-ride-management-app",
    relatedCaseStudyLabel: "Case Study: Shalini Cabs Delivery",
    relatedServices: [
      { label: "Hire Developers Overview", to: "/hire-developers" },
      { label: "Engagement Models", to: "/engagement-models" },
      { label: "MVP Development", to: "/mvp-development" },
    ],
    faqs: [
      {
        q: "How quickly can an engineer join our team?",
        a: "We share shortlisted profiles within 48 hours and complete onboarding within 5 to 7 business days following selection.",
      },
    ],
  },
};

// Alias route mappings so every URL resolves seamlessly
dedicatedServices["school-erp-software"] = {
  ...dedicatedServices["school-management-software"],
  slug: "school-erp-software",
};

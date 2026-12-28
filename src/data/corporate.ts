export interface CoreServiceDirectoryItem {
  num: string;
  title: string;
  category: "Enterprise & Custom" | "Web & Backend" | "Mobile Engineering" | "Domain Software & Support";
  shortDesc: string;
  slug: string;
  deliverable: string;
}

export const coreServices14: CoreServiceDirectoryItem[] = [
  {
    num: "01",
    title: "Custom Software Development",
    category: "Enterprise & Custom",
    shortDesc: "Tailored internal portals, GST billing, dispatch workflows, and role-based business operations software.",
    slug: "/custom-software-development",
    deliverable: "Bespoke web & enterprise systems",
  },
  {
    num: "02",
    title: "Website Development",
    category: "Web & Backend",
    shortDesc: "Corporate websites, institutional portals, and SEO-structured digital presence built for performance.",
    slug: "/website-development",
    deliverable: "Responsive corporate & portal sites",
  },
  {
    num: "03",
    title: "Web Application Development",
    category: "Web & Backend",
    shortDesc: "Multi-role browser portals, approval dashboards, and real-time enterprise workflows built for daily operations.",
    slug: "/web-application-development",
    deliverable: "Role-secured browser applications",
  },
  {
    num: "04",
    title: "Android Application Development",
    category: "Mobile Engineering",
    shortDesc: "Native Kotlin & Java Android applications optimized for field teams, offline caching, and Play Store rollout.",
    slug: "/android-application-development",
    deliverable: "Native Android APK / AAB builds",
  },
  {
    num: "05",
    title: "iOS Application Development",
    category: "Mobile Engineering",
    shortDesc: "Reliable Swift iOS apps adhering to Apple Human Interface guidelines and App Store review standards.",
    slug: "/ios-application-development",
    deliverable: "Native iPhone & iPad applications",
  },
  {
    num: "06",
    title: "Flutter Development",
    category: "Mobile Engineering",
    shortDesc: "Single-codebase Android & iOS applications delivering smooth native performance and rapid release cycles.",
    slug: "/flutter-app-development",
    deliverable: "Dual-platform Dart/Flutter apps",
  },
  {
    num: "07",
    title: "React and Backend Development",
    category: "Web & Backend",
    shortDesc: "Structured React frontends paired with Node.js, PHP/Laravel, Java, or .NET server architectures.",
    slug: "/react-and-backend-development",
    deliverable: "Full-stack React + API architecture",
  },
  {
    num: "08",
    title: "ERP Development",
    category: "Enterprise & Custom",
    shortDesc: "Integrated resource planning modules covering inventory, procurement, finance, multi-branch operations, and reporting.",
    slug: "/erp-development",
    deliverable: "Multi-branch enterprise ERP",
  },
  {
    num: "09",
    title: "School Management Software",
    category: "Domain Software & Support",
    shortDesc: "Complete K-12 & college ERP managing admissions, online/counter fees, attendance, exams, and parent mobile apps.",
    slug: "/school-management-software",
    deliverable: "Admin, Teacher & Parent portals",
  },
  {
    num: "10",
    title: "Hospital Management Software",
    category: "Domain Software & Support",
    shortDesc: "Connected reception UHID, OPD doctor queues, pathology diagnostics, IPD ward billing, and pharmacy stock.",
    slug: "/hospital-management-software",
    deliverable: "OPD, IPD, Lab & Pharmacy HMS",
  },
  {
    num: "11",
    title: "HRMS Software",
    category: "Domain Software & Support",
    shortDesc: "Geo-fenced mobile attendance, shift rosters, leave/travel approvals, biometric sync, and automated payroll sheets.",
    slug: "/hrms-software",
    deliverable: "Workforce attendance & payroll",
  },
  {
    num: "12",
    title: "API Development",
    category: "Web & Backend",
    shortDesc: "RESTful API gateways, payment & UPI webhooks, WhatsApp Business automation, and third-party system bridges.",
    slug: "/api-development",
    deliverable: "Documented REST & webhook APIs",
  },
  {
    num: "13",
    title: "SaaS Development",
    category: "Enterprise & Custom",
    shortDesc: "Multi-tenant subscription platforms with role isolation, billing tiers, usage analytics, and cloud scalability.",
    slug: "/saas-development",
    deliverable: "Multi-tenant cloud SaaS systems",
  },
  {
    num: "14",
    title: "Maintenance and Support",
    category: "Domain Software & Support",
    shortDesc: "Ongoing SLA technical support, OS/dependency upgrades, database backups, bug fixes, and feature enhancements.",
    slug: "/maintenance-and-support",
    deliverable: "Dedicated SLA & system upkeep",
  },
];

export interface IndustrySolutionItem {
  id: string;
  num: string;
  name: string;
  headline: string;
  description: string;
  keyModules: string[];
  recommendedLink: string;
  recommendedLabel: string;
}

export const industrySolutions7: IndustrySolutionItem[] = [
  {
    id: "education",
    num: "01",
    name: "Education",
    headline: "Schools, Universities & Coaching Institutes",
    description:
      "Digitize student admissions, class-wise fee ledgers, daily attendance, examination marksheets, and parent communication across campuses.",
    keyModules: ["Admission & TC Register", "UPI & Counter Fee Ledger", "Exam Report Cards", "Teacher & Parent Mobile Apps"],
    recommendedLink: "/school-management-software",
    recommendedLabel: "Explore School Management Software",
  },
  {
    id: "healthcare",
    num: "02",
    name: "Healthcare",
    headline: "Hospitals, Clinics & Diagnostic Labs",
    description:
      "Unify front-desk UHID registration, doctor consultation queues, diagnostic test reporting, IPD bed billing, and pharmacy batch inventory.",
    keyModules: ["OPD Token Queue & Prescriptions", "Pathology Lab PDF Reports", "Pharmacy Expiry & GST Billing", "IPD Bed & Discharge Ledgers"],
    recommendedLink: "/hospital-management-software",
    recommendedLabel: "Explore Hospital Software",
  },
  {
    id: "government",
    num: "03",
    name: "Government and Public Sector",
    headline: "Inspection Programs, Compliance & E-Governance",
    description:
      "Reliable offline-capable Android field applications and centralized web monitoring portals for inspections, infrastructure tracking, and departmental reporting.",
    keyModules: ["Geo-Tagged Site Inspection", "Offline Field Data Sync", "Department Approval Queues", "District-Level Audit Dashboards"],
    recommendedLink: "/custom-software-development",
    recommendedLabel: "Explore Custom Software",
  },
  {
    id: "manufacturing",
    num: "04",
    name: "Manufacturing",
    headline: "Plants, Production Units & Asset Maintenance",
    description:
      "Track raw material procurement, AMC preventive maintenance schedules, machine uptime logs, inventory batches, and vendor billing.",
    keyModules: ["Inventory & Bill of Materials", "AMC & Preventive Maintenance", "Vendor Purchase Ledgers", "Shift & Workforce Attendance"],
    recommendedLink: "/erp-development",
    recommendedLabel: "Explore ERP Development",
  },
  {
    id: "transport-logistics",
    num: "05",
    name: "Transport and Logistics",
    headline: "Fleet Operators, Cab Dispatch & Mineral Transit",
    description:
      "Manage passenger cab bookings, driver GPS dispatch, weighbridge tare/gross slips, transit challans, and diesel expense reconciliation.",
    keyModules: ["Real-Time Cab & Driver Apps", "Weighbridge & Challan Logs", "Diesel & Trip Settlement", "Party-Wise GST Invoicing"],
    recommendedLink: "/mobile-app-development",
    recommendedLabel: "Explore Mobility Apps",
  },
  {
    id: "retail-ecommerce",
    num: "06",
    name: "Retail and E-commerce",
    headline: "Multi-Store Retail, Vouchers & Ordering Apps",
    description:
      "Customer ordering mobile apps, digital voucher redemption workflows, store stock management, and GST retail invoicing.",
    keyModules: ["Android & iOS Storefront Apps", "Inventory & Stock Alerts", "Voucher & Loyalty Engines", "Payment Gateway Integration"],
    recommendedLink: "/mobile-app-development",
    recommendedLabel: "Explore Commerce Apps",
  },
  {
    id: "business-enterprise",
    num: "07",
    name: "Business and Enterprise",
    headline: "Multi-Branch Enterprises & Service Teams",
    description:
      "Custom internal operations portals, enterprise HRMS payroll suites, AMC contract managers, and centralized executive reporting.",
    keyModules: ["Geo-Fenced HRMS & Payroll", "AMC & Ticket Tracking", "Role-Based Access Control", "Custom API Integrations"],
    recommendedLink: "/hrms-software",
    recommendedLabel: "Explore Enterprise HRMS",
  },
];

export interface EngagementModel8Item {
  num: string;
  id: string;
  title: string;
  billingCycle: string;
  bestFor: string;
  description: string;
  deliverables: string[];
}

export const engagementModels8: EngagementModel8Item[] = [
  {
    num: "01",
    id: "fixed-scope",
    title: "Fixed-Scope Project Development",
    billingCycle: "Milestone-Based Fixed Quote",
    bestFor: "Defined web apps, mobile MVPs, and custom software",
    description:
      "Clear requirements, locked project budget, and milestone-linked payments from requirement sign-off to production release.",
    deliverables: ["Written SRS & milestone schedule", "Fixed budget & delivery dates", "Weekly staging reviews"],
  },
  {
    num: "02",
    id: "monthly-dedicated",
    title: "Monthly Dedicated Developers",
    billingCycle: "Monthly Retainer",
    bestFor: "Ongoing product development & feature backlogs",
    description:
      "Pre-vetted engineers allocated exclusively to your projects on predictable monthly billing without hiring overhead.",
    deliverables: ["100% allocation to your roadmap", "Direct daily communication", "Predictable monthly invoicing"],
  },
  {
    num: "03",
    id: "full-time",
    title: "Full-Time Developers",
    billingCycle: "160 Hours / Month",
    bestFor: "Core product teams needing continuous velocity",
    description:
      "Full-time React, Node.js, PHP/Laravel, Flutter, Android, or iOS engineers working standard business hours aligned to your team.",
    deliverables: ["8 hrs/day Monday–Friday", "Git commits inside your repo", "Sprint & standup participation"],
  },
  {
    num: "04",
    id: "part-time",
    title: "Part-Time Developers",
    billingCycle: "80 Hours / Month",
    bestFor: "Steady module enhancements & maintenance tracks",
    description:
      "Consistent part-time engineering capacity ideal for growing platforms that need reliable weekly progress without full-time cost.",
    deliverables: ["4 hrs/day structured schedule", "Dedicated engineer continuity", "Weekly progress logs"],
  },
  {
    num: "05",
    id: "hourly-support",
    title: "Hourly Development Support",
    billingCycle: "Pay-As-You-Use Hours",
    bestFor: "Bug fixes, API integrations & UI adjustments",
    description:
      "On-demand engineering hours for targeted feature additions, payment/API troubleshooting, performance fixes, and store updates.",
    deliverables: ["Pre-approved hour estimates", "Transparent time-log reports", "Fast turnaround on tickets"],
  },
  {
    num: "06",
    id: "freelance-contract",
    title: "Freelance / Contract Development",
    billingCycle: "Short-Term Contract",
    bestFor: "Burst engineering capacity & deadline sprints",
    description:
      "Contract engineers backed by PREPX INFOTECH accountability—combining contractor flexibility with agency code standards.",
    deliverables: ["NDA & IP assignment included", "Supervisor backup coverage", "Clean code handover"],
  },
  {
    num: "07",
    id: "white-label",
    title: "White-Label Development Partnership",
    billingCycle: "Agency / Partner Pricing",
    bestFor: "IT consultancies, digital agencies & system integrators",
    description:
      "Reliable backend engineering partner delivering web, mobile, and ERP builds under strict confidentiality for your client accounts.",
    deliverables: ["Strict NDA & unbranded builds", "Dedicated technical lead", "Predictable partner margins"],
  },
  {
    num: "08",
    id: "dedicated-teams",
    title: "Dedicated Development Teams",
    billingCycle: "Managed Multi-Role Pod",
    bestFor: "Large enterprise platforms & multi-app ecosystems",
    description:
      "Complete cross-functional delivery team comprising frontend, backend, mobile developers, UI/UX designer, and QA tester.",
    deliverables: ["Full-stack + mobile + QA pod", "Project coordination included", "End-to-end release ownership"],
  },
];

export const developmentProcess7 = [
  {
    step: "01",
    title: "Requirement Analysis",
    phase: "Discovery",
    desc: "Detailed discussion of business workflows, user roles, hardware/network realities, and third-party integration requirements.",
    output: "Scope Document & Functional Spec",
  },
  {
    step: "02",
    title: "Planning & Estimation",
    phase: "Architecture",
    desc: "System architecture selection, database modeling, realistic sprint breakdown, and transparent effort/timeline estimation.",
    output: "Milestone Roadmap & Cost Estimate",
  },
  {
    step: "03",
    title: "UI/UX Design",
    phase: "Interface",
    desc: "Clean wireframes and operator-friendly screen layouts reviewed with stakeholders before core engineering begins.",
    output: "Approved Screen Flows & Prototypes",
  },
  {
    step: "04",
    title: "Development",
    phase: "Engineering",
    desc: "Modular frontend, backend API, and mobile builds pushed regularly to staging with clean version control.",
    output: "Weekly Staging URLs & Test Builds",
  },
  {
    step: "05",
    title: "Testing & Quality Assurance",
    phase: "Verification",
    desc: "Functional testing, API validation, role-permission checks, and real-device testing across Android, iOS, and browsers.",
    output: "QA Sign-Off & Bug-Free Release",
  },
  {
    step: "06",
    title: "Deployment",
    phase: "Go-Live",
    desc: "Production cloud setup, SSL security, Play Store / App Store publishing, data migration, and team onboarding.",
    output: "Live Production System & Handover",
  },
  {
    step: "07",
    title: "Maintenance & Support",
    phase: "Continuity",
    desc: "Ongoing monitoring, automated backups, OS compatibility updates, bug resolution, and new module enhancements.",
    output: "Long-Term Technical SLA Support",
  },
];

export const whyChoosePrepx6 = [
  {
    num: "01",
    title: "End-to-End Software Development",
    desc: "Complete lifecycle ownership from requirement gathering and database architecture to deployment, staff onboarding, and maintenance.",
  },
  {
    num: "02",
    title: "Mobile & Web Engineering",
    desc: "Unified capability across native Android, iOS, Flutter cross-platform apps, and responsive React/backend web portals.",
  },
  {
    num: "03",
    title: "Business Process Understanding",
    desc: "Systems structured around real Indian administrative rules—fee ledgers, GST billing, shift rosters, and inspection approvals.",
  },
  {
    num: "04",
    title: "API & Backend Expertise",
    desc: "Robust server architectures built on Node.js, PHP/Laravel, Java, and .NET with payment gateways, SMS/OTP, and third-party APIs.",
  },
  {
    num: "05",
    title: "Flexible Developer Engagement",
    desc: "Engage our team on fixed-scope milestones, monthly dedicated developers, part-time allocation, or white-label agency partnerships.",
  },
  {
    num: "06",
    title: "Maintenance & Technical Support",
    desc: "Dependable post-launch continuity covering server uptime, database backups, OS store compliance, and periodic feature upgrades.",
  },
];

export const corporateTechStackCategories = [
  {
    id: "mobile",
    label: "Mobile",
    items: ["Flutter", "Android (Kotlin / Java)", "iOS (Swift)", "React Native"],
    order: 1,
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "TypeScript", "HTML5, CSS3 & Tailwind CSS"],
    order: 2,
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Node.js", "PHP", "Laravel", ".NET", "Java"],
    order: 3,
  },
  {
    id: "database",
    label: "Database",
    items: ["MySQL", "MongoDB", "SQLite", "Firebase & PostgreSQL"],
    order: 4,
  },
  {
    id: "integrations",
    label: "Integrations",
    items: ["REST APIs", "Firebase Services", "UPI / Razorpay Gateways", "WhatsApp & Third-Party Services"],
    order: 5,
  },
];


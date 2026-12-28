export interface LocationFAQ {
  q: string;
  a: string;
}

export interface LocationData {
  slug: string;
  city: string;
  state?: string;
  seoTitle: string;
  description: string;
  keywords: string;
  heroSummary: string;
  localAdvantage: string[];
  subLocations?: string[];
  faqs: LocationFAQ[];
}

export const locations: LocationData[] = [
  {
    slug: "software-development-company-in-bihar",
    city: "Bihar",
    state: "Bihar",
    seoTitle: "Software Development Company in Bihar (Patna & Chapra) | PrepX Infotech",
    description:
      "PrepX Infotech is a leading software development company in Bihar building mobile apps, custom software, School ERP, hospital management, and HRMS solutions across Patna, Chapra, Gaya, and Muzaffarpur.",
    keywords:
      "Software Company in Bihar, Software Development Company in Bihar, Software Company in Patna, Software Company in Chapra, App Development Company Bihar, School ERP Software Bihar",
    heroSummary:
      "Headquartered in Patna and Chapra, PrepX Infotech partners with schools, hospitals, field departments, and growing enterprises across Bihar to ship mobile apps, custom ERP suites, and reliable web platforms.",
    localAdvantage: [
      "On-ground engineering and discovery meetings across Patna, Chapra, Siwan, Muzaffarpur, and neighboring districts.",
      "Apps built for real district-level connectivity with offline field queues, low-data sync, and thermal receipt printing.",
      "Direct Hindi and English collaboration with founders, school principals, and hospital administrators.",
      "Complete source-code ownership in your Git repository plus long-term academic and GST billing support.",
    ],
    subLocations: ["Patna", "Chapra", "Siwan", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga", "Begusarai", "Purnia"],
    faqs: [
      {
        q: "Where is PrepX Infotech located in Bihar?",
        a: "PrepX Infotech operates out of Patna and Chapra in Bihar, working directly with institutions, startups, and businesses across all 38 districts.",
      },
      {
        q: "What types of software do you build for businesses in Bihar?",
        a: "We specialize in Android & Flutter mobile apps, School ERP & Coaching software, Hospital OPD & pharmacy billing, geo-fenced HRMS, government inspection apps, and custom GST billing portals.",
      },
      {
        q: "Can your team visit schools or offices in Patna or Chapra for demos and training?",
        a: "Yes. For organizations in Patna, Chapra, and nearby Bihar districts, our team supports both video walkthroughs and on-site staff onboarding.",
      },
    ],
  },
  {
    slug: "software-development-company-in-noida",
    city: "Noida",
    state: "Uttar Pradesh",
    seoTitle: "Software Company in Noida | Custom Web, App & SaaS Development | PrepX Infotech",
    description:
      "Partner with PrepX Infotech in Noida for custom software development, Flutter mobile apps, MVP product engineering, and dedicated full-stack developers.",
    keywords:
      "Software Company in Noida, Software Development Company in Noida, App Development Noida, Custom Software Noida, IT Outsourcing Noida",
    heroSummary:
      "Serving technology companies, EdTech teams, and SMEs across Noida Sectors 62, 63, and Noida Expressway with agile product development and dependable mobile engineering.",
    localAdvantage: [
      "Dedicated mobile and web pods that integrate seamlessly with Noida engineering managers.",
      "Deep domain strength in EdTech platforms, coaching test-series apps, and School ERP.",
      "Weekly staging builds with clean documentation and automated deployment pipelines.",
    ],
    subLocations: ["Sector 62", "Sector 63", "Sector 18", "Noida Expressway", "Greater Noida"],
    faqs: [
      {
        q: "What makes PrepX Infotech a strong software partner for Noida companies?",
        a: "We combine fast startup execution with predictable weekly staging releases, clean TypeScript/Node.js architectures, and transparent fixed-scope or retainer pricing.",
      },
      {
        q: "Do you handle both mobile app development and backend APIs?",
        a: "Yes. Our teams build complete systems covering Flutter/Android/iOS apps, React dashboards, PostgreSQL databases, and cloud hosting.",
      },
    ],
  },
  {
    slug: "software-development-company-in-lucknow",
    city: "Lucknow",
    state: "Uttar Pradesh",
    seoTitle: "Software Company in Lucknow | School ERP, Apps & Custom Software | PrepX Infotech",
    description:
      "Custom software, mobile app development, School ERP, and hospital management software solutions for organizations in Lucknow and Uttar Pradesh.",
    keywords:
      "Software Company in Lucknow, Software Development Company Lucknow, Mobile App Development Lucknow, School ERP Lucknow, Hospital Software Lucknow",
    heroSummary:
      "Helping educational institutions, healthcare providers, and commercial enterprises across Lucknow modernize admissions, billing, and mobile customer experiences.",
    localAdvantage: [
      "Tailored School ERP and Coaching Institute suites adapted for UP fee and examination formats.",
      "Multi-specialty clinic OPD, lab reporting, and pharmacy inventory modules.",
      "Responsive Hindi and English support for administrative teams and staff.",
    ],
    subLocations: ["Gomti Nagar", "Hazratganj", "Aliganj", "Indira Nagar"],
    faqs: [
      {
        q: "Do you provide School ERP and Hospital software in Lucknow?",
        a: "Yes, we deploy both ready-to-launch SaaS suites and custom-tailored School ERP and Hospital Management platforms across Lucknow.",
      },
    ],
  },
  {
    slug: "software-development-company-in-kolkata",
    city: "Kolkata",
    state: "West Bengal",
    seoTitle: "Software Company in Kolkata | Mobile Apps & Enterprise Software | PrepX Infotech",
    description:
      "PrepX Infotech delivers custom software development, mobile apps, logistics portals, and dedicated developers for businesses in Kolkata and Eastern India.",
    keywords:
      "Software Company in Kolkata, Software Development Company Kolkata, App Development Kolkata, Custom Software Eastern India",
    heroSummary:
      "Engineering reliable web applications, fleet & logistics software, and mobile apps for businesses across Salt Lake Sector V, New Town, and central Kolkata.",
    localAdvantage: [
      "Proximity and cultural alignment with Eastern India enterprises, logistics firms, and healthcare networks.",
      "Production-tested expertise in GST billing, multi-branch HRMS, and fleet dispatch tools.",
      "Transparent sprint planning and long-term maintenance SLAs.",
    ],
    subLocations: ["Salt Lake Sector V", "New Town", "Park Street", "Howrah"],
    faqs: [
      {
        q: "Can Kolkata enterprises engage PrepX Infotech for custom ERP or logistics portals?",
        a: "Yes. We build custom operations, dispatch, billing, and HRMS systems tailored to Eastern India trading, manufacturing, and service businesses.",
      },
    ],
  },
];

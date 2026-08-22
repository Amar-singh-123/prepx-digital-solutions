export interface LocationData {
  slug: string;
  city: string;
  state?: string;
  description: string;
  subLocations?: string[];
}

export const locations: LocationData[] = [
  {
    slug: "software-development-company-in-bihar",
    city: "Bihar",
    description: "PrepX Infotech is a leading software development company in Bihar, specializing in custom software, mobile apps, SaaS, AI, and Flutter development across Patna, Gaya, and more.",
  },
  {
    slug: "software-development-company-in-kolkata",
    city: "Kolkata",
    state: "West Bengal",
    description: "PrepX Infotech provides elite software engineering, mobile app development, and staff augmentation services for startups and enterprises in Kolkata.",
  },
  {
    slug: "software-development-company-in-lucknow",
    city: "Lucknow",
    state: "Uttar Pradesh",
    description: "Top-tier custom software and mobile app development services in Lucknow. We help businesses scale with robust IT solutions.",
  },
  {
    slug: "software-development-company-in-noida",
    city: "Noida",
    state: "Uttar Pradesh",
    description: "Partner with PrepX Infotech in Noida for cutting-edge SaaS development, AI/ML solutions, and enterprise software engineering.",
  },
  {
    slug: "software-development-company-in-delhi",
    city: "Delhi",
    state: "Delhi NCR",
    description: "Leading software development agency in Delhi providing custom web, mobile, and cloud solutions for rapid business growth.",
  },
  {
    slug: "software-development-company-in-gurgaon",
    city: "Gurgaon",
    state: "Haryana",
    description: "Expert software development and staff augmentation in Gurgaon. We build scalable products for the modern enterprise.",
  },
];

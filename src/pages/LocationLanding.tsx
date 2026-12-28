import { Link, Navigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { LocationData, locations } from "@/data/locations";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const LocationLanding = ({ location }: { location: LocationData }) => {
  if (!location) {
    return <Navigate to="/404" replace />;
  }

  const canonicalUrl = `https://www.prepxinfotech.com/${location.slug}`;

  const businessSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `PREPX INFOTECH PRIVATE LIMITED — Software Company in ${location.city}`,
    image: "https://www.prepxinfotech.com/logo-icon.png",
    "@id": canonicalUrl,
    url: canonicalUrl,
    telephone: "+91-9504007442",
    email: "hello@prepxinfotech.com",
    priceRange: "$$",
    description: location.description,
    areaServed: {
      "@type": location.city === "Bihar" ? "State" : "City",
      name: location.city,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city === "Bihar" ? "Patna" : location.city,
      addressRegion: location.state || location.city,
      addressCountry: "IN",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "09:30",
      closes: "18:30",
    },
  });

  const faqSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: location.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  });

  const breadcrumbSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.prepxinfotech.com/" },
      { "@type": "ListItem", position: 2, name: `Software Company in ${location.city}`, item: canonicalUrl },
    ],
  });

  const services = [
    { title: "Mobile App Development", desc: `Android, iOS, and Flutter apps built for organizations in ${location.city}.`, to: "/mobile-app-development" },
    { title: "Custom Business Software", desc: "Billing, dispatch, inspection, and workflow portals tailored to your operations.", to: "/custom-software-development" },
    { title: "Website Development", desc: "Fast, search-friendly company websites and customer portals.", to: "/website-development" },
    { title: "School ERP Software", desc: "Admissions, fee receipts, attendance, report cards, and parent mobile apps.", to: "/school-management-software" },
    { title: "Hospital Management", desc: "OPD token queues, diagnostic lab reports, IPD billing, and pharmacy stock.", to: "/hospital-management-software" },
    { title: "HRMS & Attendance", desc: "GPS geo-fenced mobile check-ins, shift rosters, and monthly payroll.", to: "/hrms-software" },
    { title: "Flutter Development", desc: "Single-codebase Android & iOS applications with clean native performance.", to: "/flutter-app-development" },
    { title: "Staff Augmentation", desc: "Dedicated React, Node.js, and Flutter engineers embedded in your sprints.", to: "/staff-augmentation" },
  ];

  const industries = ["Education & Coaching", "Healthcare & Clinics", "Government & Field Ops", "HRMS & Workforce", "Mining & Transport", "Retail & Wholesale"];
  const otherLocations = locations.filter((l) => l.slug !== location.slug);

  return (
    <Layout>
      <SEO
        title={location.seoTitle}
        description={location.description}
        canonical={canonicalUrl}
        keywords={location.keywords}
        schema={[businessSchema, faqSchema, breadcrumbSchema]}
      />

      <div className="relative bg-[#08090D] text-white pt-32 pb-20 border-b border-white/[0.08] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-40" aria-hidden="true" />
        <div className="container mx-auto px-6 relative z-10">
          <section className="max-w-4xl mb-16 pb-12 border-b border-white/[0.08]">
            <RevealBlock distance={10}>
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#9296A3] mb-6">
                <Link to="/" className="hover:text-[#F2F2F2] transition-colors">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
                <span className="text-white font-medium">Software Company in {location.city}</span>
              </nav>

              <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A78BFA] mb-3">
                {location.state || location.city} · Engineering &amp; Software Delivery
              </p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight mb-6 leading-[1.1] [text-wrap:balance]">
                Software Development Company in{" "}
                <span className="text-gradient-accent">{location.city}</span>
              </h1>
              <p className="text-base md:text-lg text-[#C7CAD3] leading-relaxed mb-8 max-w-3xl">
                {location.heroSummary}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="btn-primary-light px-7 py-3.5 font-semibold text-sm rounded-md inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/portfolio"
                  className="bg-white/[0.04] text-white border border-white/[0.14] hover:border-white/[0.28] px-7 py-3.5 font-semibold text-sm rounded-md inline-flex items-center justify-center transition-colors whitespace-nowrap"
                >
                  View Case Studies
                </Link>
              </div>
            </RevealBlock>
          </section>

          <section className="mb-16">
            <RevealBlock className="mb-10 max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-1.5">
                Capabilities
              </p>
              <h2 className="text-3xl font-bold font-display text-white mb-3">
                Software &amp; App Services in {location.city}
              </h2>
              <p className="text-[#9296A3]">
                Practical software engineering for startups, institutions, and growing businesses across {location.city}.
              </p>
            </RevealBlock>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {services.map((svc) => (
                <TiltCard key={svc.title} maxTilt={3} className="h-full">
                  <Link
                    to={svc.to}
                    className="h-full p-6 rounded-lg glass-card flex flex-col justify-between group"
                  >
                    <div>
                      <h3 className="font-display font-bold text-base mb-2 text-white group-hover:text-white transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#9296A3] mb-5 leading-relaxed">{svc.desc}</p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-[#A78BFA] group-hover:text-white inline-flex items-center gap-1 transition-colors">
                      Explore &rarr;
                    </span>
                  </Link>
                </TiltCard>
              ))}
            </div>
          </section>

          <section className="mb-16 gradient-border-box glass-panel p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <RevealBlock>
                <h2 className="text-3xl font-bold font-display text-white mb-6">
                  Why Organizations in {location.city} Choose PREPX INFOTECH
                </h2>
                <ul className="space-y-4">
                  {location.localAdvantage.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="text-[#A78BFA] mt-1 shrink-0" size={18} />
                      <span className="text-sm md:text-base text-[#C7CAD3] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </RevealBlock>
              <RevealBlock delay={0.06} className="bg-[#0C0E13] p-8 rounded-lg border border-white/[0.08]">
                <h3 className="font-bold text-lg font-display mb-5 pb-3 border-b border-white/[0.08] text-white">
                  Key Sectors We Serve
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-6">
                  {industries.map((ind) => (
                    <li key={ind} className="text-sm font-medium text-[#D1D4DD] flex items-center gap-2">
                      <span className="text-[#A78BFA] font-mono text-xs">/</span>
                      <span>{ind}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-[#9296A3] leading-relaxed pt-4 border-t border-white/[0.08]">
                  Looking for an existing deployment like School ERP or Coaching Management?{" "}
                  <Link to="/products" className="text-[#A78BFA] font-semibold hover:underline">
                    Check our ready SaaS suites &rarr;
                  </Link>
                </p>
              </RevealBlock>
            </div>
          </section>

          {location.subLocations && location.subLocations.length > 0 && (
            <section className="mb-16">
              <RevealBlock>
                <h2 className="text-2xl md:text-3xl font-bold font-display text-white mb-3">
                  Areas &amp; Districts Covered in {location.city}
                </h2>
                <p className="text-[#9296A3] max-w-2xl mb-6">
                  Our engineering team supports schools, hospitals, and commercial enterprises across {location.city}.
                </p>
              </RevealBlock>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 gradient-border-box glass-panel p-6">
                {location.subLocations.map((loc) => (
                  <div key={loc} className="flex items-center gap-2 text-[#D1D4DD] font-medium text-sm">
                    <MapPin size={15} className="text-[#A78BFA]" />
                    <span>{loc}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="mb-16 max-w-4xl">
            <RevealBlock>
              <h2 className="text-2xl md:text-3xl font-bold font-display text-white mb-6">
                Frequently Asked Questions — {location.city}
              </h2>
            </RevealBlock>
            <div className="gradient-border-box glass-panel divide-y divide-white/[0.08] overflow-hidden">
              {location.faqs.map((faq) => (
                <div key={faq.q} className="p-6 md:p-7">
                  <h3 className="font-display text-lg font-bold text-white mb-2">{faq.q}</h3>
                  <p className="text-sm md:text-base text-[#C7CAD3] leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16 pt-10 border-t border-white/[0.08]">
            <RevealBlock>
              <h2 className="text-base font-bold font-display text-white mb-4">
                Explore Other Service Regions
              </h2>
              <div className="flex flex-wrap gap-3">
                {otherLocations.map((other) => (
                  <Link
                    key={other.slug}
                    to={`/${other.slug}`}
                    className="px-4 py-2 rounded-md bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] hover:text-[#F2F2F2] text-sm font-medium text-[#D1D4DD] transition-colors"
                  >
                    Software Company in {other.city}
                  </Link>
                ))}
              </div>
            </RevealBlock>
          </section>

          <RevealBlock>
            <section className="gradient-border-box glass-panel p-10 md:p-14 text-center shadow-soft-xl">
              <h2 className="text-2xl md:text-4xl font-bold font-display mb-4 text-white">
                Planning a Software or App Project in {location.city}?
              </h2>
              <p className="text-[#C7CAD3] max-w-2xl mx-auto mb-8 text-base md:text-lg">
                Share your requirements and our technical team will respond with a practical scope and timeline.
              </p>
              <Link
                to="/contact"
                className="btn-primary-light px-7 py-3.5 font-semibold text-sm rounded-md inline-flex items-center gap-2"
              >
                <span>Schedule a Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </section>
          </RevealBlock>
        </div>
      </div>
    </Layout>
  );
};

export default LocationLanding;

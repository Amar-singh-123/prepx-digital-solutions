import { Link, Navigate } from "react-router-dom";
import { ArrowRight, CheckCircle2, ChevronRight, Layers } from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import FinalCTASection from "@/components/FinalCTASection";
import { dedicatedServices } from "@/data/servicePages";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";
import {
  cyberHeroArchImg,
  darkEngineeringStudioImg,
  hospitalReceptionDeskImg,
  mobileFieldInspectionImg,
  schoolAdminOfficeImg,
} from "@/data/illustrations";

interface DedicatedServicePageProps {
  serviceKey: string;
}

const getVisualAssets = (slug: string) => {
  if (slug.includes("mobile") || slug.includes("flutter") || slug.includes("android") || slug.includes("ios")) {
    return {
      heroImage: mobileFieldInspectionImg,
      secondaryImage: darkEngineeringStudioImg,
    };
  }
  if (slug.includes("hospital") || slug.includes("hrms")) {
    return {
      heroImage: hospitalReceptionDeskImg,
      secondaryImage: darkEngineeringStudioImg,
    };
  }
  if (slug.includes("school")) {
    return {
      heroImage: schoolAdminOfficeImg,
      secondaryImage: darkEngineeringStudioImg,
    };
  }
  return {
    heroImage: cyberHeroArchImg,
    secondaryImage: darkEngineeringStudioImg,
  };
};

const DedicatedServicePage = ({ serviceKey }: DedicatedServicePageProps) => {
  const service = dedicatedServices[serviceKey];

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const assets = getVisualAssets(service.slug);
  const canonicalUrl = `https://www.prepxinfotech.com/${service.slug}`;

  const serviceSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.h1} ${service.highlight}`,
    provider: {
      "@type": "Organization",
      name: "PREPX INFOTECH PRIVATE LIMITED",
      url: "https://www.prepxinfotech.com",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    description: service.seoDescription,
    url: canonicalUrl,
  });

  const faqSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  });

  return (
    <Layout>
      <SEO
        title={service.seoTitle}
        description={service.seoDescription}
        canonical={canonicalUrl}
        keywords={service.keywords}
        schema={[serviceSchema, faqSchema]}
      />

      {/* Hero Header */}
      <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-24 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-45" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-20 right-10 w-[380px] h-[380px] rounded-full bg-[#6366F1]/[0.07] blur-[130px]"
          aria-hidden="true"
        />
        <div className="container mx-auto max-w-6xl relative z-10 grid lg:grid-cols-12 gap-10 items-center">
          <RevealBlock className="lg:col-span-6" distance={10}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#9296A3] mb-5">
              <Link to="/" className="hover:text-[#F2F2F2] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
              <Link to="/services" className="hover:text-[#F2F2F2] transition-colors">Services</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
              <span className="text-white font-semibold">{service.eyebrow}</span>
            </nav>

            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A78BFA] mb-3">
              {service.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.12] mb-5 [text-wrap:balance]">
              {service.h1}{" "}
              <span className="text-gradient-accent">{service.highlight}</span>
            </h1>
            <p className="text-base md:text-lg text-[#C7CAD3] leading-relaxed max-w-xl mb-8">
              {service.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="btn-primary-light px-6 py-3.5 rounded-md font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <span>Request Project Scope</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={`/portfolio/${service.relatedCaseStudySlug}`}
                className="bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] text-white px-6 py-3.5 rounded-md font-semibold text-sm inline-flex items-center justify-center text-center sm:whitespace-nowrap transition-colors max-w-full"
              >
                {service.relatedCaseStudyLabel}
              </Link>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06} className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[540px] gradient-border-box p-2 glass-panel shadow-soft-xl overflow-hidden">
              <img
                src={assets.heroImage}
                alt={`${service.h1} ${service.highlight}`}
                referrerPolicy="no-referrer"
                className="w-full h-auto aspect-[4/3] object-cover rounded-md saturate-[0.6] contrast-[1.05]"
              />
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Quick Highlight Strip */}
      <section className="py-12 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-6xl">
          <div className="gradient-border-box glass-panel grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] overflow-hidden">
            {service.deliverables.slice(0, 4).map((item, idx) => (
              <div key={item.title} className="w-full p-6 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-xs font-semibold text-[#A78BFA] mb-2.5 tabular-nums">
                    0{idx + 1} · Module
                  </div>
                  <h2 className="font-display text-sm sm:text-base font-bold text-white leading-snug mb-2">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#9296A3] leading-relaxed line-clamp-3">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview, Best Suited For & Secondary Visual */}
      <section className="py-16 md:py-20 px-6 bg-[#08090D] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-6xl grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <RevealBlock className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl font-bold text-white leading-tight">
              {service.overviewTitle}
            </h2>
            {service.overviewParagraphs.map((para, idx) => (
              <p key={idx} className="text-[#C7CAD3] text-base leading-relaxed">
                {para}
              </p>
            ))}

            <div className="gradient-border-box glass-panel p-6 mt-4">
              <h3 className="font-display text-base font-bold text-white mb-4 flex items-center gap-2 pb-3 border-b border-white/[0.08]">
                <Layers className="w-4 h-4 text-[#A78BFA]" /> Best Suited For
              </h3>
              <ul className="space-y-2.5">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#C7CAD3] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06} className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[540px] gradient-border-box p-2 glass-panel overflow-hidden shadow-soft-xl">
              <img
                src={assets.secondaryImage}
                alt="PREPX INFOTECH engineering delivery workflow"
                referrerPolicy="no-referrer"
                className="w-full h-auto aspect-[4/3] object-cover rounded-md saturate-[0.6] contrast-[1.05]"
              />
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Complete Deliverables Ledger */}
      <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-6xl">
          <RevealBlock className="mb-12 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-2">
              Capabilities
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              {service.deliverablesTitle}
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {service.deliverables.map((item, i) => (
              <TiltCard key={item.title} maxTilt={3} className="h-full">
                <div className="h-full glass-card rounded-lg p-7">
                  <div className="text-xs font-mono font-semibold text-[#A78BFA] mb-3 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-[#9296A3] leading-relaxed">{item.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Stack */}
      <section className="py-16 md:py-20 px-6 bg-[#08090D] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-6xl">
          <RevealBlock className="mb-12">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-2">
              Delivery Process
            </p>
            <h2 className="font-display text-3xl font-bold text-white">
              How We Take Your Build Live
            </h2>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {service.processSteps.map((p) => (
              <div key={p.step} className="glass-card rounded-lg p-6">
                <div className="text-sm font-mono font-bold text-[#A78BFA] mb-3 tabular-nums">{p.step}</div>
                <h3 className="font-display text-base font-bold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-[#9296A3] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>

          <RevealBlock className="gradient-border-box glass-panel p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-lg font-bold text-white mb-1">Core Technology Stack</h3>
              <p className="text-sm text-[#9296A3]">Selected around maintainability, speed, and hosting economy.</p>
            </div>
            <p className="text-xs sm:text-sm font-mono font-medium text-[#A78BFA]">
              {service.techStack.join(" · ")}
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-4xl">
          <RevealBlock>
            <h2 className="font-display text-3xl font-bold text-white mb-10">
              Frequently Asked Questions
            </h2>
          </RevealBlock>
          <div className="gradient-border-box glass-panel divide-y divide-white/[0.08] overflow-hidden">
            {service.faqs.map((faq) => (
              <div key={faq.q} className="p-6 md:p-7">
                <h3 className="font-display text-lg font-bold text-white mb-2">{faq.q}</h3>
                <p className="text-sm md:text-base text-[#C7CAD3] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>

          <RevealBlock className="mt-10 pt-8 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#9296A3] mr-2">
              Related Services:
            </span>
            {service.relatedServices.map((rel) => (
              <Link
                key={rel.to}
                to={rel.to}
                className="px-4 py-2 rounded-md bg-white/[0.04] border border-white/[0.14] text-sm font-medium text-[#D1D4DD] hover:border-white/[0.28] hover:text-[#F2F2F2] transition-colors"
              >
                {rel.label}
              </Link>
            ))}
          </RevealBlock>
        </div>
      </section>

      <FinalCTASection />
    </Layout>
  );
};

export default DedicatedServicePage;

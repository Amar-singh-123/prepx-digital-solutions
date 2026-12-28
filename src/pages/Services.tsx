import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import TechStackSection from "@/components/TechStackSection";
import FinalCTASection from "@/components/FinalCTASection";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";
import { useServiceCategories } from "@/hooks/useFirestoreCatalog";
import { coreServices14 } from "@/data/corporate";

const resolveServicePath = (link?: string, title?: string): string => {
  if (link) return link;
  if (!title) return "/contact";
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `/services/${slug}`;
};

const Services = () => {
  const { data: categories = [] } = useServiceCategories();

  return (
    <Layout>
      <SEO
        title="Software, Mobile App & ERP Development Services | PREPX INFOTECH"
        description="Explore all 14 core software engineering services from PREPX INFOTECH: custom software, web & mobile apps, Flutter, ERP, School & Hospital management, HRMS, APIs, SaaS, and SLA support."
        canonical="https://www.prepxinfotech.com/services"
      />
      <PageHeader
        eyebrow="Services Directory"
        title="From MVPs and mobile apps to"
        highlight="enterprise platforms"
        description="Explore all 14 core software engineering, web, mobile, ERP, and dedicated developer services delivered by PREPX INFOTECH PRIVATE LIMITED."
        breadcrumb="Services"
      />

      {/* 14 Core Services Complete Directory */}
      <section className="py-16 lg:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto">
          <RevealBlock className="mb-10 pb-4 border-b border-white/[0.08] flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A78BFA] block mb-1.5">
                Core Capabilities ({coreServices14.length})
              </span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                Complete Engineering Services Directory
              </h2>
            </div>
            <Link to="/contact" className="text-sm font-semibold text-[#C7CAD3] hover:text-[#F2F2F2]">
              Request Custom Scope →
            </Link>
          </RevealBlock>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreServices14.map((svc) => (
              <TiltCard key={svc.num} maxTilt={3} className="h-full">
                <Link
                  to={svc.slug}
                  className="group h-full glass-card rounded-lg p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#A78BFA] font-semibold tabular-nums">
                        {svc.num} · {svc.category}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#6B7080] group-hover:text-[#A78BFA] transition-colors shrink-0" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-white mb-2 group-hover:text-white transition-colors">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[#9296A3] leading-relaxed mb-5">{svc.shortDesc}</p>
                  </div>
                  <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs gap-2">
                    <span className="font-mono text-[#6B7080] truncate">{svc.deliverable}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#C7CAD3] group-hover:text-[#A78BFA] shrink-0">
                      <span>Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Firestore Practice Groups */}
      {categories.length > 0 && (
        <section className="py-16 lg:py-20 px-6 bg-[#08090D] border-b border-white/[0.08]">
          <div className="container mx-auto space-y-14">
            {categories.map((cat, catIdx) => (
              <div key={cat.id || cat.label}>
                <RevealBlock className="mb-8 pb-4 border-b border-white/[0.08] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#A78BFA] block mb-1.5">
                      Practice {String(catIdx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                      {cat.label}
                    </h2>
                  </div>
                  <span className="text-xs font-mono text-[#9296A3] tabular-nums">
                    {cat.items?.length || 0} Capabilities
                  </span>
                </RevealBlock>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {cat.items?.map((s, i) => (
                    <Link
                      key={s.title}
                      to={resolveServicePath(s.link, s.title)}
                      className="group glass-card rounded-lg p-7 flex flex-col justify-between"
                    >
                      <div>
                        <div className="text-xs uppercase tracking-wider text-[#A78BFA] font-semibold mb-3 font-mono tabular-nums">
                          {String(i + 1).padStart(2, "0")} · Service
                        </div>
                        <h3 className="font-display text-lg font-bold text-white mb-2.5 group-hover:text-white transition-colors">
                          {s.title}
                        </h3>
                        <p className="text-sm text-[#9296A3] leading-relaxed mb-6">{s.desc}</p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C7CAD3] group-hover:text-[#A78BFA] transition-colors">
                        <span>Explore Service Details</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <TechStackSection />
      <FinalCTASection />
    </Layout>
  );
};

export default Services;

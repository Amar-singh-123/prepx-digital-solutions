import * as LucideIcons from "lucide-react";
import { ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import FinalCTASection from "@/components/FinalCTASection";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";
import { useIndustries } from "@/hooks/useFirestoreCatalog";
import { industrySolutions7 } from "@/data/corporate";

const getIconComponent = (iconName: string) => {
  const Icon = (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[iconName];
  return Icon || HelpCircle;
};

const Industries = () => {
  const { data: industries = [] } = useIndustries();

  return (
    <Layout>
      <SEO
        title="Industries We Serve | EdTech, Healthcare, Government & Enterprise | PREPX INFOTECH"
        description="Custom software and mobile apps built for Education, Healthcare, Government, HRMS, Logistics, Retail, and Enterprise operations."
        canonical="https://www.prepxinfotech.com/industries"
      />
      <PageHeader
        eyebrow="Industries"
        title="Domain experience across"
        highlight="key industries"
        description="We engineer scalable platforms, mobile applications, and automated workflows shaped around each industry's operational demands."
        breadcrumb="Industries"
      />

      {/* Core 7 Industry Solutions */}
      <section className="py-16 lg:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto">
          <RevealBlock className="mb-10 pb-4 border-b border-white/[0.08]">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-1.5">
              Sector Platforms ({industrySolutions7.length})
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Structured Industry Workflows
            </h2>
          </RevealBlock>
          <div className="grid md:grid-cols-2 gap-5">
            {industrySolutions7.map((item) => (
              <div key={item.id} className="gradient-border-box glass-panel p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-[#A78BFA] uppercase tracking-wider">
                    Sector {item.num} · {item.name}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white mt-1.5 mb-2">{item.headline}</h3>
                  <p className="text-sm text-[#9296A3] leading-relaxed mb-5">{item.description}</p>
                  <div className="grid sm:grid-cols-2 gap-2.5 mb-5">
                    {item.keyModules.map((mod) => (
                      <div key={mod} className="flex items-start gap-2 text-xs text-[#C7CAD3]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A78BFA] shrink-0 mt-0.5" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-white/[0.08]">
                  <Link
                    to={item.recommendedLink}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#C7CAD3] hover:text-[#F2F2F2]"
                  >
                    <span>{item.recommendedLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Firestore Industries Grid */}
      {industries.length > 0 && (
        <section className="py-16 lg:py-20 px-6 bg-[#08090D] border-b border-white/[0.08]">
          <div className="container mx-auto">
            <RevealBlock className="mb-10 pb-4 border-b border-white/[0.08]">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-1.5">
                Additional Domains
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Sectors We Build For
              </h2>
            </RevealBlock>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {industries.map((it) => {
                const IconComp = getIconComponent(it.icon);
                return (
                  <TiltCard key={it.id || it.name} maxTilt={3} className="h-full">
                    <div className="group h-full p-7 rounded-lg glass-card">
                      <div className="w-11 h-11 rounded-md bg-[#A78BFA]/[0.08] border border-white/[0.12] flex items-center justify-center mb-5 text-[#A78BFA] group-hover:bg-[#A78BFA]/[0.16] transition-colors">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-xl text-white mb-2 group-hover:text-white transition-colors">
                        {it.name}
                      </h3>
                      <p className="text-sm text-[#9296A3] leading-relaxed">
                        {it.desc || "Custom digital solutions, mobile apps, and cloud backends built for scale."}
                      </p>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <FinalCTASection />
    </Layout>
  );
};

export default Industries;

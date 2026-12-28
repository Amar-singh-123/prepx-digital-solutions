import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import PageHeader from "@/components/PageHeader";
import FinalCTASection from "@/components/FinalCTASection";
import { engagementModels8 } from "@/data/corporate";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const EngagementModels = () => {
  return (
    <Layout>
      <SEO
        title="Engagement Models | PREPX INFOTECH PRIVATE LIMITED"
        description="Compare 8 flexible software development and developer hiring engagement models including fixed-scope, dedicated monthly teams, time & material, and white-label partnerships."
        canonical="https://www.prepxinfotech.com/engagement-models"
      />

      <PageHeader
        eyebrow="Engagement Models"
        title="Flexible Hiring &"
        highlight="Delivery Structures"
        description="Select a commercial model aligned with your roadmap, budget predictability, and internal engineering leadership."
        breadcrumb="Engagement Models"
      />

      <section className="py-16 lg:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {engagementModels8.map((model) => (
              <TiltCard key={model.id} maxTilt={3} className="h-full">
                <div className="h-full glass-card rounded-lg p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-bold text-[#A78BFA] tabular-nums">
                        {model.num}
                      </span>
                      <span className="font-mono text-[11px] text-[#6B7080] text-right">
                        {model.billingCycle}
                      </span>
                    </div>
                    <h2 className="font-display text-lg font-bold text-white mb-2 leading-snug">
                      {model.title}
                    </h2>
                    <p className="text-sm text-[#9296A3] leading-relaxed mb-5">
                      {model.description}
                    </p>
                    <div className="space-y-2 mb-5">
                      {model.deliverables.map((d) => (
                        <div key={d} className="flex items-start gap-2 text-xs text-[#C7CAD3]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#A78BFA] shrink-0 mt-0.5" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-[#6B7080] line-clamp-1">
                      {model.bestFor}
                    </span>
                    <Link
                      to="/contact"
                      className="text-xs font-semibold text-[#C7CAD3] hover:text-[#F2F2F2] inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>

          <RevealBlock className="mt-12 gradient-border-box glass-panel p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-2">
                Need help picking the right engagement model?
              </h2>
              <p className="text-sm text-[#9296A3] leading-relaxed">
                Share your scope, timeline, and preferred stack. Our technical leads will recommend the most cost-effective structure with clear milestone governance.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/hire-developers"
                className="btn-primary-light px-5 py-2.5 text-sm font-semibold rounded-md inline-flex items-center gap-2"
              >
                <span>Hire Developers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="px-5 py-2.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.14] hover:border-white/[0.28] text-white text-sm font-semibold rounded-md transition-colors"
              >
                Schedule Call
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <FinalCTASection />
    </Layout>
  );
};

export default EngagementModels;

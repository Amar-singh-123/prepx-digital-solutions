import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { engagementModels8 } from "@/data/corporate";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const EngagementModelsSection = () => {
  return (
    <section id="engagement-models" className="relative py-16 lg:py-24 px-6 bg-[#111318] border-b border-white/[0.08] overflow-hidden">
      <div className="container mx-auto relative z-10">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Engagement Models · Hire Developers
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2] leading-tight">
              Flexible Hiring &amp; Project Delivery Models
            </h2>
            <p className="text-sm sm:text-base text-[#9296A3] mt-2">
              Engage PREPX INFOTECH for turnkey project builds, dedicated monthly software engineers, part-time capacity, or white-label agency partnerships.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/hire-developers"
              className="btn-primary-light px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-md inline-flex items-center gap-2 whitespace-nowrap group"
            >
              <span>Hire Developers</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/engagement-models"
              className="btn-secondary-dark px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap"
            >
              Compare All 8 Models
            </Link>
          </div>
        </RevealBlock>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {engagementModels8.map((model) => (
            <TiltCard key={model.id} maxTilt={3} className="h-full">
              <div className="h-full bg-[#0C0E13] border border-white/[0.08] hover:border-white/[0.2] rounded-lg p-5 flex flex-col justify-between transition-colors">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="font-mono text-xs font-medium text-[#A78BFA] tabular-nums">
                      {model.num}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#6B7080] text-right">
                      {model.billingCycle}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F2F2F2] mb-2 leading-snug">
                    {model.title}
                  </h3>
                  <p className="text-xs text-[#9296A3] leading-relaxed mb-4">
                    {model.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.08] space-y-1.5">
                  {model.deliverables.slice(0, 2).map((d) => (
                    <div key={d} className="flex items-start gap-1.5 text-[11px] font-medium text-[#C7CAD3]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#9296A3] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngagementModelsSection;

import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { whyChoosePrepx6 } from "@/data/corporate";
import { RevealBlock } from "@/components/MotionPrimitives";

const WhyUsSection = () => {
  return (
    <section id="why-us" className="relative py-16 lg:py-24 px-6 bg-[#111318] border-b border-white/[0.08] overflow-hidden">
      <div className="container mx-auto relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <RevealBlock className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-3">
            Why Choose PREPX INFOTECH
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mb-5 text-[#F2F2F2] leading-tight">
            Engineering Reliability Built for Daily Operations
          </h2>
          <p className="text-[#9296A3] text-sm sm:text-base leading-relaxed mb-7">
            Enterprise software creates value only when office staff, school administrators, hospital receptionists, and field officers can operate it every day without technical friction.
          </p>

          <div className="border-t border-b border-white/[0.08] py-5 mb-7 space-y-2.5">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#D1D4DD]">
              <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
              <span>100% Source Code &amp; Cloud Ownership</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#D1D4DD]">
              <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
              <span>Weekly Staging Builds &amp; Direct Developer Access</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#D1D4DD]">
              <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
              <span>Long-Term SLA Maintenance &amp; OS Upgrades</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 text-[#F2F2F2] hover:text-[#A78BFA] font-semibold text-sm transition-colors"
            >
              <span>Review Portfolio &amp; Systems</span>
              <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-[#9296A3] font-medium text-sm hover:text-[#F2F2F2] transition-colors"
            >
              <span>Company Overview</span>
              <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </RevealBlock>

        {/* Open Hairline-Divided Editorial Ledger */}
        <div className="lg:col-span-7 border-t border-white/[0.08] divide-y divide-white/[0.08]">
          {whyChoosePrepx6.map((p) => (
            <div
              key={p.num}
              className="py-6 sm:py-7 grid sm:grid-cols-12 gap-3 sm:gap-5 items-baseline hover:bg-white/[0.015] -mx-3 px-3 rounded transition-colors"
            >
              <div className="sm:col-span-2 font-mono text-sm font-medium text-[#A78BFA] tabular-nums">
                {p.num}
              </div>
              <div className="sm:col-span-10">
                <h3 className="font-display text-lg font-bold text-[#F2F2F2] mb-1.5">{p.title}</h3>
                <p className="text-sm text-[#9296A3] leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;

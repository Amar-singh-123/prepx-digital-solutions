import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { RevealBlock } from "@/components/MotionPrimitives";
import MagneticButton from "@/components/MagneticButton";

const FinalCTASection = () => (
  <section className="py-16 lg:py-24 px-6 bg-[#08090D] relative overflow-hidden">
    <div className="pointer-events-none absolute inset-0 cyber-grid-fine opacity-45" aria-hidden="true" />
    <div
      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[240px] rounded-full bg-gradient-to-r from-[#6366F1]/10 via-[#A78BFA]/10 to-transparent blur-3xl animate-ambient-drift"
      aria-hidden="true"
    />
    <RevealBlock className="container max-w-5xl mx-auto relative z-10">
      <div className="gradient-border-box p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 backdrop-blur-xl overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#A78BFA]/60 to-transparent animate-scan-beam"
        />
        <div className="max-w-xl">
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#A78BFA] mb-2.5 font-medium">
            Project Consultation &amp; Proposals
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3 leading-[1.18] tracking-tight text-[#F2F2F2]">
            Build your next software platform, mobile app, or dedicated team
          </h2>
          <p className="text-[#9296A3] text-sm md:text-base leading-relaxed">
            Connect directly with PREPX INFOTECH PRIVATE LIMITED. Our engineering leads share clear architecture scope, milestones, and hiring options within one business day.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
          <MagneticButton>
            <Link
              to="/contact"
              className="btn-accent-purple px-6 py-3.5 font-semibold text-sm rounded-md inline-flex items-center justify-center gap-2 whitespace-nowrap group"
            >
              <span>Request Project Quote</span>
              <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </MagneticButton>
          <Link
            to="/engagement-models"
            className="btn-secondary-dark px-6 py-3.5 font-semibold text-sm rounded-md inline-flex items-center justify-center whitespace-nowrap"
          >
            View Engagement Models
          </Link>
        </div>
      </div>
    </RevealBlock>
  </section>
);

export default FinalCTASection;

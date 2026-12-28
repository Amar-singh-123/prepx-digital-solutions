import { ArrowRight, Building2, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { darkEngineeringStudioImg } from "@/data/illustrations";
import { AnimatedCounter, ImageReveal, RevealBlock, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";
import MagneticButton from "@/components/MagneticButton";

const factualScopeMetrics = [
  { value: 14, label: "Core Services" },
  { value: 7, label: "Industry Sectors" },
  { value: 8, label: "Engagement Models" },
  { value: 7, label: "Delivery Stages" },
];

const CompanyIntroSection = () => {
  return (
    <section
      id="about-prepx"
      className="relative py-16 lg:py-24 px-6 bg-[#111318] border-b border-white/[0.08] overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 cyber-grid-fine opacity-45" aria-hidden="true" />

      <div className="container mx-auto relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <RevealBlock className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA]">
            <Building2 className="w-4 h-4" />
            <span>About PREPX INFOTECH PRIVATE LIMITED</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-[#F2F2F2] leading-tight">
            Reliable Software Engineering, ERP Systems &amp; Dedicated Development Capacity
          </h2>

          <p className="text-sm sm:text-base text-[#C7CAD3] leading-relaxed">
            Headquartered in Patna and Chapra (Bihar), <strong className="text-[#F2F2F2]">PREPX INFOTECH PRIVATE LIMITED</strong> partners with enterprises, educational institutions, healthcare providers, public-sector operations, and technology startups across India.
          </p>

          <p className="text-sm sm:text-base text-[#9296A3] leading-relaxed">
            Our delivery combines practical business process analysis with disciplined software engineering—building bespoke web platforms, native Android and iOS mobile apps, Flutter cross-platform suites, and multi-branch ERP/HRMS software with full source code ownership.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 pt-1">
            {[
              "Full-Lifecycle Software Engineering",
              "Direct Engineer & Tech-Lead Access",
              "Pan-India & Offshore Team Delivery",
              "Long-Term Maintenance & SLA Support",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2.5 text-sm font-medium text-[#D1D4DD]">
                <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                <span>{point}</span>
              </div>
            ))}
          </div>

          <StaggerGrid className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
            {factualScopeMetrics.map((metric) => (
              <StaggerItem
                key={metric.label}
                className="p-3.5 rounded-lg bg-[#08090D]/70 border border-white/[0.08] hover:border-[#A78BFA]/30 transition-colors"
              >
                <div className="font-display text-2xl font-bold text-[#F2F2F2] leading-none mb-1.5">
                  <AnimatedCounter target={metric.value} />
                </div>
                <div className="text-[11px] font-mono text-[#9296A3] uppercase tracking-wider leading-tight">
                  {metric.label}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="pt-3 flex flex-wrap items-center gap-4">
            <MagneticButton strength={0.14}>
              <Link
                to="/about"
                className="btn-primary-light px-5 py-2.5 text-sm font-semibold rounded-md inline-flex items-center gap-2 group"
              >
                <span>Company Profile &amp; Governance</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </MagneticButton>
            <Link
              to="/services"
              className="text-sm font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors"
            >
              Explore 14 Core Services →
            </Link>
          </div>
        </RevealBlock>

        <div className="lg:col-span-6">
          <ImageReveal>
            <div className="rounded-xl border border-white/[0.1] bg-[#0C0E13] p-2 shadow-soft-xl">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={darkEngineeringStudioImg}
                  alt="PREPX INFOTECH software engineering team reviewing enterprise system architecture"
                  className="w-full h-auto aspect-[4/3] object-cover saturate-[0.55] contrast-[1.05] transition-transform duration-700 hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090D]/75 via-transparent to-transparent" />
              </div>
              <div className="px-4 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#F2F2F2]">
                  PREPX INFOTECH PRIVATE LIMITED · Patna &amp; Chapra
                </span>
                <span className="font-mono text-[#9296A3]">
                  Enterprise Software · Mobile · ERP · Staff Pods
                </span>
              </div>
            </div>
          </ImageReveal>
        </div>
      </div>
    </section>
  );
};

export default CompanyIntroSection;

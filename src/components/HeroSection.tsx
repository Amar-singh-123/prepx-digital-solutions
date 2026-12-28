import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronDown, Terminal } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CyberCanvasBackground from "@/components/CyberCanvasBackground";
import MagneticButton from "@/components/MagneticButton";
import SystemPreviewFrame, { type SystemPreviewType } from "@/components/SystemPreviewFrame";
import { cyberHeroArchImg } from "@/data/illustrations";
import { easeOutExpo } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const heroSystems: Array<{
  id: SystemPreviewType;
  tabLabel: string;
  caption: string;
  to: string;
}> = [
  {
    id: "school-erp",
    tabLabel: "School & ERP",
    caption: "Multi-Role Admissions, Fee Ledgers & Mobile Parent Portals",
    to: "/school-management-software",
  },
  {
    id: "hospital-hms",
    tabLabel: "Hospital HMS",
    caption: "OPD Queues, Pathology Lab PDFs & Pharmacy GST Billing",
    to: "/hospital-management-software",
  },
  {
    id: "hrms-suite",
    tabLabel: "HRMS & Payroll",
    caption: "Enterprise Geo-Attendance, Shift Rosters & Payroll Suite",
    to: "/hrms-software",
  },
];

const corePillars = [
  {
    num: "01",
    label: "Custom Software & ERPs",
    sub: "Enterprise workflows, billing & multi-branch systems",
    to: "/custom-software-development",
  },
  {
    num: "02",
    label: "Mobile App Engineering",
    sub: "Android, iOS & Flutter apps built for production",
    to: "/mobile-app-development",
  },
  {
    num: "03",
    label: "Industry Software Suites",
    sub: "School ERP, Hospital HMS & Payroll HRMS",
    to: "/solutions",
  },
  {
    num: "04",
    label: "Dedicated Developers",
    sub: "8 flexible hiring & white-label engagement models",
    to: "/hire-developers",
  },
];

const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<SystemPreviewType>("school-erp");
  const currentSystem = heroSystems.find((s) => s.id === activeTab) ?? heroSystems[0];
  const heroRef = useRef<HTMLElement | null>(null);
  const bgImageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-word-inner", {
        yPercent: 112,
        opacity: 0,
        duration: 0.72,
        stagger: 0.055,
        clearProps: "transform,opacity",
      })
        .from(
          ".hero-reveal",
          {
            y: 22,
            opacity: 0,
            duration: 0.68,
            stagger: 0.075,
            clearProps: "transform,opacity",
          },
          "-=0.45"
        )
        .from(
          ".hero-pillar",
          {
            y: 16,
            opacity: 0,
            duration: 0.56,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          "-=0.32"
        );

      if (bgImageRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: 11,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }

      gsap.to(".hero-orb-parallax", {
        yPercent: -18,
        rotation: 8,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative pt-24 lg:pt-28 pb-10 lg:pb-14 px-4 sm:px-6 bg-[#08090D] overflow-hidden border-b border-white/[0.08]"
    >
      {/* Muted monochrome architectural backdrop with subtle scroll parallax */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          ref={bgImageRef}
          src={cyberHeroArchImg}
          alt=""
          className="w-full h-full object-cover opacity-[0.18] grayscale-[0.7] contrast-[1.08] will-change-transform"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#08090D]/85 via-[#08090D]/80 to-[#08090D]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090D] via-[#08090D]/75 to-transparent" />
      </div>

      {/* Subtle architectural grid & calm particle field */}
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-55" aria-hidden="true" />
      <CyberCanvasBackground className="opacity-65" />

      {/* Restrained indigo & lavender atmospheric lighting */}
      <div
        className="pointer-events-none absolute -top-32 right-[12%] w-[440px] h-[440px] rounded-full bg-[#6366F1]/[0.07] blur-[130px] animate-ambient-drift"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 left-[8%] w-[360px] h-[360px] rounded-full bg-[#A78BFA]/[0.05] blur-[130px] animate-ambient-drift-slow"
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute bottom-0 inset-x-0 h-px subtle-hairline" aria-hidden="true" />

      <div className="container mx-auto relative z-10 px-0 sm:px-2">
        <div className="grid lg:grid-cols-12 gap-9 lg:gap-12 items-center pb-10 lg:pb-12 border-b border-white/[0.08]">
          {/* Left Editorial Value Proposition */}
          <div className="lg:col-span-6 min-w-0">
            <div className="hero-reveal inline-flex items-center gap-2 max-w-full px-3 py-1.5 rounded bg-white/[0.03] border border-white/[0.1] text-[10px] sm:text-[11px] font-mono font-medium uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#C7CAD3] mb-4 sm:mb-5">
              <Terminal className="w-3.5 h-3.5 text-[#A78BFA] shrink-0" />
              <span className="truncate sm:whitespace-normal">PREPX INFOTECH PRIVATE LIMITED · INDIA</span>
            </div>

            <h1
              className="font-display font-bold text-[#F2F2F2] leading-[1.08] tracking-[-0.03em] mb-4 sm:mb-5 break-words"
              style={{ fontSize: "clamp(1.82rem, 3.65vw, 3.25rem)" }}
            >
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em]">
                <span className="hero-word-inner inline-block">Enterprise</span>
              </span>
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em]">
                <span className="hero-word-inner inline-block">Software,</span>
              </span>
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em]">
                <span className="hero-word-inner inline-block text-gradient-accent">Mobile Apps, ERP</span>
              </span>
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em]">
                <span className="hero-word-inner inline-block">Solutions</span>
              </span>
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em]">
                <span className="hero-word-inner inline-block">&amp;</span>
              </span>
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em] mr-[0.26em]">
                <span className="hero-word-inner inline-block">Dedicated</span>
              </span>
              <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
                <span className="hero-word-inner inline-block">Developers</span>
              </span>
            </h1>

            <p className="hero-reveal text-sm sm:text-base text-[#9296A3] leading-relaxed max-w-xl mb-5 sm:mb-6">
              An Indian IT &amp; software engineering company delivering custom business software, Android &amp; iOS applications, ERP and automation platforms, and dedicated development teams for enterprises, institutions, and growing businesses.
            </p>

            <div className="hero-reveal grid sm:grid-cols-2 gap-2.5 mb-6 sm:mb-7 text-xs sm:text-sm text-[#D1D4DD] font-medium">
              {[
                "Custom Software & ERP Development",
                "Android, iOS & Flutter Mobile Apps",
                "School, Hospital & HRMS Solutions",
                "Dedicated Full-Time & Contract Teams",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
                  <span className="leading-snug">{item}</span>
                </div>
              ))}
            </div>

            <div className="hero-reveal flex flex-wrap items-center gap-3">
              <MagneticButton>
                <Link
                  to="/contact"
                  className="btn-primary-light px-5 py-2.5 sm:py-3 text-sm font-semibold rounded-md inline-flex items-center gap-2 whitespace-nowrap group"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </MagneticButton>
              <MagneticButton strength={0.14}>
                <Link
                  to="/hire-developers"
                  className="btn-secondary-dark px-5 py-2.5 sm:py-3 text-sm font-semibold rounded-md inline-block whitespace-nowrap"
                >
                  Hire Dedicated Developers
                </Link>
              </MagneticButton>
              <Link
                to="/portfolio"
                className="text-sm font-medium text-[#9296A3] hover:text-[#F2F2F2] px-1.5 py-2 transition-colors whitespace-nowrap"
              >
                View Case Studies →
              </Link>
            </div>
          </div>

          {/* Right Graphite Interactive System Console with Subtle 3D Ambient Orbital Geometry */}
          <div className="lg:col-span-6 min-w-0 hero-reveal relative">
            {/* Subtle 3D-style abstract orbital ring */}
            <div
              aria-hidden="true"
              className="hero-orb-parallax pointer-events-none hidden lg:block absolute -top-12 -right-12 w-56 h-56 -z-10"
              style={{ perspective: "900px" }}
            >
              <div className="w-full h-full rounded-full border border-[#A78BFA]/20 animate-float-orb-3d shadow-[0_0_40px_-14px_rgba(167,139,250,0.3)]" />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute -bottom-8 -left-8 w-28 h-28 rounded-xl border border-white/[0.08] bg-white/[0.015] animate-float-plane-3d -z-10"
            />

            <div className="gradient-border-box p-3.5 sm:p-5 glass-panel shadow-soft-xl max-w-full overflow-hidden relative">
              {/* Subtle horizontal light beam sweep */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#A78BFA]/55 to-transparent animate-scan-beam"
              />
              <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
                <span className="text-[10px] sm:text-[11px] font-mono font-medium uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#9296A3] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] shrink-0" aria-hidden="true" />
                  Production Systems Showcase
                </span>
                <div
                  className="flex flex-wrap items-center bg-[#08090D] border border-white/[0.08] rounded p-0.5 gap-0.5 max-w-full"
                  role="tablist"
                  aria-label="Preview enterprise software suites"
                >
                  {heroSystems.map((sys) => {
                    const active = activeTab === sys.id;
                    return (
                      <button
                        key={sys.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(sys.id)}
                        className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-medium rounded-sm transition-colors whitespace-nowrap ${
                          active
                            ? "bg-[#1B1D24] text-[#F2F2F2] border border-white/[0.12]"
                            : "text-[#9296A3] hover:text-[#F2F2F2] border border-transparent"
                        }`}
                      >
                        {sys.tabLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="min-h-[240px] sm:min-h-[280px] overflow-x-auto">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: easeOutExpo }}
                  >
                    <SystemPreviewFrame type={activeTab} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-3.5 pt-3 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#9296A3] font-medium min-w-0">{currentSystem.caption}</span>
                <Link
                  to={currentSystem.to}
                  className="font-semibold text-[#F2F2F2] hover:text-[#A78BFA] transition-colors inline-flex items-center gap-1 whitespace-nowrap shrink-0"
                >
                  <span>Inspect Specification</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4 Practice Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] pt-6">
          {corePillars.map((item, idx) => (
            <Link
              key={item.num}
              to={item.to}
              className={`hero-pillar group py-4 sm:py-2 ${
                idx === 0 ? "sm:pr-6" : idx === 3 ? "sm:pl-6" : "sm:px-6"
              } flex items-start justify-between gap-3 transition-colors`}
            >
              <div className="min-w-0">
                <div className="font-mono text-[11px] font-medium text-[#6B7080] group-hover:text-[#A78BFA] transition-colors tabular-nums mb-1">
                  {item.num}
                </div>
                <div className="font-display text-sm font-semibold text-[#F2F2F2] group-hover:text-white transition-colors">
                  {item.label}
                </div>
                <div className="text-xs text-[#9296A3] mt-0.5 leading-snug">{item.sub}</div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#6B7080] group-hover:text-[#A78BFA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
            </Link>
          ))}
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="hidden md:flex justify-center pt-5">
          <a
            href="#about-prepx"
            aria-label="Scroll to company overview"
            className="inline-flex flex-col items-center gap-1 text-[10px] font-mono uppercase tracking-[0.2em] text-[#6B7080] hover:text-[#F2F2F2] transition-colors"
          >
            <span>Scroll</span>
            <ChevronDown className="w-3.5 h-3.5 animate-float-smooth" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

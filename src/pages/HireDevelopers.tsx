import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import TechStackSection from "@/components/TechStackSection";
import { engagementModels8 } from "@/data/corporate";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const steps = [
  { n: "01", title: "Share your requirement", desc: "Send us role, skills, seniority, and timeline." },
  { n: "02", title: "We shortlist in 48 hours", desc: "Pre-vetted profiles matched to your stack and domain." },
  { n: "03", title: "Interview & select", desc: "You interview candidates and choose the right fit." },
  { n: "04", title: "Onboard within a week", desc: "Developer joins your team and starts shipping fast." },
];

const expertise = [
  { label: "Mobile", items: ["Android (Kotlin/Java)", "iOS (Swift)", "React Native", "Flutter"] },
  { label: "Frontend", items: ["React", "Angular", "Vue", "Next.js"] },
  { label: "Backend", items: ["Node.js", "Python/Django", "Java/Spring", "PHP/Laravel", ".NET"] },
  { label: "Database", items: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"] },
  { label: "Cloud/DevOps", items: ["AWS", "Azure", "GCP", "Docker", "Kubernetes"] },
  { label: "QA & Testing", items: ["Manual QA", "Playwright / Cypress", "API Automation"] },
];

const benefits = [
  "Pre-vetted talent pool",
  "Flexible contracts (monthly, hourly, project-based)",
  "No recruitment overhead",
  "Direct communication with developers",
  "Replace a developer free of charge if not a fit",
];

const HireDevelopers = () => (
  <Layout>
    <SEO
      title="Hire Dedicated Developers & Staff Augmentation India | PREPX INFOTECH"
      description="Hire pre-vetted React, Node.js, Flutter, Android, and QA engineers from PREPX INFOTECH on 8 flexible engagement models."
      canonical="https://www.prepxinfotech.com/hire-developers"
    />
    <PageHeader
      eyebrow="Hire Developers"
      title="Hire Pre-Vetted Developers in"
      highlight="48 Hours"
      description="Scale your engineering team without the overhead of recruiting. Choose from 8 flexible hiring and white-label delivery models."
      breadcrumb="Hire Developers"
    />

    <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
      <div className="container mx-auto">
        <RevealBlock className="mb-10 pb-4 border-b border-white/[0.08] flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-1.5">
              Team Topologies
            </p>
            <h2 className="font-display text-3xl font-bold text-white">8 Flexible Engagement Models</h2>
          </div>
          <Link to="/engagement-models" className="text-sm font-semibold text-[#C7CAD3] hover:text-[#F2F2F2]">
            Compare Models →
          </Link>
        </RevealBlock>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {engagementModels8.map((m) => (
            <TiltCard key={m.id} maxTilt={3} className="h-full">
              <div className="h-full glass-card rounded-lg p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold text-[#A78BFA] tabular-nums">{m.num}</span>
                    <span className="text-[11px] font-mono text-[#6B7080]">{m.billingCycle}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-white mb-2 leading-snug">{m.title}</h3>
                  <p className="text-xs text-[#9296A3] leading-relaxed">{m.description}</p>
                </div>
                <div className="pt-3 mt-4 border-t border-white/[0.08] text-[11px] font-mono text-[#6B7080]">
                  {m.bestFor}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 px-6 bg-[#08090D] border-b border-white/[0.08]">
      <div className="container mx-auto">
        <RevealBlock className="mb-10 pb-4 border-b border-white/[0.08]">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-1.5">
            Fast Onboarding
          </p>
          <h2 className="font-display text-3xl font-bold text-white">Hiring Process</h2>
        </RevealBlock>
        <div className="gradient-border-box glass-panel grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] overflow-hidden">
          {steps.map((s) => (
            <div key={s.n} className="p-7">
              <div className="text-xs uppercase tracking-wider text-[#A78BFA] font-semibold font-mono mb-3 tabular-nums">
                Step {s.n}
              </div>
              <h3 className="font-display text-lg font-bold text-white mb-2">{s.title}</h3>
              <p className="text-sm text-[#9296A3] leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
      <div className="container mx-auto">
        <RevealBlock className="mb-10 pb-4 border-b border-white/[0.08]">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-1.5">
            Skills &amp; Roles
          </p>
          <h2 className="font-display text-3xl font-bold text-white">Technology Expertise</h2>
        </RevealBlock>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {expertise.map((g) => (
            <div key={g.label} className="glass-card rounded-lg p-7">
              <div className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] mb-4 pb-3 border-b border-white/[0.08] font-semibold">
                {g.label}
              </div>
              <ul className="space-y-2.5">
                {g.items.map((t) => (
                  <li key={t} className="text-sm font-medium text-[#D1D4DD] flex items-center gap-2.5">
                    <span className="text-[#A78BFA] font-mono text-xs">/</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 px-6 bg-[#08090D] border-b border-white/[0.08]">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 lg:gap-14 items-center">
        <RevealBlock>
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-3">
            Zero-Friction Scaling
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 leading-tight text-white">
            Why hire from <span className="text-gradient-accent">PREPX</span>
          </h2>
          <p className="text-[#9296A3] mb-8 leading-relaxed">
            We focus on technical fit, communication, and reliable execution — not headcount.
          </p>
          <Link
            to="/contact"
            className="btn-primary-light inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-sm"
          >
            <span>Talk to Our Hiring Team</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealBlock>
        <RevealBlock delay={0.06}>
          <ul className="gradient-border-box glass-panel divide-y divide-white/[0.08] px-6">
            {benefits.map((b) => (
              <li key={b} className="flex items-center gap-3 py-4 text-sm md:text-base text-[#D1D4DD] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </RevealBlock>
      </div>
    </section>

    <TechStackSection />
  </Layout>
);

export default HireDevelopers;

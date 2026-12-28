import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import FinalCTASection from "@/components/FinalCTASection";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const process = [
  { n: "01", title: "Discovery & Scoping", desc: "Define the core problem and must-have features." },
  { n: "02", title: "UI/UX Prototyping", desc: "Clickable prototypes before a line of code is written." },
  { n: "03", title: "Agile Build Sprints", desc: "Weekly sprints with visible, demoable progress." },
  { n: "04", title: "Testing & QA", desc: "Functional, performance, and usability testing." },
  { n: "05", title: "Launch", desc: "Deploy to app stores and production environments." },
  { n: "06", title: "Iterate", desc: "Post-launch support and feature roadmap planning." },
];

const tiers = [
  { name: "Lean MVP", best: "Validating a single core feature", time: "4–6 weeks" },
  { name: "Standard MVP", best: "Multi-feature product with auth, payments, dashboard", time: "8–12 weeks" },
  { name: "Advanced MVP", best: "Complex platforms (marketplace, SaaS, multi-role)", time: "12–16 weeks" },
];

const reasons = [
  "Fixed-scope, fixed-timeline delivery",
  "Founder-friendly milestones",
  "Built-in product thinking — we build our own SaaS too",
  "Post-MVP scaling support",
];

const MVPDevelopment = () => (
  <Layout>
    <SEO
      title="MVP Development Company India | Launch in 6–8 Weeks | PREPX INFOTECH"
      description="Build and launch your startup MVP in 6–8 weeks with PREPX INFOTECH. Fixed-scope agile sprints covering UI/UX, mobile, web, and cloud deployment."
      canonical="https://www.prepxinfotech.com/mvp-development"
    />
    <PageHeader
      eyebrow="MVP & Startup Product Development"
      title="From Idea to MVP in as little as"
      highlight="6–8 Weeks"
      description="We help founders validate ideas fast with lean, scalable MVPs — without burning your entire runway."
      breadcrumb="MVP Development"
    />

    <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
      <div className="container mx-auto">
        <RevealBlock className="mb-10 pb-4 border-b border-white/[0.08]">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-1.5">
            Sprint Execution
          </p>
          <h2 className="font-display text-3xl font-bold text-white">Our MVP Process</h2>
        </RevealBlock>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {process.map((p) => (
            <TiltCard key={p.n} maxTilt={3} className="h-full">
              <div className="h-full glass-card rounded-lg p-8">
                <div className="text-xs font-mono font-bold text-[#A78BFA] mb-3 tabular-nums">
                  {p.n} · Stage
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-[#9296A3] leading-relaxed">{p.desc}</p>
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
            Scope Tiers
          </p>
          <h2 className="font-display text-3xl font-bold text-white">MVP Packages</h2>
        </RevealBlock>
        <div className="gradient-border-box glass-panel grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/[0.08] overflow-hidden">
          {tiers.map((t) => (
            <div key={t.name} className="p-8">
              <div className="text-xs font-mono uppercase tracking-wider text-[#A78BFA] font-semibold mb-3">
                {t.time}
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-3">{t.name}</h3>
              <p className="text-sm text-[#9296A3] leading-relaxed">Best for: {t.best}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
      <div className="container mx-auto grid lg:grid-cols-2 gap-12 lg:gap-14 items-center">
        <RevealBlock>
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-3">
            Built For Founders
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 leading-tight text-white">
            Why startups choose <span className="text-gradient-accent">PREPX</span>
          </h2>
          <p className="text-[#9296A3] mb-8 leading-relaxed">
            We bring engineering discipline and product instincts to every founder we work with.
          </p>
          <Link
            to="/contact"
            className="btn-primary-light inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-sm"
          >
            <span>Book a Free MVP Scoping Call</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealBlock>
        <RevealBlock delay={0.06}>
          <ul className="gradient-border-box glass-panel divide-y divide-white/[0.08] px-6">
            {reasons.map((b) => (
              <li key={b} className="flex items-center gap-3 py-4 text-sm md:text-base text-[#D1D4DD] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </RevealBlock>
      </div>
    </section>

    <FinalCTASection />
  </Layout>
);

export default MVPDevelopment;

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const deliveryPhases = [
  {
    step: "01",
    title: "Discovery & Technical Scoping",
    timeline: "Week 1",
    detail: "We map every operational workflow—fee counters, field offline states, user roles, GST formats, and third-party APIs—producing a concrete milestone spec before coding starts.",
  },
  {
    step: "02",
    title: "Interface Design & Database Schema",
    timeline: "Week 2",
    detail: "Interactive screen wireframes and normalized PostgreSQL/Firestore schemas approved cleanly so clerks, field officers, doctors, and managers have zero friction on day one.",
  },
  {
    step: "03",
    title: "Weekly Staging Sprint Builds",
    timeline: "Weeks 3–6",
    detail: "Every week ends with a testable web URL and Android APK pushed directly to your Git repository, allowing live feedback instead of end-of-project surprises.",
  },
  {
    step: "04",
    title: "Security, Offline & Hardware QA",
    timeline: "Week 7",
    detail: "Stress-tested for low-bandwidth networks, thermal printers, biometric scanners, role permissions, and input validation.",
  },
  {
    step: "05",
    title: "Launch, Staff Training & SLA Continuity",
    timeline: "Ongoing",
    detail: "Smooth cloud launch, on-site or video staff onboarding, and long-term maintenance for OS upgrades, tax rule adjustments, and new feature sprints.",
  },
];

const whyChoosePoints = [
  {
    num: "A.",
    title: "100% Source Code & Cloud Ownership",
    desc: "All repositories, cloud buckets, Play Store listings, and database credentials live under your organization from commit zero.",
  },
  {
    num: "B.",
    title: "Built for Real Low-Bandwidth Environments",
    desc: "We engineer offline inspection queues, cached SQLite mobile views, and lightweight web bundles that stay fast beyond metro fiber networks.",
  },
  {
    num: "C.",
    title: "Direct Access to Senior Engineers",
    desc: "Collaborate in clear Hindi or English directly with the tech lead and engineers writing your APIs and UI.",
  },
  {
    num: "D.",
    title: "Proven Domain Platforms Already Shipped",
    desc: "Because we maintain live School ERP, Coaching SaaS, and Restaurant POS suites, your project reuses battle-tested billing and auth architecture.",
  },
];

const ProcessAndWhySection = () => {
  const [activePhase, setActivePhase] = useState(0);
  const current = deliveryPhases[activePhase];

  return (
    <section id="process" className="py-24 px-6 bg-[#0D0E12] border-b border-white/10">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Interactive Development Process */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-3">
              05 · Development Process
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F4F4F0] leading-tight mb-8">
              Predictable engineering sprints from blueprint to launch.
            </h2>

            <div className="border border-white/15 bg-[#111215]">
              <div className="grid grid-cols-5 border-b border-white/15 divide-x divide-white/15">
                {deliveryPhases.map((phase, idx) => (
                  <button
                    key={phase.step}
                    type="button"
                    onClick={() => setActivePhase(idx)}
                    className={`py-4 px-2 text-center font-mono text-xs transition-colors ${
                      idx === activePhase
                        ? "bg-primary text-primary-foreground font-bold"
                        : "text-zinc-400 hover:text-white hover:bg-[#16181E]"
                    }`}
                  >
                    {phase.step}
                  </button>
                ))}
              </div>

              <div className="p-7 sm:p-9 min-h-[220px] flex flex-col justify-between bg-[#131419]">
                <div>
                  <div className="font-mono text-xs text-primary uppercase tracking-wider mb-3">
                    Phase {current.step} · {current.timeline}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F4F4F0] mb-3">
                    {current.title}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {current.detail}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span>Transparent Jira / Git Sprint Cadence</span>
                  <Link to="/contact" className="text-primary hover:underline inline-flex items-center gap-1">
                    Start Discovery <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Why Choose PrepX */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400 mb-3">
              06 · Why Choose PrepX
            </p>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-[#F4F4F0] leading-tight mb-8">
              Engineering standards you keep forever.
            </h3>

            <div className="border-t border-white/15 divide-y divide-white/15">
              {whyChoosePoints.map((pt) => (
                <div key={pt.num} className="py-5 grid grid-cols-12 gap-3 items-baseline">
                  <div className="col-span-2 font-mono text-xs text-primary font-bold">
                    {pt.num}
                  </div>
                  <div className="col-span-10">
                    <h4 className="font-display text-base font-bold text-[#F4F4F0] mb-1">
                      {pt.title}
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">{pt.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessAndWhySection;

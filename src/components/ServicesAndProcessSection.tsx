import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealBlock } from "@/components/MotionPrimitives";
import { easeOutExpo } from "@/lib/motion";
import { useServiceCategories, useServices, useTechStacks } from "@/hooks/useFirestoreCatalog";

const resolveServiceLink = (link?: string, title?: string): string => {
  if (link) return link;
  if (!title) return "/services";
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `/services/${slug}`;
};

const deliveryProcess = [
  {
    step: "01",
    title: "Discovery & Scope",
    duration: "Days 1–3",
    desc: "Map operational workflows, user roles, integrations (UPI, Stripe, WhatsApp), and realistic release milestones.",
    deliverable: "Architecture brief & sprint plan",
  },
  {
    step: "02",
    title: "UI & Data Schema",
    duration: "Week 1",
    desc: "Design low-friction screens alongside normalized PostgreSQL or Firestore schemas built for long-term clarity.",
    deliverable: "Interactive wireframes & API spec",
  },
  {
    step: "03",
    title: "Weekly Staging Sprints",
    duration: "Weeks 2–6",
    desc: "Testable web previews and Android/iOS builds pushed straight into your own Git repository every Friday.",
    deliverable: "Live staging URL + Git commits",
  },
  {
    step: "04",
    title: "QA & Cloud Launch",
    duration: "Week 7",
    desc: "Device testing, payment/OTP verification, SSL hardening, and clean rollout to Google Play, App Store, or cloud VPS.",
    deliverable: "Production launch & store release",
  },
  {
    step: "05",
    title: "Support & Scaling",
    duration: "Post-Launch",
    desc: "Staff onboarding, uptime monitoring, academic/GST cycle updates, and dedicated feature iterations.",
    deliverable: "Dedicated SLA & roadmap sprints",
  },
];

const ServicesAndProcessSection = () => {
  const { data: coreServices = [] } = useServices();
  const { data: serviceCategories = [] } = useServiceCategories();
  const { data: techStacks = [] } = useTechStacks();

  const [selectedCatLabel, setSelectedCatLabel] = useState<string>("CORE");
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const currentStep = deliveryProcess[activeStepIdx];
  const activeCategory = serviceCategories.find((c) => c.label === selectedCatLabel);

  const directoryItems =
    selectedCatLabel === "CORE"
      ? coreServices.map((s) => ({
          title: s.title,
          desc: s.desc,
          to: resolveServiceLink(s.link, s.title),
        }))
      : (activeCategory?.items || []).map((item) => ({
          title: item.title,
          desc: item.desc,
          to: resolveServiceLink(item.link, item.title),
        }));

  return (
    <section id="services" className="py-16 lg:py-20 px-6 bg-[#F7F6F2] border-b border-[#DFDDD6]">
      <div className="container mx-auto space-y-20">
        {/* Split Interactive Service Directory (NOT a cloned card grid) */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <RevealBlock className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
              Engineering Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] leading-tight mb-3">
              Software &amp; Application Directory
            </h2>
            <p className="text-sm text-[#3D4550] leading-relaxed mb-6">
              Select a practice area to review specific systems, mobile builds, and integrations we deliver.
            </p>

            <div className="border-t border-[#DFDDD6] divide-y divide-[#DFDDD6]" role="tablist" aria-label="Service categories">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCatLabel === "CORE"}
                onClick={() => setSelectedCatLabel("CORE")}
                className={`w-full py-3 px-1 flex items-center justify-between text-left text-sm transition-colors ${
                  selectedCatLabel === "CORE"
                    ? "font-bold text-[#0F4C5C]"
                    : "font-medium text-[#3D4550] hover:text-[#14171C]"
                }`}
              >
                <span>Core Engineering Practices</span>
                <span className="font-mono text-xs tabular-nums">
                  {String(coreServices.length).padStart(2, "0")}
                </span>
              </button>
              {serviceCategories.map((cat) => {
                const shortLabel = cat.label.replace(/^[A-Z]\.\s*/, "");
                const isSelected = selectedCatLabel === cat.label;
                return (
                  <button
                    key={cat.id || cat.label}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCatLabel(cat.label)}
                    className={`w-full py-3 px-1 flex items-center justify-between text-left text-sm transition-colors ${
                      isSelected
                        ? "font-bold text-[#0F4C5C]"
                        : "font-medium text-[#3D4550] hover:text-[#14171C]"
                    }`}
                  >
                    <span>{shortLabel}</span>
                    <span className="font-mono text-xs tabular-nums">
                      {String(cat.items?.length || 0).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <Link
                to="/services"
                className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C5C] hover:underline"
              >
                <span>View Complete Services Index</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </RevealBlock>

          <div className="lg:col-span-8">
            <div className="bg-white border border-[#DFDDD6] rounded-md divide-y divide-[#EFECE5]">
              <div className="px-6 py-4 bg-[#EFECE5]/60 flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F4C5C]">
                  {selectedCatLabel === "CORE"
                    ? "Core Engineering Practices"
                    : selectedCatLabel.replace(/^[A-Z]\.\s*/, "")}
                </span>
                <span className="font-mono text-[11px] text-[#666F7C]">
                  Click any track to request scope
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedCatLabel}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16, ease: easeOutExpo }}
                  className="divide-y divide-[#EFECE5]"
                >
                  {directoryItems.map((item, idx) => (
                    <Link
                      key={item.title}
                      to={item.to}
                      className="group px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#F7F6F2] transition-colors"
                    >
                      <div className="flex items-start gap-4 min-w-0">
                        <span className="font-mono text-xs font-semibold text-[#0F4C5C] tabular-nums pt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-base font-bold text-[#14171C] group-hover:text-[#0F4C5C] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#3D4550] leading-relaxed mt-0.5">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C5C] shrink-0 whitespace-nowrap">
                        <span>Scope</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Reference Production Architecture Split */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-14 border-t border-[#DFDDD6]">
          <RevealBlock className="lg:col-span-6">
            <div className="rounded-md bg-white border border-[#DFDDD6] p-6 shadow-soft">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#EFECE5]">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#0F4C5C] font-semibold">
                  Reference Production Topology
                </span>
                <span className="font-mono text-[11px] text-[#666F7C]">Web · Mobile · API · DB</span>
              </div>

              <svg
                viewBox="0 0 560 320"
                className="w-full h-auto"
                role="img"
                aria-label="System integration architecture linking web portals, mobile apps, API layer, and relational storage"
              >
                <rect x="16" y="16" width="160" height="62" rx="4" fill="#F7F6F2" stroke="#D5D1C8" />
                <text x="30" y="42" fill="#14171C" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Web Admin Portals
                </text>
                <text x="30" y="61" fill="#666F7C" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  React · Next.js · TS
                </text>

                <rect x="200" y="16" width="160" height="62" rx="4" fill="#F7F6F2" stroke="#D5D1C8" />
                <text x="210" y="42" fill="#14171C" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Mobile Field Apps
                </text>
                <text x="210" y="61" fill="#666F7C" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                  Kotlin · Swift · Flutter
                </text>

                <rect x="384" y="16" width="160" height="62" rx="4" fill="#F7F6F2" stroke="#D5D1C8" />
                <text x="398" y="42" fill="#14171C" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  External Webhooks
                </text>
                <text x="398" y="61" fill="#666F7C" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  Razorpay · WhatsApp
                </text>

                <line x1="96" y1="78" x2="96" y2="118" stroke="#0F4C5C" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="280" y1="78" x2="280" y2="118" stroke="#0F4C5C" strokeWidth="1.5" strokeDasharray="3 3" />
                <line x1="464" y1="78" x2="464" y2="118" stroke="#0F4C5C" strokeWidth="1.5" strokeDasharray="3 3" />

                <rect x="16" y="118" width="528" height="66" rx="4" fill="#EAF2F4" stroke="#0F4C5C" strokeWidth="1.4" />
                <text x="34" y="145" fill="#0F4C5C" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                  UNIFIED APPLICATION API &amp; RBAC LAYER
                </text>
                <text x="34" y="166" fill="#14171C" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                  Node.js / Python Services · Role Auth · Fee Ledgers · GST Billing · Offline Sync
                </text>

                <line x1="180" y1="184" x2="180" y2="226" stroke="#BDB8AC" strokeWidth="1.5" />
                <line x1="380" y1="184" x2="380" y2="226" stroke="#BDB8AC" strokeWidth="1.5" />

                <rect x="16" y="226" width="252" height="74" rx="4" fill="#F7F6F2" stroke="#D5D1C8" />
                <text x="32" y="254" fill="#14171C" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Relational &amp; Cache Store
                </text>
                <text x="32" y="275" fill="#666F7C" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  PostgreSQL · Redis · Firebase
                </text>

                <rect x="292" y="226" width="252" height="74" rx="4" fill="#F7F6F2" stroke="#D5D1C8" />
                <text x="308" y="254" fill="#14171C" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
                  Cloud &amp; Deployment Ops
                </text>
                <text x="308" y="275" fill="#666F7C" fontSize="11" fontFamily="JetBrains Mono, monospace">
                  AWS · Docker · Automated Backups
                </text>
              </svg>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06} className="lg:col-span-6">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
              System Architecture
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] leading-tight mb-4">
              Clean domain boundaries designed for long-term handover
            </h2>
            <p className="text-sm md:text-base text-[#3D4550] leading-relaxed mb-6">
              We build readable codebases with clean database schemas, explicit role permissions, and reliable payment or WhatsApp integrations—ensuring any internal engineer you hire later can step in comfortably.
            </p>
            <ul className="space-y-3 mb-7">
              {[
                "Single-source API layer serving web admin panels and Android/iOS mobile apps",
                "Offline-ready mobile storage queues for rural & low-network field teams",
                "Weekly Git commits directly to your organization's own repository",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-[#14171C] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/mvp-development"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#14171C] hover:bg-[#0F4C5C] text-white text-sm font-semibold rounded transition-colors duration-150 whitespace-nowrap"
            >
              <span>See 6–8 Week MVP Track</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </RevealBlock>
        </div>

        {/* 5-Stage Sequential Delivery Process */}
        <div className="pt-14 border-t border-[#DFDDD6]">
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
                Delivery Cadence
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C]">
                Five stages from scoping to production support
              </h3>
            </div>
            <p className="text-sm text-[#666F7C]">
              Inspect each milestone and weekly client sign-off deliverable.
            </p>
          </RevealBlock>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 border border-[#DFDDD6] rounded-md bg-white divide-y md:divide-y-0 md:divide-x divide-[#DFDDD6] overflow-hidden mb-4">
            {deliveryProcess.map((p, idx) => {
              const isActive = activeStepIdx === idx;
              return (
                <button
                  key={p.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`text-left p-5 transition-colors duration-150 flex flex-col justify-between ${
                    isActive
                      ? "bg-[#EAF2F4]/60 border-b-2 md:border-b-0 md:border-t-2 border-[#0F4C5C]"
                      : "hover:bg-[#F7F6F2]"
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-3">
                    <span className={`font-mono text-xs font-bold tabular-nums ${isActive ? "text-[#0F4C5C]" : "text-[#666F7C]"}`}>
                      {p.step}
                    </span>
                    <span className="text-[11px] font-mono text-[#666F7C]">{p.duration}</span>
                  </div>
                  <div className="font-display text-sm font-bold text-[#14171C] leading-snug">
                    {p.title}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="border border-[#DFDDD6] rounded-md bg-white p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.step}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: easeOutExpo }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                <div>
                  <div className="font-mono text-xs font-semibold text-[#0F4C5C] mb-1">
                    Stage {currentStep.step} · {currentStep.duration}
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#14171C] mb-1">
                    {currentStep.title}
                  </h4>
                  <p className="text-sm text-[#3D4550] leading-relaxed">{currentStep.desc}</p>
                </div>
                <div className="shrink-0 bg-[#F7F6F2] border border-[#DFDDD6] rounded px-4 py-3 text-left md:text-right">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#666F7C]">
                    Key Deliverable
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#14171C] mt-0.5">
                    {currentStep.deliverable}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Clean Ruled Technology Specification Table (Zero Card Grid Repetition) */}
        <div className="pt-14 border-t border-[#DFDDD6]">
          <RevealBlock className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
                Core Technologies
              </p>
              <h3 className="font-display text-2xl font-bold text-[#14171C] mb-2">
                Technology Specification
              </h3>
              <p className="text-sm text-[#3D4550] leading-relaxed">
                Battle-tested frameworks selected for developer maintainability, mobile performance, and low hosting overhead.
              </p>
            </div>

            <div className="lg:col-span-8 bg-white border border-[#DFDDD6] rounded-md divide-y divide-[#EFECE5]">
              {techStacks.map((grp) => (
                <div
                  key={grp.id || grp.label}
                  className="px-6 py-4 grid sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4 font-mono text-xs font-semibold uppercase tracking-wider text-[#0F4C5C]">
                    {grp.label}
                  </div>
                  <div className="sm:col-span-8 text-sm text-[#14171C] font-medium leading-relaxed">
                    {(grp.items || []).join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};

export default ServicesAndProcessSection;

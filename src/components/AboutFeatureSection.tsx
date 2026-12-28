import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealBlock } from "@/components/MotionPrimitives";
import { easeOutExpo } from "@/lib/motion";
import { softwareTeamDeskImg } from "@/data/illustrations";

const whyChooseReasons = [
  "Senior Android, Flutter, React & Backend Engineers",
  "Workflow-First Architecture Before Writing Code",
  "Weekly Staging Previews & Transparent Git Commits",
  "On-Ground Support in Bihar + Remote Pan-India Delivery",
  "100% Source Code & Cloud Credential Ownership",
];

const engagementModes = [
  {
    id: "dedicated",
    label: "Dedicated Engineers (48-Hr)",
    summary:
      "Add vetted Android, Flutter, React, Node.js, or Python engineers directly into your team within 48 hours—working inside your repository and daily standups.",
    highlights: ["48-hour onboarding", "Direct Slack/WhatsApp sync", "Flexible monthly terms"],
    ctaLabel: "Hire Dedicated Developers",
    ctaTo: "/hire-developers",
  },
  {
    id: "fixed",
    label: "Fixed-Scope Product",
    summary:
      "Launch a custom mobile app, web portal, or internal ERP with locked milestones, weekly staging builds, and focused 6–8 week MVP rollout.",
    highlights: ["6–8 week MVP track", "Weekly staging APK & URLs", "Full Git ownership"],
    ctaLabel: "Plan Your MVP Build",
    ctaTo: "/mvp-development",
  },
  {
    id: "saas",
    label: "Ready SaaS Suite",
    summary:
      "Deploy PrepX's proven School ERP, Coaching Portal, or Restaurant POS immediately—branded for your organization with GST billing and UPI receipts.",
    highlights: ["Rapid campus & clinic setup", "WhatsApp, SMS & UPI fees", "Staff training & SLA"],
    ctaLabel: "Explore Ready SaaS",
    ctaTo: "/products",
  },
] as const;

const AboutFeatureSection = () => {
  const [activeMode, setActiveMode] = useState<(typeof engagementModes)[number]["id"]>("dedicated");
  const currentMode = engagementModes.find((m) => m.id === activeMode) ?? engagementModes[0];

  return (
    <section className="py-16 lg:py-20 px-6 bg-[#F7F6F2] border-b border-[#DFDDD6]">
      <div className="container mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Authentic Engineering Desk Photo */}
        <RevealBlock className="lg:col-span-6">
          <div className="rounded-md overflow-hidden bg-white border border-[#DFDDD6] shadow-soft-md">
            <img
              src={softwareTeamDeskImg}
              alt="PrepX Infotech engineers collaborating on system architecture and code reviews"
              className="w-full h-auto aspect-[4/3] object-cover"
            />
            <div className="px-5 py-3.5 bg-white border-t border-[#EFECE5] flex items-center justify-between text-xs text-[#666F7C]">
              <span className="font-medium text-[#14171C]">Patna &amp; Chapra Engineering Desk</span>
              <span className="font-mono text-[#0F4C5C] font-semibold">Direct Engineer Access</span>
            </div>
          </div>
        </RevealBlock>

        {/* Right Architectural Standards & Engagement Mode Selector */}
        <RevealBlock delay={0.06} className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
              Engineering Standards
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] leading-tight mb-5">
              Why organizations partner with PrepX
            </h2>

            <ul className="grid gap-3 mb-5">
              {whyChooseReasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2.5 text-sm sm:text-base font-medium text-[#14171C]">
                  <CheckCircle2 className="w-4 h-4 text-[#0F4C5C] shrink-0 mt-1" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#DFDDD6] rounded-md p-6 shadow-soft">
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#666F7C] mb-3.5">
              Choose Engagement Model
            </div>
            <div className="flex flex-wrap gap-1.5 mb-5 border-b border-[#EFECE5] pb-3.5">
              {engagementModes.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveMode(mode.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded transition-colors whitespace-nowrap ${
                    activeMode === mode.id
                      ? "bg-[#0F4C5C] text-white"
                      : "text-[#3D4550] bg-[#F7F6F2] border border-[#DFDDD6] hover:text-[#14171C]"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentMode.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: easeOutExpo }}
              >
                <p className="text-sm text-[#3D4550] leading-relaxed mb-4">{currentMode.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
                  {currentMode.highlights.map((item) => (
                    <div key={item} className="flex items-center gap-1.5 text-xs font-medium text-[#14171C]">
                      <Check className="w-3.5 h-3.5 text-[#0F4C5C] shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    to={currentMode.ctaTo}
                    className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F4C5C] hover:bg-[#0B3945] text-white text-xs sm:text-sm font-semibold rounded transition-colors whitespace-nowrap"
                  >
                    <span>{currentMode.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                  <Link
                    to="/about"
                    className="text-xs sm:text-sm font-semibold text-[#3D4550] hover:text-[#0F4C5C] transition-colors"
                  >
                    About PrepX Infotech →
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

export default AboutFeatureSection;

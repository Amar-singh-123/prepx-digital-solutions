import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  mobileFieldInspectionImg,
  schoolAdminOfficeImg,
  softwareTeamDeskImg,
} from "@/data/illustrations";
import { RevealBlock } from "@/components/MotionPrimitives";
import { easeOutExpo } from "@/lib/motion";

const verifiedBenchmarks = [
  {
    id: "school-erp",
    label: "K-12 School ERP & Fee Reconciliation",
    sector: "Education Systems",
    outcome: "Automated Daily Fee Tally & Parent Alerts",
    image: schoolAdminOfficeImg,
    imageAlt: "School administrator reviewing automated student attendance and fee console",
    problem:
      "Multi-counter cash and UPI fee collection alongside manual Excel report cards created end-of-day reconciliation delays across school offices.",
    architecture:
      "Unified React admin console paired with a Flutter teacher attendance app and parent portal. Automated UPI ledger verification, PDF receipts, and SMS/app alerts eliminated manual tallying.",
    highlights: [
      "Role-isolated admin, teacher, and parent portals",
      "Installment-wise fee ledger with GST & UPI settlement",
      "Sub-minute daily class attendance capture",
    ],
    caseLink: "/portfolio/school-erp-suite",
  },
  {
    id: "hrms",
    label: "Multi-Branch HRMS & Geo-Attendance",
    sector: "Workforce Operations",
    outcome: "Consolidated Branch Attendance & Payroll",
    image: softwareTeamDeskImg,
    imageAlt: "Engineers reviewing multi-branch HRMS workforce attendance architecture",
    problem:
      "Tracking office branch shifts and travelling field executives over messaging apps and spreadsheets led to monthly payroll disputes and slow approvals.",
    architecture:
      "Flutter mobile employee check-in with GPS geo-fencing connected to a centralized PostgreSQL HR ledger, automating shift rules, leave balances, and PF/ESIC payslips.",
    highlights: [
      "GPS geo-fenced selfie check-in and shift rosters",
      "Two-level leave and travel expense approvals",
      "Automated monthly payroll sheets & PDF payslips",
    ],
    caseLink: "/portfolio/hrms-attendance-platform",
  },
  {
    id: "inspection",
    label: "Offline-First Field Inspection App",
    sector: "Field & Public Infrastructure",
    outcome: "Zero Data Loss in Low-Network Zones",
    image: mobileFieldInspectionImg,
    imageAlt: "Site engineer using rugged Android field inspection app on construction project",
    problem:
      "Site engineers working in rural blocks lacked reliable mobile data for submitting geo-verified photos and structured inspection checklists.",
    architecture:
      "Native Kotlin Android application backed by encrypted local SQLite storage, camera-only GPS/timestamp watermarking, and automatic background queue sync.",
    highlights: [
      "Encrypted offline queue with auto-retry upload",
      "Tamper-resistant GPS and timestamp photo locks",
      "District-level web review and audit exports",
    ],
    caseLink: "/portfolio/government-inspection-app",
  },
];

const ClientStorySection = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = verifiedBenchmarks[activeIdx];

  const handlePrev = () =>
    setActiveIdx((prev) => (prev - 1 + verifiedBenchmarks.length) % verifiedBenchmarks.length);
  const handleNext = () =>
    setActiveIdx((prev) => (prev + 1) % verifiedBenchmarks.length);

  return (
    <section className="py-16 lg:py-20 px-6 bg-[#F7F6F2] border-b border-[#DFDDD6]">
      <RevealBlock className="container mx-auto">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
              Operational Case Benchmarks
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C]">
              How we solve real operational bottlenecks
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="text-xs sm:text-sm font-semibold text-[#0F4C5C] hover:underline transition-colors whitespace-nowrap"
          >
            Browse All Case Studies →
          </Link>
        </div>

        <div className="rounded-md border border-[#DFDDD6] bg-white p-6 md:p-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center shadow-soft">
          {/* Left Real Operational Photo + Thumbnail Switcher */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="w-full aspect-[4/3] rounded overflow-hidden bg-[#EFECE5] border border-[#DFDDD6]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.imageAlt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: easeOutExpo }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mt-3">
              {verifiedBenchmarks.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`px-3 py-2 rounded border text-left transition-colors ${
                    idx === activeIdx
                      ? "bg-[#EAF2F4] border-[#0F4C5C] text-[#14171C]"
                      : "bg-[#F7F6F2] border-[#DFDDD6] text-[#666F7C] hover:text-[#14171C]"
                  }`}
                >
                  <div className="font-mono text-[10px] font-semibold text-[#0F4C5C]">0{idx + 1}</div>
                  <div className="text-[11px] font-semibold truncate">{item.sector}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Technical Problem -> Architecture View */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.18, ease: easeOutExpo }}
              >
                <div className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#0F4C5C] mb-2">
                  {current.sector} · {current.outcome}
                </div>

                <h3 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[#14171C] mb-4">
                  {current.label}
                </h3>

                <div className="grid sm:grid-cols-2 gap-4 mb-5">
                  <div className="p-4 rounded bg-[#F7F6F2] border border-[#DFDDD6]">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#666F7C] mb-1.5">
                      Operational Bottleneck
                    </div>
                    <p className="text-xs sm:text-sm text-[#3D4550] leading-relaxed">
                      {current.problem}
                    </p>
                  </div>
                  <div className="p-4 rounded bg-[#EAF2F4]/60 border border-[#C6DCE1]">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#0F4C5C] font-semibold mb-1.5">
                      Engineered Architecture
                    </div>
                    <p className="text-xs sm:text-sm text-[#14171C] leading-relaxed">
                      {current.architecture}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs sm:text-sm text-[#14171C] font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#EFECE5]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous engineering benchmark"
                  className="w-8 h-8 rounded bg-[#F7F6F2] border border-[#DFDDD6] flex items-center justify-center text-[#14171C] hover:border-[#0F4C5C] hover:text-[#0F4C5C] transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="font-mono text-xs text-[#666F7C] px-2 tabular-nums">
                  0{activeIdx + 1} / 0{verifiedBenchmarks.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next engineering benchmark"
                  className="w-8 h-8 rounded bg-[#F7F6F2] border border-[#DFDDD6] flex items-center justify-center text-[#14171C] hover:border-[#0F4C5C] hover:text-[#0F4C5C] transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <Link
                to={current.caseLink}
                className="group text-sm font-semibold text-[#0F4C5C] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <span>Read Technical Case Study</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </RevealBlock>
    </section>
  );
};

export default ClientStorySection;

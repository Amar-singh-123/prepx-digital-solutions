import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import PageHeader from "@/components/PageHeader";
import FinalCTASection from "@/components/FinalCTASection";
import SystemPreviewFrame from "@/components/SystemPreviewFrame";
import { industrySolutions7 } from "@/data/corporate";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const flagshipVerticals = [
  {
    id: "hrms-suite",
    eyebrow: "Workforce & Payroll",
    title: "HRMS & Payroll Suite",
    desc: "Geo-fenced mobile attendance, biometric sync, shift scheduling, leave approvals, and automated PF/ESIC payroll generation across multiple branches.",
    to: "/hrms-software",
    preview: "hrms-suite" as const,
  },
  {
    id: "school-erp",
    eyebrow: "Education ERP",
    title: "School Management Software",
    desc: "Multi-role campus administration uniting student admissions, fee ledgers with UPI receipts, exam marksheets, transport routes, and parent/teacher apps.",
    to: "/school-management-software",
    preview: "school-erp" as const,
  },
  {
    id: "hospital-hms",
    eyebrow: "Healthcare HMS",
    title: "Hospital & Clinic Software",
    desc: "UHID patient registration, OPD token queues, e-prescriptions, pathology report PDFs, IPD ward billing, and pharmacy GST stock tracking.",
    to: "/hospital-management-software",
    preview: "hospital-hms" as const,
  },
];

const Solutions = () => {
  return (
    <Layout>
      <SEO
        title="Industry Software Solutions | PREPX INFOTECH PRIVATE LIMITED"
        description="Explore sector-specific software platforms, ERPs, HRMS, School and Hospital management suites engineered by PREPX INFOTECH PRIVATE LIMITED."
        canonical="https://www.prepxinfotech.com/solutions"
      />

      <PageHeader
        eyebrow="Industry & Enterprise Solutions"
        title="Sector-Built Software &"
        highlight="Vertical Platforms"
        description="Ready-to-customize ERP, HRMS, education, healthcare, and public-sector systems tailored around real operational workflows."
        breadcrumb="Solutions"
      />

      {/* Flagship Ready Suites */}
      <section className="py-16 lg:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto">
          <RevealBlock className="mb-10">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Flagship Suites
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Proven Platforms Ready for <span className="text-gradient-accent">Rapid Deployment</span>
            </h2>
          </RevealBlock>

          <div className="grid lg:grid-cols-3 gap-6">
            {flagshipVerticals.map((suite) => (
              <TiltCard key={suite.id} maxTilt={3} className="h-full">
                <div className="h-full glass-card rounded-lg overflow-hidden flex flex-col justify-between">
                  <div>
                    <div className="p-4 border-b border-white/[0.08] bg-[#0C0E13] min-h-[250px] flex flex-col justify-center">
                      <SystemPreviewFrame type={suite.preview} compact />
                    </div>
                    <div className="p-6">
                      <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#A78BFA] font-semibold mb-1.5">
                        {suite.eyebrow}
                      </div>
                      <h3 className="font-display text-xl font-bold text-white mb-2">{suite.title}</h3>
                      <p className="text-sm text-[#9296A3] leading-relaxed">{suite.desc}</p>
                    </div>
                  </div>
                  <div className="px-6 py-4 border-t border-white/[0.08] bg-white/[0.02] flex items-center justify-between gap-3">
                    <Link
                      to={suite.to}
                      className="text-xs sm:text-sm font-semibold text-[#C7CAD3] hover:text-[#F2F2F2] inline-flex items-center gap-1"
                    >
                      <span>View Specification</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to="/contact"
                      className="btn-primary-light text-xs font-semibold px-3.5 py-2 rounded-md"
                    >
                      Request Demo
                    </Link>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* All 7 Industry Solutions */}
      <section className="py-16 lg:py-20 px-6 bg-[#08090D] border-b border-white/[0.08]">
        <div className="container mx-auto space-y-6">
          <RevealBlock className="mb-8">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Sector Matrix ({industrySolutions7.length})
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Industry-Specific Software Capabilities
            </h2>
          </RevealBlock>

          <div className="grid md:grid-cols-2 gap-5">
            {industrySolutions7.map((item) => (
              <div key={item.id} className="gradient-border-box glass-panel p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold text-[#A78BFA] uppercase tracking-wider">
                      Sector {item.num} · {item.name}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2.5">
                    {item.headline}
                  </h3>
                  <p className="text-sm text-[#9296A3] leading-relaxed mb-5">
                    {item.description}
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2.5 mb-6">
                    {item.keyModules.map((mod) => (
                      <li key={mod} className="flex items-start gap-2 text-xs text-[#C7CAD3]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A78BFA] shrink-0 mt-0.5" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-white/[0.08]">
                  <Link
                    to={item.recommendedLink}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C7CAD3] hover:text-[#F2F2F2]"
                  >
                    <span>{item.recommendedLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTASection />
    </Layout>
  );
};

export default Solutions;

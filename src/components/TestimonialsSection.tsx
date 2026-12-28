import { CheckCircle2, FileCode2, Lock, Server } from "lucide-react";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const standards = [
  {
    icon: FileCode2,
    tag: "Source & IP Ownership",
    title: "Complete Codebase & Account Ownership",
    summary:
      "Every custom repository, cloud deployment, database schema, and Play Store/App Store build is registered directly under your organization's accounts with structured documentation.",
    guarantee: "Git Repo Access + Clean Handover Docs",
  },
  {
    icon: Server,
    tag: "Operational Stability",
    title: "Engineered for Indian Connectivity & Scale",
    summary:
      "Mobile and web systems are tested on mid-range Android devices and regional networks—incorporating offline SQLite queues, lightweight APIs, and printable GST/fee ledgers.",
    guarantee: "Offline-Ready Sync + Real-Device QA",
  },
  {
    icon: Lock,
    tag: "Delivery Governance",
    title: "Milestone Transparency & Long-Term Support",
    summary:
      "Weekly staging URLs, role-based access control, automated backups, and direct communication with technical leads ensure predictable launches and reliable post-live upkeep.",
    guarantee: "Weekly Staging Reviews + SLA Upkeep",
  },
];

const TestimonialsSection = () => {
  return (
    <section id="trust-standards" className="relative py-16 lg:py-24 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden">
      <div className="container mx-auto relative z-10">
        <RevealBlock className="grid lg:grid-cols-12 gap-8 items-end mb-10 pb-6 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Delivery &amp; Governance Standards
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold font-display text-[#F2F2F2]">
              Accountability Standards Across Every Project
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#9296A3] text-sm sm:text-base leading-relaxed">
              Instead of inflated promises, we commit to measurable engineering discipline, clear milestone accountability, and practical user adoption.
            </p>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {standards.map((item) => {
            const Icon = item.icon;
            return (
              <TiltCard key={item.title} maxTilt={3} className="h-full">
                <div className="h-full glass-card rounded-lg p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/[0.08]">
                      <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-[#9296A3]">
                        {item.tag}
                      </span>
                      <Icon className="w-4 h-4 text-[#A78BFA]" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F2F2F2] mb-2.5">{item.title}</h3>
                    <p className="text-sm text-[#9296A3] leading-relaxed mb-6">{item.summary}</p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs font-medium text-[#D1D4DD]">
                    <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0" />
                    <span>{item.guarantee}</span>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

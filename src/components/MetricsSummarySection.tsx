import { AnimatedCounter, RevealBlock } from "@/components/MotionPrimitives";

const metrics = [
  {
    target: 11,
    suffix: " Practices",
    label: "Custom Software, Mobile Apps, ERP & Cloud",
  },
  {
    target: 6,
    suffix: "–8 Weeks",
    label: "Focused MVP Build & Store Release",
  },
  {
    target: 100,
    suffix: "%",
    label: "Client Source Code & Git Repository Ownership",
  },
  {
    target: 48,
    suffix: " Hours",
    label: "Dedicated Engineer Pod Onboarding",
  },
];

const MetricsSummarySection = () => {
  return (
    <section className="py-16 px-6 bg-[#14171C] text-[#F3F2EE] border-y border-black/20">
      <div className="container mx-auto grid lg:grid-cols-12 gap-10 items-center">
        <RevealBlock className="lg:col-span-5">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#8AC4D0] mb-2 font-semibold">
            Delivery Standards
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mb-3">
            Modernizing daily operations without vendor lock-in
          </h2>
          <p className="text-sm md:text-base text-[#A6ACB6] leading-relaxed">
            Predictable weekly staging builds, transparent Git commits, and dependable post-launch maintenance across Bihar and pan-India deployments.
          </p>
        </RevealBlock>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border border-white/15 rounded-md bg-white/[0.03] divide-y sm:divide-y-0 overflow-hidden">
          {metrics.map((m, idx) => (
            <div
              key={m.label}
              className={`p-6 ${idx % 2 === 0 ? "sm:border-r border-white/15" : ""} ${
                idx < 2 ? "sm:border-b border-white/15" : ""
              }`}
            >
              <div className="font-display text-2xl md:text-3xl font-bold text-white tabular-nums leading-tight">
                <AnimatedCounter target={m.target} suffix={m.suffix} />
              </div>
              <div className="text-xs sm:text-sm text-[#A6ACB6] mt-1">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MetricsSummarySection;

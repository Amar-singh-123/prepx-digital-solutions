import { corporateTechStackCategories } from "@/data/corporate";
import { useTechStacks } from "@/hooks/useFirestoreCatalog";
import { RevealBlock } from "@/components/MotionPrimitives";

const TechStackSection = () => {
  const { data: liveGroups = [] } = useTechStacks();

  const baseLabels = new Set(corporateTechStackCategories.map((c) => c.label.toLowerCase()));
  const extraLive = liveGroups.filter(
    (g) => !baseLabels.has((g.label || "").toLowerCase()) && g.items && g.items.length > 0
  );
  const displayGroups = [...corporateTechStackCategories, ...extraLive].slice(0, 6);

  return (
    <section id="technologies" className="relative py-16 lg:py-24 px-6 bg-[#111318] border-b border-white/[0.08] overflow-hidden">
      <div className="container mx-auto relative z-10">
        <RevealBlock className="grid lg:grid-cols-12 gap-8 items-end mb-10 pb-6 border-b border-white/[0.08]">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Technology Expertise
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2]">
              Proven Platforms, Frameworks &amp; Integrations
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[#9296A3] text-sm sm:text-base leading-relaxed">
              Every stack decision optimizes for long-term code maintainability, operational speed, and economical Indian cloud hosting.
            </p>
          </div>
        </RevealBlock>

        {/* Open Hairline-Divided Typographic Ledger */}
        <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
          {displayGroups.map((group, idx) => (
            <div
              key={group.id || group.label}
              className="grid md:grid-cols-12 gap-4 py-6 items-center hover:bg-white/[0.015] -mx-3 px-3 rounded transition-colors"
            >
              <div className="md:col-span-4 flex items-center gap-3">
                <span className="font-mono text-xs font-medium text-[#6B7080] tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-base sm:text-lg font-bold text-[#F2F2F2]">
                  {group.label}
                </h3>
              </div>
              <div className="md:col-span-8 flex flex-wrap gap-2">
                {group.items?.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 bg-[#1B1D24] border border-white/[0.08] hover:border-white/[0.22] hover:text-[#F2F2F2] rounded-sm text-xs sm:text-sm font-medium text-[#C7CAD3] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;

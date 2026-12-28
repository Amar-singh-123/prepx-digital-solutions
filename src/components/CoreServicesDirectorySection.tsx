import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { coreServices14, type CoreServiceDirectoryItem } from "@/data/corporate";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";
import { easeOutExpo } from "@/lib/motion";

type CategoryFilter = "All" | CoreServiceDirectoryItem["category"];

const categories: CategoryFilter[] = [
  "All",
  "Enterprise & Custom",
  "Web & Backend",
  "Mobile Engineering",
  "Domain Software & Support",
];

const CoreServicesDirectorySection = () => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");

  const visibleServices =
    selectedCategory === "All"
      ? coreServices14
      : coreServices14.filter((s) => s.category === selectedCategory);

  return (
    <section id="services" className="relative py-16 lg:py-24 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden">
      <div className="container mx-auto relative z-10">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Core Services Directory
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2] leading-tight mb-2">
              Software, Web, Mobile &amp; ERP Engineering Services
            </h2>
            <p className="text-sm sm:text-base text-[#9296A3]">
              Every engagement links directly to a dedicated technical specification page covering architecture, deliverables, and timeline.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#111318] border border-white/[0.08] rounded-md self-start lg:self-auto"
            role="tablist"
            aria-label="Filter core software services"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-all whitespace-nowrap ${
                    active
                      ? "bg-[#F2F2F2] text-[#08090D] font-semibold"
                      : "text-[#9296A3] hover:text-[#F2F2F2]"
                  }`}
                >
                  {cat === "All" ? `All (${coreServices14.length})` : cat}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {/* Neutral Graphite Glass Card Grid with Smooth Filter Transition */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {visibleServices.map((svc, idx) => (
              <motion.div
                key={svc.num}
                layout
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.34, delay: Math.min(idx * 0.03, 0.2), ease: easeOutExpo }}
                className="h-full"
              >
                <TiltCard maxTilt={3} className="h-full">
                  <Link
                    to={svc.slug}
                    className="group h-full p-6 rounded-lg glass-card flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] font-medium text-[#6B7080] group-hover:text-[#A78BFA] transition-colors tabular-nums uppercase tracking-wider">
                          {svc.num} · {svc.category}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#6B7080] group-hover:text-[#F2F2F2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#F2F2F2] group-hover:text-white transition-colors mb-2">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#9296A3] leading-relaxed mb-5">
                        {svc.shortDesc}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-white/[0.08] flex items-center justify-between text-xs gap-2">
                      <span className="font-mono text-[#6B7080] truncate">{svc.deliverable}</span>
                      <span className="font-semibold text-[#C7CAD3] group-hover:text-[#A78BFA] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors">
                        <span>Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#9296A3]">
            Need a tailored software architecture or team extension? Review all service scopes or speak with engineering.
          </p>
          <Link
            to="/services"
            className="btn-secondary-dark inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap"
          >
            <span>Open Complete Services Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CoreServicesDirectorySection;

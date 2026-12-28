import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { industrySolutions7 } from "@/data/corporate";
import { RevealBlock } from "@/components/MotionPrimitives";
import { easeOutExpo } from "@/lib/motion";

const IndustriesMatrixSection = () => {
  const [selectedId, setSelectedId] = useState(industrySolutions7[0].id);
  const current = industrySolutions7.find((i) => i.id === selectedId) ?? industrySolutions7[0];

  return (
    <section id="industries" className="relative py-16 lg:py-24 px-6 bg-[#111318] border-b border-white/[0.08] overflow-hidden">
      <div className="container mx-auto relative z-10">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Industry-Specific Solutions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2]">
              Software Structured Around Sector Workflows
            </h2>
          </div>
          <Link
            to="/solutions"
            className="text-sm font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors whitespace-nowrap"
          >
            Explore All Solutions →
          </Link>
        </RevealBlock>

        <div className="rounded-xl border border-white/[0.1] bg-[#0C0E13] overflow-hidden grid lg:grid-cols-12 shadow-soft-xl">
          {/* Left Sector Directory Selector */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/[0.08] divide-y divide-white/[0.05] bg-[#08090D]/70">
            {industrySolutions7.map((item) => {
              const active = item.id === current.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`relative w-full px-5 py-4 text-left flex items-center justify-between gap-3 transition-colors ${
                    active
                      ? "bg-[#1B1D24] text-[#F2F2F2]"
                      : "text-[#9296A3] hover:text-[#F2F2F2] hover:bg-white/[0.02]"
                  }`}
                >
                  {active && (
                    <span
                      className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-[#A78BFA]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs font-medium tabular-nums ${
                        active ? "text-[#22D3EE]" : "text-[#6B7080]"
                      }`}
                    >
                      {item.num}
                    </span>
                    <span className="font-display text-sm font-semibold truncate">{item.name}</span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      active ? "text-[#F2F2F2] translate-x-0.5" : "text-[#4D5260]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Active Industry Specification Panel */}
          <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: easeOutExpo }}
              >
                <div className="text-xs font-mono font-medium uppercase tracking-[0.14em] text-[#A78BFA] mb-2">
                  Sector {current.num} · {current.name}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2] mb-3">
                  {current.headline}
                </h3>
                <p className="text-sm sm:text-base text-[#9296A3] leading-relaxed mb-7 max-w-2xl">
                  {current.description}
                </p>

                <div className="text-xs font-mono uppercase tracking-wider text-[#6B7080] font-medium mb-3">
                  Typical Modules Delivered
                </div>
                <div className="grid sm:grid-cols-2 gap-3 mb-8">
                  {current.keyModules.map((mod) => (
                    <div
                      key={mod}
                      className="p-3.5 rounded-md bg-[#111318] border border-white/[0.08] flex items-start gap-2.5 text-sm font-medium text-[#D1D4DD]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <Link
                to={current.recommendedLink}
                className="btn-primary-light px-5 py-2.5 text-sm font-semibold rounded-md inline-flex items-center gap-2 whitespace-nowrap group"
              >
                <span>{current.recommendedLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/industries"
                className="text-xs sm:text-sm font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors"
              >
                Full Industry Matrix →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesMatrixSection;

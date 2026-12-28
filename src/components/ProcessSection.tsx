import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { developmentProcess7 } from "@/data/corporate";
import { RevealBlock } from "@/components/MotionPrimitives";
import { easeOutExpo } from "@/lib/motion";

const ProcessSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = developmentProcess7[activeIndex] ?? developmentProcess7[0];
  const progressPct = ((activeIndex + 1) / developmentProcess7.length) * 100;

  return (
    <section id="process" className="relative py-16 lg:py-24 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden">
      <div className="container mx-auto relative z-10">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 pb-6 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Software Delivery Lifecycle
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2]">
              Structured 7-Stage Engineering Process
            </h2>
          </div>
          <p className="text-xs sm:text-sm font-mono text-[#9296A3]">
            Select any stage below to review engineering deliverables and outputs.
          </p>
        </RevealBlock>

        {/* Horizontal 7-Step Selector */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-4"
          role="tablist"
          aria-label="Software development process stages"
        >
          {developmentProcess7.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.step}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`p-3.5 text-left rounded-md border transition-all ${
                  active
                    ? "bg-[#1B1D24] border-[#A78BFA]/55 text-[#F2F2F2]"
                    : "bg-[#111318]/60 border-white/[0.08] text-[#9296A3] hover:border-white/[0.22] hover:text-[#F2F2F2]"
                }`}
              >
                <div
                  className={`font-mono text-[11px] font-medium mb-1 tabular-nums ${
                    active ? "text-[#22D3EE]" : "text-[#6B7080]"
                  }`}
                >
                  STEP {item.step}
                </div>
                <div className="font-display text-xs sm:text-sm font-semibold leading-snug">
                  {item.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Sleek Stage Progress Bar */}
        <div className="h-[2px] w-full bg-white/[0.07] rounded-full overflow-hidden mb-6" aria-hidden="true">
          <motion.div
            className="h-full bg-gradient-to-r from-[#6366F1] via-[#A78BFA] to-[#22D3EE]"
            initial={false}
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
          />
        </div>

        {/* Active Step Specification Card */}
        <div className="rounded-xl border border-white/[0.09] bg-[#111318] p-6 sm:p-8 min-h-[168px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: easeOutExpo }}
              className="grid lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8">
                <div className="text-xs font-mono font-medium uppercase tracking-[0.14em] text-[#A78BFA] mb-2">
                  Stage {currentStep.step} · {currentStep.phase}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F2F2] mb-2.5">
                  {currentStep.title}
                </h3>
                <p className="text-sm sm:text-base text-[#9296A3] leading-relaxed max-w-2xl">
                  {currentStep.desc}
                </p>
              </div>
              <div className="lg:col-span-4 bg-[#08090D] border border-white/[0.08] rounded-md p-5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] mb-1.5">
                  Stage Deliverable
                </div>
                <div className="flex items-start gap-2 text-sm font-semibold text-[#F2F2F2]">
                  <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                  <span>{currentStep.output}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;

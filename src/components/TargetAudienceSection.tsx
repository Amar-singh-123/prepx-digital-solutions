import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealBlock } from "./MotionPrimitives";

const audienceProblems = [
  {
    num: "01",
    audience: "Startups & Product Founders",
    headline: "Launch lean 6–8 week MVPs without burning your runway",
    desc: "Go from workflow spec and wireframes to working Android, iOS, and web staging builds every Friday—committed straight into your own GitHub repository.",
    cta: "Plan Your MVP",
    to: "/mvp-development",
  },
  {
    num: "02",
    audience: "Schools, Colleges & Healthcare",
    headline: "Eliminate manual registers, counter tallies, and paper slips",
    desc: "Deploy unified School ERPs, Coaching Portals, and Hospital OPD/Lab/Pharmacy systems built around UPI fee receipts, parent apps, and GST-compliant billing.",
    cta: "Explore Sector Suites",
    to: "/school-erp-software",
  },
  {
    num: "03",
    audience: "Field Operations & Growing Teams",
    headline: "Replace disconnected spreadsheets and WhatsApp reporting",
    desc: "Custom web portals, offline-first Kotlin inspection apps, GPS geo-fenced HRMS payroll, and fleet weighbridge systems designed for real Indian network conditions.",
    cta: "Custom Software Scope",
    to: "/custom-software-development",
  },
];

const TargetAudienceSection = () => {
  return (
    <section className="py-16 lg:py-20 px-6 bg-[#EFECE5] border-b border-[#DFDDD6]">
      <div className="container mx-auto grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <RevealBlock className="lg:col-span-4 lg:sticky lg:top-24">
          <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#0F4C5C] mb-2.5 font-semibold">
            Who We Partner With
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] leading-tight mb-4">
            Practical engineering around the bottlenecks your team actually faces
          </h2>
          <p className="text-sm md:text-base text-[#3D4550] leading-relaxed">
            Whether shipping a new product from scratch or replacing manual spreadsheets across branches, every engagement is scoped around daily adoption.
          </p>
        </RevealBlock>

        <div className="lg:col-span-8 divide-y divide-[#D8D4CB] border-y border-[#D8D4CB]">
          {audienceProblems.map((row) => (
            <RevealBlock key={row.num} className="py-7 sm:py-8">
              <div className="grid sm:grid-cols-12 gap-4 sm:gap-6 items-start">
                <div className="sm:col-span-4">
                  <div className="font-mono text-xs font-semibold text-[#0F4C5C] tabular-nums mb-1">
                    {row.num}
                  </div>
                  <div className="font-display text-sm font-bold text-[#14171C]">
                    {row.audience}
                  </div>
                </div>
                <div className="sm:col-span-8">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#14171C] mb-2 leading-snug">
                    {row.headline}
                  </h3>
                  <p className="text-sm text-[#3D4550] leading-relaxed mb-4">
                    {row.desc}
                  </p>
                  <Link
                    to={row.to}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F4C5C] hover:underline whitespace-nowrap"
                  >
                    <span>{row.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetAudienceSection;

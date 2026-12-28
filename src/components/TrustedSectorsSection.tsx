import * as LucideIcons from "lucide-react";
import { ArrowRight, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { RevealBlock } from "./MotionPrimitives";
import { useIndustries } from "@/hooks/useFirestoreCatalog";
import { hospitalReceptionDeskImg } from "@/data/illustrations";

const getIconComponent = (iconName: string) => {
  const Icon = (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[iconName];
  return Icon || Layers;
};

const techRibbon = [
  "Android Kotlin",
  "iOS Swift",
  "Flutter & Dart",
  "React & Next.js",
  "Node.js & Python",
  "PostgreSQL & Redis",
  "AWS & Docker",
  "School ERP",
  "Hospital HMS",
  "Fintech & Booking",
  "UPI & Stripe APIs",
  "WhatsApp Automation",
];

const TrustedSectorsSection = () => {
  const { data: industries = [] } = useIndustries();

  return (
    <section className="py-16 lg:py-20 px-6 bg-[#EFECE5] border-b border-[#DFDDD6] overflow-hidden">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-12">
          <div className="lg:col-span-6">
            <RevealBlock className="mb-7">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
                Domain Coverage
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] mb-2.5">
                Industries We Build For
              </h2>
              <p className="text-sm md:text-base text-[#3D4550]">
                Practical mobile applications, operational portals, and ERP suites shaped around day-to-day sector rules.
              </p>
            </RevealBlock>

            <div className="border border-[#DFDDD6] rounded-md divide-y divide-[#EFECE5] bg-white mb-6 overflow-hidden shadow-soft">
              {industries.slice(0, 6).map((item) => {
                const Icon = getIconComponent(item.icon);
                return (
                  <div
                    key={item.id || item.name}
                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-[#F7F6F2] transition-colors duration-150"
                  >
                    <Icon className="w-4 h-4 text-[#0F4C5C] shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-sm font-bold text-[#14171C]">
                        {item.name}
                      </div>
                      {item.desc && (
                        <p className="text-xs text-[#666F7C] line-clamp-1">{item.desc}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <Link
              to="/industries"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0F4C5C] hover:underline"
            >
              <span>Explore All {industries.length || 9} Industries</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <RevealBlock delay={0.06} className="lg:col-span-6">
            <div className="rounded-md overflow-hidden bg-white border border-[#DFDDD6] shadow-soft-md">
              <img
                src={hospitalReceptionDeskImg}
                alt="Hospital reception desk team running OPD registration and billing workflow"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
              <div className="px-5 py-3.5 bg-white border-t border-[#EFECE5] flex items-center justify-between text-xs text-[#666F7C]">
                <span className="font-medium text-[#14171C]">Clinical, Campus &amp; Field Deployments</span>
                <span className="font-mono text-[#0F4C5C] font-semibold">Role-Secured Workflows</span>
              </div>
            </div>
          </RevealBlock>
        </div>

        {/* Subtle Light Editorial Capabilities Strip */}
        <div className="relative border-y border-[#D8D4CB] py-3.5 overflow-hidden bg-white rounded">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent z-10" />
          <div className="flex w-max items-center gap-10 whitespace-nowrap animate-marquee-smooth">
            {[...techRibbon, ...techRibbon].map((label, idx) => (
              <span key={`${label}-${idx}`} className="text-xs font-mono font-medium text-[#666F7C] tracking-wide">
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedSectorsSection;

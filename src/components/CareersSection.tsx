import { Briefcase, MapPin, Clock, ArrowRight, Rocket, Heart, Coffee, TrendingUp } from "lucide-react";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const openPositions = [
  {
    title: "Senior React Developer",
    type: "Full-time",
    location: "Remote / Bihar",
    experience: "3+ years",
  },
  {
    title: "Flutter Mobile Developer",
    type: "Full-time",
    location: "Remote / Bihar",
    experience: "2+ years",
  },
  {
    title: "Backend Node.js Engineer",
    type: "Full-time",
    location: "Remote / India",
    experience: "3+ years",
  },
  {
    title: "UI/UX Product Designer",
    type: "Contract",
    location: "Remote",
    experience: "2+ years",
  },
];

const perks = [
  { icon: Rocket, label: "Real Ownership" },
  { icon: Coffee, label: "Flexible Hours" },
  { icon: Heart, label: "Health Support" },
  { icon: TrendingUp, label: "Learning Budget" },
];

const CareersSection = () => {
  return (
    <section id="careers" className="py-20 bg-[#111318] border-b border-white/[0.08]">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-start">
          <RevealBlock>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A78BFA] mb-3">
              Join Our Team
            </p>
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6 text-white leading-tight">
              Build Practical Software <span className="text-gradient-accent">With Us</span>
            </h2>
            <p className="text-[#C7CAD3] leading-relaxed mb-10 text-base">
              We are looking for engineers and designers who care about shipping reliable applications for schools, hospitals, and growing businesses across India.
            </p>

            <div className="grid grid-cols-2 gap-3.5 mb-10">
              {perks.map((perk) => (
                <div
                  key={perk.label}
                  className="flex items-center gap-3 p-4 rounded-lg glass-card"
                >
                  <div className="w-9 h-9 rounded-md bg-[#A78BFA]/[0.08] border border-white/[0.12] flex items-center justify-center shrink-0">
                    <perk.icon className="w-4 h-4 text-[#A78BFA]" />
                  </div>
                  <span className="text-sm font-semibold text-white font-display">{perk.label}</span>
                </div>
              ))}
            </div>

            <a
              href="mailto:careers@prepxinfotech.com"
              className="btn-primary-light group inline-flex items-center gap-2 px-7 py-3.5 rounded-md font-semibold text-sm"
            >
              Send Your Resume
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </RevealBlock>

          <div className="space-y-3.5">
            <h3 className="text-lg font-bold font-display text-white mb-5">
              Open Positions
            </h3>
            {openPositions.map((pos) => (
              <TiltCard key={pos.title} maxTilt={2.5}>
                <a
                  href={`mailto:careers@prepxinfotech.com?subject=Application: ${encodeURIComponent(pos.title)}`}
                  className="block group p-5 rounded-lg glass-card"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-display font-semibold text-white text-base group-hover:text-white transition-colors">
                      {pos.title}
                    </h4>
                    <ArrowRight className="w-4 h-4 text-[#6B7080] group-hover:text-[#A78BFA] group-hover:translate-x-0.5 transition-all duration-200" />
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#9296A3] font-mono">
                    <span className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-[#A78BFA]" />
                      {pos.type}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#A78BFA]" />
                      {pos.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#A78BFA]" />
                      {pos.experience}
                    </span>
                  </div>
                </a>
              </TiltCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;

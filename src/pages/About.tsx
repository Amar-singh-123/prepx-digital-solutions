import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import WhyUsSection from "@/components/WhyUsSection";
import ProcessSection from "@/components/ProcessSection";
import FinalCTASection from "@/components/FinalCTASection";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";

const values = [
  { k: "Speed to Market", v: "MVP-first mindset and agile delivery so you ship before competitors plan." },
  { k: "Flexible Talent", v: "Hire developers or full teams on demand — scale up or down without friction." },
  { k: "Mobile-First Engineering", v: "Android, iOS, and cross-platform expertise built into our engineering culture." },
  { k: "Full-Stack Capability", v: "From UI/UX to backend, cloud, and DevOps — one accountable partner." },
  { k: "Product Ownership", v: "We build and run our own SaaS, so we think like product owners, not just coders." },
];

const About = () => (
  <Layout>
    <SEO
      title="About PREPX INFOTECH PRIVATE LIMITED | Software Company in Bihar, India"
      description="Learn about PREPX INFOTECH PRIVATE LIMITED—an engineering team headquartered in Bihar building mobile apps, custom software, School ERP, and HRMS platforms across India."
      canonical="https://www.prepxinfotech.com/about"
    />
    <PageHeader
      eyebrow="About PREPX INFOTECH"
      title="Building mobile-first products,"
      highlight="scaling teams, launching MVPs"
      description="PREPX INFOTECH PRIVATE LIMITED is a software development partner helping startups and enterprises hire skilled developers, build mobile-first products, and go from idea to launch reliably."
      breadcrumb="About"
    />

    <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
      <div className="container mx-auto grid lg:grid-cols-2 gap-8 lg:gap-10">
        <TiltCard maxTilt={2.5} className="h-full">
          <div className="h-full gradient-border-box glass-panel p-8 md:p-10">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-3">
              Our Mission
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
              Turn ideas into reliable, scalable software — fast.
            </h2>
            <p className="text-[#C7CAD3] leading-relaxed">
              We help startups and businesses combine dedicated engineering talent with proven product-development processes to ship software that performs in the real world.
            </p>
          </div>
        </TiltCard>
        <TiltCard maxTilt={2.5} className="h-full">
          <div className="h-full gradient-border-box glass-panel p-8 md:p-10">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-3">
              Our Vision
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
              A trusted technology partner across India.
            </h2>
            <p className="text-[#C7CAD3] leading-relaxed">
              Known for mobile-first engineering, dependable staff augmentation, and rapid MVP delivery for founders and enterprises alike.
            </p>
          </div>
        </TiltCard>
      </div>
    </section>

    <section className="py-16 md:py-20 px-6 bg-[#08090D] border-b border-white/[0.08]">
      <div className="container mx-auto">
        <RevealBlock className="mb-10 pb-4 border-b border-white/[0.08]">
          <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-1.5">
            Engineering Culture
          </p>
          <h2 className="font-display text-3xl font-bold text-white">Core Value Pillars</h2>
        </RevealBlock>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((p, i) => (
            <TiltCard key={p.k} maxTilt={3} className="h-full">
              <div className="h-full glass-card rounded-lg p-8">
                <div className="text-xs font-mono font-bold text-[#A78BFA] mb-3 tabular-nums">
                  {String(i + 1).padStart(2, "0")} · Pillar
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-2">{p.k}</h3>
                <p className="text-sm text-[#9296A3] leading-relaxed">{p.v}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>

    <WhyUsSection />
    <ProcessSection />
    <FinalCTASection />
  </Layout>
);

export default About;

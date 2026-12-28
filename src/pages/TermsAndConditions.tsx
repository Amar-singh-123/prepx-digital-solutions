import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import PageHeader from "@/components/PageHeader";
import { RevealBlock } from "@/components/MotionPrimitives";

const clauses = [
  {
    title: "1. Website Usage",
    body: "By accessing and browsing the PREPX INFOTECH PRIVATE LIMITED website, you agree to use its content solely for lawful informational and business enquiry purposes. Unauthorized attempts to disrupt, scrape, or compromise the website are prohibited.",
  },
  {
    title: "2. Project Scopes & Commercial Agreements",
    body: "Information published on this website—including service outlines, software module summaries, representative interface previews, and engagement models—serves as general reference only. Formal pricing, timelines, deliverables, SLAs, and intellectual property terms are governed exclusively by signed Statements of Work (SOW) or Master Services Agreements (MSA).",
  },
  {
    title: "3. Intellectual Property Ownership",
    body: "All trademarks, brand identity, text, custom software visuals, and design assets on this site remain the property of PREPX INFOTECH PRIVATE LIMITED unless otherwise noted. For client engagements, custom source code ownership transfers according to the terms of the executed contract upon milestone settlement.",
  },
  {
    title: "4. External Links & App Store Listings",
    body: "Portfolio entries may link to external Google Play Store pages, client websites, or third-party platforms. We are not responsible for changes in availability or content hosted on third-party sites.",
  },
  {
    title: "5. Limitation of Liability",
    body: "While we strive to keep website information accurate and current, PREPX INFOTECH PRIVATE LIMITED makes no warranties regarding uninterrupted site availability or completeness of general marketing content.",
  },
  {
    title: "6. Governing Law & Contact",
    body: "These terms are governed by the applicable laws of India. For questions regarding these terms or formal contracts, contact hello@prepxinfotech.com.",
  },
];

const TermsAndConditions = () => {
  return (
    <Layout>
      <SEO
        title="Terms & Conditions | PREPX INFOTECH PRIVATE LIMITED"
        description="Terms and conditions governing website usage and commercial engagement references for PREPX INFOTECH PRIVATE LIMITED."
        canonical="https://www.prepxinfotech.com/terms-and-conditions"
      />

      <PageHeader
        eyebrow="Legal & Compliance"
        title="Terms &"
        highlight="Conditions"
        description="Terms governing access to our website, representative system previews, and formal software engineering engagements."
        breadcrumb="Terms & Conditions"
      />

      <section className="py-16 lg:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-4xl">
          <RevealBlock className="gradient-border-box glass-panel p-7 sm:p-10 space-y-8">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
              PREPX INFOTECH PRIVATE LIMITED · Patna &amp; Chapra, Bihar, India
            </p>
            {clauses.map((clause) => (
              <div key={clause.title} className="space-y-2 pb-6 border-b border-white/[0.08] last:border-b-0 last:pb-0">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">{clause.title}</h2>
                <p className="text-sm sm:text-base text-[#C7CAD3] leading-relaxed">{clause.body}</p>
              </div>
            ))}
          </RevealBlock>
        </div>
      </section>
    </Layout>
  );
};

export default TermsAndConditions;

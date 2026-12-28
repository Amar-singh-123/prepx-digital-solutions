import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import PageHeader from "@/components/PageHeader";
import { RevealBlock } from "@/components/MotionPrimitives";

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you submit a contact enquiry, service request, or project scope form on prepxinfotech.com, we collect the details you voluntarily provide such as your name, work email address, phone or WhatsApp number, selected service category, target timeline, and project summary.",
  },
  {
    title: "2. How We Use Information",
    body: "We use submitted information strictly to respond to your business enquiry, prepare technical scopes and estimates, coordinate project delivery, and maintain communication regarding services you request. We do not sell, rent, or trade your personal or business information to third parties.",
  },
  {
    title: "3. Data Storage & Security",
    body: "Enquiry submissions are stored securely using Google Firebase cloud infrastructure with access controls restricted to authorized PREPX INFOTECH PRIVATE LIMITED team members. We apply reasonable technical and organizational safeguards to protect your data.",
  },
  {
    title: "4. Cookies & Local Storage",
    body: "This website uses minimal browser storage solely to remember UI preferences such as cookie notice dismissal. We do not deploy intrusive cross-site advertising trackers.",
  },
  {
    title: "5. Third-Party Links",
    body: "Our portfolio links to live external applications such as Google Play Store listings and LinkedIn profiles. Once you leave our website, the privacy practices of those third-party platforms apply.",
  },
  {
    title: "6. Your Rights & Contact",
    body: "You may request access to, correction of, or deletion of any personal information you submitted through our website by emailing hello@prepxinfotech.com or calling +91 95040 07442.",
  },
];

const PrivacyPolicy = () => {
  return (
    <Layout>
      <SEO
        title="Privacy Policy | PREPX INFOTECH PRIVATE LIMITED"
        description="Privacy policy explaining how PREPX INFOTECH PRIVATE LIMITED collects, protects, and uses enquiry data."
        canonical="https://www.prepxinfotech.com/privacy-policy"
      />

      <PageHeader
        eyebrow="Legal & Compliance"
        title="Privacy"
        highlight="Policy"
        description="How PREPX INFOTECH PRIVATE LIMITED collects, safeguards, and handles your personal and business enquiry information."
        breadcrumb="Privacy Policy"
      />

      <section className="py-16 lg:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-4xl">
          <RevealBlock className="gradient-border-box glass-panel p-7 sm:p-10 space-y-8">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
              PREPX INFOTECH PRIVATE LIMITED · Patna &amp; Chapra, Bihar, India
            </p>
            {sections.map((sec) => (
              <div key={sec.title} className="space-y-2 pb-6 border-b border-white/[0.08] last:border-b-0 last:pb-0">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">{sec.title}</h2>
                <p className="text-sm sm:text-base text-[#C7CAD3] leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </RevealBlock>
        </div>
      </section>
    </Layout>
  );
};

export default PrivacyPolicy;

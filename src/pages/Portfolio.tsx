import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import ProjectShowcaseSection from "@/components/ProjectShowcaseSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FinalCTASection from "@/components/FinalCTASection";

const Portfolio = () => (
  <Layout>
    <SEO
      title="Portfolio & Case Studies | Software, Mobile Apps & SaaS | PrepX Infotech"
      description="Explore live applications and software systems shipped by PrepX Infotech including NepConnect, Chiku Cab, Shalini Cabs, EduConnect LMS, SchoolSync Mobile, and MarketPulse Dashboard."
      canonical="https://www.prepxinfotech.com/portfolio"
    />
    <PageHeader
      eyebrow="Portfolio & Case Studies"
      title="Real systems & mobile apps"
      highlight="shipped to production"
      description="Browse our live client deployments across EdTech platforms, ride-hailing mobility apps, e-commerce ecosystems, analytics dashboards, and cloud DevOps."
    />
    <ProjectShowcaseSection />
    <TestimonialsSection />
    <FinalCTASection />
  </Layout>
);

export default Portfolio;

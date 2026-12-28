import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import CareersSection from "@/components/CareersSection";

const Careers = () => (
  <Layout>
    <SEO
      title="Careers at PrepX Infotech | Software Engineering & Design Roles"
      description="Join the PrepX Infotech engineering and product team. Explore openings across mobile, web, full-stack, and UI/UX design."
      canonical="https://www.prepxinfotech.com/careers"
    />
    <PageHeader
      eyebrow="Careers"
      title="Build software that works with"
      highlight="PrepX Infotech"
      description="Join a team that ships reliable applications for businesses across India."
    />
    <CareersSection />
  </Layout>
);

export default Careers;

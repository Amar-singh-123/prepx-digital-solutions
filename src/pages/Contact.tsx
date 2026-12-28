import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import ContactSection from "@/components/ContactSection";

const Contact = () => (
  <Layout>
    <SEO
      title="Contact PrepX Infotech | Discuss Your Software or App Project"
      description="Get in touch with PrepX Infotech for mobile app development, custom software, School ERP, Hospital Management, or HRMS projects in India."
      canonical="https://www.prepxinfotech.com/contact"
    />
    <PageHeader
      eyebrow="Contact"
      title="Let's build something"
      highlight="practical together"
      description="Tell us about your project — we'll get back within one business day."
    />
    <ContactSection />
  </Layout>
);

export default Contact;

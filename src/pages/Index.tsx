import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import HeroSection from "@/components/HeroSection";
import TrustBar from "@/components/TrustBar";
import WhyUsSection from "@/components/WhyUsSection";
import HireBannerSection from "@/components/HireBannerSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectShowcaseSection from "@/components/ProjectShowcaseSection";
import IndustriesStrip from "@/components/IndustriesStrip";
import TechStackSection from "@/components/TechStackSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import GlobalPresenceSection from "@/components/GlobalPresenceSection";
import FinalCTASection from "@/components/FinalCTASection";

const Index = () => {
  const schemaMarkup = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "PrepX Infotech",
    "url": "https://www.prepxinfotech.com",
    "logo": "https://www.prepxinfotech.com/logo-icon.png",
    "description": "Leading software development and IT consulting company.",
    "address": [
      {
        "@type": "PostalAddress",
        "addressLocality": "Patna",
        "addressRegion": "Bihar",
        "addressCountry": "IN"
      },
      {
        "@type": "PostalAddress",
        "addressLocality": "Chapra",
        "addressRegion": "Bihar",
        "addressCountry": "IN"
      }
    ]
  });

  return (
    <Layout>
      <SEO 
        title="PrepX Infotech | Software Development Company in Bihar, Serving Clients Across India"
        description="PrepX Infotech is a software development company headquartered in Bihar, delivering custom software, mobile apps, web applications, SaaS platforms and AI solutions for startups and businesses across India."
        canonical="https://www.prepxinfotech.com/"
        schema={schemaMarkup}
      />
      <HeroSection />
    <TrustBar />
    <WhyUsSection />
    <HireBannerSection />
    <ServicesSection />
    <ProjectShowcaseSection />
    <IndustriesStrip />
    <TechStackSection />
    <TestimonialsSection />
    <GlobalPresenceSection />
    <FinalCTASection />
    </Layout>
  );
};

export default Index;

import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import HeroSection from "@/components/HeroSection";
import CompanyIntroSection from "@/components/CompanyIntroSection";
import CoreServicesDirectorySection from "@/components/CoreServicesDirectorySection";
import IndustriesMatrixSection from "@/components/IndustriesMatrixSection";
import CorporateProductsSection from "@/components/CorporateProductsSection";
import WhyUsSection from "@/components/WhyUsSection";
import CorporatePortfolioSection from "@/components/CorporatePortfolioSection";
import EngagementModelsSection from "@/components/EngagementModelsSection";
import ProcessSection from "@/components/ProcessSection";
import TechStackSection from "@/components/TechStackSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  const schemaMarkup = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://www.prepxinfotech.com/#website",
        url: "https://www.prepxinfotech.com/",
        name: "PREPX INFOTECH PRIVATE LIMITED",
        inLanguage: "en-IN",
      },
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": "https://www.prepxinfotech.com/#organization",
        name: "PREPX INFOTECH PRIVATE LIMITED",
        legalName: "PREPX INFOTECH PRIVATE LIMITED",
        alternateName: "PrepX Infotech",
        url: "https://www.prepxinfotech.com",
        logo: "https://www.prepxinfotech.com/logo-icon.png",
        image: "https://www.prepxinfotech.com/logo-icon.png",
        email: "hello@prepxinfotech.com",
        telephone: "+91-9504007442",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-9504007442",
          email: "hello@prepxinfotech.com",
          contactType: "sales",
          areaServed: "IN",
          availableLanguage: ["English", "Hindi"],
        },
        priceRange: "$$",
        description:
          "PREPX INFOTECH PRIVATE LIMITED is an Indian IT services and software engineering company headquartered in Patna and Chapra, Bihar, delivering custom software, mobile apps, Flutter development, ERP solutions, School & Hospital management systems, and dedicated developers.",
        sameAs: ["https://www.linkedin.com/company/prepxinfotech"],
        address: [
          {
            "@type": "PostalAddress",
            addressLocality: "Patna",
            addressRegion: "Bihar",
            addressCountry: "IN",
          },
          {
            "@type": "PostalAddress",
            addressLocality: "Chapra",
            addressRegion: "Bihar",
            addressCountry: "IN",
          },
        ],
        areaServed: [
          { "@type": "State", name: "Bihar" },
          { "@type": "City", name: "Patna" },
          { "@type": "City", name: "Chapra" },
          { "@type": "City", name: "Noida" },
          { "@type": "City", name: "Lucknow" },
          { "@type": "City", name: "Kolkata" },
          { "@type": "Country", name: "India" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software Engineering & IT Services",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Custom Software Development" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Android, iOS & Flutter Mobile App Development" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "School Management Software & ERP" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Hospital Management Software (HMS)" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "HRMS & Payroll Software" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dedicated Developer Hiring & Staff Augmentation" } },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.prepxinfotech.com/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "What software services does PREPX INFOTECH PRIVATE LIMITED provide?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "PREPX INFOTECH provides custom software development, web applications, native Android & iOS apps, Flutter cross-platform development, ERP systems, School & Hospital management software, HRMS & payroll suites, API integrations, and dedicated developer hiring.",
            },
          },
          {
            "@type": "Question",
            name: "Can I hire dedicated developers from PREPX INFOTECH?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Choose from 8 flexible engagement models including fixed-scope projects, monthly dedicated developers, full-time or part-time engineers, hourly support, contract hiring, white-label agency partnerships, and managed development pods.",
            },
          },
          {
            "@type": "Question",
            name: "Does PREPX INFOTECH build apps live on Google Play Store?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Live production applications engineered by PREPX INFOTECH include NepConnect, Chiku Cab, Shalini Cabs, MS University, Giftaras, Liquor Manager, and Jabmu Zoo.",
            },
          },
        ],
      },
    ],
  });

  return (
    <Layout>
      <SEO
        title="PREPX INFOTECH | Custom Software, Mobile Apps & ERP Company India"
        description="PREPX INFOTECH PRIVATE LIMITED builds custom software, Android & iOS apps, School & Hospital ERP, HRMS systems, and dedicated developer teams in India."
        canonical="https://www.prepxinfotech.com/"
        keywords="PREPX INFOTECH PRIVATE LIMITED, Software Company in India, Software Company in Bihar, Custom Software Development, Mobile App Development, Flutter Development, ERP Solutions, School Management Software, Hospital Management Software, HRMS Software, Hire Dedicated Developers"
        schema={schemaMarkup}
      />
      {/* Section 2: Corporate Hero + Representative System Preview */}
      <HeroSection />
      {/* Section 3: Company Introduction */}
      <CompanyIntroSection />
      {/* Section 4: 14 Core Services Directory */}
      <CoreServicesDirectorySection />
      {/* Section 5: 7 Industry-Specific Solutions Matrix */}
      <IndustriesMatrixSection />
      {/* Section 6: Flagship Products & Software Solutions */}
      <CorporateProductsSection />
      {/* Section 7: Why Choose PREPX INFOTECH */}
      <WhyUsSection />
      {/* Section 8: Enterprise Portfolio & Case Studies */}
      <CorporatePortfolioSection />
      {/* Section 9: 8 Engagement Models & Hire Developers */}
      <EngagementModelsSection />
      {/* Section 10: 7-Stage Software Delivery Process */}
      <ProcessSection />
      {/* Section 11: Categorized Technology Expertise */}
      <TechStackSection />
      {/* Section 12: Engineering Governance & Delivery Standards */}
      <TestimonialsSection />
      {/* Section 13: Corporate Contact & Business Enquiry */}
      <ContactSection />
    </Layout>
  );
};

export default Index;

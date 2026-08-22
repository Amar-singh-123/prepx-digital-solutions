import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { SEO } from "@/components/SEO";

const SoftwareCompanyBihar = () => {
  const schemaMarkup = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "PrepX Infotech",
    "image": "https://www.prepxinfotech.com/logo-icon.png",
    "@id": "https://www.prepxinfotech.com",
    "url": "https://www.prepxinfotech.com",
    "telephone": "+91-9504007442",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Bailey Road",
      "addressLocality": "Patna",
      "addressRegion": "Bihar",
      "postalCode": "800014",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.611,
      "longitude": 85.144
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    }
  });

  const locations = [
    "Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga", "Purnia", "Begusarai", "Madhubani"
  ];

  const services = [
    { title: "Custom Software", desc: "Tailored solutions built for your exact business requirements." },
    { title: "Mobile Apps", desc: "Native & cross-platform apps for iOS and Android." },
    { title: "Web Applications", desc: "Scalable, secure, and fast enterprise web portals." },
    { title: "SaaS Development", desc: "End-to-end architecture and deployment for SaaS products." },
    { title: "AI/ML Solutions", desc: "Intelligent automation and data-driven insights." },
    { title: "Flutter App Development", desc: "Single codebase, beautiful native performance." },
    { title: "Node.js Backend", desc: "High-performance, event-driven backend architectures." },
    { title: "Cloud & AWS", desc: "Reliable hosting, migration, and DevOps." },
  ];

  const industries = ["Education", "FinTech", "Healthcare", "E-commerce", "Hospitality", "Recruitment", "IoT"];

  return (
    <div className="bg-background text-ink pt-24 pb-16">
      <SEO 
        title="Software Development Company in Bihar | PrepX Infotech" 
        description="PrepX Infotech is a leading software development company in Bihar, specializing in custom software, mobile apps, SaaS, AI, and Flutter development across Patna, Gaya, and more." 
        canonical="https://www.prepxinfotech.com/software-development-company-in-bihar"
        schema={schemaMarkup}
      />

      <div className="container mx-auto max-w-7xl px-6">
        {/* Hero Section */}
        <section className="text-center max-w-4xl mx-auto mb-20 animate-fade-in-up">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-xs tracking-wider uppercase mb-6">
            Leading IT Solutions Provider
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink tracking-tight mb-6">
            Software Development Company in Bihar
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10">
            Empowering businesses in Bihar with world-class engineering. We build high-performance mobile apps, web platforms, and custom SaaS solutions that drive growth and digital transformation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact" className="bg-primary text-white hover:bg-primary/90 btn-3d px-8 py-4 font-bold text-sm uppercase tracking-wider rounded-xl flex items-center justify-center gap-2">
              Start Your Project <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        {/* Services Overview */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold font-display text-ink mb-4">Our Core Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Comprehensive software engineering for startups and enterprises.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-muted/30 border border-border/50 hover:border-primary/30 transition-all">
                <h3 className="font-bold text-lg mb-2 text-ink">{svc.title}</h3>
                <p className="text-sm text-muted-foreground">{svc.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose PrepX */}
        <section className="mb-24 bg-primary/5 rounded-3xl p-8 md:p-12 border border-primary/10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold font-display text-ink mb-6">Why Businesses Choose PrepX</h2>
              <ul className="space-y-4">
                {[
                  "Local Presence, Global Standards: Deep understanding of the local market with international engineering quality.",
                  "Pre-Vetted Talent: Elite developers ready to scale your team.",
                  "Rapid MVP Delivery: Launch your startup idea in weeks, not months.",
                  "Transparent Process: Clear communication, agile methodology, and daily updates.",
                  "Post-Launch Support: We stand by our products with long-term maintenance."
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary mt-1 shrink-0" size={20} />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-border shadow-sm">
              <h3 className="font-bold text-xl mb-4 text-ink">Industries We Transform</h3>
              <div className="flex flex-wrap gap-2">
                {industries.map(ind => (
                  <span key={ind} className="px-4 py-2 bg-background rounded-full text-sm font-semibold border border-border/50 text-muted-foreground">
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Locations Served */}
        <section className="mb-24 text-center">
          <h2 className="text-3xl font-bold font-display text-ink mb-6">Locations We Serve in Bihar</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
            While we serve clients globally, our deep roots in Bihar allow us to partner closely with businesses across the state.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8">
            {locations.map((loc, idx) => (
              <div key={loc} className="flex items-center gap-2">
                {idx > 0 && <span className="text-muted-foreground/30 hidden md:block">→</span>}
                <div className="flex items-center gap-2 text-ink font-semibold">
                  <MapPin size={18} className="text-primary" />
                  {loc}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center bg-ink text-white rounded-[2rem] p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">Ready to build something amazing?</h2>
            <p className="text-white/80 max-w-2xl mx-auto mb-10 text-lg">
              Partner with the leading IT company in Patna, Bihar to accelerate your digital journey.
            </p>
            <Link to="/contact" className="bg-primary text-white hover:bg-primary/90 btn-3d px-8 py-4 font-bold text-sm uppercase tracking-wider rounded-xl inline-flex items-center gap-2">
              Get a Free Consultation
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
};

export default SoftwareCompanyBihar;

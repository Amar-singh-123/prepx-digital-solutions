import { Link } from "react-router-dom";
import { ArrowRight, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { locations } from "@/data/locations";
import BrandLogo from "@/components/BrandLogo";

const Footer = () => {
  return (
    <footer className="bg-[#08090D] text-[#9296A3] relative z-10 overflow-hidden">
      <div className="neon-hairline h-[1px] w-full" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[200px] bg-gradient-to-r from-[#6366F1]/10 via-[#A78BFA]/10 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="container mx-auto px-6 pt-16 pb-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/[0.08]">
          {/* Company Introduction */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A78BFA]/70 rounded-lg">
              <BrandLogo variant="footer" />
            </Link>
            <p className="text-sm text-[#9296A3] leading-relaxed mb-6 max-w-sm">
              PREPX INFOTECH PRIVATE LIMITED is an Indian software engineering company delivering enterprise software systems, Android &amp; iOS mobile applications, ERP solutions, and dedicated development teams.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="mailto:hello@prepxinfotech.com"
                title="Email PREPX INFOTECH"
                className="w-9 h-9 rounded-md bg-[#111318] border border-white/[0.1] flex items-center justify-center text-[#C7CAD3] hover:border-white/[0.28] hover:text-[#F2F2F2] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="tel:+919504007442"
                title="Call PREPX INFOTECH"
                className="w-9 h-9 rounded-md bg-[#111318] border border-white/[0.1] flex items-center justify-center text-[#C7CAD3] hover:border-white/[0.28] hover:text-[#F2F2F2] transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/prepxinfotech"
                target="_blank"
                rel="noreferrer"
                title="PREPX INFOTECH LinkedIn"
                className="w-9 h-9 rounded-md bg-[#111318] border border-white/[0.1] flex items-center justify-center text-[#C7CAD3] hover:border-white/[0.28] hover:text-[#F2F2F2] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", to: "/" },
                { label: "About Us", to: "/about" },
                { label: "Portfolio / Case Studies", to: "/portfolio" },
                { label: "Hire Developers", to: "/hire-developers" },
                { label: "Engagement Models", to: "/engagement-models" },
                { label: "Careers", to: "/careers" },
                { label: "Contact Us", to: "/contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[#9296A3] hover:text-[#F2F2F2] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] mb-4">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Custom Software", to: "/custom-software-development" },
                { label: "Web Applications", to: "/web-application-development" },
                { label: "Android & iOS Apps", to: "/mobile-app-development" },
                { label: "Flutter Development", to: "/flutter-app-development" },
                { label: "ERP Development", to: "/erp-development" },
                { label: "API Development", to: "/api-development" },
                { label: "All 14 Services", to: "/services" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[#9296A3] hover:text-[#F2F2F2] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions & Products */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] mb-4">
              Solutions &amp; Products
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Industry Solutions", to: "/solutions" },
                { label: "HRMS & Payroll Software", to: "/hrms-software" },
                { label: "School Management ERP", to: "/school-management-software" },
                { label: "Hospital Management", to: "/hospital-management-software" },
                { label: "Coaching & Institute", to: "/products/coaching" },
                { label: "Restaurant POS Suite", to: "/products/restaurant" },
                { label: "All Products", to: "/products" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-[#9296A3] hover:text-[#F2F2F2] transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Regional Hubs */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#F2F2F2] mb-4">
              Contact Info
            </h4>
            <div className="space-y-3 text-xs text-[#9296A3] mb-5">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#A78BFA] shrink-0 mt-0.5" />
                <span>Patna &amp; Chapra, Bihar, India</span>
              </div>
              <div className="font-mono text-[#F2F2F2] tabular-nums">+91 95040 07442</div>
              <div className="font-mono break-all text-[#F2F2F2]">hello@prepxinfotech.com</div>
            </div>

            <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] mb-2">
              Service Hubs
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs mb-5">
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/${loc.slug}`}
                  className="text-[#9296A3] hover:text-[#F2F2F2] transition-colors"
                >
                  {loc.city}
                </Link>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 btn-primary-light text-xs font-semibold rounded-md whitespace-nowrap group"
            >
              <span>Request Proposal</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7080]">
          <p>© {new Date().getFullYear()} PREPX INFOTECH PRIVATE LIMITED. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-[#F2F2F2] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#F2F2F2] transition-colors">
              Terms and Conditions
            </Link>
            <Link to="/blog" className="hover:text-[#F2F2F2] transition-colors">
              Engineering Notes
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

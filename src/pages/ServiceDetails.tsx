import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { showErrorAlert, showSuccessAlert, showWarningAlert } from "@/lib/alerts";
import { Loader2, ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { RevealBlock } from "@/components/MotionPrimitives";
import DedicatedServicePage from "@/pages/DedicatedServicePage";
import { dedicatedServices } from "@/data/servicePages";

const ServiceDetails = () => {
  const { serviceId } = useParams();

  // Delegate directly to DedicatedServicePage when a full technical spec exists
  if (serviceId && dedicatedServices[serviceId]) {
    return <DedicatedServicePage serviceKey={serviceId} />;
  }

  return <ServiceInquiryFallback serviceId={serviceId} />;
};

const ServiceInquiryFallback = ({ serviceId }: { serviceId?: string }) => {
  const formattedTitle = serviceId
    ? serviceId
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "Service Details";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    developerType: formattedTitle,
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.description.trim()) {
      void showWarningAlert(
        "Required Fields Missing",
        "Please fill out your name, work email, and project details before submitting."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      if (db) {
        await addDoc(collection(db, "service_inquiries"), {
          ...formData,
          timestamp: new Date().toISOString(),
          source: "Service Details Page",
        });
      } else {
        const subject = encodeURIComponent(`[PrepX Service Inquiry] ${formData.developerType} - ${formData.name}`);
        const body = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.developerType}\n\n${formData.description}`
        );
        window.location.href = `mailto:hello@prepxinfotech.com?subject=${subject}&body=${body}`;
      }

      void showSuccessAlert(
        "Inquiry Received!",
        "Our technical team will review your request and respond within one business day."
      );

      setFormData({ ...formData, name: "", email: "", description: "" });
    } catch (error) {
      console.error("Error adding document: ", error);
      void showErrorAlert(
        "Submission Failed",
        "Please try again or email us directly at hello@prepxinfotech.com."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Layout>
      <SEO
        title={`${formattedTitle} | PREPX INFOTECH PRIVATE LIMITED`}
        description={`Partner with PREPX INFOTECH for ${formattedTitle.toLowerCase()}. Share your project requirements and receive a technical roadmap.`}
        canonical={`https://www.prepxinfotech.com/services/${serviceId || ""}`}
      />
      <section className="relative pt-32 pb-16 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-45" aria-hidden="true" />
        <RevealBlock className="container mx-auto max-w-4xl relative z-10" distance={10}>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#9296A3] mb-5">
            <Link to="/" className="hover:text-[#F2F2F2] transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
            <Link to="/services" className="hover:text-[#F2F2F2] transition-colors">Services</Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
            <span className="text-white font-semibold">{formattedTitle}</span>
          </nav>

          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A78BFA] mb-3">
            Dedicated Engineering &amp; Delivery
          </p>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-5 leading-tight [text-wrap:balance]">
            {formattedTitle}
          </h1>
          <p className="text-base md:text-lg text-[#C7CAD3] leading-relaxed max-w-2xl">
            Scale your team with experienced {formattedTitle.toLowerCase()} engineers. Share your requirements and we&apos;ll align the right architecture and talent.
          </p>
        </RevealBlock>
      </section>

      <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-3xl">
          <RevealBlock className="gradient-border-box glass-panel p-8 md:p-10">
            <div className="mb-8 flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-white/[0.08]">
              <div>
                <h2 className="text-2xl font-display font-bold text-white mb-2">
                  Share Your Requirements
                </h2>
                <p className="text-sm text-[#9296A3]">
                  Tell us what you need, and our engineering lead will respond within one business day.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A78BFA] font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% NDA &amp; IP Protected
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider font-semibold text-[#C7CAD3]">
                    Full Name <span className="text-[#A78BFA]">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-md bg-[#08090D] border border-white/[0.14] text-white placeholder:text-[#6B7080] focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 transition-colors outline-none text-sm"
                    placeholder="Ankit Verma"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider font-semibold text-[#C7CAD3]">
                    Work Email <span className="text-[#A78BFA]">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-md bg-[#08090D] border border-white/[0.14] text-white placeholder:text-[#6B7080] focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 transition-colors outline-none text-sm"
                    placeholder="ankit@company.in"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="developerType" className="text-xs font-mono uppercase tracking-wider font-semibold text-[#C7CAD3]">
                  Developer / Service Type
                </label>
                <select
                  id="developerType"
                  value={formData.developerType}
                  onChange={(e) => setFormData({ ...formData, developerType: e.target.value })}
                  className="w-full px-4 py-3 rounded-md bg-[#08090D] border border-white/[0.14] text-white focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 transition-colors outline-none text-sm"
                  disabled={isSubmitting}
                >
                  <option value="Mobile App Development" className="bg-[#111318]">Mobile App Development</option>
                  <option value="Custom Software Development" className="bg-[#111318]">Custom Software Development</option>
                  <option value="SaaS Development" className="bg-[#111318]">SaaS Development</option>
                  <option value="Full-Stack Web Development" className="bg-[#111318]">Full-Stack Web Development</option>
                  <option value="Enterprise Application Development" className="bg-[#111318]">Enterprise Application Development</option>
                  <option value="IT Consulting" className="bg-[#111318]">IT Consulting</option>
                  <option value="Digital Transformation" className="bg-[#111318]">Digital Transformation</option>
                  <option value="UI/UX Design" className="bg-[#111318]">UI/UX Design</option>
                  <option value="E-commerce Development" className="bg-[#111318]">E-commerce Development</option>
                  <option value="ERP Development" className="bg-[#111318]">ERP Development</option>
                  <option value="CRM Development" className="bg-[#111318]">CRM Development</option>
                  <option value={formattedTitle} className="bg-[#111318]">{formattedTitle}</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="description" className="text-xs font-mono uppercase tracking-wider font-semibold text-[#C7CAD3]">
                  Project Details <span className="text-[#A78BFA]">*</span>
                </label>
                <textarea
                  id="description"
                  rows={5}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-md bg-[#08090D] border border-white/[0.14] text-white placeholder:text-[#6B7080] focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 transition-colors outline-none resize-none text-sm"
                  placeholder="Tell us about your project, timeline, and the skills you are looking for..."
                  disabled={isSubmitting}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary-light flex items-center justify-center gap-2 font-semibold py-3.5 rounded-md disabled:opacity-70 disabled:cursor-not-allowed text-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Request...</span>
                  </>
                ) : (
                  <>
                    <span>Connect With Us</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </RevealBlock>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetails;

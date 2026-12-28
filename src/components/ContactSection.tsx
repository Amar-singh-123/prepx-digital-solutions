import { useState } from "react";
import { ArrowRight, CheckCircle2, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { showErrorAlert, showSuccessAlert, showWarningAlert } from "@/lib/alerts";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { RevealBlock } from "@/components/MotionPrimitives";
import MagneticButton from "@/components/MagneticButton";

const serviceOptions = [
  "Custom Software Development",
  "Website Development",
  "Web Application Development",
  "Android Application Development",
  "iOS Application Development",
  "Flutter Development",
  "React and Backend Development",
  "ERP Development",
  "School Management Software",
  "Hospital Management Software",
  "HRMS Software",
  "API Development",
  "SaaS Development",
  "Maintenance and Support",
  "Dedicated Developers / Staff Augmentation",
];

const timelineOptions = [
  "Immediate (Within 2 weeks)",
  "1–2 Months",
  "3+ Months / Phased Rollout",
  "Exploring Scope & Engagement Model",
];

const ContactSection = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Custom Software Development",
    timeline: "1–2 Months",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = formData.email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!formData.name.trim() || !emailValid || !formData.message.trim()) {
      void showWarningAlert(
        "Check Required Fields",
        "Please enter your full name, a valid email address, and a brief project summary."
      );
      return;
    }

    setIsSubmitting(true);
    try {
      if (db) {
        await addDoc(collection(db, "contact_inquiries"), {
          ...formData,
          email: trimmedEmail,
          createdAt: serverTimestamp(),
        });
      } else {
        const subject = encodeURIComponent(`[PrepX Inquiry] ${formData.service} - ${formData.name}`);
        const body = encodeURIComponent(
          `Name: ${formData.name}\nEmail: ${trimmedEmail}\nPhone: ${formData.phone || "N/A"}\nService: ${formData.service}\nTimeline: ${formData.timeline}\n\n${formData.message}`
        );
        window.location.href = `mailto:hello@prepxinfotech.com?subject=${subject}&body=${body}`;
      }
      setSubmittedSuccess(true);
      void showSuccessAlert(
        "Enquiry Submitted!",
        "Thank you for contacting PREPX INFOTECH. Our engineering lead will respond within one business day."
      );
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "Custom Software Development",
        timeline: "1–2 Months",
        message: "",
      });
    } catch (error) {
      console.error("Error adding document: ", error);
      void showErrorAlert(
        "Submission Failed",
        "Please try again or contact us directly at hello@prepxinfotech.com / +91 95040 07442."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative bg-[#111318] py-16 lg:py-24 px-6 border-t border-white/[0.08] overflow-x-clip">
      <div className="container mx-auto relative z-10 px-0">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <RevealBlock className="lg:col-span-5 min-w-0">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2.5">
              Business Enquiry &amp; Technical Consultation
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4 leading-tight text-[#F2F2F2]">
              Request a Technical Scope or Hire Developers
            </h2>
            <p className="text-[#9296A3] mb-8 text-sm sm:text-base leading-relaxed">
              Speak directly with PREPX INFOTECH PRIVATE LIMITED. Share your software specifications, ERP needs, or developer hiring plan to receive a structured response within one business day.
            </p>

            <div className="rounded-xl border border-white/[0.08] bg-[#0C0E13] overflow-hidden divide-y divide-white/[0.07]">
              <a
                href="mailto:hello@prepxinfotech.com"
                className="flex items-center gap-4 group p-4 hover:bg-white/[0.025] transition-colors min-w-0"
              >
                <div className="w-10 h-10 rounded-md bg-[#1B1D24] border border-white/[0.08] text-[#A78BFA] flex items-center justify-center shrink-0 group-hover:border-[#A78BFA]/45 transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080]">Official Email</div>
                  <div className="text-sm font-semibold text-[#F2F2F2] break-all sm:break-normal">
                    hello@prepxinfotech.com
                  </div>
                </div>
              </a>

              <a
                href="tel:+919504007442"
                className="flex items-center gap-4 group p-4 hover:bg-white/[0.025] transition-colors min-w-0"
              >
                <div className="w-10 h-10 rounded-md bg-[#1B1D24] border border-white/[0.08] text-[#A78BFA] flex items-center justify-center shrink-0 group-hover:border-[#A78BFA]/45 transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080]">Phone &amp; WhatsApp</div>
                  <div className="text-sm font-semibold text-[#F2F2F2] font-mono tabular-nums">
                    +91 95040 07442
                  </div>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/company/prepxinfotech"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 group p-4 hover:bg-white/[0.025] transition-colors min-w-0"
              >
                <div className="w-10 h-10 rounded-md bg-[#1B1D24] border border-white/[0.08] text-[#A78BFA] flex items-center justify-center shrink-0 group-hover:border-[#A78BFA]/45 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080]">LinkedIn</div>
                  <div className="text-sm font-semibold text-[#F2F2F2] truncate">
                    linkedin.com/company/prepxinfotech
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 min-w-0">
                <div className="w-10 h-10 rounded-md bg-[#1B1D24] border border-white/[0.08] text-[#A78BFA] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080]">Registered Delivery Hubs</div>
                  <div className="text-sm font-semibold text-[#F2F2F2]">
                    Patna &amp; Chapra, Bihar · Pan-India &amp; Global Delivery
                  </div>
                </div>
              </div>
            </div>
          </RevealBlock>

          <RevealBlock delay={0.06} className="lg:col-span-7 min-w-0">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-white/[0.09] bg-[#0C0E13] p-7 sm:p-9 space-y-5 shadow-soft-xl"
            >
              {submittedSuccess && (
                <div className="p-4 rounded-md border border-[#22D3EE]/35 bg-[#22D3EE]/[0.07] text-sm text-[#F2F2F2] flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE] shrink-0 mt-0.5" />
                  <span>
                    Thank you. Your project enquiry has been logged and assigned to an engineering lead.
                  </span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#D1D4DD] block">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#08090D] border border-white/[0.12] text-[#F2F2F2] placeholder:text-[#6B7080] px-4 py-2.5 rounded-md focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 outline-none transition-colors text-sm"
                    placeholder="Rajesh Kumar"
                    disabled={isSubmitting}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#D1D4DD] block">Work Email *</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#08090D] border border-white/[0.12] text-[#F2F2F2] placeholder:text-[#6B7080] px-4 py-2.5 rounded-md focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 outline-none transition-colors text-sm"
                    placeholder="name@company.in"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#D1D4DD] block">Phone / WhatsApp</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#08090D] border border-white/[0.12] text-[#F2F2F2] placeholder:text-[#6B7080] px-4 py-2.5 rounded-md focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 outline-none transition-colors text-sm"
                    placeholder="+91 98..."
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#D1D4DD] block">Target Timeline</label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full bg-[#08090D] border border-white/[0.12] text-[#F2F2F2] px-4 py-2.5 rounded-md focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 outline-none transition-colors text-sm"
                    disabled={isSubmitting}
                  >
                    {timelineOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#111318] text-[#F2F2F2]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#D1D4DD] block">Service / Solution Needed</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full bg-[#08090D] border border-white/[0.12] text-[#F2F2F2] px-4 py-2.5 rounded-md focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 outline-none transition-colors text-sm"
                  disabled={isSubmitting}
                >
                  {serviceOptions.map((o) => (
                    <option key={o} value={o} className="bg-[#111318] text-[#F2F2F2]">
                      {o}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-[#D1D4DD] block">Requirement Summary *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#08090D] border border-white/[0.12] text-[#F2F2F2] placeholder:text-[#6B7080] px-4 py-2.5 rounded-md focus:border-[#A78BFA] focus:ring-2 focus:ring-[#A78BFA]/20 outline-none transition-colors resize-none text-sm"
                  placeholder="Briefly describe your workflow, user roles, mobile platforms, or developer hiring requirement..."
                  disabled={isSubmitting}
                />
              </div>

              <MagneticButton className="w-full" strength={0.08}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-primary-light py-3 font-semibold text-sm rounded-md disabled:opacity-60 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2 group"
                >
                  <span>{isSubmitting ? "Submitting..." : "Submit Business Enquiry"}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </MagneticButton>
            </form>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

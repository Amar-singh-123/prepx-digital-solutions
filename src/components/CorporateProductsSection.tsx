import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/useFirestoreCatalog";
import { RevealBlock, StaggerGrid, StaggerItem, TiltCard } from "@/components/MotionPrimitives";
import SystemPreviewFrame from "@/components/SystemPreviewFrame";

const featuredSuites = [
  {
    id: "hrms-payroll-suite",
    badge: "Enterprise HRMS",
    title: "HRMS & Payroll Suite",
    summary:
      "Multi-branch workforce attendance with GPS geo-fencing, biometric sync, leave & travel approvals, and automated monthly payroll sheets.",
    modules: ["Geo-Fenced Mobile Attendance", "Shift & Overtime Rules", "Automated PF/ESIC Payroll"],
    detailsTo: "/hrms-software",
    previewType: "hrms-suite" as const,
  },
  {
    id: "school-erp-suite",
    badge: "Education ERP",
    title: "School Management System",
    summary:
      "Integrated school administration covering admissions, fee collection with UPI & cash receipts, exam marksheets, and teacher/parent apps.",
    modules: ["Admin Web Console", "Teacher Attendance App", "Student & Parent App"],
    detailsTo: "/products/school",
    previewType: "school-erp" as const,
  },
  {
    id: "hospital-hms-suite",
    badge: "Healthcare HMS",
    title: "Hospital & Clinic Software",
    summary:
      "End-to-end clinical management unifying UHID registration, doctor OPD queues, pathology test PDFs, IPD ward billing, and pharmacy stock.",
    modules: ["OPD Token & E-Prescription", "Pathology Lab Reports", "Pharmacy Expiry & GST Billing"],
    detailsTo: "/hospital-management-software",
    previewType: "hospital-hms" as const,
  },
];

const CorporateProductsSection = () => {
  const { data: products = [] } = useProducts();

  return (
    <section id="products" className="relative py-16 lg:py-24 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden">
      <div className="container mx-auto relative z-10 space-y-12">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Products &amp; Software Solutions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2]">
              Ready-to-Deploy Enterprise &amp; Vertical Platforms
            </h2>
          </div>
          <Link
            to="/products"
            className="text-sm font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors whitespace-nowrap"
          >
            View All Software Suites →
          </Link>
        </RevealBlock>

        {/* Primary Enterprise Suites with Graphite System Previews */}
        <StaggerGrid className="grid lg:grid-cols-3 gap-6">
          {featuredSuites.map((suite) => (
            <StaggerItem key={suite.id} className="h-full">
              <TiltCard maxTilt={3} className="h-full">
                <div className="h-full rounded-lg glass-card flex flex-col justify-between overflow-hidden">
                <div>
                  <div className="p-4 border-b border-white/[0.08] bg-[#0B0C11]">
                    <SystemPreviewFrame type={suite.previewType} compact />
                  </div>
                  <div className="p-6">
                    <div className="text-[11px] font-mono font-medium uppercase tracking-[0.14em] text-[#A78BFA] mb-1.5">
                      {suite.badge}
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#F2F2F2] mb-2.5">
                      {suite.title}
                    </h3>
                    <p className="text-sm text-[#9296A3] leading-relaxed mb-5">
                      {suite.summary}
                    </p>
                    <ul className="space-y-2">
                      {suite.modules.map((m) => (
                        <li key={m} className="flex items-center gap-2 text-xs font-medium text-[#D1D4DD]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#9296A3] shrink-0" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#111318]/60 border-t border-white/[0.08] flex items-center justify-between gap-3">
                  <Link
                    to={suite.detailsTo}
                    className="text-xs sm:text-sm font-medium text-[#C7CAD3] hover:text-[#F2F2F2] transition-colors inline-flex items-center gap-1"
                  >
                    <span>Explore Modules</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/contact"
                    className="btn-primary-light text-xs font-semibold px-3.5 py-2 rounded-md"
                  >
                    Request Demo
                  </Link>
                </div>
                </div>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Additional Catalog Products from Firestore / Default */}
        {products.length > 0 && (
          <div className="rounded-xl border border-white/[0.08] bg-[#111318]/70 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/[0.08]">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#F2F2F2]">
                Additional Vertical Software Suites ({products.length})
              </span>
              <Link to="/products" className="text-xs font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors">
                Full Product Catalog →
              </Link>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {products.map((prod) => (
                <Link
                  key={prod.id}
                  to={`/products/${prod.id}`}
                  className="bg-[#08090D]/70 border border-white/[0.08] hover:border-white/[0.22] rounded-md p-4 transition-colors group"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#A78BFA] font-medium mb-1">
                    {prod.badge || "SaaS Product"}
                  </div>
                  <div className="font-display text-base font-bold text-[#F2F2F2] group-hover:text-white transition-colors mb-1">
                    {prod.title}
                  </div>
                  <p className="text-xs text-[#9296A3] line-clamp-2">{prod.description}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CorporateProductsSection;

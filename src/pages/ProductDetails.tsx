import { useParams, Navigate, Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import FinalCTASection from "@/components/FinalCTASection";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { RevealBlock } from "@/components/MotionPrimitives";
import { useProducts } from "@/hooks/useFirestoreCatalog";
import ProjectMediaFrame from "@/components/ProjectMediaFrame";
import SystemPreviewFrame from "@/components/SystemPreviewFrame";
import {
  cyberHeroArchImg,
  darkEngineeringStudioImg,
  schoolAdminOfficeImg,
} from "@/data/illustrations";

const productDatabase = {
  coaching: {
    title: "Coaching & Institute Software",
    eyebrow: "SaaS Product",
    heroImage: darkEngineeringStudioImg,
    description:
      "A comprehensive platform to digitize, streamline, and scale coaching centers and educational institutes.",
    fullDescription:
      "Built specifically for modern coaching centers, this platform handles everything from lead tracking to student graduation. It provides a centralized dashboard to manage schedules, track attendance, collect fees online, and share study materials. The accompanying mobile app gives students 24/7 access to their resources and fee receipts.",
    modules: [
      {
        name: "Admin Panel",
        benefits: [
          "Centralized Student Database",
          "Fee & Invoice Management",
          "Staff & Tutor Scheduling",
          "Analytics & Growth Reports",
        ],
      },
      {
        name: "User / Student App",
        benefits: [
          "Live Timetable Access",
          "Study Material Downloads",
          "Online Fee Payments",
          "Push Notifications & Alerts",
        ],
      },
    ],
  },
  school: {
    title: "School Management System",
    eyebrow: "SaaS Product",
    heroImage: schoolAdminOfficeImg,
    description:
      "An end-to-end ERP solution that digitizes school administration and bridges the gap between teachers, students, and parents.",
    fullDescription:
      "A powerful ERP designed to modernize K-12 and higher education institutions. Our school management system fully digitizes admissions, fee collection, examinations, and human resources. By splitting functionality into dedicated Teacher and Student/Parent apps, communication flows seamlessly and securely.",
    modules: [
      {
        name: "Admin Panel",
        benefits: [
          "Automated Admissions",
          "HR & Payroll Management",
          "Examination & Result Generation",
          "Transport & Inventory Tracking",
        ],
      },
      {
        name: "Teacher App",
        benefits: [
          "Digital Attendance",
          "Assignment Uploads",
          "Student Grading & Evaluation",
          "Leave Management",
        ],
      },
      {
        name: "Student / Parent App",
        benefits: [
          "Real-time Progress Tracking",
          "Homework Submissions",
          "Parent-Teacher Chat",
          "Fee Reminders",
        ],
      },
    ],
  },
  restaurant: {
    title: "Restaurant Management Suite",
    eyebrow: "SaaS Product",
    heroImage: cyberHeroArchImg,
    description:
      "A modern POS and management platform that accelerates service, tracks inventory, and builds customer loyalty.",
    fullDescription:
      "From fine dining to fast casual, our restaurant suite speeds up order taking and back-of-house operations. The centralized admin panel acts as a powerful POS, while also tracking raw material inventory to reduce waste. The customizable customer app drives repeat business through digital ordering and built-in loyalty programs.",
    modules: [
      {
        name: "Admin Panel / POS",
        benefits: [
          "Live Table Management",
          "Inventory & Recipe Costing",
          "Kitchen Display System (KDS) Sync",
          "Multi-branch Sales Analytics",
        ],
      },
      {
        name: "Customer App",
        benefits: [
          "Digital Menu & Ordering",
          "Table Reservations",
          "Loyalty Points & Rewards",
          "Order Status Tracking",
        ],
      },
    ],
  },
};

const ProductDetails = () => {
  const { productId } = useParams<{ productId: string }>();
  const { data: liveProducts = [] } = useProducts();

  const staticProduct = productDatabase[productId as keyof typeof productDatabase];
  const liveProduct = liveProducts.find((p) => p.id === productId);

  if (!staticProduct && !liveProduct) {
    return <Navigate to="/products" replace />;
  }

  const title = liveProduct?.title || staticProduct?.title || "SaaS Suite";
  const eyebrow = liveProduct?.badge || staticProduct?.eyebrow || "SaaS Product";
  const description = liveProduct?.description || staticProduct?.description || "";
  const heroImage = liveProduct?.image || staticProduct?.heroImage || schoolAdminOfficeImg;
  const fullDescription = staticProduct?.fullDescription || description;
  const modules = staticProduct?.modules || [];

  return (
    <Layout>
      <SEO
        title={`${title} | PREPX INFOTECH`}
        description={description}
        canonical={`https://www.prepxinfotech.com/products/${productId}`}
      />
      <div className="relative pt-32 pb-16 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-45" aria-hidden="true" />
        <div className="container mx-auto relative z-10">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm text-[#9296A3] hover:text-[#F2F2F2] transition-colors mb-8 font-medium"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <RevealBlock distance={10}>
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-3">
                {eyebrow}
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-5 leading-tight [text-wrap:balance]">
                {title}
              </h1>
              <p className="text-base md:text-lg text-[#C7CAD3] leading-relaxed mb-8">
                {description}
              </p>
              <div className="flex flex-wrap gap-3.5">
                <a
                  href={`mailto:hello@prepxinfotech.com?subject=Demo Request: ${encodeURIComponent(title)}`}
                  className="btn-primary-light px-7 py-3.5 rounded-md font-semibold text-sm inline-flex items-center gap-2"
                >
                  <span>Request a Demo</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] text-white px-7 py-3.5 rounded-md font-semibold text-sm transition-colors"
                >
                  Talk to Engineering
                </Link>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.06} className="gradient-border-box glass-panel p-3 shadow-soft-xl">
              {productId === "school" ? (
                <SystemPreviewFrame type="school-erp" />
              ) : (
                <div className="rounded-md overflow-hidden">
                  <ProjectMediaFrame
                    image={heroImage}
                    title={title}
                    category={eyebrow}
                    iconName={liveProduct?.icon}
                    aspectClassName="aspect-video"
                  />
                </div>
              )}
            </RevealBlock>
          </div>
        </div>
      </div>

      <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <RevealBlock className="lg:col-span-5">
              <p className="text-xs font-mono uppercase tracking-[0.18em] text-[#A78BFA] font-semibold mb-2">
                Architecture &amp; Overview
              </p>
              <h2 className="font-display text-3xl font-bold text-white mb-5">About the Platform</h2>
              <p className="text-[#C7CAD3] leading-relaxed text-base md:text-lg">
                {fullDescription}
              </p>
            </RevealBlock>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {modules.map((module, idx) => (
                  <div key={idx} className="glass-card p-7 rounded-lg">
                    <h3 className="font-display text-lg font-bold text-white mb-5 pb-3 border-b border-white/[0.08]">
                      {module.name}
                    </h3>
                    <ul className="space-y-3">
                      {module.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                          <span className="text-sm text-[#C7CAD3] font-medium">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTASection />
    </Layout>
  );
};

export default ProductDetails;

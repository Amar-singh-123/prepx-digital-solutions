import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import FinalCTASection from "@/components/FinalCTASection";
import { Link } from "react-router-dom";
import * as LucideIcons from "lucide-react";
import { ArrowRight, Box } from "lucide-react";
import { RevealBlock } from "@/components/MotionPrimitives";
import { useProducts } from "@/hooks/useFirestoreCatalog";
import ProjectMediaFrame from "@/components/ProjectMediaFrame";

const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[name] || Box;
  return <IconComponent className={className} />;
};

const Products = () => {
  const { data: products = [] } = useProducts();

  return (
    <Layout>
      <SEO
        title="Ready-to-Deploy SaaS Products | School ERP, Coaching & Restaurant POS | PREPX INFOTECH"
        description="Explore PREPX INFOTECH's ready-to-deploy management software suites for schools, coaching institutes, and restaurants."
        canonical="https://www.prepxinfotech.com/products"
      />
      <PageHeader
        eyebrow="Our SaaS Products"
        title="Ready-to-Deploy"
        highlight="Business Software"
        description="Alongside custom software development, we maintain our own production SaaS suites for schools, coaching institutes, and hospitality teams."
        breadcrumb="Products"
      />

      <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto flex flex-col gap-16 md:gap-20">
          {products.map((product, index) => (
            <RevealBlock
              key={product.id}
              delay={index === 0 ? 0 : 0.05}
              className={`flex flex-col ${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"} gap-10 lg:gap-14 items-center pb-14 md:pb-16 border-b border-white/[0.08] last:border-b-0 last:pb-0`}
            >
              <div className="w-full lg:w-1/2 gradient-border-box overflow-hidden glass-panel p-2 group shadow-soft-xl">
                <div className="rounded-md overflow-hidden">
                  <ProjectMediaFrame
                    image={product.image}
                    title={product.title}
                    category={product.badge || "SaaS Suite"}
                    iconName={product.icon}
                    aspectClassName="aspect-video"
                  />
                </div>
              </div>

              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-md bg-[#A78BFA]/[0.08] border border-white/[0.12] flex items-center justify-center">
                    <DynamicIcon name={product.icon} className="w-5 h-5 text-[#A78BFA]" />
                  </div>
                  {product.badge && (
                    <span className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#A78BFA]">
                      {product.badge}
                    </span>
                  )}
                </div>

                <h2 className="font-display text-3xl font-bold text-white mb-4">
                  {product.title}
                </h2>

                <p className="text-base text-[#C7CAD3] mb-8 leading-relaxed">
                  {product.description}
                </p>

                {product.features && product.features.length > 0 && (
                  <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    {product.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-2 p-4 rounded-lg glass-card"
                      >
                        <div className="flex items-center gap-2.5">
                          <DynamicIcon name={feature.icon} className="w-4 h-4 text-[#A78BFA] shrink-0" />
                          <p className="font-bold text-white text-sm">{feature.name}</p>
                        </div>
                        <p className="text-xs text-[#9296A3] leading-relaxed">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/products/${product.id}`}
                    className="btn-primary-light inline-flex items-center gap-2 px-6 py-3.5 rounded-md font-semibold text-sm"
                  >
                    <span>View Modules &amp; Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] text-white rounded-md font-semibold text-sm transition-colors"
                  >
                    Request Live Demo
                  </Link>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      <FinalCTASection />
    </Layout>
  );
};

export default Products;

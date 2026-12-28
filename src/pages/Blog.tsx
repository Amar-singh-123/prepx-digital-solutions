import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { SEO } from "@/components/SEO";
import FinalCTASection from "@/components/FinalCTASection";
import { blogPosts } from "@/data/blogPosts";
import { TiltCard } from "@/components/MotionPrimitives";

const Blog = () => {
  return (
    <Layout>
      <SEO
        title="Engineering Guides & Software Insights | PREPX INFOTECH Blog"
        description="Practical guides on mobile app development cost in India, School ERP selection, Flutter vs Kotlin, and choosing a reliable software partner."
        canonical="https://www.prepxinfotech.com/blog"
      />

      <PageHeader
        eyebrow="Resources & Guides"
        title="Practical Notes on"
        highlight="Building Software"
        description="Straightforward cost breakdowns, architecture trade-offs, and implementation guides for founders, school admins, and operations teams."
        breadcrumb="Blog"
      />

      <section className="py-16 md:py-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogPosts.map((post) => (
            <TiltCard key={post.slug} maxTilt={2.5} className="h-full">
              <article className="group h-full glass-card rounded-lg p-8 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5 pb-4 border-b border-white/[0.08]">
                    <span className="text-[#A78BFA] text-xs font-mono font-semibold uppercase tracking-wider">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-4 text-xs font-mono text-[#9296A3]">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#A78BFA]" /> {post.publishedAt}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#A78BFA]" /> {post.readTime}
                      </span>
                    </div>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-white mb-3 leading-snug">
                    <Link to={`/blog/${post.slug}`} className="group-hover:text-white transition-colors">
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-[#9296A3] text-sm md:text-base leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/[0.08] flex items-center justify-between gap-4">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-[#C7CAD3] hover:text-[#F2F2F2] font-semibold text-sm transition-colors"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                  <Link
                    to={post.relatedService.to}
                    className="text-xs font-mono font-medium text-[#6B7080] hover:text-[#F2F2F2] transition-colors"
                  >
                    {post.relatedService.label}
                  </Link>
                </div>
              </article>
            </TiltCard>
          ))}
        </div>
      </section>

      <FinalCTASection />
    </Layout>
  );
};

export default Blog;

import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, ChevronRight, Clock, User } from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import FinalCTASection from "@/components/FinalCTASection";
import { blogPosts } from "@/data/blogPosts";
import { RevealBlock } from "@/components/MotionPrimitives";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const canonicalUrl = `https://www.prepxinfotech.com/blog/${post.slug}`;
  const articleSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    datePublished: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "PREPX INFOTECH PRIVATE LIMITED",
      logo: {
        "@type": "ImageObject",
        url: "https://www.prepxinfotech.com/logo-icon.png",
      },
    },
    mainEntityOfPage: canonicalUrl,
  });

  return (
    <Layout>
      <SEO
        title={post.seoTitle}
        description={post.seoDescription}
        canonical={canonicalUrl}
        type="article"
        schema={articleSchema}
      />

      <article className="relative pt-32 pb-20 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-3xl">
          <RevealBlock distance={10}>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-[#9296A3] mb-6">
              <Link to="/" className="hover:text-[#F2F2F2] transition-colors">Home</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
              <Link to="/blog" className="hover:text-[#F2F2F2] transition-colors">Blog</Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
              <span className="text-white font-medium">{post.category}</span>
            </nav>

            <p className="text-[#A78BFA] text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-3">
              {post.category}
            </p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-[1.15] mb-6 [text-wrap:balance]">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-5 text-sm font-mono text-[#9296A3] pb-8 mb-10 border-b border-white/[0.08]">
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#A78BFA]" /> {post.author}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#A78BFA]" /> {post.publishedAt}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#A78BFA]" /> {post.readTime}
              </span>
            </div>
          </RevealBlock>

          <div className="space-y-10">
            {post.sections.map((sec) => (
              <RevealBlock key={sec.heading}>
                <h2 className="font-display text-2xl font-bold text-white mb-4">{sec.heading}</h2>
                <div className="space-y-4">
                  {sec.paragraphs.map((p, i) => (
                    <p key={i} className="text-[#C7CAD3] text-base md:text-lg leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-5 space-y-3 gradient-border-box glass-panel p-6">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm md:text-base text-[#D1D4DD] leading-relaxed">
                        <span className="text-[#A78BFA] font-mono font-bold mt-0.5">&rarr;</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </RevealBlock>
            ))}
          </div>

          <RevealBlock className="mt-14 gradient-border-box glass-panel p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#A78BFA] mb-1">
                Next Step
              </p>
              <h3 className="font-display text-xl font-bold text-white">Planning a project in this area?</h3>
              <p className="text-sm text-[#9296A3] mt-1">
                Talk to our engineers for a practical timeline and architecture breakdown.
              </p>
            </div>
            <Link
              to={post.relatedService.to}
              className="btn-primary-light shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-sm font-semibold whitespace-nowrap"
            >
              <span>{post.relatedService.label}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </RevealBlock>

          <div className="mt-10 pt-8 border-t border-white/[0.08]">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-[#C7CAD3] hover:text-[#F2F2F2] transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to All Guides
            </Link>
          </div>
        </div>
      </article>

      <FinalCTASection />
    </Layout>
  );
};

export default BlogPost;

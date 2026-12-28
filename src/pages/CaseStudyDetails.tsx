import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  ExternalLink,
  Layers,
  ShieldCheck,
} from "lucide-react";
import Layout from "@/components/Layout";
import { SEO } from "@/components/SEO";
import FinalCTASection from "@/components/FinalCTASection";
import ProjectMediaFrame, { isLikelyAppIconProject } from "@/components/ProjectMediaFrame";
import AppIconThumb from "@/components/AppIconThumb";
import { RevealBlock } from "@/components/MotionPrimitives";
import { useProjectByIdOrSlug, useProjects } from "@/hooks/useFirestoreCatalog";
import { cleanProjectCopy, getDisplayImageUrl } from "@/data/catalog";

const CaseStudyDetails = () => {
  const { caseStudyId } = useParams<{ caseStudyId: string }>();
  const { data: project, isLoading } = useProjectByIdOrSlug(caseStudyId);
  const { data: allProjects = [] } = useProjects();

  if (isLoading) {
    return (
      <Layout>
        <section className="pt-32 pb-16 px-6 bg-[#08090D] border-b border-white/[0.08]">
          <div className="container mx-auto max-w-5xl space-y-5 animate-pulse">
            <div className="h-4 w-48 bg-white/10 rounded" />
            <div className="h-12 w-3/4 bg-white/10 rounded" />
            <div className="h-5 w-2/3 bg-white/10 rounded" />
            <div className="aspect-[16/9] max-h-[420px] w-full bg-white/[0.04] border border-white/[0.08] rounded-lg mt-8" />
          </div>
        </section>
      </Layout>
    );
  }

  if (!project) {
    return (
      <Layout>
        <SEO
          title="Project Not Found | PREPX INFOTECH Portfolio"
          description="Browse PREPX INFOTECH software and mobile application case studies."
          canonical="https://www.prepxinfotech.com/portfolio"
        />
        <section className="pt-36 pb-24 px-6 bg-[#111318] border-b border-white/[0.08] text-center">
          <div className="container mx-auto max-w-xl gradient-border-box glass-panel p-10">
            <Layers className="w-10 h-10 text-[#A78BFA] mx-auto mb-4" />
            <h1 className="font-display text-2xl md:text-3xl font-bold text-white mb-3">
              Case Study Not Found
            </h1>
            <p className="text-[#9296A3] text-sm md:text-base mb-6">
              The project you requested could not be located. Explore our complete list of shipped systems below.
            </p>
            <Link
              to="/portfolio"
              className="btn-primary-light inline-flex items-center gap-2 px-6 py-3 rounded-md text-sm font-semibold"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Browse All Case Studies</span>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const canonicalUrl = `https://www.prepxinfotech.com/portfolio/${project.id}`;
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    creator: {
      "@type": "Organization",
      name: "PREPX INFOTECH PRIVATE LIMITED",
      url: "https://www.prepxinfotech.com",
    },
    url: canonicalUrl,
  });

  const currentIdx = allProjects.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? allProjects[currentIdx - 1] : null;
  const nextProject =
    currentIdx !== -1 && currentIdx < allProjects.length - 1 ? allProjects[currentIdx + 1] : null;
  const relatedProjects = allProjects.filter((p) => p.id !== project.id).slice(0, 3);

  const resultsList = project.details?.results || [];
  const modulesList = project.details?.modules || [];
  const techList = project.tech || [];
  const isAppIconOnly = isLikelyAppIconProject(project.title, project.image);

  return (
    <Layout>
      <SEO
        title={`${project.title} | Case Study | PREPX INFOTECH`}
        description={project.description}
        canonical={canonicalUrl}
        schema={schema}
      />

      {/* Header & Specification Strip */}
      <section className="relative pt-32 pb-14 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-45" aria-hidden="true" />
        <RevealBlock className="container mx-auto max-w-5xl relative z-10" distance={10}>
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9296A3] mb-6"
          >
            <Link to="/" className="hover:text-[#F2F2F2] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
            <Link to="/portfolio" className="hover:text-[#F2F2F2] transition-colors">
              Portfolio
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#4D5260]" />
            <span className="text-white font-medium truncate max-w-[260px]">{project.title}</span>
          </nav>

          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A78BFA] mb-3">
            Case Study · {project.category}
          </p>
          <h1
            className="font-display font-bold text-white tracking-tight leading-[1.1] mb-5 [text-wrap:balance]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
          >
            {project.title}
          </h1>
          <p className="text-base md:text-lg text-[#C7CAD3] leading-relaxed max-w-3xl mb-7">
            {cleanProjectCopy(project.description)}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-light inline-flex items-center gap-2 px-6 py-3.5 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap"
              >
                <span>Open on Google Play</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] text-white rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <span>Request Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 mt-9 border-t border-white/[0.08]">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] mb-1">
                Category
              </div>
              <div className="text-sm font-semibold text-white">{project.category}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] mb-1">
                Target Domain
              </div>
              <div className="text-sm font-semibold text-white">
                {project.clientType || project.category}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] mb-1">
                Primary Stack
              </div>
              <div className="text-sm font-semibold text-white">
                {techList.slice(0, 2).join(" & ") || "Full-Stack"}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] mb-1">
                Delivery Stage
              </div>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#A78BFA] hover:text-white transition-colors"
                >
                  <span>Live on Google Play</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              ) : (
                <div className="text-sm font-semibold text-[#A78BFA]">
                  {project.timeline || "Live in Production"}
                </div>
              )}
            </div>
          </div>
        </RevealBlock>
      </section>

      {/* Main Showcase Visual & Measured Impact */}
      <section className="py-14 lg:py-16 px-6 bg-[#111318] border-b border-white/[0.08]">
        <div className="container mx-auto max-w-5xl space-y-12">
          {isAppIconOnly ? (
            <RevealBlock className="gradient-border-box glass-panel p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-5 min-w-0">
                <AppIconThumb
                  src={getDisplayImageUrl(project.image)}
                  alt={project.title}
                  className="w-20 h-20 sm:w-24 sm:h-24"
                />
                <div className="min-w-0">
                  <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#A78BFA] mb-1">
                    Production Mobile Application
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white mb-1">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#9296A3]">
                    {project.clientType || project.category} · {techList.slice(0, 3).join(" · ") || "Android & APIs"}
                  </p>
                </div>
              </div>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-2 px-5 py-3 bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] text-white rounded-md text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Verify Listing</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#A78BFA]" />
                </a>
              )}
            </RevealBlock>
          ) : (
            <RevealBlock className="gradient-border-box overflow-hidden glass-panel">
              <ProjectMediaFrame
                image={project.image}
                title={project.title}
                category={project.category}
                iconName={project.iconName}
                aspectClassName="aspect-[16/9] max-h-[480px]"
              />
            </RevealBlock>
          )}

          {resultsList.length > 0 && (
            <div>
              <RevealBlock className="mb-5 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-white">
                  Measured Outcomes &amp; Impact
                </h2>
                <span className="font-mono text-xs text-[#A78BFA] font-semibold tabular-nums">
                  {resultsList.length} Key Highlights
                </span>
              </RevealBlock>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {resultsList.map((result, idx) => (
                  <div
                    key={result}
                    className="h-full glass-card rounded-lg p-5 flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-[#A78BFA] bg-[#A78BFA]/[0.08] border border-white/[0.12] px-2.5 py-1 rounded shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <p className="text-sm font-medium text-[#D1D4DD] leading-snug">{result}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4">
            <RevealBlock className="lg:col-span-8 space-y-9">
              {project.details?.overview && (
                <div className="pb-8 border-b border-white/[0.08]">
                  <div className="font-mono text-xs font-semibold text-[#A78BFA] mb-2">01</div>
                  <h2 className="font-display text-2xl font-bold text-white mb-3">
                    Project Context &amp; Scope
                  </h2>
                  <p className="text-[#C7CAD3] leading-relaxed text-base">
                    {cleanProjectCopy(project.details.overview)}
                  </p>
                </div>
              )}

              {project.details?.challenge && (
                <div className="pb-8 border-b border-white/[0.08]">
                  <div className="font-mono text-xs font-semibold text-[#A78BFA] mb-2">02</div>
                  <h2 className="font-display text-2xl font-bold text-white mb-3">
                    Problem &amp; Operational Challenge
                  </h2>
                  <p className="text-[#C7CAD3] leading-relaxed text-base">
                    {cleanProjectCopy(project.details.challenge)}
                  </p>
                </div>
              )}

              {project.details?.solution && (
                <div className={modulesList.length > 0 ? "pb-8 border-b border-white/[0.08]" : ""}>
                  <div className="font-mono text-xs font-semibold text-[#A78BFA] mb-2">03</div>
                  <h2 className="font-display text-2xl font-bold text-white mb-3">
                    Engineering Solution
                  </h2>
                  <p className="text-[#C7CAD3] leading-relaxed text-base">
                    {cleanProjectCopy(project.details.solution)}
                  </p>
                </div>
              )}

              {modulesList.length > 0 && (
                <div>
                  <div className="font-mono text-xs font-semibold text-[#A78BFA] mb-2">04</div>
                  <h2 className="font-display text-2xl font-bold text-white mb-4">
                    Key Modules Delivered
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {modulesList.map((mod) => (
                      <div
                        key={mod}
                        className="glass-card rounded-lg p-4 flex items-start gap-3 text-sm text-[#D1D4DD] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                        <span>{mod}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </RevealBlock>

            {/* Sticky Technical Architecture Sidebar */}
            <RevealBlock delay={0.06} className="lg:col-span-4">
              <div className="lg:sticky lg:top-24 space-y-6">
                {techList.length > 0 && (
                  <div className="gradient-border-box glass-panel p-6">
                    <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/[0.08]">
                      <Code2 className="w-4 h-4 text-[#A78BFA]" />
                      <h3 className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                        Technology Stack
                      </h3>
                    </div>
                    <ul className="divide-y divide-white/[0.08]">
                      {techList.map((tech, idx) => (
                        <li
                          key={tech}
                          className="py-2.5 flex items-center justify-between text-sm font-medium text-[#D1D4DD]"
                        >
                          <span>{tech}</span>
                          <span className="font-mono text-[11px] text-[#6B7080] tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="gradient-border-box glass-panel text-white p-6 space-y-4">
                  <div className="flex items-center gap-2 text-[#A78BFA] text-xs font-mono font-semibold uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>100% Client IP Ownership</span>
                  </div>
                  <h3 className="font-display text-lg font-bold leading-snug">
                    Planning a similar platform or mobile app?
                  </h3>
                  <p className="text-xs text-[#9296A3] leading-relaxed">
                    Share your workflow requirements with our engineers and get a realistic scope, architecture plan, and launch timeline.
                  </p>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] text-white px-5 py-3 rounded-md font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <span>View on Google Play</span>
                      <ExternalLink className="w-4 h-4 text-[#A78BFA]" />
                    </a>
                  )}
                  <Link
                    to="/contact"
                    className="w-full btn-primary-light px-5 py-3 rounded-md font-semibold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    <span>Discuss a Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/services"
                    className="w-full border border-white/[0.14] hover:border-white/[0.28] text-[#C7CAD3] hover:text-white px-5 py-2.5 rounded-md font-medium text-xs inline-flex items-center justify-center transition-colors"
                  >
                    Explore Engineering Services
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Prev / Next Navigation */}
          <div className="pt-8 border-t border-white/[0.08] grid sm:grid-cols-2 gap-4">
            {prevProject ? (
              <Link
                to={`/portfolio/${prevProject.id}`}
                className="group min-w-0 overflow-hidden p-5 rounded-lg glass-card flex items-center gap-4"
              >
                <ArrowLeft className="w-5 h-5 text-[#A78BFA] shrink-0 transition-transform duration-200 group-hover:-translate-x-1" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080]">
                    Previous Project
                  </div>
                  <div className="font-display font-bold text-white truncate group-hover:text-white transition-colors">
                    {prevProject.title}
                  </div>
                </div>
              </Link>
            ) : (
              <Link
                to="/portfolio"
                className="group min-w-0 overflow-hidden p-5 rounded-lg glass-card flex items-center gap-4"
              >
                <ArrowLeft className="w-5 h-5 text-[#A78BFA] shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080]">
                    Portfolio Index
                  </div>
                  <div className="font-display font-bold text-white truncate">View All Projects</div>
                </div>
              </Link>
            )}

            {nextProject && (
              <Link
                to={`/portfolio/${nextProject.id}`}
                className="group min-w-0 overflow-hidden p-5 rounded-lg glass-card flex items-center justify-between gap-4 text-right sm:text-left sm:flex-row-reverse"
              >
                <ArrowRight className="w-5 h-5 text-[#A78BFA] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080]">
                    Next Project
                  </div>
                  <div className="font-display font-bold text-white truncate group-hover:text-white transition-colors">
                    {nextProject.title}
                  </div>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="py-16 px-6 bg-[#08090D] border-b border-white/[0.08]">
          <div className="container mx-auto max-w-5xl">
            <RevealBlock className="flex items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#A78BFA] mb-1.5">
                  More Case Studies
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-white">
                  Other Systems We&apos;ve Built
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="text-sm font-semibold text-[#C7CAD3] hover:text-[#F2F2F2] inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>All Projects</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </RevealBlock>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel) => {
                const isRelAppIcon = isLikelyAppIconProject(rel.title, rel.image);
                return (
                  <Link
                    key={rel.id}
                    to={`/portfolio/${rel.id}`}
                    className="group rounded-lg glass-card overflow-hidden flex flex-col justify-between p-5"
                  >
                    {isRelAppIcon ? (
                      <div>
                        <div className="flex items-center gap-3.5 mb-4">
                          <AppIconThumb
                            src={getDisplayImageUrl(rel.image)}
                            alt={rel.title}
                            className="w-12 h-12"
                          />
                          <div className="min-w-0">
                            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#A78BFA]">
                              {rel.category}
                            </div>
                            <h3 className="font-display font-bold text-base text-white leading-snug group-hover:text-white transition-colors line-clamp-1">
                              {rel.title}
                            </h3>
                          </div>
                        </div>
                        <p className="text-xs text-[#9296A3] leading-relaxed line-clamp-3 mb-4">
                          {cleanProjectCopy(rel.description)}
                        </p>
                      </div>
                    ) : (
                      <div>
                        <div className="-mx-5 -mt-5 mb-4 border-b border-white/[0.08] overflow-hidden bg-[#111318]">
                          <ProjectMediaFrame
                            image={rel.image}
                            title={rel.title}
                            category={rel.category}
                            iconName={rel.iconName}
                            aspectClassName="aspect-[16/10]"
                          />
                        </div>
                        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#A78BFA] mb-1.5">
                          {rel.category}
                        </div>
                        <h3 className="font-display font-bold text-base text-white leading-snug group-hover:text-white transition-colors mb-1.5 line-clamp-2">
                          {rel.title}
                        </h3>
                        <p className="text-xs text-[#9296A3] leading-relaxed line-clamp-2 mb-4">
                          {cleanProjectCopy(rel.description)}
                        </p>
                      </div>
                    )}
                    <span className="text-xs font-semibold text-[#C7CAD3] group-hover:text-[#A78BFA] inline-flex items-center gap-1 pt-2 border-t border-white/[0.08]">
                      View Case Study <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <FinalCTASection />
    </Layout>
  );
};

export default CaseStudyDetails;

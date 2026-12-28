import { useState, useEffect, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink, X, CheckCircle2, Layers, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";
import { cleanProjectCopy, getDisplayImageUrl, type CaseStudy } from "@/data/catalog";
import { RevealBlock, TiltCard } from "@/components/MotionPrimitives";
import { easeOutExpo } from "@/lib/motion";
import { useProjects } from "@/hooks/useFirestoreCatalog";
import ProjectMediaFrame, { isLikelyAppIconProject } from "@/components/ProjectMediaFrame";

type FilterBucket =
  | "All"
  | "Education"
  | "Mobility"
  | "Web & SaaS"
  | "Commerce"
  | "Cloud & SEO";

const filterBuckets: FilterBucket[] = [
  "All",
  "Education",
  "Mobility",
  "Web & SaaS",
  "Commerce",
  "Cloud & SEO",
];

const matchesBucket = (project: CaseStudy, bucket: FilterBucket): boolean => {
  if (bucket === "All") return true;
  const text = `${project.category} ${project.title}`.toLowerCase();
  switch (bucket) {
    case "Education":
      return /edu|school|university|collage|college|nepconnect|lms|learning/.test(text);
    case "Mobility":
      return /travel|cab|taxi|booking|zoo|ride/.test(text);
    case "Web & SaaS":
      return /saas|dashboard|web|analytics|marketpulse|hrms|erp|inspection|amc|mining/.test(text);
    case "Commerce":
      return /e-commerce|commerce|shopping|business|productivity|gift|liquor/.test(text);
    case "Cloud & SEO":
      return /devops|cloud|marketing|seo|growthengine/.test(text);
    default:
      return true;
  }
};

const DossierAppHeader = ({
  image,
  title,
  category,
  indexLabel,
}: {
  image: string;
  title: string;
  category: string;
  indexLabel: string;
}) => {
  const [failed, setFailed] = useState(false);
  const [isBanner, setIsBanner] = useState(false);
  const displayUrl = getDisplayImageUrl(image);

  return (
    <div className="px-6 pt-6 pb-4 border-b border-white/[0.08] bg-[#0B0C11] flex items-center gap-4">
      <div
        className={`shrink-0 rounded-md overflow-hidden border border-white/[0.14] flex items-center justify-center bg-[#111318] ${
          isBanner ? "w-28 h-12 px-2" : "w-14 h-14 p-1.5"
        }`}
      >
        {!failed && displayUrl ? (
          <img
            src={displayUrl}
            alt={`${title} logo`}
            referrerPolicy="no-referrer"
            onLoad={(e) => {
              const { naturalWidth, naturalHeight } = e.currentTarget;
              if (naturalWidth && naturalHeight && naturalWidth / naturalHeight >= 2.2) {
                setIsBanner(true);
              }
            }}
            onError={() => setFailed(true)}
            className="w-full h-full object-contain rounded-sm"
          />
        ) : (
          <Smartphone className="w-6 h-6 text-[#A78BFA]" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#A78BFA] truncate">
            {category}
          </span>
          <span className="font-mono text-xs text-[#6B7080] tabular-nums shrink-0">
            {indexLabel}
          </span>
        </div>
        <h3 className="text-base font-bold font-display text-white leading-snug line-clamp-2 mt-0.5 group-hover:text-white transition-colors">
          {title}
        </h3>
      </div>
    </div>
  );
};

const ProjectShowcaseSection = () => {
  const { data: projects = [], isLoading } = useProjects();
  const [activeFilter, setActiveFilter] = useState<FilterBucket>("All");
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);

  const filteredProjects = useMemo(
    () => projects.filter((p) => matchesBucket(p, activeFilter)),
    [projects, activeFilter]
  );

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [selectedProject]);

  const leadProject =
    filteredProjects.find((p) => !isLikelyAppIconProject(p.title, p.image)) || filteredProjects[0];
  const gridProjects = filteredProjects.filter((p) => p.id !== leadProject?.id);

  return (
    <section id="projects" className="py-16 lg:py-20 bg-[#111318] px-6 border-b border-white/[0.08]">
      <div className="container mx-auto">
        <RevealBlock className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#A78BFA] mb-2.5">
              Live Production Portfolio ({projects.length} Projects)
            </p>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white leading-tight">
              Case Studies &amp; <span className="text-gradient-accent">Shipped Systems</span>
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#08090D] border border-white/[0.08] rounded-md self-start lg:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {filterBuckets.map((bucket) => {
              const isSelected = activeFilter === bucket;
              return (
                <button
                  key={bucket}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(bucket)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-all whitespace-nowrap shrink-0 ${
                    isSelected
                      ? "bg-[#F2F2F2] text-[#08090D]"
                      : "text-[#9296A3] hover:text-white"
                  }`}
                >
                  {bucket === "All" ? `All (${projects.length})` : bucket}
                </button>
              );
            })}
          </div>
        </RevealBlock>

        {isLoading && projects.length === 0 ? (
          <div className="grid md:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-72 rounded-lg bg-white/[0.04] border border-white/[0.08] animate-pulse" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-lg border border-white/[0.08] glass-panel p-12 text-center">
            <Layers className="w-8 h-8 text-[#A78BFA] mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-white mb-2">
              No projects in this filter yet
            </h3>
            <button
              type="button"
              onClick={() => setActiveFilter("All")}
              className="text-sm font-semibold text-[#C7CAD3] hover:text-[#F2F2F2]"
            >
              Show all {projects.length} projects
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured Spotlight Card */}
            {leadProject && (
              <div className="gradient-border-box overflow-hidden glass-panel grid lg:grid-cols-12 shadow-soft-xl group">
                <Link
                  to={`/portfolio/${leadProject.id}`}
                  className="lg:col-span-6 block overflow-hidden border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#111318]"
                >
                  <ProjectMediaFrame
                    image={leadProject.image}
                    title={leadProject.title}
                    category={leadProject.category}
                    iconName={leadProject.iconName}
                    aspectClassName="aspect-[16/10] lg:h-full lg:aspect-auto min-h-[260px]"
                  />
                </Link>

                <div className="lg:col-span-6 p-7 md:p-9 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-[#A78BFA]">
                        Featured · {leadProject.category}
                      </span>
                      <span className="font-mono text-xs text-[#6B7080] tabular-nums">01</span>
                    </div>

                    <Link to={`/portfolio/${leadProject.id}`}>
                      <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-3 group-hover:text-white transition-colors">
                        {leadProject.title}
                      </h3>
                    </Link>

                    <p className="text-[#C7CAD3] text-sm md:text-base leading-relaxed mb-6">
                      {cleanProjectCopy(leadProject.description)}
                    </p>

                    {leadProject.details?.results && leadProject.details.results.length > 0 && (
                      <ul className="space-y-2.5 mb-6">
                        {leadProject.details.results.slice(0, 3).map((res) => (
                          <li key={res} className="flex items-start gap-2.5 text-sm text-[#D1D4DD]">
                            <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                            <span>{res}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-mono text-[#6B7080]">
                      {(leadProject.tech || []).slice(0, 4).join(" · ")}
                    </span>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(leadProject)}
                        className="text-xs font-semibold text-[#9296A3] hover:text-white transition-colors whitespace-nowrap"
                      >
                        Quick Preview
                      </button>
                      {leadProject.liveUrl && (
                        <a
                          href={leadProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                        >
                          <span>Google Play</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#22D3EE]" />
                        </a>
                      )}
                      <Link
                        to={`/portfolio/${leadProject.id}`}
                        className="btn-primary-light inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold rounded-md whitespace-nowrap"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Multi-Column Project Grid */}
            {gridProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {gridProjects.map((project, idx) => {
                  const caseStudyUrl = `/portfolio/${project.id}`;
                  const isAppDossier = isLikelyAppIconProject(project.title, project.image);
                  const indexLabel = String(idx + 2).padStart(2, "0");

                  if (isAppDossier) {
                    return (
                      <TiltCard key={project.id} maxTilt={3} className="h-full">
                        <article className="group h-full rounded-lg glass-card overflow-hidden flex flex-col justify-between">
                          <div>
                            <Link to={caseStudyUrl} className="block">
                              <DossierAppHeader
                                image={project.image}
                                title={project.title}
                                category={project.category}
                                indexLabel={indexLabel}
                              />
                            </Link>

                            <div className="p-6 space-y-4">
                              <p className="text-[#9296A3] text-sm leading-relaxed line-clamp-3">
                                {cleanProjectCopy(project.description)}
                              </p>

                              {project.details?.solution && (
                                <div className="pt-3 border-t border-white/[0.08]">
                                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#6B7080] mb-1">
                                    Engineering Delivery
                                  </div>
                                  <p className="text-xs text-[#9296A3] leading-relaxed line-clamp-2">
                                    {cleanProjectCopy(project.details.solution)}
                                  </p>
                                </div>
                              )}

                              {project.tech && project.tech.length > 0 && (
                                <p className="text-xs font-mono text-[#6B7080] truncate">
                                  {project.tech.slice(0, 4).join(" · ")}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="px-6 py-4 border-t border-white/[0.08] bg-white/[0.02] flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="text-xs font-semibold text-[#9296A3] hover:text-white transition-colors whitespace-nowrap"
                            >
                              Quick Summary
                            </button>
                            <div className="flex items-center gap-3">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="btn-primary-light inline-flex items-center gap-1 px-3 py-1.5 rounded text-xs font-semibold whitespace-nowrap"
                                >
                                  <span>Play Store</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              )}
                              <Link
                                to={caseStudyUrl}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-[#C7CAD3] hover:text-[#F2F2F2] whitespace-nowrap transition-colors"
                              >
                                <span>Details</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </Link>
                            </div>
                          </div>
                        </article>
                      </TiltCard>
                    );
                  }

                  return (
                    <TiltCard key={project.id} maxTilt={3} className="h-full">
                      <article className="group h-full rounded-lg glass-card overflow-hidden flex flex-col">
                        <Link
                          to={caseStudyUrl}
                          className="block overflow-hidden border-b border-white/[0.08] bg-[#111318]"
                        >
                          <ProjectMediaFrame
                            image={project.image}
                            title={project.title}
                            category={project.category}
                            iconName={project.iconName}
                            aspectClassName="aspect-[16/10]"
                          />
                        </Link>

                        <div className="p-6 flex flex-col flex-1 justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-2.5">
                              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#A78BFA]">
                                {project.category}
                              </span>
                              <span className="font-mono text-xs text-[#6B7080] tabular-nums">
                                {indexLabel}
                              </span>
                            </div>

                            <Link to={caseStudyUrl}>
                              <h3 className="text-lg font-bold font-display text-white leading-snug mb-2 group-hover:text-white transition-colors line-clamp-2">
                                {project.title}
                              </h3>
                            </Link>
                            <p className="text-[#9296A3] text-sm leading-relaxed mb-5 line-clamp-2">
                              {cleanProjectCopy(project.description)}
                            </p>
                          </div>

                          <div>
                            {project.tech && project.tech.length > 0 && (
                              <p className="text-xs font-mono text-[#6B7080] mb-4 truncate">
                                {project.tech.slice(0, 4).join(" · ")}
                              </p>
                            )}
                            <div className="pt-3.5 border-t border-white/[0.08] flex items-center justify-between gap-2">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="text-xs font-semibold text-[#9296A3] hover:text-white transition-colors whitespace-nowrap"
                              >
                                Quick Summary
                              </button>
                              <div className="flex items-center gap-3">
                                {project.liveUrl && (
                                  <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="btn-primary-light inline-flex items-center gap-1 px-3 py-1 rounded text-xs font-semibold whitespace-nowrap"
                                  >
                                    <span>Play Store</span>
                                    <ExternalLink className="w-3 h-3" />
                                  </a>
                                )}
                                <Link
                                  to={caseStudyUrl}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C7CAD3] hover:text-[#F2F2F2] whitespace-nowrap transition-colors"
                                >
                                  <span>Details</span>
                                  <ArrowUpRight className="w-3.5 h-3.5" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </TiltCard>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Quick Preview Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10"
          >
            <div
              className="absolute inset-0 bg-[#08090D]/90 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: easeOutExpo }}
              className="relative w-full max-w-4xl max-h-full gradient-border-box bg-[#111318] shadow-2xl overflow-hidden flex flex-col"
            >
              <div className="relative h-52 md:h-64 shrink-0 overflow-hidden bg-[#08090D] border-b border-white/[0.08]">
                <ProjectMediaFrame
                  image={selectedProject.image}
                  title={selectedProject.title}
                  category={selectedProject.category}
                  iconName={selectedProject.iconName}
                  aspectClassName="h-full"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111318] via-[#111318]/40 to-transparent z-10" />

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 z-20 bg-[#101116] hover:bg-[#F2F2F2] border border-white/20 p-2 rounded-md text-white hover:text-[#08090D] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-5 left-6 md:left-8 right-12 z-20 text-white">
                  <div className="text-xs font-mono font-semibold uppercase tracking-wider mb-1 text-[#A78BFA]">
                    {selectedProject.category}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-display font-bold leading-tight">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>

              <div className="p-6 md:p-8 overflow-y-auto bg-[#111318]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 space-y-5">
                    {selectedProject.details?.overview && (
                      <section>
                        <h4 className="text-xs font-mono font-bold text-[#A78BFA] uppercase tracking-wider mb-1.5">
                          Project Overview
                        </h4>
                        <p className="text-[#C7CAD3] leading-relaxed text-sm md:text-base">
                          {cleanProjectCopy(selectedProject.details.overview)}
                        </p>
                      </section>
                    )}

                    {selectedProject.details?.challenge && (
                      <section>
                        <h4 className="text-xs font-mono font-bold text-[#A78BFA] uppercase tracking-wider mb-1.5">
                          Challenge
                        </h4>
                        <p className="text-[#C7CAD3] leading-relaxed text-sm md:text-base">
                          {cleanProjectCopy(selectedProject.details.challenge)}
                        </p>
                      </section>
                    )}

                    {selectedProject.details?.solution && (
                      <section>
                        <h4 className="text-xs font-mono font-bold text-[#A78BFA] uppercase tracking-wider mb-1.5">
                          Engineering Solution
                        </h4>
                        <p className="text-[#C7CAD3] leading-relaxed text-sm md:text-base">
                          {cleanProjectCopy(selectedProject.details.solution)}
                        </p>
                      </section>
                    )}

                    <div className="pt-3 flex flex-wrap gap-3">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.14] hover:border-white/[0.28] text-white px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap"
                        >
                          <span>Open on Google Play</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#22D3EE]" />
                        </a>
                      )}
                      <Link
                        to={`/portfolio/${selectedProject.id}`}
                        onClick={() => setSelectedProject(null)}
                        className="btn-primary-light inline-flex items-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider whitespace-nowrap"
                      >
                        Open Full Project Details <ArrowUpRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/contact"
                        onClick={() => setSelectedProject(null)}
                        className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.14] text-[#C7CAD3] px-5 py-2.5 rounded-md text-xs font-semibold hover:border-white/[0.28] hover:text-white transition-colors whitespace-nowrap"
                      >
                        Request Similar Build
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {selectedProject.details?.results && selectedProject.details.results.length > 0 && (
                      <div className="bg-[#0C0E13] border border-white/[0.08] p-5 rounded-md">
                        <h4 className="font-mono font-bold text-white mb-3 text-xs uppercase tracking-wider">
                          Key Outcomes
                        </h4>
                        <ul className="space-y-2.5">
                          {selectedProject.details.results.map((result, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-[#C7CAD3]">
                              <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {selectedProject.tech && selectedProject.tech.length > 0 && (
                      <div className="bg-[#0C0E13] border border-white/[0.08] p-5 rounded-md">
                        <h4 className="font-mono font-bold text-white mb-2.5 text-xs uppercase tracking-wider">
                          Technology Stack
                        </h4>
                        <p className="text-sm text-[#9296A3] font-mono leading-relaxed">
                          {selectedProject.tech.join(" · ")}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectShowcaseSection;

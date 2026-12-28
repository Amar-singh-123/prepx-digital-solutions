import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { cleanProjectCopy, getDisplayImageUrl } from "@/data/catalog";
import { useProjects } from "@/hooks/useFirestoreCatalog";
import { RevealBlock, StaggerGrid, StaggerItem, TiltCard } from "@/components/MotionPrimitives";
import ProjectMediaFrame, { isLikelyAppIconProject } from "@/components/ProjectMediaFrame";
import AppIconThumb from "@/components/AppIconThumb";
import MagneticButton from "@/components/MagneticButton";

const CorporatePortfolioSection = () => {
  const { data: allProjects = [], isLoading } = useProjects();

  const featuredLead = allProjects[0];
  const secondaryProjects = allProjects.slice(1, 5);
  const playStoreApps = allProjects.filter((p) => Boolean(p.liveUrl));

  return (
    <section
      id="portfolio"
      className="relative py-16 lg:py-24 px-6 bg-[#08090D] border-b border-white/[0.08] overflow-hidden"
    >
      <div className="container mx-auto relative z-10 space-y-12">
        <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#A78BFA] mb-2">
              Portfolio &amp; Case Studies
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2] leading-tight">
              Live Applications &amp; Shipped Software Platforms
            </h2>
          </div>
          <Link
            to="/portfolio"
            className="text-sm font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors whitespace-nowrap"
          >
            {allProjects.length > 0 ? `Browse All ${allProjects.length} Projects →` : "Browse Portfolio →"}
          </Link>
        </RevealBlock>

        {/* Loading skeleton while live Firestore projects load */}
        {isLoading && (
          <div className="space-y-6 animate-pulse">
            <div className="rounded-xl border border-white/[0.08] bg-[#101116] h-[300px]" />
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[1, 2, 3, 4].map((k) => (
                <div key={k} className="rounded-lg border border-white/[0.08] bg-[#101116] h-[200px]" />
              ))}
            </div>
          </div>
        )}

        {/* Flagship Dynamic Spotlight Card */}
        {!isLoading && featuredLead && (
          <RevealBlock className="gradient-border-box overflow-hidden glass-panel grid lg:grid-cols-12 shadow-soft-xl">
            <div className="lg:col-span-6 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#0B0C11] flex items-center justify-center">
              {isLikelyAppIconProject(featuredLead.title, featuredLead.image) ? (
                <div className="w-full h-full min-h-[240px] rounded-lg bg-[#101116] border border-white/[0.08] p-8 flex flex-col items-center justify-center text-center gap-4">
                  <AppIconThumb
                    src={getDisplayImageUrl(featuredLead.image)}
                    alt={featuredLead.title}
                    className="w-24 h-24 rounded-2xl shadow-lg"
                  />
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#22D3EE] mb-1">
                      {featuredLead.liveUrl ? "Live Production App" : "Featured Platform"}
                    </div>
                    <div className="font-display text-lg font-bold text-[#F2F2F2]">
                      {featuredLead.title}
                    </div>
                    <div className="text-xs text-[#9296A3] mt-1">{featuredLead.category}</div>
                  </div>
                </div>
              ) : (
                <div className="w-full overflow-hidden rounded-lg border border-white/[0.08]">
                  <ProjectMediaFrame
                    image={featuredLead.image}
                    title={featuredLead.title}
                    category={featuredLead.category}
                    iconName={featuredLead.iconName}
                    aspectClassName="aspect-[16/10]"
                  />
                </div>
              )}
            </div>

            <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-mono font-medium uppercase tracking-[0.14em] text-[#A78BFA]">
                    Featured Case Study · {featuredLead.category}
                  </span>
                  <span className="font-mono text-xs text-[#6B7080]">01</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2F2F2] mb-3">
                  {featuredLead.title}
                </h3>
                <p className="text-sm sm:text-base text-[#9296A3] leading-relaxed mb-5">
                  {cleanProjectCopy(featuredLead.description)}
                </p>

                {featuredLead.details?.results && featuredLead.details.results.length > 0 && (
                  <ul className="space-y-2 mb-6">
                    {featuredLead.details.results.slice(0, 3).map((res) => (
                      <li
                        key={res}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#D1D4DD] font-medium"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs text-[#6B7080]">
                  {(featuredLead.tech || []).slice(0, 4).join(" · ")}
                </span>
                <div className="flex flex-wrap items-center gap-3">
                  {featuredLead.liveUrl && (
                    <a
                      href={featuredLead.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary-dark px-4 py-2.5 text-xs font-semibold rounded-md inline-flex items-center gap-1.5 whitespace-nowrap"
                    >
                      <span>Play Store</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <MagneticButton strength={0.14}>
                    <Link
                      to={`/portfolio/${featuredLead.id}`}
                      className="btn-accent-purple px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-md inline-flex items-center gap-2 whitespace-nowrap group"
                    >
                      <span>Read Technical Dossier</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </RevealBlock>
        )}

        {/* 4 Secondary Dynamic Case Studies */}
        {!isLoading && secondaryProjects.length > 0 && (
          <StaggerGrid className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {secondaryProjects.map((item, idx) => (
              <StaggerItem key={item.id} className="h-full">
                <TiltCard maxTilt={3.5} className="h-full">
                  <Link
                    to={`/portfolio/${item.id}`}
                    className="group h-full glass-card rounded-lg p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span className="font-mono text-[11px] font-medium text-[#A78BFA] uppercase tracking-wider truncate">
                          {item.category}
                        </span>
                        <span className="font-mono text-xs text-[#6B7080] tabular-nums">
                          {String(idx + 2).padStart(2, "0")}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#F2F2F2] group-hover:text-white transition-colors mb-2 line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9296A3] leading-relaxed mb-4 line-clamp-3">
                        {cleanProjectCopy(item.description)}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-white/[0.08] space-y-2">
                      <div className="font-mono text-[11px] text-[#6B7080] truncate">
                        {(item.tech || []).slice(0, 3).join(" · ") || "Mobile & Cloud API"}
                      </div>
                      <div className="text-xs font-semibold text-[#C7CAD3] group-hover:text-[#F2F2F2] inline-flex items-center gap-1 transition-colors">
                        <span>View Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}

        {/* Live Google Play Mobile Applications Directory */}
        {!isLoading && playStoreApps.length > 0 && (
          <div className="rounded-xl border border-white/[0.08] bg-[#101116] p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-white/[0.08]">
              <div>
                <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#F2F2F2]">
                  Live Mobile Applications on Google Play ({playStoreApps.length})
                </span>
                <p className="text-xs text-[#9296A3] mt-0.5">
                  Verified Android &amp; Flutter production deployments published to Play Store.
                </p>
              </div>
              <Link
                to="/portfolio"
                className="text-xs font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors"
              >
                View All Mobile &amp; Web Projects →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {playStoreApps.map((app) => {
                const iconUrl = getDisplayImageUrl(app.image);
                return (
                  <div
                    key={app.id}
                    className="bg-[#08090D] border border-white/[0.08] hover:border-white/[0.2] rounded-md p-4 flex flex-col justify-between gap-3 transition-colors"
                  >
                    <div className="flex items-start gap-3">
                      <AppIconThumb src={iconUrl} alt={app.title} />
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] font-medium uppercase tracking-wider text-[#9296A3] truncate">
                          {app.category}
                        </div>
                        <Link
                          to={`/portfolio/${app.id}`}
                          className="font-display text-sm font-bold text-[#F2F2F2] hover:text-white transition-colors line-clamp-1 block"
                        >
                          {app.title}
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/[0.08]">
                      <Link
                        to={`/portfolio/${app.id}`}
                        className="text-xs font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors"
                      >
                        Dossier →
                      </Link>
                      {app.liveUrl && (
                        <a
                          href={app.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#C7CAD3] hover:text-[#22D3EE] transition-colors"
                        >
                          <span>Play Store</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default CorporatePortfolioSection;

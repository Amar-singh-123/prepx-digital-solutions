import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Code2, ExternalLink, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { locations } from "@/data/locations";
import { cleanProjectCopy, getDisplayImageUrl } from "@/data/catalog";
import { RevealBlock } from "@/components/MotionPrimitives";
import { easeOutExpo, staggerContainer, staggerItem } from "@/lib/motion";
import { useProducts, useProjects } from "@/hooks/useFirestoreCatalog";
import ProjectMediaFrame, { isLikelyAppIconProject } from "@/components/ProjectMediaFrame";

const consultancyFaqs = [
  {
    q: "How fast can we onboard dedicated developers or start a project?",
    a: "Dedicated Android, Flutter, React, Node.js, or Python engineers can join your workflow within 48 hours of role confirmation. For fixed-scope custom builds, discovery begins immediately and your first clickable UI/staging milestone arrives within Week 1.",
  },
  {
    q: "Do we keep 100% ownership of the source code and cloud accounts?",
    a: "Yes. All repositories are pushed directly into your GitHub/GitLab organization with weekly commits, clean documentation, and zero vendor lock-in. Hosting, domain, and database credentials always remain in your company name.",
  },
  {
    q: "Can PrepX integrate WhatsApp updates, UPI/Stripe payments, or offline mobile sync?",
    a: "Yes. We routinely implement WhatsApp Business alerts, Razorpay/Stripe/UPI collection, GST billing PDFs, document OCR extraction, and offline-first SQLite mobile sync.",
  },
  {
    q: "Should we choose a ready SaaS suite or a custom software build?",
    a: "If you manage a school, coaching institute, or restaurant, our ready SaaS suites go live in days at predictable subscription pricing. If your business has unique operations or proprietary workflows, our custom MVP or dedicated engineering track is ideal.",
  },
];

const CompactAppIdentityHeader = ({
  image,
  title,
  category,
}: {
  image: string;
  title: string;
  category: string;
}) => {
  const [failed, setFailed] = useState(false);
  const [isBanner, setIsBanner] = useState(false);
  const displayUrl = getDisplayImageUrl(image);

  return (
    <div className="px-6 pt-6 pb-4 border-b border-[#EFECE5] flex items-center gap-4 bg-white">
      <div
        className={`shrink-0 rounded overflow-hidden border border-[#DFDDD6] flex items-center justify-center ${
          isBanner ? "w-28 h-12 bg-[#F7F6F2] px-2" : "w-14 h-14 bg-[#F7F6F2] p-1"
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
            className="w-full h-full object-contain"
          />
        ) : (
          <Code2 className="w-6 h-6 text-[#0F4C5C]" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-[#0F4C5C] truncate">
          {category}
        </div>
        <h3 className="font-display text-base font-bold text-[#14171C] leading-snug line-clamp-2 mt-0.5">
          {title}
        </h3>
      </div>
    </div>
  );
};

const InsightsAndWorkSection = () => {
  const [view, setView] = useState<"projects" | "suites">("projects");
  const [openFaq, setOpenFaq] = useState<number>(0);

  const { data: projects = [] } = useProjects();
  const { data: products = [] } = useProducts();

  const featuredProjects = projects.slice(0, 9);

  return (
    <section className="py-16 lg:py-20 px-6 bg-[#EFECE5]">
      <div className="container mx-auto space-y-16">
        {/* Dynamic Portfolio Projects / Ready SaaS Suites Switcher */}
        <div>
          <RevealBlock className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
                Verified Production Portfolio
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] mb-2">
                Shipped Mobile Apps &amp; SaaS Platforms
              </h2>
              <p className="text-sm md:text-base text-[#3D4550] leading-relaxed">
                Explore live applications shipped across Google Play and web consoles—or browse our ready vertical software suites.
              </p>
            </div>

            <div className="inline-flex items-center p-1 bg-white border border-[#DFDDD6] rounded self-start md:self-auto">
              <button
                type="button"
                onClick={() => setView("projects")}
                className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  view === "projects" ? "bg-[#0F4C5C] text-white" : "text-[#3D4550] hover:text-[#14171C]"
                }`}
              >
                Client Projects ({projects.length})
              </button>
              <button
                type="button"
                onClick={() => setView("suites")}
                className={`px-4 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                  view === "suites" ? "bg-[#0F4C5C] text-white" : "text-[#3D4550] hover:text-[#14171C]"
                }`}
              >
                Ready SaaS Suites ({products.length})
              </button>
            </div>
          </RevealBlock>

          <AnimatePresence mode="wait">
            {view === "projects" ? (
              <motion.div
                key="projects"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {featuredProjects.map((proj) => {
                    const targetUrl = `/portfolio/${proj.id}`;
                    const isAppDossier = isLikelyAppIconProject(proj.title, proj.image);

                    if (isAppDossier) {
                      return (
                        <motion.article
                          key={proj.id}
                          variants={staggerItem}
                          className="group rounded-md bg-white border border-[#DFDDD6] hover:border-[#0F4C5C] transition-colors duration-150 flex flex-col justify-between overflow-hidden shadow-soft"
                        >
                          <div>
                            <Link to={targetUrl} className="block">
                              <CompactAppIdentityHeader
                                image={proj.image}
                                title={proj.title}
                                category={proj.category}
                              />
                            </Link>

                            <div className="p-6 space-y-4">
                              <p className="text-xs sm:text-sm text-[#3D4550] leading-relaxed line-clamp-3">
                                {cleanProjectCopy(proj.description)}
                              </p>

                              {proj.details?.solution && (
                                <div className="pt-3 border-t border-[#EFECE5]">
                                  <div className="text-[10px] font-mono uppercase tracking-wider text-[#666F7C] mb-1">
                                    Engineering Delivery
                                  </div>
                                  <p className="text-xs text-[#3D4550] leading-relaxed line-clamp-2">
                                    {cleanProjectCopy(proj.details.solution)}
                                  </p>
                                </div>
                              )}

                              {proj.tech && proj.tech.length > 0 && (
                                <div className="text-[11px] font-mono text-[#666F7C] truncate">
                                  {proj.tech.slice(0, 4).join(" · ")}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="px-6 py-4 border-t border-[#EFECE5] bg-[#F7F6F2]/60 flex items-center justify-between gap-2">
                            <Link
                              to={targetUrl}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[#14171C] hover:text-[#0F4C5C] transition-colors whitespace-nowrap"
                            >
                              <span>Case Study</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            {proj.liveUrl && (
                              <a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#0F4C5C] hover:bg-[#0B3945] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                              >
                                <span>Google Play</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            )}
                          </div>
                        </motion.article>
                      );
                    }

                    return (
                      <motion.article
                        key={proj.id}
                        variants={staggerItem}
                        className="group rounded-md bg-white border border-[#DFDDD6] hover:border-[#0F4C5C] transition-colors duration-150 flex flex-col justify-between overflow-hidden shadow-soft"
                      >
                        <div>
                          <Link
                            to={targetUrl}
                            className="relative w-full aspect-[16/10] overflow-hidden border-b border-[#EFECE5] bg-[#EFECE5] block"
                          >
                            <ProjectMediaFrame
                              image={proj.image}
                              title={proj.title}
                              category={proj.category}
                              iconName={proj.iconName}
                              aspectClassName="aspect-[16/10]"
                            />
                            <span className="pointer-events-none absolute top-3 right-3 w-8 h-8 rounded bg-white/90 border border-[#DFDDD6] text-[#14171C] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                              <ArrowUpRight className="w-4 h-4" />
                            </span>
                          </Link>

                          <div className="p-6">
                            <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#0F4C5C] mb-1.5">
                              {proj.category}
                            </div>
                            <Link to={targetUrl}>
                              <h3 className="font-display text-lg font-bold text-[#14171C] leading-snug mb-2 group-hover:text-[#0F4C5C] transition-colors line-clamp-2">
                                {proj.title}
                              </h3>
                            </Link>
                            <p className="text-xs sm:text-sm text-[#3D4550] leading-relaxed line-clamp-2 mb-3">
                              {cleanProjectCopy(proj.description)}
                            </p>
                            {proj.tech && proj.tech.length > 0 && (
                              <div className="text-[11px] font-mono text-[#666F7C] truncate">
                                {proj.tech.slice(0, 4).join(" · ")}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="px-6 py-4 border-t border-[#EFECE5] bg-[#F7F6F2]/60 flex items-center justify-between gap-2">
                          <Link
                            to={targetUrl}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#14171C] hover:text-[#0F4C5C] transition-colors whitespace-nowrap"
                          >
                            <span>Case Study</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          {proj.liveUrl && (
                            <a
                              href={proj.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#0F4C5C] hover:bg-[#0B3945] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                            >
                              <span>Google Play</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </motion.article>
                    );
                  })}
                </div>

                {projects.length > featuredProjects.length && (
                  <div className="mt-10 text-center">
                    <Link
                      to="/portfolio"
                      className="group inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-[#14171C] border border-[#D5D1C8] hover:border-[#14171C] text-[#14171C] hover:text-white text-sm font-semibold rounded transition-colors duration-150"
                    >
                      <span>View All {projects.length} Live Projects</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="suites"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-5"
              >
                {products.map((prod) => (
                  <motion.article
                    key={prod.id}
                    variants={staggerItem}
                    className="group rounded-md bg-white border border-[#DFDDD6] hover:border-[#0F4C5C] transition-colors duration-150 flex flex-col justify-between overflow-hidden shadow-soft"
                  >
                    <div>
                      <Link
                        to={`/products/${prod.id}`}
                        className="relative w-full aspect-[16/10] overflow-hidden border-b border-[#EFECE5] bg-[#EFECE5] block"
                      >
                        <ProjectMediaFrame
                          image={prod.image}
                          title={prod.title}
                          category={prod.badge || "SaaS Suite"}
                          iconName={prod.icon}
                          aspectClassName="aspect-[16/10]"
                        />
                      </Link>
                      <div className="p-6">
                        <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#0F4C5C] mb-1.5">
                          {prod.badge}
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#14171C] leading-snug mb-2 group-hover:text-[#0F4C5C] transition-colors line-clamp-1">
                          {prod.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#3D4550] leading-relaxed line-clamp-2">
                          {prod.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-6 py-4 border-t border-[#EFECE5] bg-[#F7F6F2]/60">
                      <Link
                        to={`/products/${prod.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F4C5C] hover:underline"
                      >
                        <span>Explore SaaS Suite</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Consultancy FAQ Accordion */}
        <RevealBlock className="grid lg:grid-cols-12 gap-10 pt-14 border-t border-[#D8D4CB] items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.16em] text-[#0F4C5C] mb-2">
              Delivery &amp; Ownership FAQs
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] mb-3">
              Questions Teams Ask Before Starting
            </h3>
            <p className="text-sm text-[#3D4550] leading-relaxed mb-5">
              Straight answers on onboarding timelines, source code ownership, integrations, and deployment across India.
            </p>
            <a
              href="#contact"
              className="group text-sm font-semibold text-[#0F4C5C] hover:underline inline-flex items-center gap-1.5"
            >
              <span>Ask our engineering team</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
            </a>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#EFECE5] border border-[#DFDDD6] rounded-md bg-white">
            {consultancyFaqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-[#14171C]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0F4C5C] shrink-0 transition-transform duration-150 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: easeOutExpo }}
                        className="overflow-hidden"
                      >
                        <p className="pt-3 text-sm text-[#3D4550] leading-relaxed">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </RevealBlock>

        {/* Regional Bihar HQ & Pan-India Hubs */}
        <RevealBlock className="bg-white border border-[#DFDDD6] rounded-md p-8 md:p-10 grid lg:grid-cols-12 gap-8 items-center shadow-soft">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[#0F4C5C] mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>Headquartered in Bihar · Pan-India &amp; Global Delivery</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#14171C] mb-3">
              Software Development Company in Bihar (Patna &amp; Chapra)
            </h3>
            <p className="text-sm text-[#3D4550] leading-relaxed max-w-2xl">
              Supporting schools, hospitals, field teams, and enterprises on-ground across Patna, Chapra, Siwan, Gaya, Muzaffarpur, and across India—including Noida, Lucknow, Kolkata, and remote global teams.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-2">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                to={`/${loc.slug}`}
                className="inline-block px-3.5 py-2 bg-[#F7F6F2] border border-[#DFDDD6] rounded text-xs font-semibold text-[#14171C] hover:border-[#0F4C5C] hover:text-[#0F4C5C] transition-colors duration-150 whitespace-nowrap"
              >
                Software Company in {loc.city}
              </Link>
            ))}
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

export default InsightsAndWorkSection;

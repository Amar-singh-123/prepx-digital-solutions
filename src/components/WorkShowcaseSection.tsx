import { useState, useEffect } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  defaultProjects,
  defaultProducts,
  type CaseStudy,
  type SaaSProduct,
} from "@/data/catalog";

const WorkShowcaseSection = () => {
  const [activeTab, setActiveTab] = useState<"projects" | "products">("projects");
  const [projects, setProjects] = useState<CaseStudy[]>(defaultProjects);
  const [products, setProducts] = useState<SaaSProduct[]>(defaultProducts);
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchAll = async () => {
      if (!db) return;
      try {
        const [projSnap, prodSnap] = await Promise.all([
          getDocs(collection(db, "projects")),
          getDocs(query(collection(db, "products"), orderBy("order", "asc"))),
        ]);
        const projData = projSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as CaseStudy[];
        if (projData.length > 0) setProjects(projData);

        const prodData = prodSnap.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as SaaSProduct[];
        if (prodData.length > 0) setProducts(prodData);
      } catch (err) {
        console.error("Error loading showcase catalog:", err);
      }
    };
    fetchAll();
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  const spotlightProjects = projects.slice(0, 2);
  const ledgerProjects = projects.slice(2, 6);

  return (
    <section id="work" className="py-24 px-6 bg-[#0D0E12] border-b border-white/10">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 mb-12 border-b border-white/10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-primary mb-3">
              03 · Featured Case Studies &amp; Products
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-[#F4F4F0] leading-[1.06]">
              Deployed platforms &amp; client engineering work.
            </h2>
          </div>

          <div className="inline-flex items-center p-1 bg-[#14151A] border border-white/15 rounded-[2px] self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab("projects")}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-[2px] transition-colors whitespace-nowrap shrink-0 ${
                activeTab === "projects"
                  ? "bg-primary text-primary-foreground font-bold"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              Client Case Studies ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider rounded-[2px] transition-colors whitespace-nowrap shrink-0 ${
                activeTab === "products"
                  ? "bg-primary text-primary-foreground font-bold"
                  : "text-zinc-300 hover:text-white"
              }`}
            >
              Ready SaaS Suites ({products.length})
            </button>
          </div>
        </div>

        {activeTab === "projects" ? (
          <div className="space-y-8">
            {/* 2 Asymmetric Featured Spotlights */}
            <div className="grid lg:grid-cols-12 border border-white/15 bg-[#121317] divide-y lg:divide-y-0 lg:divide-x divide-white/15">
              {spotlightProjects.map((project, index) => {
                const key = project.id || project.title;
                const studyUrl = project.slug ? `/portfolio/${project.slug}` : "/portfolio";
                const colSpanClass = index === 0 ? "lg:col-span-7" : "lg:col-span-5";

                return (
                  <article
                    key={key}
                    onClick={() => setSelectedProject(project)}
                    className={`${colSpanClass} group cursor-pointer flex flex-col justify-between`}
                  >
                    <div className="aspect-[16/10] bg-[#16181E] border-b border-white/15 overflow-hidden relative">
                      {failedImages[key] ? (
                        <div className="w-full h-full flex items-center justify-center p-6">
                          <span className="font-mono text-xs text-zinc-400">{project.category}</span>
                        </div>
                      ) : (
                        <img
                          src={project.image}
                          alt={`${project.title} — ${project.category}`}
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImages((prev) => ({ ...prev, [key]: true }))}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                        />
                      )}
                    </div>

                    <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                      <div>
                        <p className="font-mono text-xs text-primary mb-3">
                          <span>{project.category}</span>
                          <span aria-hidden="true" className="mx-2 text-zinc-500">·</span>
                          <span className="text-zinc-400 tabular-nums">{project.timeline}</span>
                        </p>
                        <h3 className="font-display text-2xl font-bold text-[#F4F4F0] mb-3 group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                          {project.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                        <span className="font-mono text-xs text-[#F4F4F0] group-hover:text-primary inline-flex items-center gap-1.5">
                          <span>Inspect Brief</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                        <Link
                          to={studyUrl}
                          onClick={(e) => e.stopPropagation()}
                          className="font-mono text-xs text-primary hover:underline whitespace-nowrap"
                        >
                          Read Case Study &rarr;
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* 4 Production System Index Rows */}
            <div className="border border-white/15 divide-y divide-white/10 bg-[#111215]">
              {ledgerProjects.map((project, idx) => {
                const key = project.id || project.title;
                const studyUrl = project.slug ? `/portfolio/${project.slug}` : "/portfolio";
                return (
                  <div
                    key={key}
                    onClick={() => setSelectedProject(project)}
                    className="group cursor-pointer p-6 md:px-8 grid md:grid-cols-12 gap-4 items-center hover:bg-[#17181E] transition-colors"
                  >
                    <div className="md:col-span-1 font-mono text-xs text-primary tabular-nums">
                      0{idx + 3}.
                    </div>
                    <div className="md:col-span-4">
                      <div className="font-display text-lg font-bold text-[#F4F4F0] group-hover:text-primary transition-colors">
                        {project.title}
                      </div>
                      <div className="font-mono text-xs text-zinc-400 mt-1">
                        {project.category} · {project.timeline}
                      </div>
                    </div>
                    <div className="md:col-span-5 text-sm text-zinc-300 leading-relaxed">
                      {project.description}
                    </div>
                    <div className="md:col-span-2 flex md:justify-end">
                      <Link
                        to={studyUrl}
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono text-xs text-primary hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                      >
                        Full Study <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 border border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15 bg-[#111215]">
            {products.map((product) => {
              const pKey = `prod-${product.id}`;
              return (
                <article key={product.id} className="flex flex-col justify-between">
                  <div className="p-3 bg-[#15161C] border-b border-white/15">
                    <div className="aspect-video overflow-hidden border border-white/10 bg-[#09090B]">
                      {failedImages[pKey] ? (
                        <div className="w-full h-full flex items-center justify-center p-4">
                          <span className="font-mono text-xs text-zinc-400">{product.badge}</span>
                        </div>
                      ) : (
                        <img
                          src={product.image}
                          alt={product.title}
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImages((prev) => ({ ...prev, [pKey]: true }))}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                  </div>
                  <div className="p-7 flex flex-col flex-1 justify-between">
                    <div>
                      <p className="font-mono text-xs text-primary mb-2">{product.badge}</p>
                      <h3 className="font-display text-xl font-bold text-[#F4F4F0] mb-3">
                        {product.title}
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                        {product.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <Link
                        to={`/products/${product.id}`}
                        className="font-mono text-xs text-primary hover:underline inline-flex items-center gap-1.5"
                      >
                        Explore Modules <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to="/contact"
                        className="font-mono text-xs text-zinc-300 hover:text-white"
                      >
                        Request Demo
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-mono text-zinc-400">
            Select any project row or card above to review problem statement, modules, and architecture.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/portfolio" className="font-mono text-xs uppercase tracking-wider text-[#F4F4F0] hover:text-primary transition-colors">
              All Case Studies &rarr;
            </Link>
            <Link to="/products" className="font-mono text-xs uppercase tracking-wider text-[#F4F4F0] hover:text-primary transition-colors">
              SaaS Products &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSelectedProject(null)} />
          <div className="relative w-full max-w-4xl max-h-full bg-[#121317] border border-white/20 shadow-soft-xl overflow-hidden flex flex-col">
            <div className="relative h-52 md:h-64 shrink-0 bg-[#09090B] border-b border-white/15">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/45 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 bg-[#09090B]/80 border border-white/20 hover:border-primary p-2 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute bottom-5 left-6 md:left-8 z-20">
                <p className="font-mono text-xs text-primary mb-1.5">
                  {selectedProject.category} · {selectedProject.timeline}
                </p>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-[#F4F4F0]">
                  {selectedProject.title}
                </h2>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">Overview</h4>
                    <p className="text-zinc-200 leading-relaxed text-sm md:text-base">{selectedProject.details.overview}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">Operational Challenge</h4>
                    <p className="text-zinc-300 leading-relaxed text-sm md:text-base">{selectedProject.details.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">Engineering Solution</h4>
                    <p className="text-zinc-300 leading-relaxed text-sm md:text-base">{selectedProject.details.solution}</p>
                  </div>

                  {selectedProject.slug && (
                    <div className="pt-2">
                      <Link
                        to={`/portfolio/${selectedProject.slug}`}
                        onClick={() => setSelectedProject(null)}
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-[2px] text-xs font-bold uppercase tracking-wider hover:bg-[#E1FF66] transition-colors"
                      >
                        Read Full Architecture <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div className="bg-[#16181E] border border-white/10 p-5">
                    <h4 className="font-mono text-xs uppercase tracking-wider text-primary mb-3">
                      Measured Results
                    </h4>
                    <ul className="space-y-2.5">
                      {selectedProject.details.results.map((result, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-zinc-200">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>{result}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                      Technology Stack
                    </h4>
                    <p className="font-mono text-xs text-zinc-200 leading-relaxed">
                      {selectedProject.tech.join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkShowcaseSection;

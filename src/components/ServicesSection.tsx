import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import * as LucideIcons from "lucide-react";
import { ArrowRight, HelpCircle } from "lucide-react";
import { defaultServices, type ServiceSummary } from "@/data/catalog";
import mobileFieldInspectionImg from "@/assets/images/mobile_field_inspection_1796808178083.jpg";

const getIconComponent = (iconName: string) => {
  const Icon = (LucideIcons as unknown as Record<string, LucideIcons.LucideIcon>)[iconName];
  return Icon || HelpCircle;
};

const ServicesSection = () => {
  const [services, setServices] = useState<ServiceSummary[]>(defaultServices);

  useEffect(() => {
    const fetchServices = async () => {
      if (!db) return;
      try {
        const q = query(collection(db, "services"), orderBy("order", "asc"));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })) as ServiceSummary[];
        if (data.length > 0) {
          setServices(data);
        }
      } catch (error) {
        console.error("Error fetching services:", error);
      }
    };

    fetchServices();
  }, []);

  const primaryMobile = services[0] || defaultServices[0];
  const customSoftware = services[1] || defaultServices[1];
  const middleThree = services.slice(2, 5);
  const hrmsService = services[5] || defaultServices[5];

  return (
    <section id="services" className="py-24 px-6 bg-background border-b border-border">
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary mb-3">
              Engineering Capabilities
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink leading-tight">
              Specialized Software Tracks for Every Business Stage
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-muted-foreground text-base leading-relaxed">
              From offline-ready mobile apps and custom portals to School ERP, Hospital Management, and HRMS software built for Indian organizations.
            </p>
          </div>
        </div>

        {/* Asymmetric 12-Column Architectural Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Row 1 Left: Featured Mobile Track (7 cols) */}
          <Link
            to={primaryMobile.link || "/mobile-app-development"}
            className="lg:col-span-7 bg-surface border border-border rounded-xl overflow-hidden grid sm:grid-cols-12 group hover:border-ink/40 transition-colors"
          >
            <div className="sm:col-span-7 p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono font-semibold text-primary">01</span>
                  <span className="text-xs font-medium text-muted-foreground">Android · iOS · Flutter</span>
                </div>
                <h3 className="text-2xl font-bold font-display text-ink mb-3 group-hover:text-primary transition-colors">
                  {primaryMobile.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                  {primaryMobile.desc}
                </p>
              </div>
              <div className="flex items-center text-primary font-semibold text-sm">
                Explore Mobile Engineering{" "}
                <ArrowRight size={15} className="ml-1.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
            <div className="sm:col-span-5 min-h-[200px] bg-muted border-t sm:border-t-0 sm:border-l border-border">
              <img
                src={mobileFieldInspectionImg}
                alt="Field team operating Android inspection mobile application"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </Link>

          {/* Row 1 Right: Custom Software (5 cols) */}
          <Link
            to={customSoftware.link || "/custom-software-development"}
            className="lg:col-span-5 bg-card border border-border rounded-xl p-8 flex flex-col justify-between group hover:border-ink/40 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="text-xs font-mono font-semibold text-primary">02</span>
                <span className="text-xs font-medium text-muted-foreground">Billing · Operations · APIs</span>
              </div>
              <h3 className="text-2xl font-bold font-display text-ink mb-3 group-hover:text-primary transition-colors">
                {customSoftware.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
                {customSoftware.desc}
              </p>
            </div>
            <div className="flex items-center text-primary font-semibold text-sm">
              Explore Custom Software{" "}
              <ArrowRight size={15} className="ml-1.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Row 2: Three 4-col Industry & Web Tracks */}
          {middleThree.map((s, idx) => {
            const Icon = getIconComponent(s.icon);
            return (
              <Link
                key={s.id || s.title}
                to={s.link || "/services"}
                className="lg:col-span-4 bg-card border border-border rounded-xl p-7 flex flex-col justify-between group hover:border-ink/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-surface border border-border text-ink flex items-center justify-center group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                      <Icon size={18} />
                    </div>
                    <span className="text-xs font-mono font-semibold text-muted-foreground">
                      {String(idx + 3).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-display text-ink mb-2.5 group-hover:text-primary transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {s.desc}
                  </p>
                </div>
                <div className="flex items-center text-primary font-semibold text-sm">
                  Explore Service{" "}
                  <ArrowRight size={15} className="ml-1.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}

          {/* Row 3 Left: Wide HRMS Highlight (8 cols) */}
          <Link
            to={hrmsService.link || "/hrms-software"}
            className="lg:col-span-8 bg-surface border border-border rounded-xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-ink/40 transition-colors"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs font-mono font-semibold text-primary">06</span>
                <span className="text-xs font-medium text-muted-foreground">GPS Geo-Fence · Rosters · Payslips</span>
              </div>
              <h3 className="text-2xl font-bold font-display text-ink mb-2 group-hover:text-primary transition-colors">
                {hrmsService.title}
              </h3>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                {hrmsService.desc}
              </p>
            </div>
            <div className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-primary whitespace-nowrap">
              Explore HRMS <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Row 3 Right: Dark Directory Callout Tile (4 cols) */}
          <Link
            to="/services"
            className="lg:col-span-4 bg-ink text-white border border-ink rounded-xl p-8 flex flex-col justify-between group hover:bg-slate-900 transition-colors"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
                Full Practice Directory
              </p>
              <h3 className="text-xl font-bold font-display text-white mb-2">
                Flutter, MVPs &amp; Dedicated Teams
              </h3>
            </div>
            <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-white mt-4">
              View All Services <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

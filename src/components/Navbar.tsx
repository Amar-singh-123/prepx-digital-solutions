import { useState, useEffect, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { easeOutExpo } from "@/lib/motion";
import BrandLogo from "@/components/BrandLogo";

type MenuKey = "services" | "solutions" | null;

const serviceGroups = [
  {
    heading: "Enterprise & Custom Software",
    items: [
      {
        label: "Custom Software Development",
        desc: "Tailored business applications & internal workflows",
        to: "/custom-software-development",
      },
      {
        label: "ERP Development",
        desc: "Multi-branch operations, inventory & accounting",
        to: "/erp-development",
      },
      {
        label: "SaaS Development",
        desc: "Multi-tenant cloud platforms built for scale",
        to: "/saas-development",
      },
      {
        label: "School Management Software",
        desc: "Admissions, fees, exams & parent portals",
        to: "/school-management-software",
      },
      {
        label: "Hospital Management Software",
        desc: "OPD queues, pathology labs & pharmacy HMS",
        to: "/hospital-management-software",
      },
      {
        label: "HRMS Software",
        desc: "Geo-fenced attendance, shifts & PF/ESIC payroll",
        to: "/hrms-software",
      },
    ],
  },
  {
    heading: "Web, Mobile & API Engineering",
    items: [
      {
        label: "Website Development",
        desc: "Fast corporate websites & SEO landing pages",
        to: "/website-development",
      },
      {
        label: "Web Application Development",
        desc: "Role-based portals, dashboards & admin suites",
        to: "/web-application-development",
      },
      {
        label: "Android Application Development",
        desc: "Native Kotlin & field-ready Android apps",
        to: "/android-application-development",
      },
      {
        label: "iOS Application Development",
        desc: "App Store compliant iPhone & iPad apps",
        to: "/ios-application-development",
      },
      {
        label: "Flutter Development",
        desc: "Cross-platform mobile apps from one codebase",
        to: "/flutter-app-development",
      },
      {
        label: "React & Backend Development",
        desc: "Modern React frontends with Node & cloud APIs",
        to: "/react-and-backend-development",
      },
      {
        label: "API Development",
        desc: "Secure REST integrations & payment gateways",
        to: "/api-development",
      },
      {
        label: "Maintenance & Support",
        desc: "SLA monitoring, upgrades & ongoing reliability",
        to: "/maintenance-and-support",
      },
    ],
  },
];

const solutionLinks = [
  { label: "All Industry Solutions", desc: "Sector software across 7 Indian verticals", to: "/solutions" },
  { label: "Education & Campuses", desc: "School ERP, admissions, fees & parent apps", to: "/school-management-software" },
  { label: "Healthcare & Clinics", desc: "OPD queues, pathology labs & pharmacy HMS", to: "/hospital-management-software" },
  { label: "Government & Public Sector", desc: "Field inspections, PMS & compliance portals", to: "/industries" },
  { label: "Enterprise HRMS & Payroll", desc: "Geo-fenced attendance, shifts & branch workflows", to: "/hrms-software" },
  { label: "Mobility & Logistics Apps", desc: "Cab dispatch, fleet tracking & booking apps", to: "/custom-software-development" },
];

const serviceRouteSet = new Set([
  "/custom-software-development",
  "/website-development",
  "/web-application-development",
  "/android-application-development",
  "/ios-application-development",
  "/mobile-app-development",
  "/flutter-app-development",
  "/react-and-backend-development",
  "/erp-development",
  "/school-management-software",
  "/school-erp-software",
  "/hospital-management-software",
  "/hrms-software",
  "/api-development",
  "/saas-development",
  "/maintenance-and-support",
  "/staff-augmentation",
  "/mvp-development",
]);

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<"services" | "solutions" | null>("services");
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const headerRef = useRef<HTMLElement>(null);
  const servicesTriggerRef = useRef<HTMLButtonElement>(null);
  const solutionsTriggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 170);
  }, [clearCloseTimer]);

  const closeAllMenus = useCallback(
    (restoreFocusTo?: MenuKey) => {
      clearCloseTimer();
      setOpenMenu(null);
      setMobileOpen(false);
      if (restoreFocusTo === "services") servicesTriggerRef.current?.focus();
      if (restoreFocusTo === "solutions") solutionsTriggerRef.current?.focus();
    },
    [clearCloseTimer]
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    clearCloseTimer();
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname, clearCloseTimer]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  // Prevent background page scroll when mobile navigation drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        clearCloseTimer();
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (openMenu) {
          e.preventDefault();
          closeAllMenus(openMenu);
        } else if (mobileOpen) {
          e.preventDefault();
          setMobileOpen(false);
        }
      }
    };
    document.addEventListener("mousedown", onOutside);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu, mobileOpen, clearCloseTimer, closeAllMenus]);

  const handleDesktopEnter = (menu: Exclude<MenuKey, null>) => {
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) {
      return;
    }
    clearCloseTimer();
    if (openMenu !== menu) {
      hoverOpenedAtRef.current = Date.now();
      setOpenMenu(menu);
    }
  };

  const handleDesktopLeave = () => {
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) {
      return;
    }
    scheduleClose();
  };

  const handleTriggerClick = (menu: Exclude<MenuKey, null>) => {
    clearCloseTimer();
    setOpenMenu((prev) => {
      if (prev === menu) {
        // Avoid instant close when a hover just opened the menu right before click
        if (Date.now() - hoverOpenedAtRef.current < 260) {
          return prev;
        }
        return null;
      }
      return menu;
    });
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, menu: Exclude<MenuKey, null>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      clearCloseTimer();
      setOpenMenu(menu);
      window.requestAnimationFrame(() => {
        const firstLink = panelRef.current?.querySelector<HTMLAnchorElement>("a[href]");
        firstLink?.focus();
      });
    }
  };

  const handlePanelKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const links = Array.from(panelRef.current?.querySelectorAll<HTMLAnchorElement>("a[href]") ?? []);
    if (links.length === 0) return;
    const idx = links.indexOf(document.activeElement as HTMLAnchorElement);
    e.preventDefault();
    if (e.key === "ArrowDown") {
      const next = idx < 0 ? 0 : (idx + 1) % links.length;
      links[next]?.focus();
    } else {
      const prev = idx <= 0 ? links.length - 1 : idx - 1;
      links[prev]?.focus();
    }
  };

  const handleHeaderBlur = (e: React.FocusEvent<HTMLElement>) => {
    const next = e.relatedTarget as Node | null;
    if (next && headerRef.current?.contains(next)) return;
    if (openMenu) {
      clearCloseTimer();
      setOpenMenu(null);
    }
  };

  const isServicesPath = pathname.startsWith("/services") || serviceRouteSet.has(pathname);
  const isSolutionsPath = pathname === "/solutions" || pathname === "/industries";
  const hasSolidBar = scrolled || openMenu !== null || mobileOpen;

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 relative ${
      isActive ? "text-[#F2F2F2]" : "text-[#9296A3] hover:text-[#F2F2F2]"
    }`;

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleDesktopLeave}
      onBlur={handleHeaderBlur}
      className="fixed top-0 left-0 right-0 z-50 isolate"
    >
      {/* Top Navigation Bar — solid opaque dark surface when scrolled or menu open */}
      <div
        className={`relative z-20 transition-colors duration-200 border-b ${
          hasSolidBar
            ? "bg-[#0B0C10] border-white/[0.1] shadow-[0_12px_32px_-16px_rgba(0,0,0,0.9)]"
            : "bg-[#08090D]/90 border-white/[0.05] backdrop-blur-md"
        }`}
      >
        <div className="container mx-auto px-6 h-[72px] flex items-center justify-between gap-6">
          {/* Authentic Brand Logo */}
          <Link to="/" className="shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A78BFA]/70 rounded-lg">
            <BrandLogo variant="navbar" />
          </Link>

          {/* Desktop Single-Row Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6" aria-label="Primary navigation">
            <NavLink to="/" end className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Home</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#22D3EE]" aria-hidden="true" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>About</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#22D3EE]" aria-hidden="true" />
                  )}
                </>
              )}
            </NavLink>

            {/* Services Mega Menu Trigger */}
            <button
              ref={servicesTriggerRef}
              type="button"
              onClick={() => handleTriggerClick("services")}
              onMouseEnter={() => handleDesktopEnter("services")}
              onKeyDown={(e) => handleTriggerKeyDown(e, "services")}
              aria-expanded={openMenu === "services"}
              aria-haspopup="menu"
              aria-controls="desktop-services-megamenu"
              className={`py-2 text-[13px] font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 relative ${
                isServicesPath || openMenu === "services"
                  ? "text-[#F2F2F2]"
                  : "text-[#9296A3] hover:text-[#F2F2F2]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === "services" ? "rotate-180 text-[#A78BFA]" : ""
                }`}
              />
              {isServicesPath && (
                <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#22D3EE]" aria-hidden="true" />
              )}
            </button>

            {/* Solutions Mega Menu Trigger */}
            <button
              ref={solutionsTriggerRef}
              type="button"
              onClick={() => handleTriggerClick("solutions")}
              onMouseEnter={() => handleDesktopEnter("solutions")}
              onKeyDown={(e) => handleTriggerKeyDown(e, "solutions")}
              aria-expanded={openMenu === "solutions"}
              aria-haspopup="menu"
              aria-controls="desktop-solutions-megamenu"
              className={`py-2 text-[13px] font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 relative ${
                isSolutionsPath || openMenu === "solutions"
                  ? "text-[#F2F2F2]"
                  : "text-[#9296A3] hover:text-[#F2F2F2]"
              }`}
            >
              <span>Solutions</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === "solutions" ? "rotate-180 text-[#A78BFA]" : ""
                }`}
              />
              {isSolutionsPath && (
                <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#22D3EE]" aria-hidden="true" />
              )}
            </button>

            <NavLink to="/products" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Products</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#22D3EE]" aria-hidden="true" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/portfolio" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Portfolio</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#22D3EE]" aria-hidden="true" />
                  )}
                </>
              )}
            </NavLink>

            <NavLink to="/hire-developers" className={navLinkClass}>
              {({ isActive }) => (
                <>
                  <span>Hire Developers</span>
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-[#22D3EE]" aria-hidden="true" />
                  )}
                </>
              )}
            </NavLink>
          </nav>

          {/* Desktop Primary Action — Off-White CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              to="/contact"
              className="px-4 py-2 btn-primary-light text-[13px] font-semibold rounded-md inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 group"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="p-2.5 border border-white/[0.14] bg-[#111318] rounded-md text-[#F2F2F2] hover:border-white/[0.3] transition-colors"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Overlay Scrim + Solid Mega Menu Panel (mounted OUTSIDE any backdrop-filter parent) */}
      <AnimatePresence>
        {openMenu !== null && (
          <div className="hidden lg:block">
            {/* Click-outside scrim below header */}
            <motion.div
              key="nav-scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => closeAllMenus()}
              className="fixed inset-x-0 top-[72px] bottom-0 z-10 bg-black/60"
              aria-hidden="true"
            />

            {/* Anchored full-width container aligned flush under sticky 72px header */}
            <div
              className="fixed inset-x-0 top-[72px] z-30 pointer-events-none"
              onMouseEnter={clearCloseTimer}
              onMouseLeave={handleDesktopLeave}
            >
              <div className="container mx-auto px-6 pt-3 flex justify-center">
                {openMenu === "services" && (
                  <motion.div
                    key="services-panel"
                    id="desktop-services-megamenu"
                    ref={panelRef}
                    role="menu"
                    aria-label="Services menu"
                    onKeyDown={handlePanelKeyDown}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: easeOutExpo }}
                    className="pointer-events-auto w-full max-w-[820px] rounded-xl bg-[#101116] border border-white/[0.12] shadow-[0_28px_70px_-16px_rgba(0,0,0,0.95)] overflow-hidden"
                  >
                    <div className="p-7 max-h-[calc(100vh-148px)] overflow-y-auto">
                      <div className="grid grid-cols-2 gap-x-10 gap-y-6 items-start">
                        {serviceGroups.map((grp) => (
                          <div key={grp.heading} className="min-w-0">
                            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#A78BFA] font-medium pb-2.5 mb-3 border-b border-white/[0.1]">
                              {grp.heading}
                            </div>
                            <ul className="space-y-1">
                              {grp.items.map((item) => (
                                <li key={item.to}>
                                  <Link
                                    to={item.to}
                                    role="menuitem"
                                    onClick={() => closeAllMenus()}
                                    className="block rounded-lg px-3 py-2.5 -mx-3 hover:bg-[#191B24] focus-visible:bg-[#191B24] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A78BFA]/70 transition-colors group"
                                  >
                                    <div className="text-[13.5px] font-semibold leading-snug text-[#F2F2F2] group-hover:text-white">
                                      {item.label}
                                    </div>
                                    <div className="text-[12px] leading-snug text-[#9296A3] mt-0.5">
                                      {item.desc}
                                    </div>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="px-7 py-4 bg-[#0B0C10] border-t border-white/[0.1] flex items-center justify-between gap-4 text-xs">
                      <Link
                        to="/services"
                        role="menuitem"
                        onClick={() => closeAllMenus()}
                        className="font-semibold text-[#F2F2F2] hover:text-[#A78BFA] inline-flex items-center gap-1.5 transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        <span>All 14 Core Services</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        to="/engagement-models"
                        role="menuitem"
                        onClick={() => closeAllMenus()}
                        className="font-medium text-[#9296A3] hover:text-[#F2F2F2] transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        8 Engagement Models →
                      </Link>
                    </div>
                  </motion.div>
                )}

                {openMenu === "solutions" && (
                  <motion.div
                    key="solutions-panel"
                    id="desktop-solutions-megamenu"
                    ref={panelRef}
                    role="menu"
                    aria-label="Solutions menu"
                    onKeyDown={handlePanelKeyDown}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: easeOutExpo }}
                    className="pointer-events-auto w-full max-w-[600px] rounded-xl bg-[#101116] border border-white/[0.12] shadow-[0_28px_70px_-16px_rgba(0,0,0,0.95)] overflow-hidden"
                  >
                    <div className="p-6 max-h-[calc(100vh-148px)] overflow-y-auto">
                      <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#A78BFA] font-medium pb-2.5 mb-3 border-b border-white/[0.1]">
                        Industry &amp; Domain Solutions
                      </div>
                      <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
                        {solutionLinks.map((item) => (
                          <li key={item.label} className="min-w-0">
                            <Link
                              to={item.to}
                              role="menuitem"
                              onClick={() => closeAllMenus()}
                              className="block rounded-lg px-3 py-2.5 -mx-3 hover:bg-[#191B24] focus-visible:bg-[#191B24] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A78BFA]/70 transition-colors group"
                            >
                              <div className="text-[13.5px] font-semibold leading-snug text-[#F2F2F2] group-hover:text-white">
                                {item.label}
                              </div>
                              <div className="text-[12px] leading-snug text-[#9296A3] mt-0.5">
                                {item.desc}
                              </div>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer — solid opaque background */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: easeOutExpo }}
            className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-30 bg-[#0B0C10] border-t border-white/[0.08] overflow-y-auto"
          >
            <div className="p-5 pb-10 space-y-4">
              <div className="divide-y divide-white/[0.07]">
                <NavLink
                  to="/"
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block py-3 text-sm font-medium ${isActive ? "text-[#F2F2F2]" : "text-[#9296A3]"}`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block py-3 text-sm font-medium ${isActive ? "text-[#F2F2F2]" : "text-[#9296A3]"}`
                  }
                >
                  About Us
                </NavLink>

                {/* Accordion: Services (All 14) */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() => setMobileAccordion((prev) => (prev === "services" ? null : "services"))}
                    aria-expanded={mobileAccordion === "services"}
                    className="w-full py-2.5 flex items-center justify-between text-sm font-medium text-[#F2F2F2]"
                  >
                    <span>Services (14)</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9296A3] transition-transform duration-200 ${
                        mobileAccordion === "services" ? "rotate-180 text-[#A78BFA]" : ""
                      }`}
                    />
                  </button>
                  {mobileAccordion === "services" && (
                    <div className="pt-2 pb-3 space-y-4">
                      {serviceGroups.map((grp) => (
                        <div key={grp.heading}>
                          <div className="text-[11px] font-mono uppercase tracking-wider text-[#A78BFA] mb-2">
                            {grp.heading}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {grp.items.map((s) => (
                              <Link
                                key={s.to}
                                to={s.to}
                                onClick={() => setMobileOpen(false)}
                                className="text-xs font-medium text-[#C7CAD3] bg-[#14161D] border border-white/[0.08] rounded-md px-3 py-2.5 hover:border-white/[0.24] hover:text-[#F2F2F2]"
                              >
                                {s.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                      <Link
                        to="/services"
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F2F2F2] hover:text-[#A78BFA]"
                      >
                        <span>View Services Directory</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  )}
                </div>

                {/* Accordion: Solutions */}
                <div className="py-1">
                  <button
                    type="button"
                    onClick={() => setMobileAccordion((prev) => (prev === "solutions" ? null : "solutions"))}
                    aria-expanded={mobileAccordion === "solutions"}
                    className="w-full py-2.5 flex items-center justify-between text-sm font-medium text-[#F2F2F2]"
                  >
                    <span>Solutions</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#9296A3] transition-transform duration-200 ${
                        mobileAccordion === "solutions" ? "rotate-180 text-[#A78BFA]" : ""
                      }`}
                    />
                  </button>
                  {mobileAccordion === "solutions" && (
                    <div className="pt-2 pb-3 space-y-1.5">
                      {solutionLinks.map((sol) => (
                        <Link
                          key={sol.label}
                          to={sol.to}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-md bg-[#14161D] border border-white/[0.08] px-3 py-2.5"
                        >
                          <div className="text-xs font-semibold text-[#F2F2F2]">{sol.label}</div>
                          <div className="text-[11px] text-[#9296A3] mt-0.5">{sol.desc}</div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {[
                  { label: "Products", to: "/products" },
                  { label: "Portfolio & Case Studies", to: "/portfolio" },
                  { label: "Hire Developers", to: "/hire-developers" },
                  { label: "Engagement Models", to: "/engagement-models" },
                  { label: "Contact Us", to: "/contact" },
                ].map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block py-3 text-sm font-medium ${
                        isActive ? "text-[#F2F2F2]" : "text-[#9296A3]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <span className="inline-flex items-center gap-2">
                        {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />}
                        <span>{link.label}</span>
                      </span>
                    )}
                  </NavLink>
                ))}
              </div>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 btn-primary-light text-sm font-semibold rounded-md inline-flex items-center justify-center gap-2"
              >
                <span>Request a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

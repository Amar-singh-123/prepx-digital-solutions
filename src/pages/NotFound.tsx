import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/Layout";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <Layout>
      <div className="relative flex min-h-[75vh] items-center justify-center bg-[#08090D] px-6 pt-24 border-b border-white/[0.08] overflow-hidden">
        <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-45" aria-hidden="true" />
        <div className="relative z-10 text-center max-w-md gradient-border-box glass-panel p-10 shadow-soft-xl">
          <p className="text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#A78BFA] mb-3">
            404 · Not Found
          </p>
          <h1 className="mb-4 text-4xl font-display font-bold text-white">Page not found</h1>
          <p className="mb-8 text-sm text-[#9296A3] leading-relaxed">
            The page you requested does not exist on prepxinfotech.com.
          </p>
          <Link
            to="/"
            className="btn-primary-light inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default NotFound;

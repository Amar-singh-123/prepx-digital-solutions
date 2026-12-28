import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

interface Props {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  breadcrumb?: string;
}

const PageHeader = ({ eyebrow, title, highlight, description, breadcrumb }: Props) => {
  return (
    <section className="relative pt-32 lg:pt-36 pb-16 px-6 bg-[#111318] text-[#F2F2F2] border-b border-white/[0.08] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg opacity-65" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 right-1/4 w-[480px] h-[260px] rounded-full bg-gradient-to-br from-[#6366F1]/10 via-[#A78BFA]/10 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: easeOutExpo }}
          className="flex items-center gap-2 text-xs font-mono text-[#9296A3] mb-5"
        >
          <Link to="/" className="hover:text-[#F2F2F2] transition-colors">
            Home
          </Link>
          <span className="text-white/25">/</span>
          <span className="text-[#F2F2F2] font-medium">{breadcrumb ?? title}</span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.05, ease: easeOutExpo }}
            className="lg:col-span-8"
          >
            {eyebrow && (
              <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#A78BFA] mb-3 font-medium">
                {eyebrow}
              </p>
            )}
            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-[2.85rem] leading-[1.12] text-[#F2F2F2] tracking-tight">
              {title}
              {highlight && (
                <>
                  {" "}
                  <span className="text-gradient-accent">{highlight}</span>
                </>
              )}
            </h1>
          </motion.div>
          {description && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.1, ease: easeOutExpo }}
              className="lg:col-span-4"
            >
              <p className="text-sm sm:text-base text-[#9296A3] leading-relaxed">{description}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageHeader;

import { motion } from "framer-motion";
import { easeOutExpo } from "@/lib/motion";

const LOGO_SRC = "/assets/aistudio/logo-icon-qfdIy-Lc_08dd5dd1.png";

interface BrandLogoProps {
  variant?: "navbar" | "footer";
  className?: string;
}

/**
 * Renders the authentic PREPX INFOTECH logo emblem preserving original
 * proportions and clarity, paired with clean brand typography.
 */
const BrandLogo = ({ variant = "navbar", className = "" }: BrandLogoProps) => {
  const isFooter = variant === "footer";

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.92, y: isFooter ? 6 : -3 }}
      animate={isFooter ? undefined : { opacity: 1, scale: 1, y: 0 }}
      whileInView={isFooter ? { opacity: 1, scale: 1, y: 0 } : undefined}
      viewport={isFooter ? { once: true, amount: 0.4 } : undefined}
      transition={{ duration: 0.5, ease: easeOutExpo }}
      className={`inline-flex items-center gap-2.5 sm:gap-3 group select-none ${className}`}
    >
      {/* Original Logo Emblem — strictly square aspect ratio, zero distortion */}
      <span
        className={`relative shrink-0 overflow-hidden rounded-lg bg-[#08090D] border border-white/[0.14] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.85)] transition-all duration-300 group-hover:border-[#A78BFA]/55 group-hover:shadow-[0_0_22px_-6px_rgba(167,139,250,0.38)] ${
          isFooter ? "w-12 h-12 sm:w-14 sm:h-14" : "w-9 h-9 sm:w-10 sm:h-10"
        }`}
      >
        <img
          src={LOGO_SRC}
          alt="PREPX INFOTECH logo"
          width={isFooter ? 56 : 40}
          height={isFooter ? 56 : 40}
          decoding="async"
          className="w-full h-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.06]"
        />
        {/* Subtle diagonal light sheen on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.18] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold text-[#F2F2F2] tracking-[0.02em] transition-colors duration-200 group-hover:text-white ${
            isFooter ? "text-[16px] sm:text-[17px]" : "text-[14px] sm:text-[15px]"
          }`}
        >
          PREPX INFOTECH
        </span>
        <span
          className={`font-mono uppercase tracking-[0.14em] text-[#6B7080] mt-1 ${
            isFooter ? "text-[10px]" : "hidden sm:block text-[9px]"
          }`}
        >
          Private Limited
        </span>
      </span>
    </motion.span>
  );
};

export default BrandLogo;

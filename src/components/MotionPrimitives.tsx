import { type ReactNode, useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { defaultViewport, easeOutExpo, staggerContainer, staggerItem } from "@/lib/motion";

export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#6366F1] via-[#A78BFA] to-[#22D3EE] shadow-[0_0_12px_rgba(167,139,250,0.45)] z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
};

export const PageTransition = ({
  children,
  routeKey,
}: {
  children: ReactNode;
  routeKey: string;
}) => (
  <motion.div
    key={routeKey}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.34, ease: easeOutExpo }}
    className="will-change-[opacity,transform]"
  >
    {children}
  </motion.div>
);

export const WordReveal = ({
  text,
  className = "",
  highlightWords = [],
  highlightClassName = "text-gradient-accent",
  delay = 0.08,
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  delay?: number;
  stagger?: number;
}) => {
  const words = text.split(" ");
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[^a-zA-Z0-9&]/g, "").toLowerCase();
        const isHighlighted = highlightSet.has(clean);
        return (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0 pb-[0.06em] -mb-[0.06em]">
            <motion.span
              initial={{ y: "108%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.56,
                delay: delay + idx * stagger,
                ease: easeOutExpo,
              }}
              className={`inline-block ${isHighlighted ? highlightClassName : ""}`}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};

export const ImageReveal = ({
  children,
  className = "",
  delay = 0.06,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, clipPath: "inset(6% 0% 6% 0% round 0.5rem)", scale: 1.03 }}
    whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 0.5rem)", scale: 1 }}
    viewport={defaultViewport}
    transition={{ duration: 0.72, delay, ease: easeOutExpo }}
    className={className}
  >
    {children}
  </motion.div>
);

export const RevealBlock = ({
  children,
  className = "",
  delay = 0,
  distance = 16,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: distance }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={defaultViewport}
    transition={{ duration: 0.48, delay, ease: easeOutExpo }}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerGrid = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <motion.div
    variants={staggerContainer}
    initial="hidden"
    whileInView="visible"
    viewport={defaultViewport}
    className={className}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <motion.div variants={staggerItem} className={className}>
    {children}
  </motion.div>
);

export const TiltCard = ({
  children,
  className = "",
  maxTilt = 4,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;
    const px = xPct - 0.5;
    const py = yPct - 0.5;
    const rx = (-py * maxTilt * 2).toFixed(2);
    const ry = (px * maxTilt * 2).toFixed(2);
    ref.current.style.transform = `perspective(960px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    if (glowRef.current) {
      glowRef.current.style.opacity = "1";
      glowRef.current.style.background = `radial-gradient(320px circle at ${(xPct * 100).toFixed(1)}% ${(yPct * 100).toFixed(1)}%, rgba(167, 139, 250, 0.11), transparent 65%)`;
    }
  };

  const handleLeave = () => {
    if (ref.current) {
      ref.current.style.transform = "perspective(960px) rotateX(0deg) rotateY(0deg) translateZ(0)";
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform rounded-lg ${className}`}
    >
      {children}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
      />
    </div>
  );
};

export const AnimatedCounter = ({
  target,
  suffix = "",
  prefix = "",
}: {
  target: number;
  suffix?: string;
  prefix?: string;
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let start: number | null = null;
    const duration = 880;
    let frameId = 0;

    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    setCount(0);
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count}
      {suffix}
    </span>
  );
};

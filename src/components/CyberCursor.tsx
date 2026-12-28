import { useEffect, useRef, useState } from "react";

const CyberCursor = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    setEnabled(true);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let hovering = false;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;
      const el = e.target as HTMLElement | null;
      hovering = Boolean(el?.closest("a, button, [role='tab'], input, select, textarea"));
    };

    const onLeave = () => {
      visible = false;
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? "1" : "0";
        dotRef.current.style.transform = `translate3d(${targetX - 2.5}px, ${targetY - 2.5}px, 0)`;
        dotRef.current.style.backgroundColor = hovering ? "#22D3EE" : "#F2F2F2";
      }

      if (ringRef.current) {
        const scale = hovering ? 1.5 : 1;
        ringRef.current.style.opacity = visible ? (hovering ? "0.75" : "0.35") : "0";
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = hovering
          ? "rgba(167, 139, 250, 0.72)"
          : "rgba(242, 242, 242, 0.35)";
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] hidden lg:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="w-9 h-9 rounded-full border transition-colors duration-150 will-change-transform"
        style={{ position: "fixed", top: 0, left: 0, opacity: 0 }}
      />
      <div
        ref={dotRef}
        className="w-[5px] h-[5px] rounded-full transition-colors duration-150 will-change-transform"
        style={{ position: "fixed", top: 0, left: 0, opacity: 0 }}
      />
    </div>
  );
};

export default CyberCursor;

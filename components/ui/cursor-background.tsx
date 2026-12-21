"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

export function CursorBackground() {
  const mouseX = useMotionValue(-999);
  const mouseY = useMotionValue(-999);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.4 });

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handlePointerLeave = () => {
      mouseX.set(-999);
      mouseY.set(-999);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, [mouseX, mouseY]);

  const glowBg = useMotionTemplate`radial-gradient(420px circle at ${smoothX}px ${smoothY}px, color-mix(in srgb, var(--accent) 5%, transparent) 0%, color-mix(in srgb, var(--accent-secondary) 3%, transparent) 40%, transparent 72%)`;

  const dotMask = useMotionTemplate`radial-gradient(180px circle at ${smoothX}px ${smoothY}px, black 0%, transparent 80%)`;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Subtle static Rosé Pine dot matrix */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--border) 90%, transparent) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      {/* Illuminated dot matrix revealed near cursor */}
      <motion.div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(var(--accent) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          WebkitMaskImage: dotMask,
          maskImage: dotMask,
        }}
      />

      {/* Soft cursor-following ambient glow */}
      <motion.div
        className="absolute inset-0"
        style={{ background: glowBg }}
      />
    </div>
  );
}

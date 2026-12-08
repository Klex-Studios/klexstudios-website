"use client";

import { motion, useMotionValue, useSpring, useReducedMotion, useTransform } from "motion/react";
import type { CSSProperties, ReactNode, PointerEvent } from "react";

export default function HeroMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 90, damping: 20 });
  const springY = useSpring(y, { stiffness: 90, damping: 20 });

  const lightX = useTransform(springX, [-9, 9], ["26%", "74%"]);
  const lightY = useTransform(springY, [-9, 9], ["26%", "74%"]);
  const rotateY = useTransform(springX, [-9, 9], [-3, 3]);

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reducedMotion || event.pointerType !== "mouse" || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const rect = event.currentTarget.getBoundingClientRect();

    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 18);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 18);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <div
      className={className}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <motion.div
        style={{
          position: "relative",
          x: reducedMotion ? 0 : springX,
          y: reducedMotion ? 0 : springY,
          rotateY: reducedMotion ? 0 : rotateY,
          "--light-x": lightX,
          "--light-y": lightY,
        } as CSSProperties}
      >
        {children}
      </motion.div>
    </div>
  );
}

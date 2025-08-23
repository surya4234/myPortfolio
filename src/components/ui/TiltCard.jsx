import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export default function TiltCard({
  children,
  className = "",
  maxTilt = 12, // degrees
  resetSpring = { type: "spring", stiffness: 300, damping: 30 },
  glare = true,
  ...props
}) {
  const ref = useRef(null);
  const px = useMotionValue(0); // normalized -1..1
  const py = useMotionValue(0); // normalized -1..1

  const rotateX = useTransform(py, (v) => -v * maxTilt);
  const rotateY = useTransform(px, (v) => v * maxTilt);

  const glareOpacity = useTransform([px, py], ([x, y]) => {
    const intensity = Math.min(1, Math.hypot(x, y));
    return clamp(intensity * 0.65, 0, 0.65);
  });

  const glarePosX = useTransform(px, (v) => `${50 + v * -30}%`);
  const glarePosY = useTransform(py, (v) => `${50 + v * -30}%`);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX ?? (e.touches && e.touches[0].clientX)) - cx;
    const dy = (e.clientY ?? (e.touches && e.touches[0].clientY)) - cy;
    const nx = clamp(dx / (rect.width / 2), -1, 1);
    const ny = clamp(dy / (rect.height / 2), -1, 1);
    // set normalized values (transform values will map to degrees)
    px.set(nx);
    py.set(ny);
  };

  const handleLeave = () => {
    animate(px, 0, resetSpring);
    animate(py, 0, resetSpring);
  };

  return (
    <motion.div
      ref={ref}
      role="group"
      tabIndex={0}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onTouchMove={handleMove}
      onTouchEnd={handleLeave}
      onBlur={handleLeave}
      className={`relative will-change-transform rounded-lg ${className}`}
      style={{ perspective: 1000 }}
      {...props}
    >
      <motion.div
        className="relative rounded-lg bg-white/90 shadow-lg p-4 transform-gpu"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.025 }}
        whileTap={{ scale: 0.985 }}
        transition={{ type: "spring", stiffness: 220, damping: 20 }}
      >
        {children}

        {glare && (
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-lg"
            style={{
              background:
                "radial-gradient(600px 400px at var(--g-x) var(--g-y), rgba(255,255,255,0.9), rgba(255,255,255,0.1), transparent 60%)",
              // transform the CSS vars from the motion values
              // the following inline vars are kept in sync via style prop below
              // opacity is driven by motion value
              ["--g-x"]: glarePosX,
              ["--g-y"]: glarePosY,
              opacity: glareOpacity,
            }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

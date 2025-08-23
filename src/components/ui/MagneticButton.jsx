import React, { forwardRef, useRef } from "react";
import { motion, useMotionValue, animate } from "framer-motion";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export default forwardRef(function MagneticButton(
  {
    children,
    className = "",
    radius = 80, // px - active area radius
    strength = 18, // px - maximum translation
    whileTapScale = 0.96,
    as = "button",
    type = "button",
    ariaLabel,
    ...rest
  },
  ref
) {
  const rootRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMove = (e) => {
    const el = rootRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);

    if (dist > radius) {
      animate(x, 0, { type: "spring", stiffness: 300, damping: 30 });
      animate(y, 0, { type: "spring", stiffness: 300, damping: 30 });
      return;
    }

    const nx = (dx / radius) * strength;
    const ny = (dy / radius) * strength;

    animate(x, clamp(nx, -strength, strength), { type: "spring", stiffness: 300, damping: 30 });
    animate(y, clamp(ny, -strength, strength), { type: "spring", stiffness: 300, damping: 30 });
  };

  const handleLeave = () => {
    animate(x, 0, { type: "spring", stiffness: 300, damping: 30 });
    animate(y, 0, { type: "spring", stiffness: 300, damping: 30 });
  };

  const Component = motion(as);

  return (
    <Component
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      type={as === "button" ? type : undefined}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onMouseDown={handleLeave}
      onTouchStart={handleLeave}
      aria-label={ariaLabel}
      className={`inline-block rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-300 transform-gpu ${className}`}
      style={{
        x,
        y,
      }}
      whileTap={{ scale: whileTapScale }}
      {...rest}
    >
      <span className="pointer-events-none inline-block">
        {children}
      </span>
    </Component>
  );
});

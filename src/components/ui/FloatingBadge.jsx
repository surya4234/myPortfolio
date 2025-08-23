import React, { forwardRef } from "react";
import { motion } from "framer-motion";

const FloatingBadge = forwardRef(function FloatingBadge(
  { text = "New", className = "", ariaLabel, pointerEvents = false, ...rest },
  ref
) {
  return (
    <motion.div
      ref={ref}
      initial={{ y: -8, opacity: 0 }}
      animate={{ y: [0, -6, 0], opacity: 1 }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
        delay: 0.2,
      }}
      className={`absolute px-3 py-1 rounded-full shadow-lg text-sm select-none ${
        pointerEvents ? "" : "pointer-events-none"
      } ${className} bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white`}
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      {...rest}
    >
      {text}
    </motion.div>
  );
});

export default FloatingBadge;
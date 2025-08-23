import { motion } from "framer-motion";

export default function FloatingBadge({ text, className }) {
  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`absolute bg-primary text-primary-foreground px-3 py-1 rounded-full shadow-lg text-sm ${className}`}
    >
      {text}
    </motion.div>
  );
}

import { motion } from "framer-motion";

export default function TiltCard({ children }) {
  return (
    <motion.div whileHover={{ scale: 1.02, rotate: 1 }} transition={{ type: "spring", stiffness: 200 }} className="cursor-pointer">
      {children}
    </motion.div>
  );
}

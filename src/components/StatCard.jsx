import { motion } from "framer-motion";
import useCountUp from "../hooks/useCountUp";

export default function StatCard({ stat, index, inView }) {
  const count = useCountUp(stat.value, { start: inView, duration: 1100 });

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ delay: 0.15 + index * 0.1, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="glass flex flex-col items-center justify-center gap-1 rounded-2xl p-6 text-center transition-shadow hover:shadow-glow sm:p-8"
    >
      <span className="font-display text-4xl font-bold text-gradient sm:text-5xl">
        {count}
        {stat.suffix}
      </span>
      <span className="font-mono text-xs uppercase tracking-wide text-muted sm:text-sm">
        {stat.label}
      </span>
    </motion.div>
  );
}

"use client";

import { motion } from "framer-motion";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 3, duration: 1 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3"
    >
      <span className="text-[10px] uppercase tracking-[0.2em] text-[rgba(255,255,255,0.25)] font-mono">
        Scroll to explore
      </span>
      <div className="w-[1px] h-12 bg-gradient-to-b from-[rgba(255,255,255,0.3)] to-transparent">
        <motion.div
          className="w-[1px] h-4 bg-white/60"
          animate={{ y: [0, 48, 0] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1],
          }}
        />
      </div>
    </motion.div>
  );
}

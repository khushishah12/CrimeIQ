"use client";

import { motion } from "framer-motion";

export default function DensityClimaxOverlay({ phase = 0 }: { phase?: number }) {
  const opacity = Math.max(0, Math.min(1, (phase - 0.1) / 0.9));
  const textReveal = Math.max(0, Math.min(1, (phase - 0.25) / 0.75));

  return (
    <motion.div
      className="fixed inset-0 z-30 pointer-events-none flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="text-center max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: textReveal }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative inline-block">
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: textReveal * 0.6 }}
              transition={{ duration: 1.5, delay: 0.1 }}
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,122,69,0.08) 0%, transparent 70%)",
                filter: "blur(40px)",
              }}
            />
            <motion.h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
              initial={{ opacity: 0, y: 30, letterSpacing: "0.15em" }}
              animate={{
                opacity: textReveal,
                y: textReveal > 0 ? 0 : 30,
                letterSpacing: textReveal > 0.5 ? "0.02em" : "0.15em",
              }}
              transition={{
                duration: 1.8,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #ffffff 0%, #ffd700 40%, #ff7a45 70%, #ffffff 100%)",
                  backgroundSize: "200% 100%",
                }}
              >
                Thousands of reports
              </span>
              <br />
              <span className="text-white/90">are filed across the state.</span>
            </motion.h2>

            <motion.div
              className="h-px mx-auto mt-6 sm:mt-8 max-w-xs"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{
                scaleX: textReveal > 0.6 ? 1 : 0,
                opacity: textReveal > 0.6 ? 1 : 0,
              }}
              transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,215,0,0.4), rgba(255,122,69,0.6), rgba(255,215,0,0.4), transparent)",
              }}
            />

            <motion.p
              className="text-sm sm:text-base md:text-lg text-[rgba(255,255,255,0.3)] max-w-lg mx-auto mt-5 leading-relaxed font-light tracking-wide"
              initial={{ opacity: 0, y: 15 }}
              animate={{
                opacity: textReveal > 0.7 ? 1 : 0,
                y: textReveal > 0.7 ? 0 : 15,
              }}
              transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              Every incident, every call, every data point — pinned to a precise
              location across Karnataka. The state is no longer just seen — it is understood.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

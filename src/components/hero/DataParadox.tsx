"use client";

import { motion } from "framer-motion";

export default function DataParadox({ phase, dissolve }: { phase: number; dissolve?: number }) {
  const p = Math.max(0, Math.min(1, phase));
  const d = dissolve !== undefined ? Math.max(0, Math.min(1, dissolve)) : 0;
  const opacity = Math.max(0, Math.min(1, p * 2 - d));

  return (
    <motion.div
      className="fixed inset-0 z-20 flex items-center justify-center pointer-events-none overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration: 0.4 }}
    >
      {/* Background flash */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "rgba(239,68,68,0.0)",
            "rgba(239,68,68,0.03)",
            "rgba(239,68,68,0.0)",
          ],
        }}
        transition={{ duration: 1.5, repeat: 2, ease: "easeInOut" }}
      />

      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        {/* Anomaly badge */}
        <motion.div
          className="inline-block px-4 py-1.5 rounded-full mb-5"
          style={{
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.15)",
            backdropFilter: "blur(8px)",
          }}
          animate={{ scale: [1, 1.04, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <span
            className="text-[9px] sm:text-[10px] font-mono tracking-[0.15em] uppercase flex items-center gap-2"
            style={{ color: "rgba(239,68,68,0.6)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-pulse" />
            Data Paradox Detected
          </span>
        </motion.div>

        {/* Main stat */}
        <motion.div
          className="mb-4"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span
            className="text-6xl sm:text-7xl md:text-8xl font-bold tracking-tight"
            style={{
              background: "linear-gradient(135deg, #ef4444, #f59e0b, #ef4444)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 80px rgba(239,68,68,0.15)",
            }}
          >
            12%
          </span>
          <p
            className="text-[11px] sm:text-sm font-mono tracking-[0.12em] uppercase mt-1"
            style={{ color: "rgba(239,68,68,0.3)" }}
          >
            Correlation with conventional variables
          </p>
        </motion.div>

        {/* Question */}
        <motion.p
          className="text-xs sm:text-sm leading-relaxed mx-auto mt-6 px-4 py-3 rounded-lg"
          style={{
            color: "rgba(255,255,255,0.4)",
            fontFamily: "Georgia, serif",
            fontStyle: "italic",
            maxWidth: 400,
            lineHeight: 1.7,
            background: "rgba(0,0,0,0.3)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(255,255,255,0.03)",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: Math.max(0, opacity - 0.3) * 1.5, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          If crime isn't driven by population or traffic patterns…
          <br />
          <span className="text-[rgba(255,255,255,0.15)]">what is it driven by?</span>
        </motion.p>
      </div>
    </motion.div>
  );
}

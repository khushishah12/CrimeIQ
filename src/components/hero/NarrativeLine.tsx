"use client";

import { motion } from "framer-motion";

export default function NarrativeLine({ phase, text }: { phase: number; text: string }) {
  const p = Math.max(0, Math.min(1, phase));

  return (
    <motion.div
      className="fixed z-20 pointer-events-none"
      style={{ right: "6%", top: "50%", transform: "translateY(-50%)", maxWidth: 300 }}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: p, x: p > 0 ? 0 : 12 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div
        className="leading-relaxed px-5 py-3 rounded-lg text-left"
        style={{
          color: "rgba(255,255,255,0.35)",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          textShadow: "0 2px 24px rgba(0,0,0,0.8)",
          fontSize: "clamp(10px, 1.1vw, 14px)",
          lineHeight: 1.7,
          background: "rgba(0,0,0,0.35)",
          backdropFilter: "blur(8px)",
          WebkitBackdropFilter: "blur(8px)",
          border: "1px solid rgba(255,255,255,0.04)",
          borderLeft: "2px solid rgba(74,239,255,0.15)",
          boxShadow: "0 4px 32px rgba(0,0,0,0.3)",
        }}
      >
        {text}
      </div>
    </motion.div>
  );
}

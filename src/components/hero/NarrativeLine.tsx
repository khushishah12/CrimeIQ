"use client";

import { motion } from "framer-motion";

export default function NarrativeLine({ phase, text }: { phase: number; text: string }) {
  const p = Math.max(0, Math.min(1, phase));

  return (
    <motion.div
      className="fixed z-20 pointer-events-none"
      style={{ right: "5%", top: "50%", transform: "translateY(-50%)", maxWidth: 320 }}
      initial={{ opacity: 0, x: 16 }}
      animate={{ opacity: p, x: p > 0 ? 0 : 16 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div
        className="leading-relaxed px-5 py-3.5 rounded-lg text-left"
        style={{
          color: "rgba(255,255,255,0.55)",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          textShadow: "0 2px 24px rgba(0,0,0,0.8)",
          fontSize: "clamp(11px, 1.3vw, 15px)",
          lineHeight: 1.7,
          background: "rgba(15,23,42,0.75)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          border: "1px solid rgba(74,239,255,0.08)",
          borderLeft: "3px solid rgba(74,239,255,0.25)",
          boxShadow: "0 4px 32px rgba(0,0,0,0.4), 0 0 20px rgba(74,239,255,0.03)",
        }}
      >
        {text}
      </div>
    </motion.div>
  );
}

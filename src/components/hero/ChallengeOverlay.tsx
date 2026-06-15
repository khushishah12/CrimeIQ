"use client";

import { motion } from "framer-motion";

const problems = [
  {
    title: "Siloed Data",
    desc: "Crime data is fragmented across 30 districts in incompatible formats. No unified view exists.",
    icon: "◈",
    color: "#ef4444",
  },
  {
    title: "Manual Reports",
    desc: "Analysts spend weeks manually cross-referencing paper records and PDFs to find connections.",
    icon: "◎",
    color: "#f59e0b",
  },
  {
    title: "Reactive Response",
    desc: "Police respond after crimes occur. Patterns are identified too late to prevent the next incident.",
    icon: "▽",
    color: "#ff7a45",
  },
  {
    title: "Hidden Patterns",
    desc: "Over 750,000 cases per year. Critical connections between incidents remain buried in the noise.",
    icon: "◇",
    color: "#a855f7",
  },
];

export default function ChallengeOverlay({ phase, dissolve }: { phase: number; dissolve?: number }) {
  const p = Math.max(0, Math.min(1, phase));
  const d = dissolve !== undefined ? Math.max(0, Math.min(1, dissolve)) : 0;
  const opacity = Math.max(0, Math.min(1, p - d));

  return (
    <motion.div
      className="fixed inset-0 z-25 flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      style={{ pointerEvents: "none" }}
    >
      {/* Background */}
      <div className="absolute inset-0" style={{
        background: `linear-gradient(180deg, rgba(10,8,6,${p * 0.92}) 0%, rgba(15,12,8,${p * 0.88}) 50%, rgba(10,8,6,${p * 0.95}) 100%)`,
      }} />

      {/* Subtle decorative glow */}
      <div className="absolute" style={{
        left: "50%", top: "40%", width: "50%", height: "40%",
        background: "radial-gradient(ellipse, rgba(255,122,69,0.03) 0%, transparent 70%)",
        transform: "translate(-50%, -50%)",
      }} />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full">
        {/* Headline */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: p, y: p > 0 ? 0 : 20 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p className="text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-3" style={{
            color: "rgba(255,122,69,0.4)",
            fontFamily: "monospace",
          }}>
            The Challenge
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.1]"
            style={{
              background: "linear-gradient(135deg, #ff7a45 0%, #f59e0b 50%, #ef4444 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
            Current systems can't keep up.
          </h2>
          <div style={{
            width: 60, height: 2,
            background: "linear-gradient(90deg, transparent, rgba(255,122,69,0.2), transparent)",
            margin: "16px auto 0",
          }} />
        </motion.div>

        {/* Problem cards — 2x2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          {problems.map((prob, i) => (
            <motion.div
              key={prob.title}
              className="rounded-xl p-5 text-left"
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.005) 100%)`,
                border: `1px solid ${prob.color}10`,
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                boxShadow: `0 4px 20px rgba(0,0,0,0.1), 0 0 15px ${prob.color}05`,
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: Math.max(0, Math.min(1, (p - i * 0.12) / 0.3)),
                y: p > i * 0.12 ? 0 : 20,
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-base" style={{ color: prob.color }}>{prob.icon}</span>
                <span className="text-xs sm:text-sm font-medium" style={{ color: "rgba(255,255,255,0.8)" }}>
                  {prob.title}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs leading-relaxed" style={{
                color: "rgba(255,255,255,0.4)",
                fontFamily: "Georgia, serif",
                lineHeight: 1.7,
              }}>
                {prob.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Scroll hint */}
        <motion.p
          className="text-center mt-10 text-[9px] sm:text-[10px] tracking-[0.15em] uppercase"
          style={{ color: "rgba(255,255,255,0.08)", fontFamily: "monospace" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: Math.max(0, Math.min(1, (p - 0.5) / 0.3)) }}
        >
          Scroll to explore the solution
        </motion.p>
      </div>
    </motion.div>
  );
}

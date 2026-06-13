"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const headline = "Karnataka generates thousands of crime data points every day.";

function InkDropParticles({ show }: { show: boolean }) {
  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 2,
      duration: Math.random() * 1.5 + 1,
    }));
  }, []);

  if (!show) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-black/10 dark:bg-white/10"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 2, 0], opacity: [0, 0.6, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

function ScanLines({ show }: { show: boolean }) {
  if (!show) return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden mix-blend-overlay opacity-[0.04]">
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.div
          key={i}
          className="w-full h-[1px] bg-black dark:bg-white"
          style={{ position: "absolute", top: `${(i / 40) * 100}%` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{
            duration: 2,
            delay: i * 0.05,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </div>
  );
}

function CharacterReveal({
  text,
  progress,
}: {
  text: string;
  progress: number;
}) {
  const charCount = text.length;
  const charsToShow = Math.min(Math.floor(progress * charCount), charCount);

  return (
    <span className="inline">
      {text.split("").map((char, i) => {
        const isRevealed = i < charsToShow;
        const revealTime = i / charCount;

        return (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
            animate={
              isRevealed
                ? {
                    opacity: 1,
                    filter: "blur(0px)",
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.5,
              delay: revealTime * 0.8,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.span
              className="relative inline-block"
              initial={{ scale: 0.3 }}
              animate={isRevealed ? { scale: 1 } : {}}
              transition={{
                duration: 0.4,
                delay: revealTime * 0.8 + 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          </motion.span>
        );
      })}
    </span>
  );
}

export default function NewspaperOverlay({
  phase,
  dissolvePhase = 0,
}: {
  phase: number;
  dissolvePhase?: number;
}) {
  const visibility = Math.max(0, Math.min(1, (phase - 0.1) / 0.9)) * Math.max(0, 1 - dissolvePhase * 1.5);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{
        opacity: visibility,
      }}
      style={{ pointerEvents: "none" }}
    >
      <motion.div
        className="relative w-[85%] max-w-2xl mx-auto"
        initial={{ scale: 0.92, y: 20 }}
        animate={{
          scale: 0.92 + visibility * 0.08,
          y: 20 - visibility * 20,
        }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div
          className="relative overflow-hidden rounded-sm p-8 sm:p-12 md:p-16"
          style={{
            background:
              "linear-gradient(135deg, #f8f5f0 0%, #f0ece4 50%, #f5f1ea 100%)",
            boxShadow:
              "0 4px 6px rgba(0,0,0,0.02), 0 12px 30px rgba(0,0,0,0.06), 0 30px 60px rgba(0,0,0,0.08)",
          }}
        >
          <InkDropParticles show={visibility > 0.3} />
          <ScanLines show={visibility > 0.2} />

          <div className="relative z-10">
            <motion.div
              className="mb-2 text-center"
              initial={{ opacity: 0, y: -10 }}
              animate={
                visibility > 0.1
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span
                className="text-[10px] sm:text-xs tracking-[0.25em] font-medium"
                style={{ color: "#8b7355" }}
              >
                  KARNATAKA POLICE DAILY BRIEF
              </span>
            </motion.div>

            <motion.div
              className="w-full h-px mb-6 sm:mb-8"
              style={{ background: "linear-gradient(90deg, transparent, #c4a882, transparent)" }}
              initial={{ scaleX: 0 }}
              animate={visibility > 0.15 ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            />

            <h1
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-[1.2] tracking-tight"
              style={{ color: "#1a1a1a" }}
            >
              <CharacterReveal
                text={headline}
                progress={Math.max(0, Math.min(1, (phase - 0.15) / 0.85))}
              />
            </h1>

            <motion.div
              className="w-full h-px mt-6 sm:mt-8 mb-4"
              style={{ background: "linear-gradient(90deg, transparent, #c4a882, transparent)" }}
              initial={{ scaleX: 0 }}
              animate={
                visibility > 0.7 ? { scaleX: 1 } : { scaleX: 0 }
              }
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            />

            <motion.p
              className="text-xs sm:text-sm leading-relaxed opacity-0"
              style={{ color: "#6b5b45" }}
              animate={visibility > 0.75 ? { opacity: 0.6 } : { opacity: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Every incident across Karnataka generates data — from PCR calls
              and patrol reports to surveillance feeds and community tips.
              The Karnataka Police transforms this stream into actionable intelligence.
            </motion.p>
          </div>

          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.02) 100%)",
            }}
            animate={{
              opacity: visibility,
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

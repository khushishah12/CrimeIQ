"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STAGES = [
  { label: "Loading case files...", count: 180 },
  { label: "Extracting evidence items...", count: 12480 },
  { label: "Analyzing connections...", count: 96000 },
  { label: "Identifying patterns...", count: 480000 },
];

export default function AIThinkingOverlay({ active }: { active: boolean }) {
  const [stage, setStage] = useState(0);
  const [count, setCount] = useState(0);
  const startRef = useRef(0);

  useEffect(() => {
    if (!active) {
      setStage(0);
      setCount(0);
      return;
    }
    startRef.current = Date.now();
    let frame: number;

    const tick = () => {
      const elapsed = Date.now() - startRef.current;
      const progress = Math.min(1, elapsed / 1800);
      const totalStages = STAGES.length;
      const rawStage = progress * totalStages;
      const s = Math.min(Math.floor(rawStage), totalStages - 1);
      setStage(s);

      const stageProgress = rawStage - s;
      const current = STAGES[s];
      if (current) {
        const target = current.count;
        const prev = s > 0 ? STAGES[s - 1].count : 0;
        setCount(Math.floor(prev + (target - prev) * stageProgress));
      }

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed inset-0 z-40 flex items-center justify-center"
          style={{ background: "rgba(10,8,6,0.95)" }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="text-center px-6 max-w-md">
            {/* Neural icon */}
            <motion.div
              className="w-10 h-10 mx-auto mb-6 rounded-full flex items-center justify-center"
              style={{
                border: "1px solid rgba(74,239,255,0.1)",
                background: "rgba(74,239,255,0.03)",
              }}
              animate={{ scale: [1, 1.05, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="2" stroke="rgba(74,239,255,0.4)" strokeWidth="1" />
                <circle cx="4" cy="6" r="1.5" stroke="rgba(74,239,255,0.2)" strokeWidth="1" />
                <circle cx="20" cy="6" r="1.5" stroke="rgba(74,239,255,0.2)" strokeWidth="1" />
                <circle cx="4" cy="18" r="1.5" stroke="rgba(74,239,255,0.2)" strokeWidth="1" />
                <circle cx="20" cy="18" r="1.5" stroke="rgba(74,239,255,0.2)" strokeWidth="1" />
                <line x1="5.5" y1="7.5" x2="10" y2="11" stroke="rgba(74,239,255,0.15)" strokeWidth="0.5" />
                <line x1="18.5" y1="7.5" x2="14" y2="11" stroke="rgba(74,239,255,0.15)" strokeWidth="0.5" />
                <line x1="5.5" y1="16.5" x2="10" y2="13" stroke="rgba(74,239,255,0.15)" strokeWidth="0.5" />
                <line x1="18.5" y1="16.5" x2="14" y2="13" stroke="rgba(74,239,255,0.15)" strokeWidth="0.5" />
              </svg>
            </motion.div>

            {/* Stage text */}
            <motion.p
              key={stage}
              className="text-xs sm:text-sm font-mono tracking-[0.08em]"
              style={{ color: "rgba(74,239,255,0.4)" }}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {STAGES[stage]?.label ?? "Processing..."}
            </motion.p>

            {/* Count */}
            <motion.p
              className="text-lg sm:text-xl font-mono mt-3"
              style={{ color: "rgba(255,255,255,0.15)" }}
              key={"c-" + Math.floor(count / 100)}
            >
              {count.toLocaleString()}
              <span className="text-[10px] ml-1" style={{ color: "rgba(255,255,255,0.05)" }}>data points</span>
            </motion.p>

            {/* Progress bar */}
            <div className="mt-6 h-[1px] max-w-[200px] mx-auto" style={{
              background: "rgba(255,255,255,0.04)",
              overflow: "hidden",
            }}>
              <motion.div
                className="h-full"
                style={{ background: "rgba(74,239,255,0.2)", width: `${((stage + 1) / STAGES.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

const FULL_TEXT = "KARNATAKA";

export default function KarnatakaTypewriter({ phase = 0 }: { phase?: number }) {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const prevPhaseRef = useRef(0);

  useEffect(() => {
    const p = Math.max(0, Math.min(1, phase));
    const charCount = Math.min(Math.floor(p * (FULL_TEXT.length + 4)), FULL_TEXT.length + 4);
    const textChars = Math.min(charCount, FULL_TEXT.length);
    setDisplayed(FULL_TEXT.slice(0, textChars));
    setShowCursor(charCount <= FULL_TEXT.length);
    prevPhaseRef.current = p;
  }, [phase]);

  const opacity = Math.max(0, Math.min(1, (phase - 0.05) / 0.95));

  return (
    <motion.div
      className="fixed inset-0 z-30 pointer-events-none flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-center max-w-4xl mx-auto px-6">
        <div className="relative inline-block">
          <motion.h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-[0.08em]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity, y: opacity > 0 ? 0 : 40 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, #ffd700 0%, #ff7a45 50%, #ffd700 100%)",
                backgroundSize: "200% 100%",
              }}
            >
              {displayed}
            </span>
            {showCursor && (
              <span
                className="inline-block w-[3px] h-[0.7em] ml-1 align-middle"
                style={{
                  background: "#ff7a45",
                  boxShadow: "0 0 8px rgba(255,122,69,0.8)",
                  animation: "kt-cursor-blink 0.8s infinite",
                }}
              />
            )}
          </motion.h2>
          <motion.div
            className="h-px mx-auto mt-6 max-w-xs"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: phase > 0.7 ? 1 : 0, opacity: phase > 0.7 ? 1 : 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(255,215,0,0.4), rgba(255,122,69,0.6), rgba(255,215,0,0.4), transparent)",
            }}
          />
        </div>
      </div>
      <style>{`
        @keyframes kt-cursor-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </motion.div>
  );
}

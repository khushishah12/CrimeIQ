"use client";

import { motion } from "framer-motion";

export default function NationalTransitionOverlay({
  headline1Phase = 0,
  headline2Phase = 0,
}: {
  headline1Phase?: number;
  headline2Phase?: number;
}) {
  const h1Opacity = Math.max(0, Math.min(1, (headline1Phase - 0.1) / 0.9));
  const h2Opacity = Math.max(0, Math.min(1, (headline2Phase - 0.1) / 0.9));

  return (
    <div className="fixed inset-0 z-30 pointer-events-none flex flex-col items-center justify-center">
      <motion.div
        className="text-center max-w-4xl mx-auto px-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: h1Opacity }}
        transition={{ duration: 0.3 }}
      >
        <motion.h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight"
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={{
            opacity: h1Opacity,
            y: h1Opacity > 0 ? 0 : 30,
            filter: h1Opacity > 0.5 ? "blur(0px)" : "blur(12px)",
          }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: h2Opacity > 0 ? "0.5rem" : "0" }}
        >
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #ffffff 0%, #ffd700 40%, #ff7a45 70%, #ffffff 100%)",
              backgroundSize: "200% 100%",
            }}
          >
            Every report
          </span>
          <br />
          <span className="text-white/90">tells a story.</span>
        </motion.h2>

        <div className="h-8" />

        <motion.h2
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight"
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={{
            opacity: h2Opacity,
            y: h2Opacity > 0 ? 0 : 30,
            filter: h2Opacity > 0.5 ? "blur(0px)" : "blur(12px)",
          }}
          transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-white/80 font-light tracking-wide">
            And every story
          </span>
          <br />
          <span className="text-white">begins somewhere.</span>
        </motion.h2>

        <motion.div
          className="h-px mx-auto mt-10 max-w-xs"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{
            scaleX: h2Opacity > 0.5 ? 1 : 0,
            opacity: h2Opacity > 0.5 ? 0.4 : 0,
          }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(255,215,0,0.3), rgba(255,122,69,0.5), rgba(255,215,0,0.3), transparent)",
          }}
        />

        <motion.p
          className="text-sm sm:text-base text-[rgba(255,255,255,0.25)] max-w-md mx-auto mt-6 leading-relaxed font-light tracking-wide"
          initial={{ opacity: 0 }}
          animate={{ opacity: h2Opacity > 0.6 ? 0.6 : 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          From the peaks of the Himalayas to the coasts of Kanyakumari,
          every data point is a voice in the nation&apos;s story.
        </motion.p>
      </motion.div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Navbar from "../ui/Navbar";
import StatusIndicators from "../ui/StatusIndicators";
import GridOverlay from "../ui/GridOverlay";
import ScrollIndicator from "../ui/ScrollIndicator";
import HeroCanvas from "./HeroCanvas";
import NewspaperOverlay from "./NewspaperOverlay";

export default function HeroSection({ scrollProgress = 0 }: { scrollProgress?: number }) {
  const overlayPhase = Math.max(0, Math.min(1, (scrollProgress - 0.45) / 0.4));
  const uiOpacity = Math.max(0, Math.min(1, 1 - (scrollProgress - 0.1) / 0.3));

  return (
    <>
      <section className="relative w-full h-screen">
        <HeroCanvas scrollProgress={scrollProgress} />

        <GridOverlay />

        <motion.div
          animate={{ opacity: uiOpacity }}
          transition={{ duration: 0.3 }}
        >
          <Navbar />
          <StatusIndicators />
          <ScrollIndicator />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: uiOpacity, y: uiOpacity === 0 ? -10 : 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4"
            >
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-[rgba(255,255,255,0.5)] border border-[rgba(255,255,255,0.06)]"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff7a45] animate-pulse" />
                AI-Powered Crime Intelligence
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: uiOpacity, y: uiOpacity === 0 ? -20 : 0 }}
              transition={{
                duration: 1.4,
                delay: 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
            >
              <span className="text-gradient-warm">Every city</span>
              <br />
              <span className="text-white">has a pattern.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: Math.max(0, uiOpacity - 0.3), y: uiOpacity < 0.3 ? -10 : 0 }}
              transition={{
                duration: 1.2,
                delay: 1.8,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-base sm:text-lg md:text-xl text-[rgba(255,255,255,0.4)] max-w-2xl mx-auto leading-relaxed font-light"
            >
              Millions of daily incidents generate data, signals, and patterns
              that reveal how crime moves through a city.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: Math.max(0, uiOpacity - 0.5) }}
              transition={{
                duration: 0.8,
                delay: 2.4,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
            >
              <button className="group relative px-8 py-3.5 rounded-full bg-white text-[#0a0a0f] font-medium text-sm transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] overflow-hidden">
                <span className="relative z-10">Explore the platform</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white via-[#ffd700] to-white opacity-0 group-hover:opacity-20 transition-opacity duration-500 -translate-x-full group-hover:translate-x-full" />
              </button>
              <button
                className="px-8 py-3.5 rounded-full text-sm font-medium text-[rgba(255,255,255,0.5)] hover:text-white transition-all duration-300 border border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.2)]"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  backdropFilter: "blur(12px)",
                }}
              >
                Watch the film
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <NewspaperOverlay phase={overlayPhase} />
    </>
  );
}

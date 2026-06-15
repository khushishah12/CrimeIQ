"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

const headline = "Karnataka generates thousands of crime data points every day.";

// Deterministic pseudo-random (same seed → same value on server & client)
function det(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}
function detRange(seed: number, min: number, max: number): number {
  return min + det(seed) * (max - min);
}

function PaperGrain() {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ mixBlendMode: "multiply", opacity: 0.25 }}>
      <filter id="newsprint-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#newsprint-noise)" />
    </svg>
  );
}

function InkStains() {
  const stains = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: detRange(i * 7 + 1, 0, 100),
      y: detRange(i * 13 + 3, 0, 100),
      size: detRange(i * 5 + 7, 30, 110),
      alpha: detRange(i * 11 + 2, 0.01, 0.035),
    })),
  []);
  return (
    <>
      {stains.map((s) => (
        <div
          key={s.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${s.x.toFixed(3)}%`,
            top: `${s.y.toFixed(3)}%`,
            width: `${s.size.toFixed(1)}px`,
            height: `${s.size.toFixed(1)}px`,
            background: `radial-gradient(circle, rgba(80,65,50,${s.alpha.toFixed(4)}) 0%, transparent 70%)`,
          }}
        />
      ))}
    </>
  );
}

function FoldLine({ top, left, width, rotation }: { top: number; left: number; width: number; rotation: number }) {
  return (
    <div
      className="absolute pointer-events-none"
      style={{
        top: `${top}%`,
        left: `${left}%`,
        width: `${width}%`,
        height: 1,
        transform: `rotate(${rotation}deg)`,
        background: "linear-gradient(90deg, transparent, rgba(80,70,55,0.06), rgba(80,70,55,0.1), rgba(80,70,55,0.06), transparent)",
      }}
    />
  );
}

function DataDots({ seed, count, r, g, b }: { seed: number; count: number; r: [number, number]; g: [number, number]; b: [number, number] }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="absolute rounded-full" style={{
          left: `${detRange(seed + i * 3 + 1, 0, 100).toFixed(3)}%`,
          top: `${detRange(seed + i * 7 + 2, 0, 100).toFixed(3)}%`,
          width: `${detRange(seed + i * 5 + 3, 1, 4).toFixed(1)}px`,
          height: `${detRange(seed + i * 11 + 4, 1, 4).toFixed(1)}px`,
          background: `rgba(${Math.round(detRange(seed + i * 13 + 5, r[0], r[1]))},${Math.round(detRange(seed + i * 17 + 6, g[0], g[1]))},${Math.round(detRange(seed + i * 19 + 7, b[0], b[1]))},${detRange(seed + i * 23 + 8, 0.15, 0.45).toFixed(3)})`,
        }} />
      ))}
    </>
  );
}

function NetworkLines({ seed, count }: { seed: number; count: number }) {
  return (
    <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.25 }}>
      {Array.from({ length: count }).map((_, i) => (
        <line key={i}
          x1={`${detRange(seed + i * 3 + 1, 0, 100)}%`}
          y1={`${detRange(seed + i * 5 + 2, 0, 100)}%`}
          x2={`${detRange(seed + i * 7 + 3, 0, 100)}%`}
          y2={`${detRange(seed + i * 11 + 4, 0, 100)}%`}
          stroke="rgba(74,154,255,0.4)" strokeWidth="0.5" />
      ))}
    </svg>
  );
}

function ConcentricRings({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="absolute rounded-full border" style={{
          left: `${30 + i * 8}%`,
          top: `${20 + i * 3}%`,
          width: 30 + i * 8,
          height: 30 + i * 8,
          borderColor: "rgba(100,200,100,0.1)",
          borderWidth: 0.5,
        }} />
      ))}
    </>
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
      animate={{ opacity: visibility }}
      style={{ pointerEvents: "none", perspective: "1200px" }}
    >
      <motion.div
        className="relative w-[92%] max-w-3xl"
        initial={{ scale: 0.88, y: 30, rotateX: 8 }}
        animate={{
          scale: 0.88 + visibility * 0.12,
          y: 30 - visibility * 30,
          rotateX: 8 - visibility * 8,
        }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Paper */}
        <div
          className="relative overflow-hidden"
          style={{
            background: "#f0ead4",
            boxShadow:
              "0 2px 4px rgba(0,0,0,0.03), 0 8px 24px rgba(0,0,0,0.06), 0 24px 60px rgba(0,0,0,0.08), inset 0 0 0 1px rgba(180,165,140,0.3)",
            borderRadius: "1px",
          }}
        >
          <PaperGrain />
          <InkStains />
          <FoldLine top={24} left={-2} width={104} rotation={0.3} />
          <FoldLine top={52} left={-1} width={102} rotation={-0.2} />
          <FoldLine top={78} left={0} width={100} rotation={0.1} />

          {/* Worn edge overlays */}
          <div className="absolute inset-x-0 top-0 h-3 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(100,85,65,0.08) 0%, transparent 100%)" }} />
          <div className="absolute inset-x-0 bottom-0 h-3 pointer-events-none" style={{ background: "linear-gradient(0deg, rgba(100,85,65,0.08) 0%, transparent 100%)" }} />
          <div className="absolute inset-y-0 left-0 w-3 pointer-events-none" style={{ background: "linear-gradient(90deg, rgba(100,85,65,0.06) 0%, transparent 100%)" }} />
          <div className="absolute inset-y-0 right-0 w-3 pointer-events-none" style={{ background: "linear-gradient(270deg, rgba(100,85,65,0.06) 0%, transparent 100%)" }} />

          <div className="relative z-10 px-8 py-6 sm:px-10 sm:py-8 md:px-14 md:py-10">

            {/* TOP DECORATIVE LINE */}
            <motion.div
              className="w-full h-px mb-4"
              style={{ background: "#1a1a1a" }}
              initial={{ scaleX: 0 }}
              animate={visibility > 0.05 ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            />

            {/* MASTHEAD */}
            <motion.div
              className="text-center"
              initial={{ opacity: 0 }}
              animate={visibility > 0.08 ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h1 className="font-bold tracking-wide" style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: "clamp(24px, 4.5vw, 48px)",
                color: "#1a1a1a",
                lineHeight: 1.1,
                letterSpacing: "0.04em",
              }}>
                THE CRIME CHRONICLE
              </h1>

              <div className="w-3/4 mx-auto my-2" style={{ height: 2, background: "#1a1a1a" }} />

              <div className="flex justify-between text-[9px] sm:text-[10px] tracking-wider px-1"
                style={{ fontFamily: "Georgia, serif", color: "#444" }}>
                <span>MONDAY, JUNE 15, 2026</span>
                <span>BENGALURU EDITION</span>
                <span>ISSUE 42,187</span>
              </div>

              <div className="w-full h-px my-2" style={{ background: "#666" }} />

              <div className="text-[7px] sm:text-[8px] italic tracking-wider"
                style={{ fontFamily: "Georgia, serif", color: "#555" }}>
                YOUR TRUSTED SOURCE FOR CRIME ANALYTICS AND PUBLIC SAFETY REPORTING SINCE 1954
              </div>

              <div className="w-full h-px my-2" style={{ background: "#888" }} />
            </motion.div>

            {/* HEADLINE */}
            <motion.div
              className="mt-4 mb-3"
              initial={{ opacity: 0, y: 8 }}
              animate={visibility > 0.1 ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <h2 className="font-bold leading-tight" style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: "clamp(18px, 3vw, 34px)",
                color: "#111",
              }}>
                {headline}
              </h2>
              <div className="flex items-baseline gap-3 mt-1.5">
                <span className="italic text-[10px] sm:text-xs" style={{ fontFamily: "Georgia, serif", color: "#333" }}>
                  By Our Staff Reporter
                </span>
                <span className="text-[9px] sm:text-[10px]" style={{ fontFamily: "Georgia, serif", color: "#555" }}>
                  BENGALURU, JUNE 15
                </span>
              </div>
            </motion.div>

            {/* TWO-COLUMN LAYOUT */}
            <motion.div
              className="flex flex-col md:flex-row gap-6 mt-3"
              initial={{ opacity: 0 }}
              animate={visibility > 0.2 ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
            >
              {/* LEFT COLUMN - main text */}
              <div className="md:w-[58%]">
                <p className="text-[11px] sm:text-[12px] leading-[1.65] mb-3" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#222",
                  textAlign: "justify",
                  textAlignLast: "left",
                }}>
                  <span className="font-bold text-[13px] sm:text-[14px]" style={{ fontFamily: "Georgia, serif", color: "#111" }}>
                    In a landmark achievement for data-driven governance,
                  </span>
                  {" "}the Karnataka State Crime Records Bureau has announced the generation of over 2.3 million crime data points across the state, marking a significant leap in digital law enforcement infrastructure. The initiative, launched under the Smart Policing programme, integrates real-time data from all 30 districts.
                </p>
                <p className="text-[11px] sm:text-[12px] leading-[1.65] mb-3" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#222",
                  textAlign: "justify",
                  textAlignLast: "left",
                }}>
                  Speaking at a press conference in Vidhana Soudha, Director General of Police R. Srikumar stated that the data ecosystem would revolutionise the way law enforcement agencies approach crime prevention. "We are moving from reactive policing to predictive intelligence," he said. "Every data point represents a citizen's trust in our systems."
                </p>
                <p className="text-[11px] sm:text-[12px] leading-[1.65] mb-3" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#222",
                  textAlign: "justify",
                  textAlignLast: "left",
                }}>
                  The Crime Data Management System aggregates information from police stations, surveillance networks, and public grievance portals. Machine learning algorithms now analyse patterns across districts, identifying emerging crime hotspots before they escalate.
                </p>
                <p className="text-[11px] sm:text-[12px] leading-[1.65]" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#222",
                  textAlign: "justify",
                  textAlignLast: "left",
                }}>
                  Civil liberties groups have welcomed the transparency but raised concerns about privacy safeguards. The state government has assured that all data is anonymised and protected under the Karnataka Data Security Act.
                </p>
              </div>

              {/* RIGHT COLUMN - photo + sidebar */}
              <div className="md:w-[42%]">
                {/* Photograph */}
                <div className="mb-4" style={{
                  background: "linear-gradient(135deg, #1a2a3a 0%, #2a3a4a 50%, #1a2a3a 100%)",
                  height: "clamp(100px, 12vw, 140px)",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <DataDots seed={100} count={40} r={[100, 255]} g={[150, 255]} b={[255, 255]} />
                  <NetworkLines seed={200} count={12} />
                  <div className="absolute bottom-0 left-0 right-0 px-2 py-1" style={{ background: "rgba(0,0,0,0.45)" }}>
                    <span className="text-[7px] sm:text-[8px] italic" style={{ fontFamily: "Georgia, serif", color: "rgba(255,255,255,0.8)" }}>
                      Crime data visualisation dashboard, Bengaluru
                    </span>
                  </div>
                </div>

                {/* Sidebar headline */}
                <h3 className="font-bold text-[13px] sm:text-[15px] leading-tight mb-1" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#111",
                }}>
                  Cybercrime Surge Prompts New Investigative Unit
                </h3>
                <span className="italic text-[9px] sm:text-[10px] block mb-2" style={{ fontFamily: "Georgia, serif", color: "#444" }}>
                  By Digital Desk
                </span>
                <p className="text-[10px] sm:text-[11px] leading-[1.6] mb-2" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#222",
                  textAlign: "justify",
                  textAlignLast: "left",
                }}>
                  The Karnataka Cyber Crime Coordination Cell has reported a 34 per cent increase in cyber fraud cases this year. In response, the state government has announced a dedicated Cyber Crime Investigative Unit comprising 120 specially trained officers.
                </p>
                <p className="text-[10px] sm:text-[11px] leading-[1.6]" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#222",
                  textAlign: "justify",
                  textAlignLast: "left",
                }}>
                  Bengaluru alone accounted for over 12,000 cybercrime complaints in the first five months of 2026, with phishing attacks and digital arrest scams being the most prevalent.
                </p>
              </div>
            </motion.div>

            {/* PULL QUOTE */}
            <motion.div
              className="my-5 py-3 px-4"
              initial={{ opacity: 0 }}
              animate={visibility > 0.5 ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              style={{ borderLeft: "4px solid #8b2020" }}
            >
              <p className="italic font-medium leading-snug" style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: "clamp(14px, 1.8vw, 20px)",
                color: "#8b2020",
              }}>
                "Every data point represents a citizen's trust in our systems"
              </p>
              <p className="italic text-[10px] sm:text-[11px] mt-1" style={{ fontFamily: "Georgia, serif", color: "#555" }}>
                — DGP R. Srikumar addressing the press
              </p>
            </motion.div>

            {/* BOTTOM DIVIDER */}
            <motion.div
              className="w-full h-px mb-3"
              style={{ background: "#444" }}
              initial={{ scaleX: 0 }}
              animate={visibility > 0.6 ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            />

            {/* BOTTOM STORIES */}
            <motion.div
              className="flex flex-col sm:flex-row gap-5"
              initial={{ opacity: 0 }}
              animate={visibility > 0.55 ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              {/* Bottom left */}
              <div className="sm:w-1/2">
                <div className="mb-2" style={{
                  background: "linear-gradient(135deg, #0a0a1a 0%, #1a1a2a 50%, #0a0a1a 100%)",
                  height: "clamp(70px, 8vw, 100px)",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <DataDots seed={300} count={20} r={[255, 255]} g={[150, 230]} b={[50, 130]} />
                  <div className="absolute bottom-0 left-0 right-0 px-2 py-1" style={{ background: "rgba(0,0,0,0.45)" }}>
                    <span className="text-[7px] sm:text-[8px] italic" style={{ fontFamily: "Georgia, serif", color: "rgba(255,255,255,0.8)" }}>
                      Night patrol operations, Bengaluru southern corridor
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-[12px] sm:text-[14px] leading-tight mb-1" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#111",
                }}>
                  Night Patrols Intensified in Southern Corridor
                </h3>
                <span className="italic text-[9px] sm:text-[10px] block mb-1" style={{ fontFamily: "Georgia, serif", color: "#444" }}>
                  By Crime Bureau Correspondent
                </span>
                <p className="text-[10px] sm:text-[11px] leading-[1.6]" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#222",
                  textAlign: "justify",
                  textAlignLast: "left",
                }}>
                  Bengaluru Police have doubled night patrols along the NICE Road corridor following a series of chain-snatching incidents. Additional CCTV cameras with facial recognition have been installed at 22 strategic locations, leading to a 28 per cent reduction in night-time crime.
                </p>
              </div>

              {/* Bottom right */}
              <div className="sm:w-1/2">
                <div className="mb-2" style={{
                  background: "radial-gradient(ellipse at center, #1a2a1a 0%, #0a1a0a 100%)",
                  height: "clamp(70px, 8vw, 100px)",
                  position: "relative",
                  overflow: "hidden",
                }}>
                  <ConcentricRings count={6} />
                  <div className="absolute bottom-0 left-0 right-0 px-2 py-1" style={{ background: "rgba(0,0,0,0.45)" }}>
                    <span className="text-[7px] sm:text-[8px] italic" style={{ fontFamily: "Georgia, serif", color: "rgba(255,255,255,0.8)" }}>
                      Forensic evidence processing, State Lab
                    </span>
                  </div>
                </div>
                <h3 className="font-bold text-[12px] sm:text-[14px] leading-tight mb-1" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#111",
                }}>
                  Forensic Lab Clears Backlog of 4,500 Cases
                </h3>
                <span className="italic text-[9px] sm:text-[10px] block mb-1" style={{ fontFamily: "Georgia, serif", color: "#444" }}>
                  By Science Correspondent
                </span>
                <p className="text-[10px] sm:text-[11px] leading-[1.6]" style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#222",
                  textAlign: "justify",
                  textAlignLast: "left",
                }}>
                  The Karnataka State Forensic Science Laboratory has cleared a backlog of 4,500 pending cases following the induction of 45 new forensic experts and advanced DNA sequencing equipment. Turnaround time for DNA analysis has been reduced from six weeks to ten days.
                </p>
              </div>
            </motion.div>

            {/* BOTTOM DIVIDER + FOOTER */}
            <motion.div
              className="w-full h-px mt-5 mb-2"
              style={{ background: "#444" }}
              initial={{ scaleX: 0 }}
              animate={visibility > 0.7 ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            />
            <motion.div
              className="text-center text-[7px] sm:text-[8px] leading-relaxed"
              style={{ fontFamily: "Georgia, serif", color: "#666" }}
              initial={{ opacity: 0 }}
              animate={visibility > 0.7 ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <p>Published by The Crime Chronicle Printing Press, 84, M.G. Road, Bengaluru 560001 | Phone: 080-22334455 | www.crimechronicle.co.in</p>
              <p>Editor: P. Ramachandran | RNI No. KAR/ENG/1954/12345 | Postal Regd. No. BNG/123/2024-26</p>
              <p>Monday, June 15, 2026 | 12 Pages | Price: ₹5.00</p>
            </motion.div>

          </div>{/* end inner padding */}
        </div>{/* end paper */}

        {/* 3D depth shadows */}
        <div className="absolute -bottom-1 left-[2%] right-[2%] h-4 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.04) 0%, transparent 100%)",
            transform: "translateZ(-2px)",
          }}
        />
        <div className="absolute -bottom-2 left-[4%] right-[4%] h-3 pointer-events-none"
          style={{
            background: "linear-gradient(180deg, rgba(0,0,0,0.02) 0%, transparent 100%)",
            transform: "translateZ(-4px)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}

"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ==================== DETERMINISTIC UTILS ====================
function det(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}
function detRange(seed: number, min: number, max: number) {
  return min + det(seed) * (max - min);
}

// ==================== DOCUMENT TYPES ====================
const DOC_TYPES = [
  { label: "FIR", color: "#f5f0e8", textColor: "#222", w: 34, h: 28 },
  { label: "WITNESS", color: "#faf3d4", textColor: "#554422", w: 30, h: 24 },
  { label: "CCTV", color: "#d4e8f5", textColor: "#224466", w: 28, h: 22 },
  { label: "PHOTO", color: "#e8d4c8", textColor: "#553322", w: 26, h: 20 },
  { label: "FORENSIC", color: "#f0d4e8", textColor: "#662244", w: 32, h: 26 },
  { label: "RECORD", color: "#d4f0d4", textColor: "#226644", w: 30, h: 22 },
  { label: "FOLDER", color: "#c4955a", textColor: "#332211", w: 36, h: 30, isFolder: true },
];

interface DocItem {
  id: number; type: typeof DOC_TYPES[number];
  x: number; y: number; rot: number; z: number;
  scale: number; stack: number;
  glowColor?: string; glowIntensity?: number;
}

function generateDocs(): DocItem[] {
  const items: DocItem[] = [];
  const colors = ["#4aefff", "#ffb84a", "#b44aff", "#ff7a45", "#ffd700"];
  let id = 0;
  for (let i = 0; i < 220; i++) {
    const type = DOC_TYPES[Math.floor(detRange(id * 7 + 1, 0, DOC_TYPES.length))];
    const nx = detRange(id * 13 + 3, -44, 44);
    const ny = detRange(id * 17 + 5, -34, 34);
    // Avoid center where the hero folder sits
    const distFromCenter = Math.sqrt(nx * nx + ny * ny);
    const x = distFromCenter < 8 ? nx * 1.8 : nx;
    const y = distFromCenter < 8 ? ny * 1.8 : ny;
    items.push({
      id: id++,
      type,
      x, y,
      rot: detRange(id * 19 + 7, -12, 12),
      z: detRange(id * 23 + 9, 0, 8),
      scale: 0.7 + detRange(id * 29 + 11, 0, 0.5),
      stack: Math.floor(detRange(id * 31 + 13, 0, 4)),
      glowColor: det(id * 41 + 15) > 0.85 ? colors[Math.floor(detRange(id * 43 + 17, 0, colors.length))] : undefined,
      glowIntensity: 0.3 + det(id * 47 + 19) * 0.4,
    });
  }
  return items;
}

// ==================== CARD DATA FOR PATTERN SPACE ====================
interface EvCard {
  id: number; label: string; sub: string; color: string;
  x: number; y: number; z: number; rotX: number; rotY: number;
}
function generateCards(): EvCard[] {
  const cards: EvCard[] = [];
  const labels = ["FIR #2026/0841", "CCTV Frame 47", "Call Record Log", "Witness Statement", "Forensic Report A3", "GPS Ping Data", "Social Media Intel", "Phone Tower Dump", "Bank Transaction", "Suspect Profile", "Victim Statement", "Crime Scene Photo", "DNA Match Report", "Vehicle Tracking", "IP Address Log", "Fingerprint Match"];
  const colors = ["#4aefff", "#ffb84a", "#b44aff", "#ff7a45", "#ffd700", "#22c55e", "#a855f7", "#ef4444"];
  for (let i = 0; i < 60; i++) {
    const angle = detRange(i * 37 + 1, 0, Math.PI * 2);
    const radius = detRange(i * 41 + 3, 8, 32);
    cards.push({
      id: i,
      label: labels[Math.floor(detRange(i * 43 + 5, 0, labels.length))],
      sub: `Case #${Math.floor(detRange(i * 47 + 7, 1000, 9999))}`,
      color: colors[Math.floor(detRange(i * 53 + 9, 0, colors.length))],
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius + detRange(i * 59 + 11, -10, 10),
      z: detRange(i * 61 + 13, -6, 6),
      rotX: detRange(i * 67 + 15, -15, 15),
      rotY: detRange(i * 71 + 17, -25, 25),
    });
  }
  return cards;
}

// ==================== COMPONENT ====================
export default function InvestigationScene({
  tablePhase,        // 0→1 table build-up
  zoomPhase,         // 0→1 zoom into folder
  floatPhase,        // 0→1 documents float + dissolve
  patternPhase,      // 0→1 pattern discovery
  conclusionPhase,   // 0→1 intelligence summary
}: {
  tablePhase: number;
  zoomPhase: number;
  floatPhase: number;
  patternPhase: number;
  conclusionPhase: number;
}) {
  const docs = useMemo(() => generateDocs(), []);
  const cards = useMemo(() => generateCards(), []);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const overall = Math.max(tablePhase, zoomPhase, floatPhase, patternPhase);
  const isVisible = overall > 0.01;

  // Floating docs for transition
  const floatingDocs = useMemo(() => {
    return Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: detRange(i * 3 + 1, -30, 30),
      y: detRange(i * 5 + 2, 10, 80),
      rot: detRange(i * 7 + 3, -20, 20),
      delay: detRange(i * 11 + 4, 0, 0.8),
      duration: 1.5 + detRange(i * 13 + 5, 0, 1.5),
    }));
  }, []);

  // Connection line pairs
  const connections = useMemo(() => {
    return Array.from({ length: 40 }).map((_, i) => {
      const a = Math.floor(detRange(i * 17 + 1, 0, cards.length));
      let b = Math.floor(detRange(i * 19 + 3, 0, cards.length));
      if (b === a) b = (a + 1) % cards.length;
      return { a, b, delay: detRange(i * 23 + 5, 0, 0.6) };
    });
  }, [cards.length]);

  // Particle trails
  const particles = useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      x: detRange(i * 31 + 1, -35, 35),
      y: detRange(i * 37 + 3, -25, 25),
      size: 1 + detRange(i * 41 + 5, 0, 3),
      delay: detRange(i * 43 + 7, 0, 2),
      duration: 2 + detRange(i * 47 + 9, 0, 3),
    }));
  }, []);

  // ==================== CONCLUSION DATA ====================
  const insights = useMemo(() => [
    { label: "Repeat Offender Corridor", desc: "Bengaluru–Mysuru corridor shows 42% repeat-offender overlap across vehicle and phone theft cases.", color: "#ff7a45", icon: "↗" },
    { desc: "Cyber fraud clusters correlate with new infrastructure zones — 67% of cases originate within 5 km of ring-road development.", color: "#4aefff", icon: "◎", label: "Infrastructure Correlation" },
    { label: "Cross-District Rings", desc: "Phone theft rings operate across 3+ district boundaries; 12% of devices resurface in Belagavi within 72 hours.", color: "#b44aff", icon: "◇" },
  ], []);
  const districtScores = useMemo(() => [
    { name: "Bengaluru Urban", risk: "High", score: 84, color: "#ef4444" },
    { name: "Mysuru", risk: "Elevated", score: 67, color: "#f59e0b" },
    { name: "Belagavi", risk: "Moderate", score: 52, color: "#eab308" },
    { name: "Mangaluru", risk: "Low", score: 31, color: "#22c55e" },
    { name: "Kalaburagi", risk: "Elevated", score: 63, color: "#f59e0b" },
  ], []);
  const anomalies = useMemo(() => [
    { title: "34% Spike in Cyber Fraud", desc: "Bengaluru Urban — Last 7 days vs rolling 30-day average.", severity: "high" },
    { title: "DNA Pattern Match", desc: "INC-003 (Cyber Fraud) shares suspect DNA with INC-009 (Phone Theft) — same individual.", severity: "medium" },
  ], []);

  const tPhase = Math.max(0, Math.min(1, tablePhase));
  const zPhase = Math.max(0, Math.min(1, zoomPhase));
  const fPhase = Math.max(0, Math.min(1, floatPhase));
  const pPhase = Math.max(0, Math.min(1, patternPhase));
  const cPhase = Math.max(0, Math.min(1, conclusionPhase));

  // Table parallax offset
  const parallaxX = (mousePos.x - 0.5) * 2 * (1 - zPhase * 0.8);
  const parallaxY = (mousePos.y - 0.5) * 2 * (1 - zPhase * 0.8);

  // Zoom into folder
  const zoomScale = 1 + zPhase * 18;
  const zoomCenterX = zPhase * 0;
  const zoomCenterY = zPhase * (-4);

  // Folder open
  const folderOpenProgress = Math.max(0, Math.min(1, (zPhase - 0.2) / 0.4));

  // Float
  const floatProgress = fPhase;
  const floatOpacity = Math.max(0, 1 - fPhase * 1.3);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          ref={containerRef}
          className="fixed inset-0 z-30 overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: Math.min(1, overall * 2) }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          style={{ pointerEvents: "none" }}
        >
          {/* ============ BACKGROUND ============ */}
          <div className="absolute inset-0" style={{
            background: `linear-gradient(180deg, rgba(10,8,6,${pPhase}) 0%, rgba(18,14,10,${1 - pPhase * 0.5}) 50%, rgba(10,8,6,${pPhase}) 100%)`,
          }} />

          {/* Grid for pattern space */}
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: pPhase }}
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* ============ TABLE SCENE ============ */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            style={{
              perspective: "800px",
              opacity: floatOpacity,
            }}
          >
            {/* Table surface */}
            <motion.div
              className="relative"
              style={{
                width: "min(90vw, 1000px)",
                height: "min(70vw, 700px)",
                transform: `
                  translateX(${parallaxX * 4}px)
                  translateY(${parallaxY * 3 + zoomCenterY}px)
                  scale(${zoomScale})
                  rotateX(${48 - tPhase * 5 - zPhase * 20}deg)
                  rotateY(${-2 + parallaxX * 2}deg)
                  translateZ(${zPhase * (-30)}px)
                `,
                transformStyle: "preserve-3d",
                transformOrigin: "50% 60%",
                transition: "transform 0.1s ease-out",
              }}
            >
              {/* Wooden table */}
              <div className="absolute inset-0 rounded-[3px]" style={{
                background: "linear-gradient(160deg, #5a3a1a 0%, #7a4a2a 20%, #6a3a1a 40%, #8a5a3a 60%, #5a3a1a 80%, #4a2a0a 100%)",
                boxShadow: "inset 0 1px 2px rgba(255,200,100,0.05), inset 0 -2px 4px rgba(0,0,0,0.3), 0 20px 60px rgba(0,0,0,0.5)",
                transform: "translateZ(-1px)",
              }} />
              {/* Wood grain lines */}
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={`g${i}`} className="absolute" style={{
                  left: `${detRange(i * 13 + 1, 0, 100)}%`,
                  top: `${detRange(i * 17 + 3, 0, 100)}%`,
                  width: `${30 + detRange(i * 19 + 5, 0, 50)}%`,
                  height: 1,
                  background: `rgba(0,0,0,${0.04 + detRange(i * 23 + 7, 0, 0.06)})`,
                  transform: `rotate(${detRange(i * 29 + 9, -3, 3)}deg)`,
                }} />
              ))}

              {/* Documents */}
              {docs.map((doc) => {
                const isFolder = doc.type.isFolder;
                const depthOffset = doc.z * 0.8;
                const nearCenter = Math.abs(doc.x) < 6 && Math.abs(doc.y) < 6;
                const isHeroFolder = isFolder && nearCenter;

                return (
                  <motion.div
                    key={doc.id}
                    className="absolute"
                    style={{
                      left: `${50 + doc.x}%`,
                      top: `${50 + doc.y}%`,
                      width: doc.type.w,
                      height: doc.type.h,
                      zIndex: Math.floor(doc.z * 10) + doc.stack,
                      transform: `
                        translate(-50%, -50%)
                        translateZ(${depthOffset}px)
                        rotate(${doc.rot}deg)
                        scale(${doc.scale})
                      `,
                      transformStyle: "preserve-3d",
                    }}
                    animate={{
                      x: nearCenter ? zPhase * (-20) : 0,
                      y: nearCenter ? zPhase * (-10) : 0,
                      opacity: nearCenter ? 1 - folderOpenProgress * 0.5 : 1,
                      scale: nearCenter ? 1 + zPhase * 0.2 : doc.scale,
                    }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  >
                    {/* Document face */}
                    <div className="w-full h-full rounded-[1px]" style={{
                      background: doc.type.color,
                      boxShadow: doc.glowColor
                        ? `0 0 ${8 + (doc.glowIntensity ?? 0) * 12}px ${doc.glowColor}44, 0 0 2px ${doc.glowColor}22, inset 0 0 0 1px rgba(0,0,0,0.06)`
                        : "inset 0 0 0 1px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.15)",
                      borderLeft: isFolder ? `3px solid ${doc.glowColor || "#c4955a"}` : undefined,
                    }}>
                      {/* Label */}
                      <div className="px-1 py-0.5" style={{
                        fontFamily: "monospace",
                        fontSize: 5,
                        color: doc.type.textColor,
                        opacity: 0.8,
                        letterSpacing: "0.05em",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}>
                        {doc.type.label}
                      </div>
                      {/* For folders, show a tab */}
                      {isFolder && (
                        <div className="absolute -top-[5px] left-1 px-1.5 rounded-t-[1px]" style={{
                          background: doc.glowColor || "#c4955a",
                          height: 5,
                          fontSize: 3.5,
                          lineHeight: "5px",
                          color: "#fff",
                          fontFamily: "monospace",
                          letterSpacing: "0.05em",
                        }}>
                          CASE
                        </div>
                      )}
                      {/* Random "text" lines */}
                      {!isFolder && Array.from({ length: 2 + Math.floor(detRange(doc.id * 37 + 1, 0, 3)) }).map((_, li) => (
                        <div key={li} className="mx-1" style={{
                          height: 2,
                          width: `${30 + detRange(doc.id * 41 + li * 7 + 3, 0, 50)}%`,
                          background: `rgba(0,0,0,0.06)`,
                          marginTop: 2,
                          borderRadius: 1,
                        }} />
                      ))}
                      {/* "Photo" with gradient */}
                      {doc.type.label === "PHOTO" && (
                        <div className="mx-1 mt-0.5 rounded-[1px]" style={{
                          height: 8,
                          background: `linear-gradient(135deg, #${Math.floor(detRange(doc.id * 53 + 1, 0, 0xffffff)).toString(16).padStart(6, '0')}, #${Math.floor(detRange(doc.id * 59 + 3, 0, 0xffffff)).toString(16).padStart(6, '0')})`,
                        }} />
                      )}
                      {/* Stack indicator */}
                      {doc.stack > 1 && (
                        <div className="absolute -bottom-[2px] -right-[2px] w-full h-full rounded-[1px]" style={{
                          background: doc.type.color,
                          zIndex: -1,
                          boxShadow: "0 0 0 1px rgba(0,0,0,0.04)",
                        }} />
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Hero folder - center highlighted */}
              <motion.div
                className="absolute"
                style={{
                  left: "50%",
                  top: "50%",
                  width: 40,
                  height: 34,
                  zIndex: 999,
                  transform: "translate(-50%, -50%) translateZ(10px)",
                }}
                animate={{
                  scale: 1 + zPhase * 2.5,
                  x: zPhase * 20,
                  y: zPhase * 8,
                }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <div className="w-full h-full rounded-[2px]" style={{
                  background: "linear-gradient(135deg, #d4a56a, #b8844a)",
                  boxShadow: `0 0 ${20 + folderOpenProgress * 30}px rgba(255,180,80,${0.15 + folderOpenProgress * 0.2}), 0 4px 16px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,200,100,0.2)`,
                  borderLeft: "3px solid #ffb84a",
                }}>
                  {/* Folder tab */}
                  <div className="absolute -top-[6px] left-1.5 px-2 rounded-t-[2px]" style={{
                    background: "#d4a56a",
                    height: 6,
                    fontSize: 4,
                    lineHeight: "6px",
                    color: "#fff",
                    fontFamily: "monospace",
                    letterSpacing: "0.08em",
                  }}>
                    CRITICAL CASE
                  </div>
                </div>

                {/* Folder opening pages */}
                {folderOpenProgress > 0 && (
                  <motion.div
                    className="absolute inset-0 rounded-[2px]"
                    initial={{ rotateY: 0 }}
                    animate={{
                      rotateY: folderOpenProgress * (-160),
                      x: folderOpenProgress * (-10),
                    }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    style={{
                      background: "#f5f0e8",
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
                      backfaceVisibility: "visible",
                    }}
                  >
                    {/* Content inside folder */}
                    <motion.div
                      className="p-1"
                      animate={{ opacity: folderOpenProgress }}
                    >
                      <div style={{ height: 3, width: "60%", background: "rgba(0,0,0,0.06)", marginBottom: 2, borderRadius: 1 }} />
                      <div style={{ height: 2, width: "80%", background: "rgba(0,0,0,0.04)", marginBottom: 1, borderRadius: 1 }} />
                      <div style={{ height: 2, width: "45%", background: "rgba(0,0,0,0.04)", borderRadius: 1 }} />
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>

            {/* Headline overlay */}
            <motion.div
              className="absolute bottom-[15%] left-0 right-0 text-center"
              animate={{
                opacity: Math.max(0, 1 - zPhase * 2),
                y: zPhase * (-20),
              }}
              transition={{ duration: 0.5 }}
            >
              <motion.p
                className="text-xs sm:text-sm md:text-base tracking-widest uppercase mb-2"
                style={{ color: "rgba(255,200,100,0.5)", fontFamily: "Georgia, serif", letterSpacing: "0.3em" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: tPhase * 0.7 }}
              >
                Investigation Desk
              </motion.p>
              <motion.h2
                className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-bold px-6"
                style={{
                  fontFamily: "Georgia, 'Times New Roman', serif",
                  color: "#f0ead4",
                  textShadow: "0 2px 20px rgba(0,0,0,0.5)",
                  lineHeight: 1.3,
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: tPhase, y: tPhase * 0 }}
              >
                "Hidden patterns often remain buried beneath thousands of records."
              </motion.h2>
            </motion.div>
          </motion.div>

          {/* ============ TRANSITION: FLOATING DOCUMENTS ============ */}
          {floatPhase > 0 && (
            <div className="absolute inset-0" style={{ perspective: "600px" }}>
              {floatingDocs.map((fd) => (
                <motion.div
                  key={fd.id}
                  className="absolute"
                  style={{
                    left: `${50 + fd.x}%`,
                    top: `${50 + fd.y}%`,
                    width: 30,
                    height: 22,
                    background: ["#f5f0e8", "#faf3d4", "#d4e8f5", "#f0d4e8"][fd.id % 4],
                    borderRadius: 1,
                    boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06), 0 2px 8px rgba(0,0,0,0.1)",
                  }}
                  initial={{ opacity: 0, y: 0, x: 0, rotate: 0, scale: 0.8 }}
                  animate={{
                    opacity: floatPhase * (1 - floatPhase) * 4,
                    y: floatPhase * (-60 - fd.id * 2),
                    x: floatPhase * fd.x * 0.5,
                    rotate: fd.rot * floatPhase,
                    scale: 0.8 + floatPhase * 0.4,
                  }}
                  transition={{
                    duration: fd.duration,
                    delay: fd.delay * 0.3,
                    ease: "easeOut",
                  }}
                >
                  <div className="px-1 pt-1">
                    <div style={{ height: 2, width: "60%", background: "rgba(0,0,0,0.05)", marginBottom: 1 }} />
                    <div style={{ height: 2, width: "40%", background: "rgba(0,0,0,0.05)" }} />
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* ============ PATTERN DISCOVERY SPACE ============ */}
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: pPhase }}
          >
            {/* Ambient glow */}
            <div className="absolute inset-0" style={{
              background: `
                radial-gradient(ellipse 500px 400px at 30% 40%, rgba(74,239,255,0.03) 0%, transparent 60%),
                radial-gradient(ellipse 400px 300px at 70% 60%, rgba(180,74,255,0.03) 0%, transparent 60%),
                radial-gradient(ellipse 300px 300px at 50% 30%, rgba(255,184,74,0.02) 0%, transparent 50%)
              `,
            }} />

            {/* Connection lines */}
            <svg className="absolute inset-0 w-full h-full" style={{ opacity: pPhase * 0.5 }}>
              {connections.map((conn, i) => {
                const ca = cards[conn.a];
                const cb = cards[conn.b];
                if (!ca || !cb) return null;
                const cx = window.innerWidth / 2;
                const cy = window.innerHeight / 2;
                const x1 = cx + ca.x * 8;
                const y1 = cy + ca.y * 8;
                const x2 = cx + cb.x * 8;
                const y2 = cy + cb.y * 8;
                return (
                  <motion.line
                    key={i}
                    x1={x1} y1={y1} x2={x2} y2={y2}
                    stroke={ca.color}
                    strokeWidth={0.4}
                    strokeOpacity={0.15 + conn.delay * 0.2}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: pPhase }}
                    transition={{ duration: 1.2, delay: conn.delay * 0.5, ease: "easeInOut" }}
                    style={{ filter: "blur(0.3px)" }}
                  />
                );
              })}
            </svg>

            {/* Floating cards */}
            {cards.map((card) => {
              const cx = window.innerWidth / 2 + card.x * 8;
              const cy = window.innerHeight / 2 + card.y * 8;
              return (
                <motion.div
                  key={card.id}
                  className="absolute"
                  style={{
                    left: cx,
                    top: cy,
                    width: "clamp(80px, 10vw, 130px)",
                    height: "clamp(50px, 6vw, 80px)",
                    transform: `translate(-50%, -50%) rotateX(${card.rotX}deg) rotateY(${card.rotY}deg) translateZ(${card.z}px)`,
                    transformStyle: "preserve-3d",
                  }}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{
                    opacity: pPhase * (0.5 + detRange(card.id * 73 + 1, 0, 0.5)),
                    scale: 0.6 + pPhase * 0.4,
                    y: [0, -3 + detRange(card.id * 79 + 3, 0, 6), 0],
                  }}
                  transition={{
                    duration: 3 + detRange(card.id * 83 + 5, 0, 2),
                    delay: detRange(card.id * 89 + 7, 0, 0.8),
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {/* Glass card */}
                  <div className="w-full h-full rounded-lg" style={{
                    background: `linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)`,
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    border: `1px solid ${card.color}22`,
                    boxShadow: `0 4px 24px rgba(0,0,0,0.2), 0 0 20px ${card.color}11, inset 0 1px 0 rgba(255,255,255,0.05)`,
                    overflow: "hidden",
                  }}>
                    {/* Color accent bar */}
                    <div className="h-[2px] w-full" style={{ background: `linear-gradient(90deg, ${card.color}, transparent)` }} />
                    <div className="p-1.5">
                      <div className="text-[6px] sm:text-[7px] font-mono tracking-wider" style={{ color: `${card.color}aa` }}>
                        {card.sub}
                      </div>
                      <div className="text-[8px] sm:text-[9px] font-medium leading-tight mt-0.5" style={{
                        color: "rgba(255,255,255,0.8)",
                        fontFamily: "Georgia, serif",
                      }}>
                        {card.label}
                      </div>
                      {/* Mini data bars */}
                      <div className="mt-1 flex gap-0.5">
                        {Array.from({ length: 4 }).map((_, bi) => (
                          <div key={bi} className="h-[2px] rounded-full" style={{
                            width: `${20 + detRange(card.id * 97 + bi * 11 + 9, 0, 60)}%`,
                            background: `${card.color}44`,
                          }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Particle trails */}
            {particles.map((p) => (
              <motion.div
                key={p.id}
                className="absolute rounded-full"
                style={{
                  left: `${50 + p.x}%`,
                  top: `${50 + p.y}%`,
                  width: p.size,
                  height: p.size,
                  background: p.id % 3 === 0 ? "rgba(74,239,255,0.5)" : p.id % 3 === 1 ? "rgba(255,184,74,0.5)" : "rgba(180,74,255,0.5)",
                  boxShadow: `0 0 ${p.size * 2}px rgba(255,255,255,0.1)`,
                }}
                animate={{
                  x: [0, detRange(p.id * 101 + 11, -15, 15), 0],
                  y: [0, detRange(p.id * 103 + 13, -15, 15), 0],
                  opacity: [0, pPhase * 0.6, 0],
                }}
                transition={{
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}

            {/* Pattern emerges text */}
            <motion.div
              className="absolute left-0 right-0 text-center"
              style={{ bottom: "18%" }}
              animate={{ opacity: Math.max(0, pPhase - 0.3) * 1.5 }}
            >
              <motion.div
                className="inline-block px-6 py-2.5 rounded-full"
                style={{
                  background: "rgba(10,8,6,0.5)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid rgba(74,239,255,0.06)",
                  boxShadow: "0 4px 30px rgba(0,0,0,0.15)",
                }}
                animate={{ scale: 1 + (1 - pPhase) * 0.04 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              >
                <p className="text-[11px] sm:text-xs tracking-[0.18em] uppercase" style={{
                  color: "rgba(74,239,255,0.5)",
                  fontFamily: "monospace",
                  lineHeight: 1.8,
                }}>
                  Pattern Recognition Active
                </p>
              </motion.div>
              <motion.p
                className="text-xs sm:text-sm mt-4 mx-auto px-8"
                style={{
                  color: "rgba(255,255,255,0.2)",
                  fontFamily: "Georgia, serif",
                  fontStyle: "italic",
                  maxWidth: 360,
                  lineHeight: 1.7,
                }}
                animate={{ y: [0, -1, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                Connections emerge. Clusters form. Intelligence surfaces.
              </motion.p>
            </motion.div>
          </motion.div>

          {/* ============ CONCLUSION: INTELLIGENCE SUMMARY ============ */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ opacity: cPhase }}
            style={{ pointerEvents: cPhase > 0.5 ? "auto" : "none" }}
          >
            {/* Dark overlay */}
            <div className="absolute inset-0" style={{
              background: `linear-gradient(180deg, rgba(10,8,6,${cPhase * 0.75}) 0%, rgba(10,8,6,${cPhase * 0.85}) 50%, rgba(10,8,6,${cPhase * 0.95}) 100%)`,
            }} />

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-6 w-full" style={{ maxHeight: "90vh", overflowY: "auto" }}>
              {/* Title */}
              <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: cPhase, y: cPhase > 0 ? 0 : 20 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <motion.p
                  className="text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-3"
                  style={{ color: "rgba(74,239,255,0.4)", fontFamily: "monospace" }}
                  animate={{ opacity: cPhase * 0.8 }}
                >
                  AI Pattern Analysis Complete
                </motion.p>
                <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-[1.15]"
                  style={{
                    background: "linear-gradient(135deg, #4aefff 0%, #ffb84a 50%, #ff7a45 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}>
                  Intelligence Summary
                </h2>
                <div style={{
                  width: 60, height: 2,
                  background: "linear-gradient(90deg, transparent, rgba(74,239,255,0.2), transparent)",
                  margin: "16px auto 0",
                }} />
              </motion.div>

              {/* Key Insights Cards */}
              <motion.div
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: cPhase }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {insights.map((ins, i) => (
                  <motion.div
                    key={i}
                    className="rounded-xl p-4 text-left"
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)`,
                      border: `1px solid ${ins.color}15`,
                      backdropFilter: "blur(12px)",
                      WebkitBackdropFilter: "blur(12px)",
                      boxShadow: `0 4px 24px rgba(0,0,0,0.15), 0 0 20px ${ins.color}08`,
                    }}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: cPhase, y: cPhase > 0 ? 0 : 15 }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span style={{ fontSize: 14, color: ins.color }}>{ins.icon}</span>
                      <span className="text-[9px] sm:text-[10px] font-mono tracking-[0.12em] uppercase" style={{ color: `${ins.color}aa` }}>
                        {ins.label}
                      </span>
                    </div>
                    <p className="text-[11px] sm:text-xs leading-relaxed" style={{
                      color: "rgba(255,255,255,0.65)",
                      fontFamily: "Georgia, serif",
                      lineHeight: 1.6,
                    }}>
                      {ins.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              {/* District Risk Scores */}
              <motion.div
                className="mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: cPhase }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <p className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase mb-3 text-center" style={{
                  color: "rgba(255,255,255,0.2)",
                  fontFamily: "monospace",
                }}>
                  District Risk Scores
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {districtScores.map((d, i) => (
                    <motion.div
                      key={d.name}
                      className="rounded-xl px-4 py-3 text-center"
                      style={{
                        minWidth: 100,
                        background: `linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)`,
                        border: `1px solid ${d.color}20`,
                        backdropFilter: "blur(8px)",
                        WebkitBackdropFilter: "blur(8px)",
                      }}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: cPhase, scale: cPhase > 0 ? 1 : 0.9 }}
                      transition={{ duration: 0.4, delay: 0.7 + i * 0.1 }}
                    >
                      <p className="text-[9px] font-mono truncate" style={{ color: "rgba(255,255,255,0.4)", maxWidth: 100 }}>
                        {d.name}
                      </p>
                      <p className="text-sm sm:text-base font-bold mt-1" style={{ color: d.color }}>
                        {d.score}
                      </p>
                      <div className="mt-1 h-[2px] rounded-full" style={{
                        width: `${d.score}%`,
                        background: d.color,
                        opacity: 0.4,
                        margin: "0 auto",
                      }} />
                      <p className="text-[8px] font-mono mt-1" style={{ color: `${d.color}aa`, letterSpacing: "0.08em" }}>
                        {d.risk}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Anomaly Alerts */}
              <motion.div
                className="mb-8 flex flex-col gap-2 max-w-lg mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: cPhase }}
                transition={{ duration: 0.6, delay: 1.0 }}
              >
                <p className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase mb-1 text-center" style={{
                  color: "rgba(255,255,255,0.2)",
                  fontFamily: "monospace",
                }}>
                  Anomaly Alerts
                </p>
                {anomalies.map((a, i) => (
                  <motion.div
                    key={i}
                    className="rounded-xl px-4 py-3 flex items-start gap-3"
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.01) 100%)`,
                      border: `1px solid ${a.severity === "high" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)"}`,
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                    }}
                    animate={{
                      opacity: cPhase,
                      x: [0, i === 0 ? -2 : 2, 0],
                    }}
                    transition={{
                      opacity: { duration: 0.5, delay: 1.1 + i * 0.15 },
                      x: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 },
                    }}
                  >
                    <motion.span
                      className="text-xs flex-shrink-0 mt-0.5"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.8 }}
                    >
                      {a.severity === "high" ? "🔴" : "🟡"}
                    </motion.span>
                    <div>
                      <p className="text-[11px] sm:text-xs font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>
                        {a.title}
                      </p>
                      <p className="text-[9px] sm:text-[10px] mt-0.5" style={{ color: "rgba(255,255,255,0.3)", fontFamily: "Georgia, serif", lineHeight: 1.5 }}>
                        {a.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* From Reactive → To Predictive */}
              <motion.div
                className="mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: cPhase }}
                transition={{ duration: 0.6, delay: 1.3 }}
              >
                <div className="relative rounded-xl overflow-hidden" style={{
                  border: "1px solid rgba(255,255,255,0.04)",
                  background: "linear-gradient(135deg, rgba(255,255,255,0.02), rgba(255,255,255,0.005))",
                  backdropFilter: "blur(8px)",
                }}>
                  {/* Header */}
                  <div className="grid grid-cols-2 gap-0 border-b border-[rgba(255,255,255,0.04)]">
                    <div className="px-4 py-3 text-center">
                      <p className="text-[9px] font-mono tracking-[0.12em] uppercase" style={{ color: "rgba(239,68,68,0.5)" }}>
                        From Reactive
                      </p>
                    </div>
                    <div className="px-4 py-3 text-center" style={{
                      background: "linear-gradient(180deg, rgba(74,239,255,0.03), transparent)",
                    }}>
                      <p className="text-[9px] font-mono tracking-[0.12em] uppercase" style={{ color: "rgba(74,239,255,0.5)" }}>
                        To Predictive
                      </p>
                    </div>
                  </div>
                  {/* Rows */}
                  {[
                    { from: "Siloed Data", to: "Connected Intelligence", color: "#4aefff" },
                    { from: "Manual Reports", to: "AI-Powered Analytics", color: "#ffb84a" },
                    { from: "Reactive Response", to: "Proactive Prevention", color: "#22c55e" },
                  ].map((row, i) => (
                    <div key={i} className="grid grid-cols-2 gap-0" style={{
                      borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.02)" : "none",
                    }}>
                      <div className="px-4 py-2.5 text-[11px] sm:text-xs" style={{
                        color: "rgba(255,255,255,0.25)",
                        fontFamily: "Georgia, serif",
                        fontStyle: "italic",
                      }}>
                        {row.from}
                      </div>
                      <div className="px-4 py-2.5 text-[11px] sm:text-xs font-medium flex items-center gap-2" style={{
                        color: `${row.color}cc`,
                        fontFamily: "monospace",
                        background: "linear-gradient(90deg, rgba(255,255,255,0.01), transparent)",
                      }}>
                        <span style={{ color: row.color, fontSize: 10 }}>→</span>
                        {row.to}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Before vs After */}
              <motion.div
                className="mb-8 max-w-2xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: cPhase }}
                transition={{ duration: 0.6, delay: 1.4 }}
              >
                <p className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase mb-3 text-center" style={{
                  color: "rgba(255,255,255,0.15)",
                  fontFamily: "monospace",
                }}>
                  The Impact
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {/* Before */}
                  <div className="rounded-xl p-4 text-left" style={{
                    background: "linear-gradient(135deg, rgba(239,68,68,0.04), rgba(239,68,68,0.01))",
                    border: "1px solid rgba(239,68,68,0.08)",
                    backdropFilter: "blur(8px)",
                  }}>
                    <p className="text-[9px] font-mono tracking-[0.12em] uppercase mb-3" style={{ color: "rgba(239,68,68,0.4)" }}>
                      Before
                    </p>
                    <div className="flex flex-col gap-2">
                      {[
                        "Weeks of manual cross-referencing",
                        "Siloed district databases",
                        "Reactive case-by-case response",
                        "Patterns discovered too late",
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2" style={{ opacity: 0.6 }}>
                          <span style={{ color: "rgba(239,68,68,0.3)", fontSize: 9 }}>✕</span>
                          <span className="text-[10px] sm:text-[11px]" style={{ color: "rgba(255,255,255,0.3)", lineHeight: 1.4 }}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* After */}
                  <div className="rounded-xl p-4 text-left" style={{
                    background: "linear-gradient(135deg, rgba(74,239,255,0.04), rgba(74,239,255,0.01))",
                    border: "1px solid rgba(74,239,255,0.08)",
                    backdropFilter: "blur(8px)",
                  }}>
                    <p className="text-[9px] font-mono tracking-[0.12em] uppercase mb-3" style={{ color: "rgba(74,239,255,0.4)" }}>
                      After
                    </p>
                    <div className="flex flex-col gap-2">
                      {[
                        "Real-time AI pattern analysis",
                        "Connected intelligence across districts",
                        "Proactive prevention & alerts",
                        "Anomaly detection in hours, not weeks",
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <span style={{ color: "rgba(74,239,255,0.3)", fontSize: 9 }}>✓</span>
                          <span className="text-[10px] sm:text-[11px]" style={{ color: "rgba(255,255,255,0.5)", lineHeight: 1.4 }}>
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* CTA */}
              <motion.div
                className="text-center pb-8"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: cPhase, y: cPhase > 0 ? 0 : 10 }}
                transition={{ duration: 0.6, delay: 1.6 }}
              >
                <motion.button
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300"
                  style={{
                    background: "linear-gradient(135deg, rgba(74,239,255,0.08), rgba(255,184,74,0.08))",
                    border: "1px solid rgba(74,239,255,0.12)",
                    color: "rgba(255,255,255,0.7)",
                    fontFamily: "monospace",
                    letterSpacing: "0.04em",
                    cursor: "pointer",
                  }}
                  whileHover={{ scale: 1.03, background: "linear-gradient(135deg, rgba(74,239,255,0.15), rgba(255,184,74,0.15))" }}
                >
                  View Full Intelligence Report
                  <span style={{ color: "rgba(74,239,255,0.5)", fontSize: 16 }}>→</span>
                </motion.button>
                <p className="text-[8px] mt-3" style={{ color: "rgba(255,255,255,0.1)", fontFamily: "monospace", letterSpacing: "0.08em" }}>
                  AI-Powered Crime Pattern Recognition · Karnataka State Police
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* ============ NARRATIVE OVERLAY (phase-guided text, right side) ============ */}
          <motion.div
            className="fixed z-40 pointer-events-none"
            style={{ right: "5%", top: "50%", transform: "translateY(-50%)", maxWidth: 320 }}
            animate={{
              opacity: Math.min(0.9, (tPhase + zPhase + fPhase + pPhase) * 0.8),
            }}
          >
            <motion.div
              className="rounded-lg text-left px-5 py-3.5"
              style={{
                color: "rgba(255,255,255,0.55)",
                fontFamily: "Georgia, serif",
                fontStyle: "italic",
                textShadow: "0 2px 16px rgba(0,0,0,0.8)",
                fontSize: "clamp(11px, 1.3vw, 15px)",
                lineHeight: 1.7,
                background: "rgba(15,23,42,0.75)",
                backdropFilter: "blur(10px)",
                WebkitBackdropFilter: "blur(10px)",
                border: "1px solid rgba(74,239,255,0.08)",
                borderLeft: "3px solid rgba(74,239,255,0.25)",
                boxShadow: "0 4px 32px rgba(0,0,0,0.4), 0 0 20px rgba(74,239,255,0.03)",
              }}
              key={
                tPhase > 0.5 ? "table" :
                zPhase > 0.5 ? "zoom" :
                fPhase > 0.5 ? "float" :
                pPhase > 0.5 && cPhase < 0.5 ? "pattern" :
                "conclusion"
              }
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {tPhase > 0.5 && zPhase < 0.3 ? "The investigation desk — where every case begins its journey." :
               zPhase > 0.3 && fPhase < 0.3 ? "Some files demand a closer look. Behind every label lies a story." :
               fPhase > 0.3 && pPhase < 0.3 ? "Documents scatter like thoughts, searching for a hidden connection." :
               pPhase > 0.3 && cPhase < 0.5 ? "Patterns don't reveal themselves. They have to be found." :
               "Intelligence surfaces. The full picture finally comes into view."}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

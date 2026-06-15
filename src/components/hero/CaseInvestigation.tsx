"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

function det(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}
function detRange(seed: number, min: number, max: number): number {
  return min + det(seed) * (max - min);
}

interface DocCard {
  id: string;
  label: string;
  color: string;
  icon: string;
}

const DOCUMENTS: DocCard[] = [
  { id: "fir", label: "FIR Report", color: "#60a5fa", icon: "⟐" },
  { id: "cctv", label: "CCTV Footage", color: "#22c55e", icon: "⟐" },
  { id: "witness", label: "Witness Statement", color: "#eab308", icon: "⟐" },
  { id: "calls", label: "Call Logs", color: "#a855f7", icon: "⟐" },
  { id: "evidence", label: "Evidence Files", color: "#ff7a45", icon: "⟐" },
];

const RELATED: DocCard[] = [
  { id: "r1", label: "Forensic Report", color: "#f97316", icon: "⟐" },
  { id: "r2", label: "Suspect Profile", color: "#ef4444", icon: "⟐" },
  { id: "r3", label: "Digital Footprint", color: "#06b6d4", icon: "⟐" },
  { id: "r4", label: "GPS Tracking Log", color: "#22c55e", icon: "⟐" },
  { id: "r5", label: "Communication Records", color: "#eab308", icon: "⟐" },
];

const NEW_FOLDERS: string[] = [
  "Case #INC-003 · Cyber Fraud",
  "Case #INC-004 · Burglary",
  "Case #INC-005 · Financial Scam",
  "Case #INC-007 · Phone Theft",
  "Case #INC-009 · Cyber Fraud",
];

const panelBase: React.CSSProperties = {
  background: "rgba(10,10,15,0.6)",
  backdropFilter: "blur(24px) saturate(1.6)",
  WebkitBackdropFilter: "blur(24px) saturate(1.6)",
  border: "1px solid rgba(255,255,255,0.06)",
  borderRadius: 12,
};

export default function CaseInvestigation({ phase = 0 }: { phase?: number }) {
  const p = Math.max(0, Math.min(1, phase));

  // sub-phase breakdown
  const descendP = Math.max(0, Math.min(1, (p - 0.00) / 0.12));
  const folderOpenP = Math.max(0, Math.min(1, (p - 0.12) / 0.16));
  const docsRevealP = Math.max(0, Math.min(1, (p - 0.28) / 0.12));
  const zoomInP = Math.max(0, Math.min(1, (p - 0.40) / 0.12));
  const branchP = Math.max(0, Math.min(1, (p - 0.52) / 0.16));
  const expandP = Math.max(0, Math.min(1, (p - 0.68) / 0.14));
  const headlineP = Math.max(0, Math.min(1, (p - 0.82) / 0.13));
  const finalP = Math.max(0, Math.min(1, (p - 0.95) / 0.05));

  if (p <= 0) return null;

  const darkOpacity = 0.3 + folderOpenP * 0.7;
  const camScale = 1 + descendP * 0.08;

  const docDelays = useMemo(() => DOCUMENTS.map((_, i) => Math.max(0, Math.min(1, (docsRevealP - 0.05 * i) / 0.5))), [docsRevealP]);
  const relateDelays = useMemo(() => RELATED.map((_, i) => Math.max(0, Math.min(1, (branchP - 0.04 * i) / 0.5))), [branchP]);
  const folderDelays = useMemo(() => NEW_FOLDERS.map((_, i) => Math.max(0, Math.min(1, (expandP - 0.06 * i) / 0.5))), [expandP]);

  return (
    <div className="fixed inset-0" style={{ zIndex: 44, pointerEvents: "none" }}>
      {/* Dark backdrop */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(5,5,12,0.85)",
          opacity: darkOpacity,
          transition: "opacity 0.6s ease",
        }}
      />

      {/* Subtle blur layer */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: `blur(${folderOpenP * 8}px)`,
          WebkitBackdropFilter: `blur(${folderOpenP * 8}px)`,
          transition: "backdrop-filter 0.5s ease",
        }}
      />

      {/* Camera zoom container */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          transform: `scale(${camScale})`,
          transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* 3D Folder */}
        <div
          className="relative"
          style={{
            perspective: 1200,
            transform: `translateY(${(1 - folderOpenP) * 60}px)`,
            transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          <div
            className="relative"
            style={{
              transform: `rotateX(${(1 - folderOpenP) * 20}deg) rotateY(${(1 - folderOpenP) * -10}deg)`,
              transformStyle: "preserve-3d",
              transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
            }}
          >
            {/* Folder cover */}
            <div
              className="absolute"
              style={{
                ...panelBase,
                width: 340,
                height: folderOpenP > 0.5 ? 120 : 260,
                left: -170,
                top: folderOpenP > 0.5 ? -60 : -130,
                background: "linear-gradient(135deg, rgba(96,165,250,0.15), rgba(255,215,0,0.08))",
                border: "1px solid rgba(96,165,250,0.2)",
                transform: folderOpenP > 0.5 ? "rotateX(-180deg)" : "rotateX(0deg)",
                transformOrigin: "bottom center",
                transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1), height 0.6s ease, top 0.6s ease",
                borderRadius: 12,
                boxShadow: folderOpenP > 0.5
                  ? "0 20px 60px rgba(0,0,0,0.4), 0 0 30px rgba(96,165,250,0.1)"
                  : "0 10px 40px rgba(0,0,0,0.3), 0 0 20px rgba(96,165,250,0.05)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <div
                style={{
                  fontSize: 32,
                  color: "rgba(96,165,250,0.6)",
                  transform: folderOpenP > 0.5 ? "rotateX(180deg)" : "none",
                }}
              >
                ⟐
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "monospace",
                  letterSpacing: "0.15em",
                  transform: folderOpenP > 0.5 ? "rotateX(180deg)" : "none",
                }}
              >
                CASE FILE #INC-001
              </div>
            </div>

            {/* Folder base */}
            <div
              className="absolute"
              style={{
                ...panelBase,
                width: 320,
                height: zoomInP > 0.5 ? 380 : 260,
                left: -160,
                top: -130,
                background: "linear-gradient(135deg, rgba(10,10,15,0.7), rgba(20,20,30,0.5))",
                border: "1px solid rgba(96,165,250,0.15)",
                borderRadius: 12,
                transition: "height 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.6s ease",
                boxShadow: `0 ${20 + zoomInP * 20}px ${60 + zoomInP * 40}px rgba(0,0,0,0.5), 0 0 ${20 + zoomInP * 20}px rgba(96,165,250,${0.05 + zoomInP * 0.1})`,
                display: "flex",
                flexDirection: "column",
                padding: "20px 24px",
                overflow: "hidden",
              }}
            >
              {/* Case header */}
              <div style={{ opacity: folderOpenP, transition: "opacity 0.3s ease" }}>
                <div className="flex items-center gap-2 mb-1">
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#60a5fa", boxShadow: "0 0 8px rgba(96,165,250,0.6)" }} />
                  <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)", fontFamily: "monospace", letterSpacing: "0.12em" }}>
                    ACTIVE INVESTIGATION
                  </span>
                </div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 600, marginBottom: 2 }}>
                  Phone Theft — MG Road, Bengaluru
                </div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", fontFamily: "monospace", marginBottom: 14 }}>
                  Filed: 15 Jan 2026 · Case #INC-001
                </div>
              </div>

              {/* Documents */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
                {DOCUMENTS.map((doc, i) => (
                  <div
                    key={doc.id}
                    style={{
                      ...panelBase,
                      padding: "7px 10px",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      opacity: docDelays[i],
                      transform: `translateX(${(1 - docDelays[i]) * 20}px)`,
                      transition: "opacity 0.4s ease, transform 0.4s cubic-bezier(0.16,1,0.3,1)",
                      background: `rgba(10,10,15,0.4)`,
                    }}
                  >
                    <span style={{ color: doc.color, fontSize: 10, opacity: 0.6 }}>{doc.icon}</span>
                    <span style={{ fontSize: 10.5, color: "rgba(255,255,255,0.55)", fontFamily: "monospace" }}>{doc.label}</span>
                    <span style={{ marginLeft: "auto", fontSize: 8, color: "rgba(255,255,255,0.15)", fontFamily: "monospace" }}>⟡</span>
                  </div>
                ))}
              </div>

              {/* View Next Record */}
              <div
                style={{
                  marginTop: 10,
                  opacity: zoomInP,
                  transition: "opacity 0.5s ease",
                  textAlign: "center",
                }}
              >
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "5px 14px",
                  borderRadius: 20,
                  background: "rgba(96,165,250,0.1)",
                  border: "1px solid rgba(96,165,250,0.15)",
                }}>
                  <span style={{ fontSize: 10, color: "rgba(96,165,250,0.7)", fontFamily: "monospace", letterSpacing: "0.05em" }}>
                    View Next Record →
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Branching records */}
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}>
          {RELATED.map((doc, i) => {
            const angle = (i / RELATED.length) * Math.PI * 2 - Math.PI / 2;
            const radius = 220 + (1 - relateDelays[i]) * 40;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            return (
              <div
                key={doc.id}
                style={{
                  position: "absolute",
                  left: x,
                  top: y,
                  opacity: relateDelays[i],
                  transform: `translate(-50%, -50%) scale(${0.5 + relateDelays[i] * 0.5})`,
                  transition: "opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)",
                  ...panelBase,
                  padding: "8px 14px",
                  width: 160,
                  background: `rgba(10,10,15,0.5)`,
                  border: `1px solid ${doc.color}22`,
                }}
              >
                <div className="flex items-center gap-2">
                  <span style={{ width: 4, height: 4, borderRadius: "50%", background: doc.color, boxShadow: `0 0 6px ${doc.color}88` }} />
                  <span style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", fontFamily: "monospace" }}>{doc.label}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Expanding folders */}
        {NEW_FOLDERS.map((name, i) => {
          const idx = i + 1;
          const angle = (idx / (NEW_FOLDERS.length + 1)) * Math.PI * 2 + Math.PI / 6;
          const radius = 300 + (1 - folderDelays[i]) * 60;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          return (
            <div
              key={name}
              style={{
                position: "absolute",
                left: x,
                top: y,
                opacity: folderDelays[i],
                transform: `translate(-50%, -50%) scale(${0.4 + folderDelays[i] * 0.6}) rotateX(${(1 - folderDelays[i]) * 15}deg)`,
                transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1)",
                ...panelBase,
                padding: "12px 16px",
                width: 180,
                background: "linear-gradient(135deg, rgba(10,10,15,0.6), rgba(20,20,30,0.4))",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#ffd700", boxShadow: "0 0 6px rgba(255,215,0,0.6)" }} />
                <span style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", fontFamily: "monospace", letterSpacing: "0.1em" }}>CASE FILE</span>
              </div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.55)", fontFamily: "monospace", lineHeight: 1.4 }}>{name}</div>
            </div>
          );
        })}
      </div>

      {/* Headlines */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ pointerEvents: "none", zIndex: 2 }}
      >
        <div className="text-center px-8" style={{ marginTop: -200 }}>
          <div
            style={{
              opacity: Math.max(0, Math.min(1, (headlineP - 0.1) / 0.3)),
              transform: `translateY(${(1 - Math.max(0, Math.min(1, (headlineP - 0.1) / 0.3))) * 20}px)`,
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
          >
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-[1.2] tracking-tight"
              style={{
                color: "#ffffff",
                textShadow: "0 0 30px rgba(96,165,250,0.3)",
              }}
            >
              <span style={{
                background: "linear-gradient(135deg, #60a5fa 0%, #ffd700 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                "Every incident leaves a trail."
              </span>
            </h2>
          </div>
          <div
            style={{
              opacity: Math.max(0, Math.min(1, (headlineP - 0.45) / 0.3)),
              transform: `translateY(${(1 - Math.max(0, Math.min(1, (headlineP - 0.45) / 0.3))) * 20}px)`,
              transition: "opacity 0.6s ease, transform 0.6s ease",
              marginTop: 16,
            }}
          >
            <h2
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold leading-[1.2] tracking-tight"
              style={{
                color: "#ffffff",
                textShadow: "0 0 20px rgba(255,215,0,0.2)",
              }}
            >
              <span style={{
                background: "linear-gradient(135deg, #ffd700 0%, #ff7a45 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                "One case becomes many."
              </span>
            </h2>
          </div>
          <div
            style={{
              opacity: Math.max(0, Math.min(1, (headlineP - 0.7) / 0.25)),
              transform: `translateY(${(1 - Math.max(0, Math.min(1, (headlineP - 0.7) / 0.25))) * 20}px)`,
              transition: "opacity 0.6s ease, transform 0.6s ease",
              marginTop: 16,
            }}
          >
            <h2
              className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold leading-[1.2] tracking-tight"
              style={{
                color: "rgba(255,255,255,0.5)",
                textShadow: "0 0 15px rgba(96,165,250,0.15)",
              }}
            >
              <span style={{
                background: "linear-gradient(135deg, rgba(96,165,250,0.7), rgba(255,255,255,0.4))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                "The information exists."
              </span>
            </h2>
          </div>
        </div>
      </div>

      {/* Narrative overlay — right side */}
      <motion.div
        className="fixed z-20 pointer-events-none"
        style={{ right: "5%", top: "50%", transform: "translateY(-50%)", maxWidth: 320 }}
        animate={{ opacity: Math.min(0.9, p * 0.9) }}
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
            border: "1px solid rgba(96,165,250,0.08)",
            borderLeft: "3px solid rgba(96,165,250,0.25)",
            boxShadow: "0 4px 32px rgba(0,0,0,0.4), 0 0 20px rgba(96,165,250,0.03)",
          }}
          key={
            descendP > 0.5 ? "descend" :
            folderOpenP > 0.5 ? "folder" :
            docsRevealP > 0.5 ? "docs" :
            zoomInP > 0.5 ? "zoom" :
            branchP > 0.5 ? "branch" :
            "expand"
          }
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: Math.min(1, p), y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {descendP > 0.5 && folderOpenP < 0.5 ? "The investigation begins with a single case file — one incident, one lead." :
           folderOpenP > 0.5 && docsRevealP < 0.5 ? "Open the folder. Read the details. Every case tells a story." :
           docsRevealP > 0.5 && zoomInP < 0.5 ? "Evidence accumulates — each document is another piece of the puzzle." :
           zoomInP > 0.5 && branchP < 0.5 ? "Look closer. The details matter more than they first appear." :
           branchP > 0.5 && expandP < 0.5 ? "One case leads to another. Connections begin to surface across cases." :
           expandP > 0.5 && headlineP < 0.5 ? "The web expands. Every file is a node in a much larger network." :
           "Every incident leaves a trail. Follow the trail — it reveals the pattern."}
        </motion.div>
      </motion.div>

      {/* Ambient particles */}
      {Array.from({ length: 20 }).map((_, i) => {
        const particleP = Math.max(0, Math.min(1, (p - 0.3) / 0.6));
        return (
          <div
            key={i}
            className="absolute"
            style={{
              left: `${10 + (i * 17) % 80}%`,
              top: `${10 + (i * 13) % 80}%`,
              width: 2,
              height: 2,
              borderRadius: "50%",
              background: "rgba(96,165,250,0.4)",
              boxShadow: "0 0 6px rgba(96,165,250,0.6)",
              opacity: particleP * detRange(i * 73 + 17, 0, 0.5),
              animation: `cinema-float-${i % 3} ${2 + (i % 3) * 1.5}s ease-in-out infinite`,
              transition: "opacity 0.5s ease",
            }}
          />
        );
      })}

      <style>{`
        @keyframes cinema-float-0 { 0%,100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-20px) translateX(5px); } }
        @keyframes cinema-float-1 { 0%,100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(15px) translateX(-8px); } }
        @keyframes cinema-float-2 { 0%,100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-12px) translateX(10px); } }
      `}</style>
    </div>
  );
}

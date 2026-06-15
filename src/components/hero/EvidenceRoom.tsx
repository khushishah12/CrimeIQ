"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const FOLDER_COLORS = [
  "#c4955a", "#b8844a", "#d4a56a", "#c49050", "#b87a40",
  "#d0a060", "#c08848", "#b48050", "#cc9858", "#c49454",
];

const STICKY_COLORS = ["#ffd700", "#ff6b6b", "#4fc3f7", "#81c784", "#ff8a65"];

function det(seed: number): number {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}
function detRange(seed: number, min: number, max: number): number {
  return min + det(seed) * (max - min);
}

function randomFolders(n: number) {
  const folders: { x: number; y: number; rot: number; color: string; scale: number; open: boolean; stamp: boolean }[] = [];
  for (let i = 0; i < n; i++) {
    folders.push({
      x: detRange(i * 7 + 13, -40, 40),
      y: detRange(i * 11 + 17, -40, 40),
      rot: detRange(i * 13 + 19, -8, 8),
      color: FOLDER_COLORS[i % FOLDER_COLORS.length],
      scale: detRange(i * 17 + 23, 0.6, 1.1),
      open: detRange(i * 19 + 29, 0, 1) > 0.6,
      stamp: detRange(i * 23 + 31, 0, 1) > 0.55,
    });
  }
  return folders;
}

const FOLDERS = randomFolders(180);

export default function EvidenceRoom({ onClose }: { onClose?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollP, setScrollP] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const maxScroll = el.scrollHeight - el.clientHeight;
      setScrollP(maxScroll > 0 ? Math.min(1, el.scrollTop / maxScroll) : 0);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-trigger InvestigationScene when user reaches the bottom
  useEffect(() => {
    if (scrollP > 0.92) {
      const timer = setTimeout(() => onClose?.(), 1500);
      return () => clearTimeout(timer);
    }
  }, [scrollP, onClose]);

  const textReveal = 1; // always visible immediately
  const textFade = Math.max(0, Math.min(1, 1 - (scrollP - 0.15) / 0.15));
  const tableReveal = Math.max(0, Math.min(1, (scrollP - 0.25) / 0.35));
  const tableFull = Math.max(0, Math.min(1, (scrollP - 0.6) / 0.3));

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 overflow-y-auto"
      style={{ zIndex: 50, pointerEvents: "auto", scrollBehavior: "smooth" }}
    >
      {/* Fixed background */}
      <div className="fixed inset-0" style={{ zIndex: -1, background: "#0a0806" }} />
      <div className="fixed inset-0" style={{ zIndex: -1, background: "radial-gradient(ellipse 120% 80% at 50% 60%, rgba(25,18,12,0.95) 0%, #0a0806 100%)" }} />
      <div className="fixed inset-0" style={{ zIndex: -1, background: "radial-gradient(ellipse 600px 400px at 70% 40%, rgba(255,180,80,0.025) 0%, transparent 60%), radial-gradient(ellipse 400px 300px at 30% 50%, rgba(255,200,100,0.015) 0%, transparent 50%)" }} />

      {/* Lens light cone — fixed */}
      <div className="fixed pointer-events-none" style={{
        left: "30%", right: "30%", top: 0, bottom: "50%",
        background: "radial-gradient(ellipse at 50% 0%, rgba(255,200,100,0.03) 0%, transparent 70%)",
        zIndex: 0,
      }} />

      {/* Close button */}
      <button
        onClick={() => onClose?.()}
        className="fixed top-6 right-6 z-60 flex items-center justify-center rounded-full transition-all duration-300 hover:scale-110 hover:bg-white/10"
        style={{
          width: 40, height: 40,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(14px)",
          color: "rgba(255,255,255,0.35)",
          fontSize: 16,
          cursor: "pointer",
        }}
      >
        ✕
      </button>

      {/* Scroll indicator */}
      <div className="fixed" style={{
        bottom: 24, left: "50%", transform: "translateX(-50%)",
        zIndex: 10, opacity: Math.max(0, 1 - scrollP * 3),
        transition: "opacity 0.3s ease",
        display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
      }}>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.08)", fontFamily: "monospace", letterSpacing: "0.15em", textTransform: "uppercase" }}>
          Scroll to explore
        </span>
        <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.06)" }} />
      </div>

      {/* ====== TEXT SECTION ====== */}
      <div className="flex items-center justify-center" style={{
        minHeight: "100vh",
        width: "100%",
        position: "relative",
        zIndex: 5,
      }}>
        <div className="text-center px-6" style={{
          opacity: textReveal * textFade,
          transform: `translateY(${(1 - textReveal) * 40}px)`,
          transition: "transform 0.1s linear",
        }}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight"
            style={{
              background: "linear-gradient(135deg, #ffd700 0%, #ff7a45 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              textShadow: "0 0 60px rgba(255,215,0,0.15)",
            }}>
            One case becomes many.
          </h2>
          <p style={{
            marginTop: 12,
            fontSize: 12,
            color: "rgba(255,255,255,0.12)",
            fontFamily: "monospace",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            opacity: textReveal,
          }}>
            Thousands of case files · Each one a story
          </p>
        </div>
      </div>

      {/* ====== EVIDENCE TABLE SECTION ====== */}
      <div style={{
        position: "relative",
        zIndex: 2,
        minHeight: "140vh",
        width: "100%",
        opacity: tableReveal,
        transition: "opacity 0.3s ease",
      }}>
        {/* Explanation text — appears above the table */}
        <div style={{
          padding: "0 10% 40px",
          textAlign: "center",
          opacity: Math.max(0, Math.min(1, (tableReveal - 0.1) / 0.4)),
          transform: `translateY(${(1 - Math.max(0, Math.min(1, (tableReveal - 0.1) / 0.4))) * 20}px)`,
          transition: "transform 0.1s linear",
        }}>
          <p style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.6)",
            fontFamily: "monospace",
            lineHeight: 1.8,
            letterSpacing: "0.04em",
            maxWidth: 640,
            margin: "0 auto 8px",
          }}>
            Across Karnataka's 30 districts, over 2,000 criminal cases are filed every single day —
            generating a flood of FIRs, witness statements, forensic reports, CCTV footage, and digital evidence.
          </p>
          <p style={{
            fontSize: 13,
            color: "rgba(255,255,255,0.35)",
            fontFamily: "monospace",
            lineHeight: 1.7,
            letterSpacing: "0.04em",
            maxWidth: 560,
            margin: "0 auto",
          }}>
            Each folder on this table represents a real investigation.
            Finding connections between them manually is like searching for a single thread in a sea of paper.
          </p>
        </div>

        {/* Table surface */}
        <div className="sticky" style={{
          position: "sticky",
          top: "5%",
          left: "3%", right: "3%",
          height: "70vh",
          background: `
            linear-gradient(180deg, rgba(45,32,20,0.7) 0%, rgba(25,16,10,0.85) 50%, rgba(15,10,6,0.9) 100%),
            repeating-linear-gradient(87deg, transparent, transparent 6px, rgba(70,50,30,0.06) 6px, rgba(70,50,30,0.06) 7px),
            repeating-linear-gradient(177deg, transparent, transparent 30px, rgba(60,40,25,0.04) 30px, rgba(60,40,25,0.04) 31px)
          `,
          borderRadius: 10,
          boxShadow: "inset 0 2px 40px rgba(0,0,0,0.6), 0 6px 80px rgba(0,0,0,0.5), 0 0 60px rgba(180,140,80,0.03)",
          transform: `perspective(1200px) rotateX(${2 + (1 - tableFull) * 5}deg)`,
          transformOrigin: "bottom center",
          transition: "transform 0.1s linear",
        }}>
          {/* Table front edge — thick realistic rim */}
          <div className="absolute" style={{
            left: 0, right: 0, bottom: -8, height: 12,
            background: "linear-gradient(180deg, rgba(30,20,12,0.8), rgba(15,10,6,0.9))",
            borderRadius: "0 0 6px 6px",
            borderBottom: "1px solid rgba(60,40,25,0.15)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }} />
          {/* Table top edge highlight */}
          <div className="absolute" style={{
            left: 0, right: 0, top: 0, height: 2,
            background: "linear-gradient(90deg, transparent 5%, rgba(255,200,100,0.08) 30%, rgba(255,200,100,0.04) 70%, transparent 95%)",
          }} />

          {/* Overhead light cone on table surface */}
          <div className="absolute" style={{
            left: "20%", right: "20%", top: 0, bottom: "30%",
            background: "radial-gradient(ellipse at 50% 0%, rgba(255,200,120,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Folder stacks — with depth sorting */}
          <div className="absolute inset-0 overflow-hidden" style={{ perspective: 1400 }}>
            {FOLDERS.map((f, i) => {
              const stackGroup = Math.floor(i / 12) % 3;
              const zOffset = (i % 12) * 0.5 - 3;
              const shadowDepth = 3 + (i % 6) * 2;
              return (
                <div key={i} style={{
                  position: "absolute",
                  left: `${28 + f.x * 0.75}%`,
                  top: `${30 + f.y * 0.75}%`,
                  width: 110 + (i % 5) * 8,
                  height: f.open ? 95 + (i % 3) * 5 : 75 + (i % 3) * 5,
                  background: `linear-gradient(160deg, ${f.color}, ${f.color}cc)`,
                  borderRadius: 5,
                  transform: `
                    translate(-50%, -50%)
                    rotate(${f.rot}deg)
                    scale(${f.scale * (0.65 + 0.35 * tableReveal)})
                    translateZ(${zOffset}px)
                  `,
                  boxShadow: `
                    ${2 + (i % 4) * 1.5}px ${4 + (i % 5) * 2}px ${shadowDepth}px rgba(0,0,0,0.35),
                    ${1 + (i % 3)}px ${2 + (i % 3)}px ${4 + (i % 3)}px rgba(0,0,0,0.15),
                    inset 0 1px 0 rgba(255,255,255,0.05)
                  `,
                  opacity: 0.15 + 0.35 * tableReveal + (i % 7) * 0.015,
                  border: "1px solid rgba(0,0,0,0.2)",
                  transition: "opacity 0.6s ease",
                }}>
                  {/* Folder tab */}
                  <div style={{
                    position: "absolute", top: -9, left: 8 + (i % 6) * 14,
                    width: 48 + (i % 4) * 8, height: 14,
                    background: `linear-gradient(180deg, ${f.color}, ${f.color}cc)`,
                    borderRadius: "4px 4px 0 0",
                    border: "1px solid rgba(0,0,0,0.12)",
                    borderBottom: "none",
                    fontSize: 4.5,
                    color: "rgba(255,255,255,0.1)",
                    fontFamily: "monospace",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    letterSpacing: "0.06em",
                  }}>
                    {`INC-${(i + 1).toString().padStart(3, "0")}`}
                  </div>

                  {/* CONFIDENTIAL stamp — larger, more visible */}
                  {f.stamp && (
                    <div style={{
                      position: "absolute", top: "50%", left: "50%",
                      transform: "translate(-50%, -50%) rotate(-18deg)",
                      fontSize: 6, fontFamily: "monospace", fontWeight: 800,
                      color: "rgba(200,30,30,0.15)",
                      border: "1.5px solid rgba(200,30,30,0.1)",
                      padding: "2px 5px", borderRadius: 2, letterSpacing: "0.15em",
                    }}>
                      CONFIDENTIAL
                    </div>
                  )}

                  {/* Open folder papers */}
                  {f.open && (
                    <>
                      <div style={{ position: "absolute", bottom: -5, left: 4 + (i % 3) * 2, width: "82%", height: 16, background: "rgba(255,255,255,0.045)", borderRadius: 2, transform: `rotate(${-2 + (i % 3) * 2}deg)`, border: "1px solid rgba(255,255,255,0.025)" }} />
                      <div style={{ position: "absolute", bottom: -9, left: 6 + (i % 4), width: "72%", height: 13, background: "rgba(255,255,255,0.03)", borderRadius: 1, transform: `rotate(${1 + (i % 2)}deg)`, border: "1px solid rgba(255,255,255,0.02)" }} />
                      {/* Simulated crime scene photo peeking from open folder */}
                      {i % 3 === 0 && (
                        <div style={{ position: "absolute", top: 12, left: 10, width: 28, height: 32, background: `linear-gradient(135deg, rgba(80,60,40,0.2), rgba(40,30,20,0.1))`, borderRadius: 2, border: "1px solid rgba(255,255,255,0.04)", transform: "rotate(3deg)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" style={{ opacity: 0.15 }}>
                            <rect x="2" y="4" width="20" height="16" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                            <circle cx="12" cy="13" r="3" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                          </svg>
                        </div>
                      )}
                    </>
                  )}

                  {/* Colored evidence sticker */}
                  <div style={{
                    position: "absolute",
                    top: 3 + (i % 4) * 2,
                    right: 3 + (i % 3) * 2,
                    width: 5 + (i % 3) * 2,
                    height: 5 + (i % 3) * 2,
                    borderRadius: "50%",
                    background: STICKY_COLORS[i % STICKY_COLORS.length],
                    opacity: 0.1 + (i % 5) * 0.02,
                    boxShadow: `0 0 3px ${STICKY_COLORS[i % STICKY_COLORS.length]}22`,
                  }} />

                  {/* Evidence tag hanging */}
                  {i % 5 === 0 && (
                    <div style={{ position: "absolute", bottom: -2, right: -4, width: 16, height: 3, background: "rgba(255,200,100,0.06)", borderRadius: "0 0 1px 1px", transform: "rotate(10deg)" }} />
                  )}

                  {/* ACTIVE / PROCESSED stamp */}
                  {i % 4 === 0 && (
                    <div style={{
                      position: "absolute", bottom: 3, left: 4,
                      fontSize: 4, fontFamily: "monospace", fontWeight: 600,
                      color: `rgba(200,50,50,${0.06 + (i % 4) * 0.02})`,
                      letterSpacing: "0.06em",
                      transform: "rotate(-6deg)",
                    }}>
                      ACTIVE
                    </div>
                  )}
                  {i % 7 === 0 && (
                    <div style={{
                      position: "absolute", bottom: 12, left: 4,
                      fontSize: 4, fontFamily: "monospace", fontWeight: 600,
                      color: "rgba(34,197,94,0.05)",
                      letterSpacing: "0.05em",
                      transform: "rotate(-4deg)",
                    }}>
                      PROCESSED
                    </div>
                  )}

                  {/* Fold/crease line on folder */}
                  <div style={{
                    position: "absolute", left: "50%", top: 2,
                    width: 1, height: "60%",
                    background: "rgba(0,0,0,0.04)",
                    transform: "translateX(-50%)",
                  }} />
                </div>
              );
            })}
          </div>

          {/* Shadow vignette on top of folders */}
          <div className="absolute inset-0" style={{
            background: "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 25%, rgba(8,6,4,0.5) 100%)",
            pointerEvents: "none",
          }} />

          {/* Local shadow pools between stacks — subtle darker patches */}
          <div className="absolute" style={{ left: "25%", top: "30%", width: "15%", height: "20%", background: "radial-gradient(ellipse, rgba(0,0,0,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
          <div className="absolute" style={{ left: "55%", top: "45%", width: "12%", height: "15%", background: "radial-gradient(ellipse, rgba(0,0,0,0.06) 0%, transparent 60%)", pointerEvents: "none" }} />
          <div className="absolute" style={{ left: "40%", top: "55%", width: "18%", height: "12%", background: "radial-gradient(ellipse, rgba(0,0,0,0.05) 0%, transparent 50%)", pointerEvents: "none" }} />
        </div>

        {/* Bottom section with explanation + return */}
        <div style={{
          minHeight: "50vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          opacity: tableFull,
          padding: "0 10%",
        }}>
          <div className="text-center" style={{ maxWidth: 600, margin: "0 auto" }}>
            <div style={{
              width: 40, height: 2,
              background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.15), transparent)",
              margin: "0 auto 24px",
            }} />
            <p style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.4)",
              fontFamily: "monospace",
              lineHeight: 1.9,
              letterSpacing: "0.05em",
              margin: 0,
            }}>
              In a single year, Karnataka Police registers over <strong style={{ color: "rgba(255,215,0,0.5)" }}>750,000 criminal cases</strong>.
              Each generates dozens of documents — evidence logs, forensic reports, witness accounts, call records, and digital footprints.
            </p>
            <p style={{
              fontSize: 12,
              color: "rgba(255,255,255,0.2)",
              fontFamily: "monospace",
              lineHeight: 1.8,
              letterSpacing: "0.04em",
              margin: "16px 0 0",
            }}>
              The patterns are hidden in the noise. Finding them requires more than a desk full of files.
            </p>
            <div style={{
              width: 40, height: 2,
              background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.1), transparent)",
              margin: "24px auto 0",
            }} />
          </div>
          <div style={{
            marginTop: 8,
            padding: "8px 24px",
            borderRadius: 20,
            background: "rgba(74,239,255,0.04)",
            border: "1px solid rgba(74,239,255,0.06)",
            color: "rgba(74,239,255,0.25)",
            fontSize: 9,
            fontFamily: "monospace",
            letterSpacing: "0.1em",
            opacity: Math.max(0, Math.min(1, (scrollP - 0.85) / 0.1)),
          }}>
            Analyzing data…
          </div>
        </div>
      </div>

      {/* Dust particles */}
      <div className="fixed pointer-events-none" style={{ inset: 0, zIndex: 1 }}>
        {Array.from({ length: 40 }).map((_, i) => (
          <div key={i} className="dust-particle" style={{
            position: "absolute",
            left: `${detRange(i * 37 + 1, 0, 100).toFixed(2)}%`,
            top: `${detRange(i * 41 + 3, 0, 100).toFixed(2)}%`,
            width: `${(1 + detRange(i * 43 + 5, 0, 2)).toFixed(1)}px`,
            height: `${(1 + detRange(i * 47 + 7, 0, 2)).toFixed(1)}px`,
            borderRadius: "50%",
            background: `rgba(255,200,100,${(0.02 + detRange(i * 53 + 9, 0, 0.05)).toFixed(4)})`,
            animation: `dust-drift ${(6 + detRange(i * 59 + 11, 0, 10)).toFixed(1)}s ease-in-out infinite`,
            animationDelay: `${detRange(i * 61 + 13, 0, 8).toFixed(2)}s`,
          }} />
        ))}
      </div>

      {/* Narrative overlay — right side, changes with scroll */}
      <div className="fixed z-50 pointer-events-none" style={{ right: "5%", top: "50%", transform: "translateY(-50%)", maxWidth: 320, opacity: Math.min(1, 0.7 + scrollP * 0.3), transition: "opacity 0.3s ease" }}>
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
            border: "1px solid rgba(255,200,100,0.08)",
            borderLeft: "3px solid rgba(255,200,100,0.25)",
            boxShadow: "0 4px 32px rgba(0,0,0,0.4), 0 0 20px rgba(255,200,100,0.03)",
          }}
          key={scrollP < 0.3 ? "start" : scrollP < 0.6 ? "middle" : "end"}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          {scrollP < 0.3
            ? "A single case file is just one piece of a much larger puzzle."
            : scrollP < 0.6
            ? "Hundreds of case files — each one hiding a thread that leads to another."
            : "The connections are invisible to the naked eye. But the data sees them."}
        </motion.div>
      </div>

      {/* DOF blur */}
      <div className="fixed pointer-events-none" style={{ left: 0, right: 0, top: 0, height: "8%", background: "linear-gradient(180deg, rgba(10,8,6,0.6) 0%, transparent 100%)", zIndex: 55 }} />
      <div className="fixed pointer-events-none" style={{ left: 0, right: 0, bottom: 0, height: "8%", background: "linear-gradient(0deg, rgba(10,8,6,0.6) 0%, transparent 100%)", zIndex: 55 }} />

      <style>{`
        @keyframes dust-drift {
          0%, 100% { transform: translate(0, 0); opacity: 0; }
          20% { opacity: 0.6; }
          50% { transform: translate(15px, -20px); opacity: 0.4; }
          80% { opacity: 0.3; }
        }
      `}</style>
    </div>
  );
}

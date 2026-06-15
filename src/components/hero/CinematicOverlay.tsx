"use client";

import { useEffect, useState } from "react";

const PANELS = [
  { title: "Case File #2026-01", desc: "Phone theft — MG Road, Bengaluru", color: "#4aefff" },
  { title: "Case File #2026-02", desc: "Vehicle theft — KRS Road, Mysuru", color: "#ffb84a" },
  { title: "Case File #2026-03", desc: "Cyber fraud — Whitefield, Bengaluru", color: "#b44aff" },
  { title: "Case File #2026-04", desc: "Burglary — Kodialbail, Mangaluru", color: "#ff7a45" },
  { title: "Case File #2026-05", desc: "Financial scam — Tilakwadi, Belagavi", color: "#ffd700" },
];

const panelBase: React.CSSProperties = {
  background: "rgba(10,10,15,0.6)",
  backdropFilter: "blur(24px) saturate(1.6)",
  WebkitBackdropFilter: "blur(24px) saturate(1.6)",
  border: "1px solid rgba(255,255,255,0.06)",
  borderRadius: 12,
};

export default function CinematicOverlay({ step = 0, onComplete }: { step: number; onComplete?: () => void }) {
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (step === 1) {
      const start = performance.now();
      const duration = 1200;
      const animate = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setScanProgress(t);
        if (t < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [step]);

  useEffect(() => {
    if (step === 7) {
      onComplete?.();
    }
  }, [step, onComplete]);

  if (step === 0) return null;

  const darkenOpacity = Math.max(0, Math.min(1, (step - 2) / 1.5));
  const headlineOpacity = Math.max(0, Math.min(1, (step - 3.5) / 1));
  const transformOpacity = Math.max(0, Math.min(1, (step - 5) / 1));
  const panelOpacity = Math.max(0, Math.min(1, (step - 5.5) / 1));

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 45 }}>
      {/* Darken overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: "rgba(5,5,12,0.75)",
          opacity: darkenOpacity,
          transition: "opacity 0.8s ease",
        }}
      />

      {/* AI scan line */}
      {step === 1 && (
        <div
          className="absolute left-0 right-0"
          style={{
            top: `${scanProgress * 100}%`,
            height: 4,
            background: "linear-gradient(90deg, transparent, rgba(100,200,255,0.8), rgba(255,215,0,0.8), rgba(100,200,255,0.8), transparent)",
            boxShadow: "0 0 30px rgba(100,200,255,0.6), 0 0 60px rgba(100,200,255,0.3)",
            opacity: scanProgress < 1 ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />
      )}
      {step === 1 && (
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, transparent 0%, transparent ${Math.max(0, scanProgress * 100 - 5)}%, rgba(100,200,255,0.03) ${Math.max(0, scanProgress * 100 - 5)}%, rgba(100,200,255,0.01) ${Math.min(100, scanProgress * 100 + 5)}%, transparent ${Math.min(100, scanProgress * 100 + 5)}%, transparent 100%)`,
            transition: "background 0.05s linear",
          }}
        />
      )}

      {/* Connection traces (step 2) */}
      {step >= 2 && step < 5 && (
        <div className="absolute inset-0" style={{ opacity: Math.max(0, 1 - (step - 2) / 2) }}>
          <svg className="w-full h-full" viewBox="0 0 1920 1080" preserveAspectRatio="none">
            <line x1="400" y1="300" x2="600" y2="450" stroke="rgba(100,200,255,0.4)" strokeWidth="1.5" strokeDasharray="4 3">
              <animate attributeName="stroke-dashoffset" from="0" to="14" dur="0.3s" repeatCount="3" />
            </line>
            <line x1="800" y1="250" x2="950" y2="400" stroke="rgba(255,215,0,0.3)" strokeWidth="1" strokeDasharray="3 4">
              <animate attributeName="stroke-dashoffset" from="0" to="14" dur="0.25s" repeatCount="4" />
            </line>
            <line x1="500" y1="500" x2="700" y2="350" stroke="rgba(100,200,255,0.35)" strokeWidth="1.5" strokeDasharray="5 3">
              <animate attributeName="stroke-dashoffset" from="0" to="16" dur="0.2s" repeatCount="5" />
            </line>
            <line x1="300" y1="400" x2="850" y2="300" stroke="rgba(255,122,69,0.25)" strokeWidth="1" strokeDasharray="3 5">
              <animate attributeName="stroke-dashoffset" from="0" to="16" dur="0.35s" repeatCount="3" />
            </line>
            <circle cx="400" cy="300" r="3" fill="rgba(100,200,255,0.8)">
              <animate attributeName="r" values="2;5;2" dur="0.4s" repeatCount="3" />
            </circle>
            <circle cx="600" cy="450" r="3" fill="rgba(100,200,255,0.8)">
              <animate attributeName="r" values="2;5;2" dur="0.4s" repeatCount="3" />
            </circle>
            <circle cx="800" cy="250" r="3" fill="rgba(255,215,0,0.8)">
              <animate attributeName="r" values="2;5;2" dur="0.35s" repeatCount="4" />
            </circle>
            <circle cx="950" cy="400" r="3" fill="rgba(255,215,0,0.8)">
              <animate attributeName="r" values="2;5;2" dur="0.35s" repeatCount="4" />
            </circle>
            <circle cx="500" cy="500" r="3" fill="rgba(100,200,255,0.8)">
              <animate attributeName="r" values="2;5;2" dur="0.3s" repeatCount="5" />
            </circle>
            <circle cx="700" cy="350" r="3" fill="rgba(100,200,255,0.8)">
              <animate attributeName="r" values="2;5;2" dur="0.3s" repeatCount="5" />
            </circle>
          </svg>
        </div>
      )}

      {/* Headline */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{ opacity: headlineOpacity, transition: "opacity 0.8s ease" }}
      >
        <div className="text-center max-w-4xl mx-auto px-8">
          <h2
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight"
            style={{
              color: "#ffffff",
              textShadow: "0 0 40px rgba(100,200,255,0.3), 0 2px 4px rgba(0,0,0,0.5)",
            }}
          >
            <span style={{
              background: "linear-gradient(135deg, #60a5fa 0%, #ffd700 50%, #60a5fa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              "But what if these incidents
            </span>
            <br />
            <span style={{
              background: "linear-gradient(135deg, #ffd700 0%, #ff7a45 50%, #60a5fa 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              aren't as unrelated as they seem?"
            </span>
          </h2>
        </div>
      </div>

      {/* Transformation: case-file panels */}
      {step >= 5 && (
        <div
          className="absolute inset-0"
          style={{ opacity: transformOpacity, transition: "opacity 0.6s ease" }}
        >
          <div
            className="absolute"
            style={{
              ...panelBase,
              left: 32,
              top: "50%",
              transform: `translateY(-50%) translateX(${transformOpacity > 0 ? 0 : -30}px)`,
              padding: "14px 18px",
              maxWidth: 220,
              transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
              opacity: Math.max(0, Math.min(1, (step - 5.5) / 0.8)),
            }}
          >
            <div className="text-[9px] uppercase tracking-[0.15em] text-[rgba(255,255,255,0.35)] font-mono mb-2">
              Case Files · Active
            </div>
            {PANELS.slice(0, 3).map((p) => (
              <div key={p.title} className="flex items-start gap-2 mb-2 last:mb-0">
                <div style={{ width: 4, height: 4, borderRadius: "50%", background: p.color, marginTop: 5, flexShrink: 0, boxShadow: `0 0 6px ${p.color}88` }} />
                <div>
                  <div className="text-[11px] text-white/80 font-medium">{p.title}</div>
                  <div className="text-[9px] text-[rgba(255,255,255,0.35)] font-mono">{p.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="absolute"
            style={{
              ...panelBase,
              right: 32,
              bottom: 80,
              padding: "14px 18px",
              maxWidth: 240,
              transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
              transform: `translateX(${transformOpacity > 0 ? 0 : 30}px)`,
              opacity: Math.max(0, Math.min(1, (step - 5.8) / 0.8)),
            }}
          >
            <div className="text-[9px] uppercase tracking-[0.15em] text-[rgba(255,255,255,0.35)] font-mono mb-2">
              Searchable Records
            </div>
            <div className="flex items-center gap-2 mb-2" style={{ background: "rgba(255,255,255,0.04)", borderRadius: 6, padding: "6px 8px" }}>
              <span className="text-[10px] text-white/30 font-mono">⟐</span>
              <span className="text-[10px] text-white/50 font-mono">INC-001</span>
              <span className="text-[9px] text-[rgba(255,255,255,0.25)] ml-auto">12.975, 77.606</span>
            </div>
            <div className="flex items-center gap-2" style={{ background: "rgba(255,255,255,0.04)", borderRadius: 6, padding: "6px 8px" }}>
              <span className="text-[10px] text-white/30 font-mono">⟐</span>
              <span className="text-[10px] text-white/50 font-mono">INC-003</span>
              <span className="text-[9px] text-[rgba(255,255,255,0.25)] ml-auto">12.970, 77.750</span>
            </div>
          </div>

          <div
            className="absolute"
            style={{
              ...panelBase,
              left: "50%",
              bottom: 32,
              transform: "translateX(-50%)",
              padding: "10px 24px",
              whiteSpace: "nowrap",
              transition: "opacity 0.6s ease",
              opacity: Math.max(0, Math.min(1, (step - 6) / 0.8)),
            }}
          >
            <span className="text-[10px] uppercase tracking-[0.15em] text-[rgba(255,255,255,0.3)] font-mono">
              Section 3: Information Overload · Open case files to begin analysis
            </span>
          </div>
        </div>
      )}

      <style>{`
        @keyframes trace-flicker {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        @keyframes node-pulse {
          0%, 100% { r: 2; }
          50% { r: 5; }
        }
      `}</style>
    </div>
  );
}

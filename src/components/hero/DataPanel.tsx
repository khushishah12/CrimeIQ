"use client";

import { useMemo } from "react";

interface StatCard {
  label: string;
  value: string;
  unit: string;
  color: string;
  icon: string;
}

const CARDS: StatCard[] = [
  { label: "TRAFFIC VOLUME", value: "847", unit: "veh/hr", color: "#22c55e", icon: "⬡" },
  { label: "POPULATION DENSITY", value: "438", unit: "/km²", color: "#f97316", icon: "⊞" },
  { label: "PRECIPITATION", value: "62", unit: "mm", color: "#60a5fa", icon: "⟑" },
  { label: "INFRASTRUCTURE", value: "1,243", unit: "km roads", color: "#a855f7", icon: "⊡" },
  { label: "ADMIN BOUNDARIES", value: "30", unit: "districts", color: "#ffd700", icon: "⌗" },
];

const panelStyle: React.CSSProperties = {
  background: "rgba(10,10,15,0.55)",
  backdropFilter: "blur(24px) saturate(1.6)",
  WebkitBackdropFilter: "blur(24px) saturate(1.6)",
  border: "1px solid rgba(255,255,255,0.06)",
  borderRadius: 12,
};

export default function DataPanel({ phase = 0 }: { phase?: number }) {
  const p = Math.max(0, Math.min(1, phase));
  if (p <= 0) return null;

  const staggered = useMemo(() => CARDS.map((_, i) => Math.max(0, Math.min(1, (p - 0.05 * i) / 0.4))), [p]);

  return (
    <div className="fixed inset-0 z-35 pointer-events-none" style={{ zIndex: 35 }}>
      {/* Left panel - data overview */}
      <div
        style={{
          ...panelStyle,
          position: "absolute",
          left: 24,
          top: "50%",
          transform: "translateY(-50%)",
          width: 180,
          padding: "16px 14px",
          opacity: Math.max(0, Math.min(1, (p - 0.1) / 0.3)),
          transition: "opacity 0.6s ease",
        }}
      >
        <div className="text-[9px] uppercase tracking-[0.15em] text-[rgba(255,255,255,0.4)] font-mono mb-3">
          Live Data Layers
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2" style={{ opacity: staggered[0] }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e88" }} />
            <span className="text-[11px] text-white/60 font-medium">Traffic Flow</span>
          </div>
          <div className="flex items-center gap-2" style={{ opacity: staggered[1] }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#f97316", boxShadow: "0 0 6px #f9731688" }} />
            <span className="text-[11px] text-white/60 font-medium">Population Density</span>
          </div>
          <div className="flex items-center gap-2" style={{ opacity: staggered[2] }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#60a5fa", boxShadow: "0 0 6px #60a5fa88" }} />
            <span className="text-[11px] text-white/60 font-medium">Weather Overlay</span>
          </div>
          <div className="flex items-center gap-2" style={{ opacity: staggered[3] }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 6px #a855f788" }} />
            <span className="text-[11px] text-white/60 font-medium">Infrastructure</span>
          </div>
          <div className="flex items-center gap-2" style={{ opacity: staggered[4] }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ffd700", boxShadow: "0 0 6px #ffd70088" }} />
            <span className="text-[11px] text-white/60 font-medium">Admin Boundaries</span>
          </div>
        </div>
      </div>

      {/* Bottom right - stats cards */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 24,
          display: "flex",
          gap: 8,
          opacity: Math.max(0, Math.min(1, (p - 0.2) / 0.3)),
          transition: "opacity 0.5s ease",
        }}
      >
        {CARDS.map((card, i) => (
          <div
            key={card.label}
            style={{
              ...panelStyle,
              padding: "10px 12px",
              minWidth: 100,
              opacity: staggered[i],
              transition: "opacity 0.4s ease, transform 0.4s ease",
              transform: staggered[i] > 0 ? "translateY(0)" : "translateY(8px)",
            }}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <span style={{ color: card.color, fontSize: 10 }}>{card.icon}</span>
              <span className="text-[8px] uppercase tracking-[0.12em] text-[rgba(255,255,255,0.35)] font-mono">
                {card.label}
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-[16px] font-bold text-white/90">{card.value}</span>
              <span className="text-[9px] text-[rgba(255,255,255,0.3)] font-mono">{card.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Top right - crime isolation indicator */}
      <div
        style={{
          ...panelStyle,
          position: "absolute",
          top: 80,
          right: 24,
          padding: "12px 16px",
          maxWidth: 200,
          opacity: Math.max(0, Math.min(1, (p - 0.4) / 0.3)),
          transition: "opacity 0.6s ease",
        }}
      >
        <div className="text-[9px] uppercase tracking-[0.15em] text-[rgba(255,255,255,0.4)] font-mono mb-2">
          Incident Isolation
        </div>
        <p className="text-[11px] text-[rgba(255,255,255,0.45)] leading-relaxed">
          Crime markers remain isolated with no detectable correlation to population density or traffic patterns.
        </p>
        <div className="mt-2 flex items-center gap-2">
          <div
            style={{
              width: "100%",
              height: 2,
              background: "rgba(255,255,255,0.06)",
              borderRadius: 1,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "12%",
                height: "100%",
                background: "linear-gradient(90deg, #ff7a45, #ffd700)",
                borderRadius: 1,
                transition: "width 0.5s ease",
              }}
            />
          </div>
          <span className="text-[8px] text-[rgba(255,255,255,0.2)] font-mono">12%</span>
        </div>
      </div>
    </div>
  );
}

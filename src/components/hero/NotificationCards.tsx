"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { DISTRICTS } from "./KarnatakaData";

interface CardData {
  icon: string;
  district: string;
  label: string;
  desc: string;
  delay: number;
  x: number;
  y: number;
}

const cards: CardData[] = [
  { icon: "✦", district: "Bengaluru", label: "Robbery — Market Rd", desc: "Two suspects snatched a purse. PCR dispatched. Severity: High", delay: 0, x: -32, y: 10 },
  { icon: "◈", district: "Mysuru", label: "Traffic Accident — NH275", desc: "Multi-vehicle collision, 3 injured. Medical en route. Severity: Medium", delay: 0.5, x: 32, y: 10 },
  { icon: "⚡", district: "Hubballi-Dharwad", label: "Assault — Railway Station", desc: "Group altercation reported; 1 arrested. PCR on scene. Severity: High", delay: 1.0, x: -32, y: 24 },
  { icon: "⚙", district: "Mangaluru", label: "Burglary — Market Area", desc: "Residential break-in; CCTV flagged. Forensics notified. Severity: Medium", delay: 1.5, x: 32, y: 24 },
  { icon: "◎", district: "Belagavi", label: "Public Disturbance — Parade", desc: "Large crowd reported; crowd control unit deployed. Severity: Low", delay: 2.0, x: -32, y: 68 },
  { icon: "⊡", district: "Kalaburagi", label: "Vandalism — School Premises", desc: "Property damage overnight; incident logged. Severity: Low", delay: 2.5, x: 32, y: 68 },
  { icon: "◇", district: "Shivamogga", label: "Missing Person — Lake Area", desc: "Search ongoing; last seen near lake. Severity: Medium", delay: 3.0, x: -32, y: 82 },
  { icon: "▽", district: "Davanagere", label: "Traffic Obstruction — Ring Rd", desc: "Major congestion due to vehicle breakdown; traffic unit dispatched. Severity: Low", delay: 3.5, x: 32, y: 82 },
];

export default function NotificationCards({
  phase,
}: {
  phase: number;
}) {
  const visibleCount = useMemo(() => {
    if (phase <= 0) return 0;
    return Math.min(Math.floor(phase * cards.length), cards.length);
  }, [phase]);

  // compute rough screen targets from 3D district centers
  const centers = DISTRICTS.map((d) => d.center);
  const xs = centers.map((c) => c[0]);
  const zs = centers.map((c) => c[2]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minZ = Math.min(...zs);
  const maxZ = Math.max(...zs);

  const getTargetPercent = (districtName: string, fallbackX: number, fallbackY: number) => {
    const d = DISTRICTS.find((dd) => dd.name.toLowerCase().includes(districtName.toLowerCase()));
    if (!d || maxX === minX || maxZ === minZ) return { left: `calc(50% + ${fallbackX}%)`, top: `${fallbackY}%` };
    const cx = d.center[0];
    const cz = d.center[2];
    const px = ((cx - minX) / (maxX - minX)) * 100; // 0..100
    const pz = ((cz - minZ) / (maxZ - minZ)) * 100; // 0..100
    // map to screen coordinate with some padding and invert z to y-axis if needed
    const left = `${px}%`;
    const top = `${pz}%`;
    return { left, top };
  };

  // when phase is high (post-Karnataka zoom) convert to markers
  const convertToMarkers = phase > 0.95;

  return (
    <div className="fixed inset-0 z-30 pointer-events-none">
      {cards.slice(0, visibleCount).map((card, idx) => {
        const fallbackLeft = `calc(50% + ${card.x}%)`;
        const fallbackTop = `${card.y}%`;
        const target = getTargetPercent(card.district, card.x, card.y);

        return (
          <motion.div
            key={card.label}
            className="absolute"
            style={{
              left: fallbackLeft,
              top: fallbackTop,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={
              convertToMarkers
                ? { opacity: 0.98, scale: 0.6, left: target.left, top: target.top, y: 0 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{
              duration: 0.9,
              delay: idx * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <motion.div
              animate={convertToMarkers ? { y: 0 } : { y: [0, -3, 0] }}
              transition={
                convertToMarkers
                  ? { duration: 0.8, delay: idx * 0.08 }
                  : { duration: 4, delay: idx * 0.3, repeat: Infinity, ease: "easeInOut" }
              }
              className="flex items-start gap-3 px-4 py-3 rounded-lg min-w-[180px] max-w-[260px]"
              style={{
                background: convertToMarkers ? "transparent" : "rgba(255,255,255,0.03)",
                backdropFilter: convertToMarkers ? "none" : "blur(16px) saturate(1.4)",
                WebkitBackdropFilter: convertToMarkers ? "none" : "blur(16px) saturate(1.4)",
                border: convertToMarkers ? "none" : "1px solid rgba(255,255,255,0.06)",
                boxShadow: convertToMarkers ? "0 2px 8px rgba(0,0,0,0.12)" : "0 4px 20px rgba(0,0,0,0.15)",
                width: convertToMarkers ? 16 : undefined,
                                height: convertToMarkers ? 16 : undefined,
                padding: convertToMarkers ? 0 : undefined,
                borderRadius: convertToMarkers ? 9999 : 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {!convertToMarkers ? (
                <>
                  <span
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-md text-[12px]"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.04)",
                    }}
                  >
                    {card.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[9px] uppercase tracking-widest text-[rgba(255,255,255,0.2)] font-mono">
                        {card.district}
                      </span>
                      <span
                        className="w-0.5 h-0.5 rounded-full animate-pulse"
                        style={{ backgroundColor: "#22c55e", opacity: 0.5 }}
                      />
                    </div>
                    <p className="text-[12px] font-medium text-white/80 truncate">
                      {card.label}
                    </p>
                    <p className="text-[10px] text-[rgba(255,255,255,0.35)] mt-px leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </>
              ) : (
                // marker representation
                <div style={{ width: 14, height: 14, borderRadius: 9999, background: "#ff7a45", boxShadow: "0 0 12px rgba(255,122,69,0.6)" }} />
              )}
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

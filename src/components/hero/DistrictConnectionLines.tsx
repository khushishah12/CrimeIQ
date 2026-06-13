"use client";

import { motion } from "framer-motion";

interface CardPos {
  x: number;
  y: number;
}

const CARD_POSITIONS: CardPos[] = [
  { x: 18, y: 10 },  // Bengaluru Urban
  { x: 82, y: 10 },  // Mysuru
  { x: 18, y: 24 },  // Hubballi-Dharwad
  { x: 82, y: 24 },  // Mangaluru
  { x: 18, y: 68 },  // Belagavi
  { x: 82, y: 68 },  // Kalaburagi
  { x: 18, y: 82 },  // Shivamogga
  { x: 82, y: 82 },  // Davanagere
];

const CONNECTIONS: [number, number][] = [
  [0, 1], [2, 3], [4, 5], [6, 7],
  [0, 2], [2, 4], [4, 6],
  [1, 3], [3, 5], [5, 7],
  [0, 3], [2, 5], [1, 6],
];

const LINE_COLOR = "rgba(100, 200, 255, 0.25)";
const LINE_WIDTH = 0.8;

interface PathData {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  length: number;
}

export default function DistrictConnectionLines({ phase = 0 }: { phase?: number }) {
  const revealCount = Math.floor(phase * CONNECTIONS.length);
  const paths: PathData[] = CONNECTIONS.map(([i, j]) => {
    const x1 = CARD_POSITIONS[i].x;
    const y1 = CARD_POSITIONS[i].y;
    const x2 = CARD_POSITIONS[j].x;
    const y2 = CARD_POSITIONS[j].y;
    const length = Math.hypot(x2 - x1, y2 - y1);
    return { x1, y1, x2, y2, length };
  });

  return (
    <svg
      className="fixed inset-0 z-20 pointer-events-none"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ opacity: Math.min(1, phase * 2) }}
    >
      <defs>
        <linearGradient id="lineGlow" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(100,200,255,0)" />
          <stop offset="50%" stopColor="rgba(100,200,255,0.3)" />
          <stop offset="100%" stopColor="rgba(100,200,255,0)" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="0.3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {paths.slice(0, revealCount).map((p, idx) => (
        <motion.line
          key={idx}
          x1={`${p.x1}%`}
          y1={`${p.y1}%`}
          x2={`${p.x2}%`}
          y2={`${p.y2}%`}
          stroke={LINE_COLOR}
          strokeWidth={LINE_WIDTH}
          strokeLinecap="round"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
          style={{
            strokeDasharray: p.length,
            strokeDashoffset: p.length,
            animation: `draw-line 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${idx * 0.08}s forwards`,
          }}
        />
      ))}
      <style>{`
        @keyframes draw-line {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </svg>
  );
}

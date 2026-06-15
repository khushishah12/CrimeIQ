"use client";

import React from "react";
import { TYPE_COLORS, TYPE_SHAPES, type IncidentType } from "./IncidentData";

const MARKER_SIZE = 42;

function PhoneIcon({ color }: { color: string }) {
  return <svg width={22} height={22} viewBox="0 0 22 22" fill="none"><rect x={4} y={1} width={14} height={20} rx={2.5} stroke={color} strokeWidth={1.6}/><line x1={6.5} y1={4} x2={15.5} y2={4} stroke={color} strokeWidth={1.2}/><circle cx={11} cy={17.5} r={1.8} stroke={color} strokeWidth={1.2}/><line x1={7} y1={6.5} x2={8.5} y2={6.5} stroke={color} strokeWidth={1} opacity={0.5}/></svg>;
}
function CarIcon({ color }: { color: string }) {
  return <svg width={24} height={18} viewBox="0 0 24 18" fill="none"><path d="M3 9 C3 7 4 6 5 6 L7 4 C8 3 9 2.5 11 2.5 L13 2.5 C15 2.5 16 3 17 4 L19 6 C20 6 21 7 21 9 L22 9 C22.5 9 23 9.5 23 10 L23 12 L22 12" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/><circle cx={6.5} cy={13} r={3} stroke={color} strokeWidth={1.5}/><circle cx={17.5} cy={13} r={3} stroke={color} strokeWidth={1.5}/><line x1={2} y1={10} x2={3} y2={10} stroke={color} strokeWidth={1} opacity={0.6}/></svg>;
}
function ShieldIcon({ color }: { color: string }) {
  return <svg width={20} height={24} viewBox="0 0 20 24" fill="none"><path d="M3 2 L17 2 L17 12 Q17 18 10 21 Q3 18 3 12 Z" stroke={color} strokeWidth={1.5} strokeLinejoin="round"/><circle cx={10} cy={10.5} r={4.5} stroke={color} strokeWidth={1.3}/><path d="M8.5 10.5 L10 12 L12 9" stroke={color} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function HouseIcon({ color }: { color: string }) {
  return <svg width={22} height={20} viewBox="0 0 22 20" fill="none"><path d="M2 10 L11 2 L20 10" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round"/><rect x={6} y={9} width={10} height={9.5} rx={0.5} stroke={color} strokeWidth={1.4}/><rect x={9} y={12} width={4} height={6.5} rx={0.5} stroke={color} strokeWidth={1.2}/></svg>;
}
function CardIcon({ color }: { color: string }) {
  return <svg width={22} height={16} viewBox="0 0 22 16" fill="none"><rect x={1} y={1.5} width={20} height={13} rx={2} stroke={color} strokeWidth={1.5}/><rect x={3} y={4} width={16} height={3} rx={0.5} stroke={color} strokeWidth={1.2} opacity={0.7}/><line x1={3} y1={10} x2={9} y2={10} stroke={color} strokeWidth={1.2} opacity={0.6}/><line x1={3} y1={12} x2={7} y2={12} stroke={color} strokeWidth={1.2} opacity={0.6}/></svg>;
}
function WarningIcon({ color }: { color: string }) {
  return <svg width={22} height={20} viewBox="0 0 22 20" fill="none"><path d="M2 17 L11 2.5 L20 17 Z" stroke={color} strokeWidth={1.5} strokeLinejoin="round"/><line x1={11} y1={8.5} x2={11} y2={13} stroke={color} strokeWidth={1.5} strokeLinecap="round"/><circle cx={11} cy={15.2} r={1} fill={color}/></svg>;
}

const ICON_MAP: Record<string, (p: { color: string }) => React.ReactNode> = {
  phone_theft: PhoneIcon, vehicle_theft: CarIcon, cyber_fraud: ShieldIcon,
  burglary: HouseIcon, financial_scam: CardIcon, suspicious_activity: WarningIcon,
};

export default function CrimeMarker({ type, show = true }: { type: IncidentType; show?: boolean }) {
  const color = TYPE_COLORS[type];
  const Icon = ICON_MAP[type];
  const s = MARKER_SIZE;
  const cx = s / 2, cy = s / 2;
  if (!show) return null;

  const shape = TYPE_SHAPES[type];
  const frame = (() => {
    switch (shape) {
      case "circle": return <circle cx={cx} cy={cy} r={s * 0.45} fill={color + "15"} stroke={color} strokeWidth={1.8} opacity={0.95} />;
      case "diamond": return <polygon points={[cx,cy-s*0.45,cx+s*0.45,cy,cx,cy+s*0.45,cx-s*0.45,cy].join()} fill={color + "15"} stroke={color} strokeWidth={1.8} opacity={0.95} />;
      case "hexagon": return <polygon points={Array.from({length:6},(_,i)=>{const a=i/6*Math.PI*2-Math.PI/2;return [cx+s*0.45*Math.cos(a),cy+s*0.45*Math.sin(a)].join()}).join(" ")} fill={color + "15"} stroke={color} strokeWidth={1.8} opacity={0.95} />;
      case "square": return <rect x={s*0.08} y={s*0.08} width={s*0.84} height={s*0.84} rx={4} fill={color + "15"} stroke={color} strokeWidth={1.8} opacity={0.95} />;
      case "triangle": return <polygon points={[cx,cy-s*0.42,cx+s*0.45,cy+s*0.4,cx-s*0.45,cy+s*0.4].join()} fill={color + "15"} stroke={color} strokeWidth={1.8} opacity={0.95} />;
      case "ring": return <circle cx={cx} cy={cy} r={s*0.42} fill="none" stroke={color} strokeWidth={1.5} opacity={0.8} />;
      default: return <circle cx={cx} cy={cy} r={s*0.45} fill={color + "15"} stroke={color} strokeWidth={1.8} opacity={0.95} />;
    }
  })();

  return React.createElement("div", { className: "relative", style: { width: s, height: s, animation: "cm-appear 0.5s cubic-bezier(0.16,1,0.3,1) forwards" } },
    React.createElement("div", { className: "absolute inset-0", style: { background: "radial-gradient(circle at 50% 50%," + color + "30 0%," + color + "08 50%,transparent 70%)", animation: "cm-glow 2.5s ease-in-out infinite", borderRadius: "50%" } }),
    React.createElement("svg", { width: s, height: s, viewBox: "0 0 " + s + " " + s },
      frame,
      React.createElement("g", { transform: "translate(" + (s/2-11) + "," + (s/2-10) + ")" }, React.createElement(Icon, { color }))
    ),
    React.createElement("div", { className: "absolute inset-0", style: { border: "1.5px solid " + color + "40", borderRadius: "50%", animation: "cm-pulse-ring 2.5s ease-in-out infinite" } }),
    React.createElement("style", null, "@keyframes cm-appear{0%{transform:scale(0);opacity:0}100%{transform:scale(1);opacity:1}}@keyframes cm-glow{0%,100%{transform:scale(1);opacity:0.7}50%{transform:scale(1.8);opacity:0.3}}@keyframes cm-pulse-ring{0%,100%{transform:scale(1);opacity:0.6}50%{transform:scale(1.35);opacity:0.15}}")
  );
}

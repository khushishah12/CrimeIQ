"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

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
  { icon: "✦", district: "Bengaluru Urban", label: "Citizen Feedback", desc: "Community tip via Janaspandana", delay: 0, x: -32, y: 10 },
  { icon: "◈", district: "Mysuru", label: "Traffic Update", desc: "Flow optimized on Ring Road", delay: 0.5, x: 32, y: 10 },
  { icon: "⚡", district: "Hubballi-Dharwad", label: "Emergency Response", desc: "PCR dispatched to Railway Stn", delay: 1.0, x: -32, y: 24 },
  { icon: "⚙", district: "Mangaluru", label: "Infrastructure Report", desc: "CCTV maintenance at City Market", delay: 1.5, x: 32, y: 24 },
  { icon: "◎", district: "Belagavi", label: "Public Notification", desc: "Beat patrol updated for weekend", delay: 2.0, x: -32, y: 68 },
  { icon: "⊡", district: "Kalaburagi", label: "Systems Update", desc: "Control room upgrade completed", delay: 2.5, x: 32, y: 68 },
  { icon: "◇", district: "Shivamogga", label: "Community Report", desc: "Watch update from Gandhi Nagar", delay: 3.0, x: -32, y: 82 },
  { icon: "▽", district: "Davanagere", label: "Transport Alert", desc: "Route advisory for VVIP movement", delay: 3.5, x: 32, y: 82 },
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

  return (
    <div className="fixed inset-0 z-30 pointer-events-none">
      {cards.slice(0, visibleCount).map((card, idx) => (
        <motion.div
          key={card.label}
          className="absolute"
          style={{
            left: `calc(50% + ${card.x}%)`,
            top: `${card.y}%`,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, scale: 0.85, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: idx * 0.12,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <motion.div
            animate={{ y: [0, -3, 0] }}
            transition={{
              duration: 4,
              delay: idx * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="flex items-start gap-2 px-3 py-2 rounded-lg min-w-[140px] max-w-[190px]"
            style={{
              background: "rgba(255,255,255,0.03)",
              backdropFilter: "blur(16px) saturate(1.4)",
              WebkitBackdropFilter: "blur(16px) saturate(1.4)",
              border: "1px solid rgba(255,255,255,0.06)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            }}
          >
            <span
              className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-md text-[10px]"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.04)",
              }}
            >
              {card.icon}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[7px] uppercase tracking-widest text-[rgba(255,255,255,0.2)] font-mono">
                  {card.district}
                </span>
                <span
                  className="w-0.5 h-0.5 rounded-full animate-pulse"
                  style={{ backgroundColor: "#22c55e", opacity: 0.5 }}
                />
              </div>
              <p className="text-[10px] font-medium text-white/70 truncate">
                {card.label}
              </p>
              <p className="text-[8px] text-[rgba(255,255,255,0.3)] mt-px leading-relaxed">
                {card.desc}
              </p>
            </div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

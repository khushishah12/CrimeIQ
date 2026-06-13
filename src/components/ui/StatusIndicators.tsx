"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Indicator {
  label: string;
  value: string;
  status: "healthy" | "active" | "idle";
  pulse: boolean;
}

const indicators: Indicator[] = [
  { label: "Network", value: "98.2%", status: "healthy", pulse: true },
  { label: "Connectivity", value: "47.1k", status: "active", pulse: true },
  { label: "Systems", value: "All OK", status: "healthy", pulse: false },
];

const statusColors = {
  healthy: "#22c55e",
  active: "#4a9eff",
  idle: "#a0a0b0",
};

export default function StatusIndicators() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3"
    >
      {indicators.map((indicator, i) => (
        <motion.div
          key={indicator.label}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.6 + i * 0.15, duration: 0.5 }}
          className="group flex items-center gap-3 px-3 py-2 rounded-lg cursor-default"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.05)",
            backdropFilter: "blur(12px)",
          }}
        >
          <div className="relative flex items-center justify-center w-2 h-2">
            <div
              className="absolute inset-0 rounded-full"
              style={{ backgroundColor: statusColors[indicator.status] }}
            />
            {indicator.pulse && (
              <div
                className="absolute inset-0 rounded-full animate-ping opacity-40"
                style={{ backgroundColor: statusColors[indicator.status] }}
              />
            )}
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-[rgba(255,255,255,0.3)]">
              {indicator.label}
            </span>
            <span className="text-xs font-medium text-[rgba(255,255,255,0.7)] group-hover:text-white transition-colors">
              {indicator.value}
            </span>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

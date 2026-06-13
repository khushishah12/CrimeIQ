"use client";

import { motion } from "framer-motion";

export default function NextSection({ visible }: { visible: boolean }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-50 min-h-screen flex flex-col items-center justify-center px-6 py-32"
      style={{
        background:
          "linear-gradient(180deg, rgba(10,10,15,0) 0%, rgba(10,10,15,1) 30%)",
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[rgba(255,255,255,0.25)] font-mono">
            Intelligence Platform
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-6"
        >
          <span className="text-gradient-cool">
            Turn scattered crime data
          </span>
          <br />
          <span className="text-white">into actionable intelligence for Karnataka Police.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-base sm:text-lg text-[rgba(255,255,255,0.4)] max-w-xl mx-auto leading-relaxed font-light"
        >
           The Karnataka Police platform ingests millions of data points across
           police records, PCR dispatch, surveillance networks, and community reports —
           delivering real-time threat analysis to investigators across 30 districts.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 text-left"
        >
          {[
            {
              label: "Real-time Crime Mapping",
              desc: "Pinpoint incident hotspots as they emerge with sub-second latency.",
            },
            {
              label: "Predictive Threat Modeling",
              desc: "Forecast crime patterns and resource demands before they escalate.",
            },
            {
              label: "Community Intelligence",
              desc: "Connect citizens and law enforcement with transparent crime data.",
            },
          ].map((item, i) => (
            <div
              key={item.label}
              className="group p-6 rounded-xl transition-all duration-500 hover:bg-[rgba(255,255,255,0.03)]"
              style={{
                border: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4a9eff] to-[#a78bfa] flex items-center justify-center mb-4 text-sm font-bold text-white">
                {i + 1}
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">
                {item.label}
              </h3>
              <p className="text-xs leading-relaxed text-[rgba(255,255,255,0.35)]">
                {item.desc}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

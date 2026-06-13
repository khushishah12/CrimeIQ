"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const navItems = [
  { label: "Platform", href: "#" },
  { label: "Solutions", href: "#" },
  { label: "Developers", href: "#" },
  { label: "About", href: "#" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <nav
        className={`mx-auto max-w-7xl flex items-center justify-between rounded-2xl px-6 py-3 transition-all duration-700 ${
          scrolled
            ? "bg-[rgba(10,10,15,0.8)] shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-[rgba(255,255,255,0.06)]"
            : "bg-transparent"
        }`}
        style={{
          backdropFilter: scrolled ? "blur(24px) saturate(1.8)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(24px) saturate(1.8)" : "none",
        }}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff7a45] to-[#ffd700]">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#0a0a0f"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-tight">
            Crime<span className="text-[#ff7a45]">IQ</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + i * 0.1, duration: 0.5 }}
              className="text-sm text-[rgba(255,255,255,0.5)] hover:text-white transition-colors duration-300"
            >
              {item.label}
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <button className="hidden sm:inline-flex text-sm text-[rgba(255,255,255,0.5)] hover:text-white transition-colors duration-300 px-4 py-2">
            Sign In
          </button>
          <button className="text-sm font-medium px-5 py-2 rounded-full bg-white text-[#0a0a0f] hover:bg-[rgba(255,255,255,0.9)] transition-all duration-300 shadow-lg shadow-white/10">
            Get Started
          </button>
        </motion.div>
      </nav>
    </motion.header>
  );
}

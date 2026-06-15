"use client";

import { useMemo } from "react";

const FULL_TEXT = "KARNATAKA";

export default function KarnatakaTypewriter({ phase = 0 }: { phase?: number }) {
  const p = Math.max(0, Math.min(1, phase));
  const lettersCount = Math.floor(p * FULL_TEXT.length);
  const showCursor = lettersCount < FULL_TEXT.length && p > 0;
  const letters = useMemo(() => FULL_TEXT.split(""), []);
  const opacity = Math.max(0, Math.min(1, p));

  return (
    <div
      className="fixed inset-0 flex items-center justify-center"
      style={{
        zIndex: 50,
        pointerEvents: "none",
        opacity,
        transition: "opacity 0.3s ease",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 50%, rgba(10,10,15,0.55) 0%, rgba(10,10,15,0.3) 50%, transparent 70%)",
          transition: "opacity 0.5s ease",
        }}
      />
      <div className="text-center px-6 relative" style={{ zIndex: 1 }}>
        <div className="relative inline-block">
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-[0.08em]"
            style={{
              transform: opacity > 0 ? "translateY(0)" : "translateY(40px)",
              transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
              color: "#ffffff",
              textShadow: "0 0 60px rgba(255,215,0,0.5), 0 0 120px rgba(255,122,69,0.3), 0 2px 4px rgba(0,0,0,0.5)",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #ffd700 0%, #ffb347 30%, #ff7a45 60%, #ffd700 100%)",
                backgroundSize: "200% 100%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                display: "inline-block",
                letterSpacing: "0.12em",
              }}
            >
              {letters.map((ch, i) => {
                const visible = i < lettersCount;
                return (
                  <span
                    key={i}
                    style={{
                      display: "inline-block",
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateY(0) scale(1)" : "translateY(12px) scale(0.8)",
                      transition: "opacity 300ms cubic-bezier(0.16,1,0.3,1), transform 350ms cubic-bezier(0.16,1,0.3,1)",
                      filter: visible ? "brightness(1.2)" : "brightness(0.3)",
                    }}
                  >
                    {ch}
                  </span>
                );
              })}
            </span>
            {showCursor && (
              <span
                className="inline-block align-middle"
                style={{
                  width: 4,
                  height: "0.75em",
                  marginLeft: 4,
                  background: "#ffd700",
                  boxShadow: "0 0 12px rgba(255,215,0,0.9), 0 0 24px rgba(255,215,0,0.4)",
                  animation: "kt-cursor-blink 0.8s infinite",
                  borderRadius: 1,
                }}
              />
            )}
          </h2>
          <div
            className="h-px mx-auto mt-6"
            style={{
              maxWidth: 320,
              transform: phase > 0.7 ? "scaleX(1)" : "scaleX(0)",
              opacity: phase > 0.7 ? 1 : 0,
              transition: "transform 1.2s cubic-bezier(0.16,1,0.3,1), opacity 1.2s cubic-bezier(0.16,1,0.3,1)",
              background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.6), rgba(255,122,69,0.8), rgba(255,215,0,0.6), transparent)",
              transformOrigin: "center",
              height: 2,
              boxShadow: "0 0 8px rgba(255,215,0,0.3)",
            }}
          />
        </div>
      </div>
      <style>{`
        @keyframes kt-cursor-blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

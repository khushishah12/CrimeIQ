"use client";

import { useMemo } from "react";
import { Html } from "@react-three/drei";
import { DISTRICTS } from "./KarnatakaData";

export default function KarnatakaDistrictLabels({ revealPhase = 0 }: { revealPhase?: number }) {
  const labelOrder = useMemo(() => {
    const indices = DISTRICTS.map((_, i) => i);
    const centers = DISTRICTS.map((d) => d.center);
    const cx = centers.reduce((s, c) => s + c[0], 0) / centers.length;
    const cz = centers.reduce((s, c) => s + c[2], 0) / centers.length;
    indices.sort((a, b) => {
      const da = Math.hypot(centers[a][0] - cx, centers[a][2] - cz);
      const db = Math.hypot(centers[b][0] - cx, centers[b][2] - cz);
      return da - db;
    });
    return indices;
  }, []);

  const visibleCount = Math.floor(revealPhase * DISTRICTS.length);

  return (
    <group>
      {DISTRICTS.map((district, rawIdx) => {
        const sortedIdx = labelOrder.indexOf(rawIdx);
        const localPhase = Math.max(0, Math.min(1, (visibleCount - sortedIdx) / 3));
        const opacity = Math.max(0, Math.min(1, (localPhase - 0.1) / 0.6));
        const yOffset = (Math.sin(sortedIdx * 1.7) * 0.3 + 0.5) * localPhase;

        return (
          <Html
            key={district.name}
            position={[district.center[0], district.center[1] + 0.4 + yOffset, district.center[2]]}
            center
            distanceFactor={4}
            occlude={false}
          >
            <div style={{
              opacity,
              transform: `translateY(${(1 - localPhase) * 12}px)`,
              transition: "opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
              pointerEvents: "none",
              userSelect: "none",
              textAlign: "center",
            }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "4px 10px",
                borderRadius: "4px",
                background: "rgba(10, 10, 30, 0.3)",
                backdropFilter: "blur(4px)",
                border: "1px solid rgba(100, 200, 255, 0.08)",
              }}>
                <div style={{
                  width: 4,
                  height: 4,
                  borderRadius: "50%",
                  background: "rgba(100, 200, 255, 0.6)",
                  boxShadow: "0 0 6px rgba(100, 200, 255, 0.4)",
                  flexShrink: 0,
                }} />
                <span style={{
                  fontFamily: "'Inter', 'SF Mono', monospace",
                  fontSize: "10px",
                  fontWeight: 300,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(180, 230, 255, 0.8)",
                  textShadow: "0 0 12px rgba(100, 200, 255, 0.2), 0 0 40px rgba(100, 200, 255, 0.05)",
                }}>
                  {district.name}
                </span>
              </div>
            </div>
          </Html>
        );
      })}
    </group>
  );
}

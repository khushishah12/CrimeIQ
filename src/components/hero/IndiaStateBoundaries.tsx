"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STATE_BOUNDARIES } from "./IndiaMapData";

export default function IndiaStateBoundaries({
  phase = 0,
  nonKarnatakaFade = 1,
  hoveredState = -1,
}: {
  phase: number;
  nonKarnatakaFade?: number;
  hoveredState?: number;
}) {
  const lineRef = useRef<THREE.LineSegments>(null);
  const timeRef = useRef(0);

  const geomData = useMemo(() => {
    const allPoints: number[] = [];
    const allColors: number[] = [];

    const stateColors = [
      [0.2, 0.8, 1.0],
      [0.3, 0.9, 0.7],
      [0.6, 0.4, 1.0],
      [0.1, 0.7, 0.9],
      [1.0, 0.6, 0.2],
      [0.8, 0.3, 1.0],
      [0.2, 1.0, 0.6],
    ];

    const karnatakaIdx = STATE_BOUNDARIES.findIndex((s) => s.label === "Karnataka");

    STATE_BOUNDARIES.forEach((state, idx) => {
      const pts = state.points;
      const baseCol = stateColors[idx % stateColors.length];
      const isKarnataka = idx === karnatakaIdx;
      for (let i = 0; i < pts.length; i++) {
        const curr = pts[i];
        const next = pts[(i + 1) % pts.length];
        allPoints.push(curr[0] * 1.4, 0.05, curr[1] * 1.4);
        allPoints.push(next[0] * 1.4, 0.05, next[1] * 1.4);
        const fade = isKarnataka ? 1 : 0.5;
        allColors.push(baseCol[0] * fade, baseCol[1] * fade, baseCol[2] * fade);
        allColors.push(baseCol[0] * fade, baseCol[1] * fade, baseCol[2] * fade);
      }
    });

    return { points: new Float32Array(allPoints), colors: new Float32Array(allColors) };
  }, []);

  useFrame(({ clock }) => {
    const lines = lineRef.current;
    if (!lines) return;
    const mat = lines.material as THREE.LineBasicMaterial;
    timeRef.current = clock.getElapsedTime();

    const reveal = Math.max(0, Math.min(1, (phase - 0.2) / 0.8));
    const hoverPulse = hoveredState >= 0 ? Math.sin(timeRef.current * 2) * 0.3 + 0.7 : 0;
    const hoverBoost = hoveredState >= 0 ? 0.3 + hoverPulse * 0.4 : 0;
    mat.opacity = Math.min(1, reveal * 0.6 * nonKarnatakaFade + hoverBoost);
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[geomData.points, 3]} />
        <bufferAttribute attach="attributes-color" args={[geomData.colors, 3]} />
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} linewidth={2} />
    </lineSegments>
  );
}

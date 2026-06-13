"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { pointInKarnataka } from "./KarnatakaData";

const INDICATOR_COUNT = 400;
const SCALE = 1.4;

export default function ReportIndicators({ density = 0 }: { density?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(INDICATOR_COUNT * 3);
    const col = new Float32Array(INDICATOR_COUNT * 3);
    const siz = new Float32Array(INDICATOR_COUNT);

    const bbox = { minX: -4.2, maxX: -1.4, minZ: -5.6, maxZ: -3.0 };
    const w = bbox.maxX - bbox.minX;
    const h = bbox.maxZ - bbox.minZ;

    let placed = 0;
    for (let attempt = 0; attempt < INDICATOR_COUNT * 10 && placed < INDICATOR_COUNT; attempt++) {
      const px = bbox.minX + Math.random() * w;
      const pz = bbox.minZ + Math.random() * h;
      if (!pointInKarnataka(px, pz)) continue;

      const i3 = placed * 3;
      pos[i3] = px * SCALE;
      pos[i3 + 1] = 0.08 + Math.random() * 0.3;
      pos[i3 + 2] = pz * SCALE;

      const warm = Math.random() > 0.5;
      if (warm) {
        col[i3] = 1.0;
        col[i3 + 1] = 0.5 + Math.random() * 0.3;
        col[i3 + 2] = 0.1 + Math.random() * 0.2;
      } else {
        col[i3] = 0.2;
        col[i3 + 1] = 0.7 + Math.random() * 0.3;
        col[i3 + 2] = 1.0;
      }

      siz[placed] = 0.03 + Math.random() * 0.06;
      placed++;
    }

    for (let i = placed; i < INDICATOR_COUNT; i++) {
      pos[i * 3 + 1] = -100;
    }

    return { positions: pos, colors: col, sizes: siz };
  }, []);

  useFrame(({ clock }) => {
    const points = pointsRef.current;
    if (!points) return;
    const mat = points.material as THREE.PointsMaterial;
    const op = Math.max(0, Math.min(1, (density - 0.15) / 0.7));
    mat.opacity = op * 0.65;

    const geo = points.geometry;
    const sizAttr = geo.attributes.size;
    if (sizAttr) {
      const arr = sizAttr.array as Float32Array;
      const t = clock.getElapsedTime();
      for (let i = 0; i < INDICATOR_COUNT; i++) {
        if (arr[i] > 0.01) {
          const pulse = Math.sin(t * 0.6 + i * 0.15) * 0.3 + 0.7;
          arr[i] = sizes[i] * pulse;
        }
      }
      sizAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        vertexColors
        sizeAttenuation
      />
    </points>
  );
}

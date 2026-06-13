"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { KARNATAKA_BOUNDARY, DISTRICT_BOUNDARY_SEGMENTS } from "./KarnatakaData";

const VERTICES_PER_SEGMENT = 2;
const STATE_EDGE_COUNT = KARNATAKA_BOUNDARY.length;

export default function KarnatakaDistricts({ drawPhase = 0, highlight = 0 }: { drawPhase?: number; highlight?: number }) {
  const lineRef = useRef<THREE.LineSegments>(null);

  const { vertices, colors } = useMemo(() => {
    const pts: number[] = [];
    const cols: number[] = [];

    for (let i = 0; i < STATE_EDGE_COUNT; i++) {
      const a = KARNATAKA_BOUNDARY[i];
      const b = KARNATAKA_BOUNDARY[(i + 1) % STATE_EDGE_COUNT];
      pts.push(a[0], a[1] + 0.02, a[2], b[0], b[1] + 0.02, b[2]);
      cols.push(0.15, 0.75, 1.0, 0.15, 0.75, 1.0);
    }

    for (const [a, b] of DISTRICT_BOUNDARY_SEGMENTS) {
      pts.push(a[0], a[1] + 0.02, a[2], b[0], b[1] + 0.02, b[2]);
      cols.push(0.1, 0.65, 0.95, 0.1, 0.65, 0.95);
    }

    return {
      vertices: new Float32Array(pts),
      colors: new Float32Array(cols),
    };
  }, []);

  const totalVertices = vertices.length / 3;
  const totalSegments = totalVertices / VERTICES_PER_SEGMENT;

  useFrame(() => {
    const lines = lineRef.current;
    if (!lines) return;

    const geo = lines.geometry;
    const drawCount = Math.floor(drawPhase * totalVertices);
    const clampedCount = Math.max(0, Math.min(drawCount, totalVertices));
    geo.setDrawRange(0, clampedCount * 2);

    const mat = lines.material as THREE.LineBasicMaterial;
    const glowFactor = 0.4 + highlight * 0.6;
    mat.opacity = Math.min(1, drawPhase * 1.5) * glowFactor * 0.7;
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[vertices, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} />
    </lineSegments>
  );
}

"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function DigitalGrid({ phase = 0 }: { phase: number }) {
  const gridRef = useRef<THREE.LineSegments>(null);
  const ringRef = useRef<THREE.LineLoop>(null);

  const gridPositions = useMemo(() => {
    const pts: number[] = [];
    const size = 16;
    const steps = 20;
    const spacing = size / steps;

    for (let i = -steps / 2; i <= steps / 2; i++) {
      const pos = i * spacing;
      pts.push(-size / 2, 0, pos, size / 2, 0, pos);
      pts.push(pos, 0, -size / 2, pos, 0, size / 2);
    }

    return new Float32Array(pts);
  }, []);

  const ringPositions = useMemo(() => {
    const pts: number[] = [];
    const rings = 5;
    for (let r = 1; r <= rings; r++) {
      const radius = r * 1.8;
      const segments = 48;
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        pts.push(Math.cos(theta) * radius, 0, Math.sin(theta) * radius);
      }
    }
    return new Float32Array(pts);
  }, []);

  useFrame(() => {
    const grid = gridRef.current;
    if (grid) {
      const mat = grid.material as THREE.LineBasicMaterial;
      mat.opacity = Math.max(0, Math.min(1, (phase - 0.1) / 0.8)) * 0.15;
    }
  });

  const gridOpacity = Math.max(0, Math.min(1, (phase - 0.1) / 0.8)) * 0.15;

  return (
    <group>
      <lineSegments ref={gridRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[gridPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4a9eff" transparent opacity={gridOpacity} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[ringPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4a9eff" transparent opacity={gridOpacity * 1.5} depthWrite={false} blending={THREE.AdditiveBlending} />
      </lineSegments>
    </group>
  );
}

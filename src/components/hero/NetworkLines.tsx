"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CLUSTER_COUNT = 100;
const CONNECT_DIST = 6;
const CITY_SIZE = 7;
const BLOCK_SIZE = 4;
const HALF = Math.floor(CITY_SIZE / 2);

function random(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

interface Cluster {
  x: number;
  y: number;
  z: number;
}

function generateClusters(): Cluster[] {
  const clusters: Cluster[] = [];
  for (let i = 0; i < CLUSTER_COUNT; i++) {
    clusters.push({
      x: random(-HALF * BLOCK_SIZE, HALF * BLOCK_SIZE),
      y: random(0.3, 5),
      z: random(-HALF * BLOCK_SIZE, HALF * BLOCK_SIZE),
    });
  }
  return clusters;
}

export default function NetworkLines({ density = 0 }: { density: number }) {
  const lineRef = useRef<THREE.LineSegments>(null);

  const { positions, colors } = useMemo(() => {
    const clusters = generateClusters();
    const pairs: { a: number; b: number; dist: number }[] = [];

    for (let i = 0; i < CLUSTER_COUNT; i++) {
      for (let j = i + 1; j < CLUSTER_COUNT; j++) {
        const dx = clusters[i].x - clusters[j].x;
        const dy = clusters[i].y - clusters[j].y;
        const dz = clusters[i].z - clusters[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < CONNECT_DIST) {
          pairs.push({ a: i, b: j, dist });
        }
      }
    }

    const pos = new Float32Array(pairs.length * 6);
    const col = new Float32Array(pairs.length * 6);

    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      const i6 = i * 6;
      pos[i6] = clusters[p.a].x;
      pos[i6 + 1] = clusters[p.a].y;
      pos[i6 + 2] = clusters[p.a].z;
      pos[i6 + 3] = clusters[p.b].x;
      pos[i6 + 4] = clusters[p.b].y;
      pos[i6 + 5] = clusters[p.b].z;

      const alpha = Math.max(0, 1 - p.dist / CONNECT_DIST) * 0.4;
      col[i6] = 0.3;
      col[i6 + 1] = 0.7;
      col[i6 + 2] = 1;
      col[i6 + 3] = 0.3;
      col[i6 + 4] = 0.7;
      col[i6 + 5] = 1;
    }

    return { positions: pos, colors: col };
  }, []);

  useFrame(() => {
    const lines = lineRef.current;
    if (!lines) return;
    const mat = lines.material as THREE.LineBasicMaterial;

    const threshold = 0.3;
    const lineOpacity = Math.max(0, Math.min(1, (density - threshold) / (1 - threshold)));
    mat.opacity = lineOpacity * 0.15;
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <lineBasicMaterial
        vertexColors
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}

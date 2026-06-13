"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Route {
  start: [number, number, number];
  end: [number, number, number];
  cp1: [number, number, number];
  cp2: [number, number, number];
}

const ROUTES: Route[] = [
  { start: [-1.5, 0.2, 6.5], end: [-3.5, 0.2, 1.0], cp1: [-0.5, 1.5, 4.5], cp2: [-4.5, 1.5, 3.0] },
  { start: [-3.5, 0.2, 1.0], end: [-1.5, 0.2, -4.0], cp1: [-4.0, 1.5, -1.0], cp2: [-0.5, 1.5, -2.0] },
  { start: [-1.5, 0.2, -4.0], end: [1.5, 0.2, -4.5], cp1: [0.0, 1.2, -3.5], cp2: [0.0, 1.2, -5.0] },
  { start: [-1.5, 0.2, 6.5], end: [3.5, 0.2, 0.5], cp1: [0.5, 2.0, 5.0], cp2: [2.0, 2.0, 2.0] },
  { start: [-3.5, 0.2, 1.0], end: [1.5, 0.2, -4.5], cp1: [-1.0, 2.0, -1.0], cp2: [0.0, 2.0, -3.0] },
];

const PARTICLES_PER_ROUTE = 120;
const SCALE = 1.4;

function cubicBezier(t: number, p0: number, p1: number, p2: number, p3: number): number {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

function computePosition(route: Route, t: number): [number, number, number] {
  return [
    cubicBezier(t, route.start[0], route.cp1[0], route.cp2[0], route.end[0]) * SCALE,
    cubicBezier(t, route.start[1], route.cp1[1], route.cp2[1], route.end[1]) * SCALE + 0.3,
    cubicBezier(t, route.start[2], route.cp1[2], route.cp2[2], route.end[2]) * SCALE,
  ];
}

export default function DataStreams({ phase = 0 }: { phase: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(ROUTES.length * PARTICLES_PER_ROUTE * 3);
    const col = new Float32Array(ROUTES.length * PARTICLES_PER_ROUTE * 3);
    for (let r = 0; r < ROUTES.length; r++) {
      for (let i = 0; i < PARTICLES_PER_ROUTE; i++) {
        const idx = (r * PARTICLES_PER_ROUTE + i) * 3;
        const t = i / PARTICLES_PER_ROUTE;
        const [x, y, z] = computePosition(ROUTES[r], t);
        pos[idx] = x;
        pos[idx + 1] = y;
        pos[idx + 2] = z;
        const hue = 0.35 + r * 0.08;
        col[idx] = 0.2 + Math.sin(hue) * 0.3;
        col[idx + 1] = 0.6 + Math.cos(hue) * 0.3;
        col[idx + 2] = 1.0;
      }
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame(({ clock }) => {
    const points = pointsRef.current;
    if (!points) return;
    const mat = points.material as THREE.PointsMaterial;
    const op = Math.max(0, Math.min(1, (phase - 0.4) / 0.5));
    mat.opacity = op * 0.6;

    const geo = points.geometry;
    const pos = geo.attributes.position.array as Float32Array;
    const t = clock.getElapsedTime();

    for (let r = 0; r < ROUTES.length; r++) {
      for (let i = 0; i < PARTICLES_PER_ROUTE; i++) {
        const idx = (r * PARTICLES_PER_ROUTE + i) * 3;
        const offset = (t * 0.06 + i / PARTICLES_PER_ROUTE + r * 0.2) % 1;
        const [x, y, z] = computePosition(ROUTES[r], offset);
        pos[idx] = x;
        pos[idx + 1] = y;
        pos[idx + 2] = z;
      }
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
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

"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 2500;

function random(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function DissolutionParticles({
  phase,
}: {
  phase: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const startTime = useRef(0);
  const hasStarted = useRef(false);

  const { positions, velocities, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const vel = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const siz = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = random(-0.5, 0.5);
      pos[i3 + 1] = random(-0.7, 0.7);
      pos[i3 + 2] = random(-0.3, 0.3);
      const theta = random(0, Math.PI * 2);
      const phi = random(0, Math.PI);
      const speed = random(2, 8);
      vel[i3] = Math.sin(theta) * Math.sin(phi) * speed;
      vel[i3 + 1] = Math.cos(phi) * speed;
      vel[i3 + 2] = Math.cos(theta) * Math.sin(phi) * speed;
      const hue = random(0.08, 0.12);
      col[i3] = 1;
      col[i3 + 1] = 0.7 + Math.random() * 0.3;
      col[i3 + 2] = 0.3 + Math.random() * 0.3;
      siz[i] = random(0.02, 0.08);
    }
    return { positions: pos, velocities: vel, colors: col, sizes: siz };
  }, []);

  useFrame(({ clock }) => {
    const points = pointsRef.current;
    if (!points) return;

    const t = phase;

    if (t > 0.01 && !hasStarted.current) {
      hasStarted.current = true;
      startTime.current = clock.getElapsedTime();
    }

    const localTime = clock.getElapsedTime() - startTime.current;
    const geo = points.geometry;
    const pos = geo.attributes.position.array as Float32Array;
    const mat = points.material as THREE.PointsMaterial;

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      const dt = Math.min(t * 3, 1);
      const drag = Math.max(0.01, 1 - dt * 0.6);
      pos[i3] += velocities[i3] * 0.008 * dt * drag;
      pos[i3 + 1] += velocities[i3 + 1] * 0.008 * dt * drag + Math.sin(localTime * 0.3 + i * 0.01) * 0.001;
      pos[i3 + 2] += velocities[i3 + 2] * 0.008 * dt * drag;
      velocities[i3] *= 0.995;
      velocities[i3 + 1] *= 0.995;
      velocities[i3 + 2] *= 0.995;
    }

    geo.attributes.position.needsUpdate = true;

    const opacity = Math.min(t * 3, 1) * (1 - Math.max(0, t - 0.7) / 0.3);
    mat.opacity = opacity;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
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

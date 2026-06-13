"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COUNT = 800;

function random(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function DataFlowParticles({
  active,
}: {
  active: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities, colors, sizes } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const vel = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const siz = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = random(-16, 16);
      pos[i3 + 1] = random(0.2, 3);
      pos[i3 + 2] = random(-16, 16);
      const angle = Math.atan2(pos[i3 + 2], pos[i3]);
      vel[i3] = Math.cos(angle) * random(0.2, 0.8);
      vel[i3 + 1] = random(-0.05, 0.05);
      vel[i3 + 2] = Math.sin(angle) * random(0.2, 0.8);
      col[i3] = 0.3 + Math.random() * 0.2;
      col[i3 + 1] = 0.5 + Math.random() * 0.3;
      col[i3 + 2] = 0.8 + Math.random() * 0.2;
      siz[i] = random(0.03, 0.07);
    }
    return { positions: pos, velocities: vel, colors: col, sizes: siz };
  }, []);

  useFrame(() => {
    const points = pointsRef.current;
    if (!points) return;
    const mat = points.material as THREE.PointsMaterial;
    if (!active) {
      mat.opacity = 0;
      return;
    }

    mat.opacity = 0.4;
    const geo = points.geometry;
    const pos = geo.attributes.position.array as Float32Array;
    const limit = 16;

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      pos[i3] += velocities[i3] * 0.008;
      pos[i3 + 1] += Math.sin(pos[i3] * 0.5 + Date.now() * 0.0003) * 0.002;
      pos[i3 + 2] += velocities[i3 + 2] * 0.008;
      if (Math.abs(pos[i3]) > limit) {
        pos[i3] = -Math.sign(pos[i3]) * limit;
        pos[i3 + 2] = random(-limit, limit);
      }
      if (Math.abs(pos[i3 + 2]) > limit) {
        pos[i3 + 2] = -Math.sign(pos[i3 + 2]) * limit;
        pos[i3] = random(-limit, limit);
      }
      if (pos[i3 + 1] > 3 || pos[i3 + 1] < 0.2) {
        velocities[i3 + 1] *= -1;
      }
    }
    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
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

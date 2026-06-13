"use client";

import { useMemo } from "react";
import * as THREE from "three";

export default function StarField() {
  const positions = useMemo(() => {
    const count = 2000;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 60 + Math.random() * 30;
      pos[i3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i3 + 1] = Math.abs(r * Math.cos(phi));
      pos[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return pos;
  }, []);

  const sizes = useMemo(() => {
    const s = new Float32Array(2000);
    for (let i = 0; i < 2000; i++) s[i] = 0.04 + Math.random() * 0.12;
    return s;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial size={0.1} color="#ffffff" transparent opacity={0.5} sizeAttenuation depthWrite={false} />
    </points>
  );
}

"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { INDIA_OUTLINE_RAW } from "./IndiaMapData";

const SCALE_OUT = 1.4;

export default function IndiaFill({ fade = 1 }: { fade?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const shape = useMemo(() => {
    const s = new THREE.Shape();
    INDIA_OUTLINE_RAW.forEach(([x, z], i) => {
      const px = x * SCALE_OUT;
      const pz = z * SCALE_OUT;
      if (i === 0) s.moveTo(px, pz);
      else s.lineTo(px, pz);
    });
    s.closePath();
    return s;
  }, []);

  const geo = useMemo(() => new THREE.ShapeGeometry(shape), [shape]);

  useFrame(() => {
    const op = Math.max(0, Math.min(1, (fade - 0.05) / 0.8));
    if (meshRef.current) {
      const m = meshRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = op * 0.08;
    }
    if (glowRef.current) {
      const m = glowRef.current.material as THREE.MeshBasicMaterial;
      m.opacity = op * 0.04;
      const s = 1 + (1 - op) * 0.02;
      glowRef.current.scale.setScalar(s);
    }
  });

  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
      <mesh ref={meshRef} geometry={geo}>
        <meshBasicMaterial color="#0a2a5a" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh ref={glowRef} geometry={geo}>
        <meshBasicMaterial color="#1a4a8a" transparent opacity={0} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

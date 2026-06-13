"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { KARNATAKA_BOUNDARY } from "./KarnatakaData";

export default function KarnatakaGlow({ intensity = 0 }: { intensity?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const shape = useMemo(() => {
    const s = new THREE.Shape();
    const pts = KARNATAKA_BOUNDARY;
    s.moveTo(pts[0][0], pts[0][2]);
    for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][2]);
    s.closePath();
    return s;
  }, []);

  const geo = useMemo(() => new THREE.ShapeGeometry(shape), [shape]);

  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const mat = mesh.material as THREE.MeshBasicMaterial;
    const op = Math.max(0, Math.min(1, (intensity - 0.1) / 0.8));
    mat.opacity = op * 0.12;
    const scale = 1 + (1 - op) * 0.08;
    mesh.scale.setScalar(scale);
  });

  return (
    <mesh ref={meshRef} geometry={geo} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
      <meshBasicMaterial
        color="#4a9eff"
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

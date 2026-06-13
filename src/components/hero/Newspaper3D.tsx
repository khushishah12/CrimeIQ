"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const START_POS = new THREE.Vector3(0, 2.5, 7);
const END_POS = new THREE.Vector3(0, 0, 1.5);
const START_SCALE = 0.02;
const END_SCALE = 2.4;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function Newspaper3D({ phase, dissolve = 0 }: { phase: number; dissolve?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const origRef = useRef<Float32Array | null>(null);
  const matRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(1, 1.4, 12, 16);
    geo.translate(0, 0, 0);
    return geo;
  }, []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    const mat = matRef.current;
    if (!mesh) return;

    const t = Math.max(0, Math.min(1, phase));
    const et = easeInOutCubic(t);

    if (mat) {
      mat.opacity = Math.max(0, 1 - dissolve * 1.5);
      mat.transparent = dissolve > 0.01 || t < 1;
    }

    mesh.position.lerpVectors(START_POS, END_POS, et);

    const s = START_SCALE + (END_SCALE - START_SCALE) * et;
    mesh.scale.setScalar(s);

    if (t < 0.6) {
      mesh.rotation.x = Math.sin(t * Math.PI * 5) * 0.5 * (1 - t);
      mesh.rotation.y = t * Math.PI * 4 + Math.sin(t * Math.PI * 2) * 0.3;
      mesh.rotation.z = Math.cos(t * Math.PI * 3.5) * 0.4 * (1 - t);
    } else {
      const settleT = (t - 0.6) / 0.4;
      const st = easeOutCubic(settleT);
      mesh.rotation.x *= 0.95;
      mesh.rotation.y += (Math.PI - mesh.rotation.y) * 0.05;
      mesh.rotation.z *= 0.95;
      mesh.position.y += Math.sin(clock.getElapsedTime() * 0.5) * 0.003 * (1 - st);
    }

    const geo = mesh.geometry as THREE.PlaneGeometry;
    const pos = geo.attributes.position.array as Float32Array;
    if (!origRef.current) {
      origRef.current = new Float32Array(pos);
    }
    const orig = origRef.current;
    const time = clock.getElapsedTime();

    for (let i = 0; i < pos.length / 3; i++) {
      const i3 = i * 3;
      const ox = orig[i3];
      const oy = orig[i3 + 1];
      const fold = Math.sin(ox * 5 + time * 1.2) * 0.025 * (1 - t * 0.6);
      const flutter = Math.sin(oy * 6 + time * 1.8) * 0.012 * Math.max(0, 1 - t * 1.2);
      const wind = Math.sin(ox * 3 + oy * 2 + time * 0.6) * 0.008;
      pos[i3] = ox;
      pos[i3 + 1] = oy;
      pos[i3 + 2] = fold + flutter + wind;
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshPhysicalMaterial
        ref={matRef}
        color="#f2ede4"
        roughness={0.65}
        metalness={0}
        side={THREE.DoubleSide}
        clearcoat={0.04}
        clearcoatRoughness={0.8}
        envMapIntensity={0.3}
        transparent
      />
    </mesh>
  );
}

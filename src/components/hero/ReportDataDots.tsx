"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { generateMapPositions, pointInPolygon, STATE_BOUNDARIES } from "./IndiaMapData";

const DOT_COUNT = 3000;
const CITY_SIZE = 7;
const BLOCK_SIZE = 4;
const HALF = Math.floor(CITY_SIZE / 2);
const LIMIT = HALF * BLOCK_SIZE + 2;

function random(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function generateCityPositions(): Float32Array {
  const pos = new Float32Array(DOT_COUNT * 3);
  for (let i = 0; i < DOT_COUNT; i++) {
    const i3 = i * 3;
    const roll = Math.random();
    if (roll < 0.4) {
      const ix = Math.floor(random(-HALF, HALF + 1));
      const iz = Math.floor(random(-HALF, HALF + 1));
      pos[i3] = ix * BLOCK_SIZE + random(-1, 1);
      pos[i3 + 1] = random(0.8, 5.5);
      pos[i3 + 2] = iz * BLOCK_SIZE + random(-1, 1);
    } else if (roll < 0.6) {
      const axis = Math.random() > 0.5 ? "x" : "z";
      const lane = Math.floor(random(-HALF - 1, HALF + 2)) * BLOCK_SIZE;
      const along = random(-LIMIT, LIMIT);
      pos[i3] = axis === "x" ? along : lane + random(-0.3, 0.3);
      pos[i3 + 1] = random(0.05, 0.15);
      pos[i3 + 2] = axis === "z" ? along : lane + random(-0.3, 0.3);
    } else if (roll < 0.8) {
      const ix = Math.floor(random(-HALF, HALF + 1));
      const iz = Math.floor(random(-HALF, HALF + 1));
      pos[i3] = ix * BLOCK_SIZE + random(-1.8, 1.8);
      pos[i3 + 1] = random(2.5, 6);
      pos[i3 + 2] = iz * BLOCK_SIZE + random(-1.8, 1.8);
    } else {
      const angle = random(0, Math.PI * 2);
      const dist = random(0, LIMIT * 0.7);
      pos[i3] = Math.cos(angle) * dist;
      pos[i3 + 1] = random(7, 14);
      pos[i3 + 2] = Math.sin(angle) * dist;
    }
  }
  const dists = new Float32Array(DOT_COUNT);
  for (let i = 0; i < DOT_COUNT; i++) {
    const i3 = i * 3;
    dists[i] = Math.sqrt(pos[i3] * pos[i3] + pos[i3 + 2] * pos[i3 + 2]);
  }
  const indices = Array.from({ length: DOT_COUNT }, (_, i) => i);
  indices.sort((a, b) => dists[a] - dists[b]);
  const sorted = new Float32Array(DOT_COUNT * 3);
  for (let i = 0; i < DOT_COUNT; i++) {
    const i3 = i * 3;
    const si3 = indices[i] * 3;
    sorted[i3] = pos[si3];
    sorted[i3 + 1] = pos[si3 + 1];
    sorted[i3 + 2] = pos[si3 + 2];
  }
  return sorted;
}

export default function ReportDataDots({
  density = 0,
  morphPhase = 0,
  karnatakaBoost = 0,
}: {
  density: number;
  morphPhase?: number;
  karnatakaBoost?: number;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const morphTime = useRef(0);

  const cityPositions = useMemo(() => generateCityPositions(), []);

  const mapPositions = useMemo(() => {
    const mapData = generateMapPositions(DOT_COUNT);
    const pos = new Float32Array(DOT_COUNT * 3);
    for (let i = 0; i < DOT_COUNT; i++) {
      const i3 = i * 3;
      pos[i3] = mapData[i].x * 1.4;
      pos[i3 + 1] = random(0.1, 0.8);
      pos[i3 + 2] = mapData[i].z * 1.4;
    }
    return pos;
  }, []);

  const { colors, sizes } = useMemo(() => {
    const col = new Float32Array(DOT_COUNT * 3);
    const siz = new Float32Array(DOT_COUNT);
    for (let i = 0; i < DOT_COUNT; i++) {
      const i3 = i * 3;
      col[i3] = 1;
      col[i3 + 1] = 0.55 + Math.random() * 0.35;
      col[i3 + 2] = 0.15 + Math.random() * 0.3;
      siz[i] = random(0.04, 0.12);
    }
    return { colors: col, sizes: siz };
  }, []);

  const current = useMemo(() => new Float32Array(DOT_COUNT * 3), []);

  useFrame(({ clock }) => {
    const points = pointsRef.current;
    if (!points) return;
    const mat = points.material as THREE.PointsMaterial;

    const visibleCount = Math.floor(density * DOT_COUNT);
    const batchOpacity = Math.max(0, Math.min(1, (density - 0.05) / 0.95));
    mat.opacity = batchOpacity * 0.85;

    const mp = Math.max(0, Math.min(1, morphPhase));
    const morphEased = mp < 0.5
      ? 2 * mp * mp
      : 1 - Math.pow(-2 * mp + 2, 2) / 2;

    const geo = points.geometry;
    const pos = geo.attributes.position.array as Float32Array;
    const t = clock.getElapsedTime();

    if (mp > 0.001 && morphTime.current < 0.001) {
      for (let i = 0; i < DOT_COUNT * 3; i++) {
        current[i] = cityPositions[i];
      }
    }

    morphTime.current = mp;

    for (let i = 0; i < DOT_COUNT; i++) {
      const i3 = i * 3;
      const targetX = cityPositions[i3] + (mapPositions[i3] - cityPositions[i3]) * morphEased;
      const targetY = cityPositions[i3 + 1] + (mapPositions[i3 + 1] - cityPositions[i3 + 1]) * morphEased;
      const targetZ = cityPositions[i3 + 2] + (mapPositions[i3 + 2] - cityPositions[i3 + 2]) * morphEased;

      current[i3] += (targetX - current[i3]) * 0.04;
      current[i3 + 1] += (targetY - current[i3 + 1]) * 0.04;
      current[i3 + 2] += (targetZ - current[i3 + 2]) * 0.04;

      pos[i3] = current[i3];
      pos[i3 + 1] = current[i3 + 1];
      pos[i3 + 2] = current[i3 + 2];
    }
    geo.attributes.position.needsUpdate = true;

    const sizAttr = geo.attributes.size;
    if (sizAttr) {
      const arr = sizAttr.array as Float32Array;
      for (let i = 0; i < DOT_COUNT; i++) {
        const base = sizes[i];
        const pulse = Math.sin(t * 0.5 + i * 0.05) * 0.3 + 0.7;
        const isOn = i < visibleCount;
        arr[i] = isOn ? base * pulse : 0;
      }
      sizAttr.needsUpdate = true;
    }
  });

  const karnatakaPolygon = useMemo(() => {
    const ks = STATE_BOUNDARIES.find((s) => s.label === "Karnataka");
    return ks ? ks.points : [];
  }, []);

  const boostPositions = useMemo(() => {
    const pos = new Float32Array(200 * 3);
    if (karnatakaPolygon.length === 0) return pos;
    for (let i = 0; i < 200; i++) {
      const i3 = i * 3;
      const px = -2.5 + Math.random() * 2.5;
      const pz = -5.5 + Math.random() * 2.5;
      if (pointInPolygon(px, pz, karnatakaPolygon)) {
        pos[i3] = px * 1.4;
        pos[i3 + 1] = 0.3;
        pos[i3 + 2] = pz * 1.4;
      } else {
        pos[i3] = 0;
        pos[i3 + 1] = -10;
        pos[i3 + 2] = 0;
      }
    }
    return pos;
  }, [karnatakaPolygon]);

  const boostColors = useMemo(() => {
    const col = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const i3 = i * 3;
      col[i3] = 0.3 + Math.random() * 0.4;
      col[i3 + 1] = 0.8 + Math.random() * 0.2;
      col[i3 + 2] = 1.0;
    }
    return col;
  }, []);

  const boostSizes = useMemo(() => {
    const siz = new Float32Array(200);
    for (let i = 0; i < 200; i++) siz[i] = 0.08 + Math.random() * 0.12;
    return siz;
  }, []);

  const boostRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    const bpts = boostRef.current;
    if (!bpts) return;
    const bmat = bpts.material as THREE.PointsMaterial;
    const boostVis = Math.max(0, Math.min(1, (karnatakaBoost - 0.2) / 0.6));
    bmat.opacity = boostVis * 0.9;

    const bgeo = bpts.geometry;
    const bsiz = bgeo.attributes.size;
    if (bsiz) {
      const arr = bsiz.array as Float32Array;
      const t = clock.getElapsedTime();
      for (let i = 0; i < 200; i++) {
        const pulse = Math.sin(t * 0.8 + i * 0.3) * 0.4 + 0.6;
        arr[i] = boostSizes[i] * pulse * boostVis;
      }
      bsiz.needsUpdate = true;
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cityPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
          <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          vertexColors
          sizeAttenuation
        />
      </points>
      <points ref={boostRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[boostPositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[boostColors, 3]} />
          <bufferAttribute attach="attributes-size" args={[boostSizes, 1]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.1}
          transparent
          opacity={0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          vertexColors
          sizeAttenuation
        />
      </points>
    </group>
  );
}

"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CITY_SIZE = 7;
const BLOCK_SIZE = 4;
const HALF = Math.floor(CITY_SIZE / 2);

function r(min: number, max: number) { return Math.random() * (max - min) + min; }

// ===================== BUILDINGS =====================

const FACADE_COLORS = [
  "#4a7a9e", "#5a8aae", "#3a6a8e", "#6a9abe",
  "#8a9aae", "#c8ccd0", "#b8bcc0", "#a8acb0",
  "#d4847a", "#e8a87c", "#f4c97a", "#e8d48a",
  "#c4a8d4", "#a8c4d4", "#7ac49a", "#d4a87a",
];

const ACCENT_COLORS = [
  "#ff6b6b", "#ffd93d", "#6bcb77", "#4d96ff",
  "#ff6b9d", "#c44dff", "#ff9f43", "#00d2d3",
  "#f368e0", "#ff9f43", "#54a0ff", "#5f27cd",
];

const NEON_GLOW_COLORS = ["#ff0066", "#00ff88", "#ff6600", "#00aaff", "#ffcc00", "#ff00ff"];

interface BuildingConfig {
  x: number; z: number;
  parts: { w: number; h: number; d: number; yOff: number }[];
  color: string;
  accentColor: string;
  hasNeon: boolean;
  neonColor: string;
  hasAntenna: boolean;
  hasGlow: boolean;
  glowIntensity: number;
  hasHangingBaskets: boolean;
  hasBannerStrip: boolean;
}

function createBuilding(x: number, z: number): BuildingConfig {
  const baseH = r(1.5, 5);
  const baseW = r(0.9, 2.0);
  const baseD = r(0.9, 2.0);
  const color = FACADE_COLORS[Math.floor(Math.random() * FACADE_COLORS.length)];
  const accentColor = ACCENT_COLORS[Math.floor(Math.random() * ACCENT_COLORS.length)];

  const style = Math.random();
  const parts: { w: number; h: number; d: number; yOff: number }[] = [];

  if (style < 0.25) {
    const h1 = baseH * r(1.2, 2.0);
    const w1 = baseW * r(0.7, 0.9);
    const d1 = baseD * r(0.7, 0.9);
    parts.push({ w: baseW, h: baseH, d: baseD, yOff: baseH / 2 });
    parts.push({ w: w1, h: h1, d: d1, yOff: baseH + h1 / 2 });
  } else if (style < 0.45) {
    const steps = 3 + Math.floor(r(0, 3));
    for (let i = 0; i < steps; i++) {
      const t = i / steps;
      const w = baseW * (1 - t * 0.5);
      const d = baseD * (1 - t * 0.5);
      const h = baseH / steps * r(0.8, 1.2);
      const yOff = i === 0 ? h / 2 : parts.reduce((s, p) => s + p.h, 0) + h / 2 + i * 0.02;
      parts.push({ w, h, d, yOff });
    }
  } else if (style < 0.6) {
    parts.push({ w: baseW * 0.45, h: baseH * r(1.1, 1.8), d: baseD, yOff: baseH * r(1.1, 1.8) / 2 });
    parts.push({ w: baseW * 0.45, h: baseH * r(1.1, 1.8), d: baseD, yOff: baseH * r(1.1, 1.8) / 2 });
    parts.push({ w: baseW, h: 0.12, d: baseD, yOff: 0.06 });
  } else if (style < 0.75) {
    const h1 = baseH * 0.4;
    const h2 = baseH * 0.3;
    const h3 = baseH * 0.3;
    parts.push({ w: baseW, h: h1, d: baseD, yOff: h1 / 2 });
    parts.push({ w: baseW * 0.85, h: h2, d: baseD * 0.85, yOff: h1 + h2 / 2 });
    parts.push({ w: baseW * 0.7, h: h3, d: baseD * 0.7, yOff: h1 + h2 + h3 / 2 });
  } else {
    parts.push({ w: baseW, h: baseH, d: baseD, yOff: baseH / 2 });
  }

  const neonGlow = NEON_GLOW_COLORS[Math.floor(Math.random() * NEON_GLOW_COLORS.length)];

  return {
    x, z, parts, color, accentColor,
    hasNeon: Math.random() > 0.55,
    neonColor: neonGlow,
    hasAntenna: Math.random() > 0.7,
    hasGlow: Math.random() > 0.3,
    glowIntensity: r(0.4, 1.0),
    hasHangingBaskets: Math.random() > 0.6,
    hasBannerStrip: Math.random() > 0.5,
  };
}

function BuildingMesh({ config, opacity }: { config: BuildingConfig; opacity: number }) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[config.x, 0, config.z]}>
      {config.parts.map((part, i) => {
        const offsetX = i === 1 && config.parts.length > 2 ? (config.parts[0].w * 0.3) : 0;
        const isTopPart = i === config.parts.length - 1;
        return (
          <group key={i} position={[offsetX, part.yOff, 0]}>
            {/* Main facade */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[part.w, part.h, part.d]} />
              <meshPhysicalMaterial
                color={config.color}
                metalness={0.7}
                roughness={0.2}
                clearcoat={0.25}
                envMapIntensity={1.8}
                transparent
                opacity={0.7 + 0.3 * opacity}
              />
            </mesh>
            {/* Accent stripe */}
            {config.hasBannerStrip && (
              <mesh position={[0, 0, part.d / 2 + 0.005]}>
                <planeGeometry args={[part.w * 0.9, 0.06]} />
                <meshBasicMaterial color={config.accentColor} transparent opacity={0.6 * opacity} />
              </mesh>
            )}
            {/* Accent side stripe */}
            {config.hasBannerStrip && (
              <mesh position={[part.w / 2 + 0.005, 0, 0]}>
                <planeGeometry args={[0.06, part.h * 0.4]} />
                <meshBasicMaterial color={config.accentColor} transparent opacity={0.4 * opacity} />
              </mesh>
            )}
            {/* Window grid edges */}
            <lineSegments>
              <edgesGeometry args={[new THREE.BoxGeometry(part.w * 1.002, part.h * 1.002, part.d * 1.002)]} />
              <lineBasicMaterial color="#1a1a24" transparent opacity={0.3 * opacity} />
            </lineSegments>
            {/* Window glow dots */}
            {config.hasGlow && Array.from({ length: Math.min(Math.floor(part.h / 0.5) * Math.floor(part.w / 0.35), 20) }).map((_, gi) => {
              const cols = Math.floor(part.w / 0.35);
              const rows = Math.min(Math.floor(part.h / 0.5), 6);
              const col = gi % cols;
              const row = Math.floor(gi / cols);
              if (row >= rows) return null;
              return (
                <mesh key={gi} position={[
                  -part.w / 2 + 0.1 + col * (part.w / cols),
                  -part.h / 2 + 0.1 + row * 0.45,
                  part.d / 2 + 0.005,
                ]}>
                  <planeGeometry args={[0.05, 0.07]} />
                  <meshBasicMaterial
                    color={Math.random() > 0.5 ? config.accentColor : "#ffdd88"}
                    transparent
                    opacity={Math.random() > 0.4 ? config.glowIntensity * 0.3 * opacity : 0}
                  />
                </mesh>
              );
            })}
            {/* Neon strip */}
            {config.hasNeon && (
              <mesh position={[0, -part.h / 2 + 0.02, part.d / 2 + 0.008]}>
                <planeGeometry args={[part.w * 0.7, 0.02]} />
                <meshBasicMaterial color={config.neonColor} transparent opacity={0.7 * opacity} />
              </mesh>
            )}
            {/* Rooftop */}
            {isTopPart && (
              <>
                {/* Rooftop garden */}
                {Math.random() > 0.4 && (
                  <mesh position={[0, part.h / 2 + 0.03, 0]}>
                    <boxGeometry args={[part.w * 0.7, 0.05, part.d * 0.7]} />
                    <meshPhysicalMaterial color="#2a5a3a" roughness={0.9} metalness={0} transparent opacity={0.8 * opacity} />
                  </mesh>
                )}
                {/* Small rooftop trees */}
                {Math.random() > 0.6 && (
                  <group position={[part.w * 0.2, part.h / 2 + 0.05, part.d * 0.15]}>
                    <mesh><cylinderGeometry args={[0.015, 0.02, 0.08, 4]} /><meshBasicMaterial color="#3a2a1a" /></mesh>
                    <mesh position={[0, 0.1, 0]}><coneGeometry args={[0.06, 0.1, 5]} /><meshBasicMaterial color="#2a6a3a" /></mesh>
                  </group>
                )}
                {/* Antenna */}
                {config.hasAntenna && (
                  <mesh position={[0, part.h / 2 + 0.15, 0]}>
                    <cylinderGeometry args={[0.015, 0.025, 0.35, 4]} />
                    <meshPhysicalMaterial color="#555" metalness={0.7} roughness={0.3} />
                  </mesh>
                )}
                {/* AC unit */}
                {Math.random() > 0.5 && (
                  <mesh position={[part.w * 0.25, part.h / 2 + 0.06, part.d * 0.2]}>
                    <boxGeometry args={[0.12, 0.08, 0.1]} />
                    <meshPhysicalMaterial color="#3a3a44" metalness={0.4} roughness={0.6} />
                  </mesh>
                )}
                {/* Hanging flower baskets */}
                {config.hasHangingBaskets && (
                  <>
                    <mesh position={[part.w * 0.3, part.h / 2 - 0.02, part.d / 2 + 0.01]}>
                      <sphereGeometry args={[0.04, 5, 5]} />
                      <meshBasicMaterial color="#ff4477" transparent opacity={0.9 * opacity} />
                    </mesh>
                    <mesh position={[-part.w * 0.3, part.h / 2 - 0.02, part.d / 2 + 0.01]}>
                      <sphereGeometry args={[0.04, 5, 5]} />
                      <meshBasicMaterial color="#ffaa44" transparent opacity={0.9 * opacity} />
                    </mesh>
                  </>
                )}
              </>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function EnhancedBuildings({ opacity = 1 }: { opacity?: number }) {
  const buildings = useMemo(() => {
    const data: BuildingConfig[] = [];
    for (let ix = -HALF; ix <= HALF; ix++) {
      for (let iz = -HALF; iz <= HALF; iz++) {
        if (Math.random() > 0.1) data.push(createBuilding(ix * BLOCK_SIZE, iz * BLOCK_SIZE));
      }
    }
    return data;
  }, []);

  return (
    <group>
      {buildings.map((b, i) => (
        <BuildingMesh key={i} config={b} opacity={opacity} />
      ))}
    </group>
  );
}

// ===================== ROADS =====================

export function EnhancedRoads({ opacity = 1 }: { opacity?: number }) {
  return (
    <group>
      {Array.from({ length: CITY_SIZE + 3 }).map((_, i) => {
        const pos = (i - Math.floor((CITY_SIZE + 2) / 2)) * BLOCK_SIZE;
        return (
          <group key={`h${i}`}>
            <mesh position={[0, -0.05, pos]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[(CITY_SIZE + 2) * BLOCK_SIZE, 1.0]} />
              <meshStandardMaterial color="#1a1a24" roughness={0.8} metalness={0.2} transparent opacity={opacity} />
            </mesh>
            <mesh position={[pos, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[1.0, (CITY_SIZE + 2) * BLOCK_SIZE]} />
              <meshStandardMaterial color="#1a1a24" roughness={0.8} metalness={0.2} transparent opacity={opacity} />
            </mesh>
            <mesh position={[0, -0.03, pos]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[(CITY_SIZE + 2) * BLOCK_SIZE - 2, 0.04]} />
              <meshBasicMaterial color="#3a3a44" transparent opacity={0.15 * opacity} />
            </mesh>
            <mesh position={[pos, -0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.04, (CITY_SIZE + 2) * BLOCK_SIZE - 2]} />
              <meshBasicMaterial color="#3a3a44" transparent opacity={0.15 * opacity} />
            </mesh>
            <mesh position={[0, -0.02, pos + 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[(CITY_SIZE + 2) * BLOCK_SIZE, 0.12]} />
              <meshBasicMaterial color="#2a2a32" transparent opacity={0.3 * opacity} />
            </mesh>
            <mesh position={[0, -0.02, pos - 0.55]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[(CITY_SIZE + 2) * BLOCK_SIZE, 0.12]} />
              <meshBasicMaterial color="#2a2a32" transparent opacity={0.3 * opacity} />
            </mesh>
          </group>
        );
      })}
      {Array.from({ length: CITY_SIZE + 3 }).map((_, i) => {
        const pos = (i - Math.floor((CITY_SIZE + 2) / 2)) * BLOCK_SIZE;
        return (
          <group key={`xw${i}`}>
            <mesh position={[pos, -0.02, pos]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.5, 0.5]} />
              <meshBasicMaterial color="#2a2a32" transparent opacity={0.15 * opacity} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// ===================== VEHICLES =====================

function createCarBody(color: THREE.Color, opacity: number) {
  const group = new THREE.Group();

  const bodyGeo = new THREE.BoxGeometry(0.35, 0.07, 0.16);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color, metalness: 0.6, roughness: 0.2,
    clearcoat: 0.4, clearcoatRoughness: 0.2,
    transparent: true, opacity,
  });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.position.y = 0.04;
  body.castShadow = true;
  group.add(body);

  const cabinMat = new THREE.MeshPhysicalMaterial({
    color: "#2a3a4a", metalness: 0.3, roughness: 0.1,
    transparent: true, opacity: opacity * 0.7,
  });
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.12), cabinMat);
  cabin.position.set(0, 0.08, 0);
  group.add(cabin);

  const wheelMat = new THREE.MeshBasicMaterial({ color: "#111" });
  [[-0.1, 0.02, -0.07], [0.1, 0.02, -0.07], [-0.1, 0.02, 0.07], [0.1, 0.02, 0.07]].forEach((wp) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 6), wheelMat);
    wheel.position.set(wp[0], wp[1], wp[2]);
    wheel.rotation.x = Math.PI / 2;
    group.add(wheel);
  });

  const hlMat = new THREE.MeshBasicMaterial({ color: "#ffeecc", transparent: true, opacity: 0.5 * opacity });
  const hl = new THREE.Mesh(new THREE.PlaneGeometry(0.025, 0.015), hlMat);
  hl.position.set(0, 0.04, 0.085);
  group.add(hl);

  const tlMat = new THREE.MeshBasicMaterial({ color: "#ff3333", transparent: true, opacity: 0.6 * opacity });
  const tl = new THREE.Mesh(new THREE.PlaneGeometry(0.025, 0.015), tlMat);
  tl.position.set(0, 0.04, -0.085);
  group.add(tl);

  return group;
}

export function EnhancedVehicles({ opacity = 1 }: { opacity?: number }) {
  const count = 40;
  const vehicleData = useMemo(() => {
    const data: { offset: number; speed: number; lane: number; isHorizontal: boolean; color: THREE.Color; mesh: THREE.Group }[] = [];
    for (let i = 0; i < count; i++) {
      const isHorizontal = Math.random() > 0.5;
      const lane = Math.floor(r(-HALF - 1, HALF + 1));
      const color = new THREE.Color().setHSL(r(0, 1), 0.7, 0.4 + Math.random() * 0.2);
      const mesh = createCarBody(color, opacity);
      data.push({
        offset: r(-(CITY_SIZE + 2) * BLOCK_SIZE / 2, (CITY_SIZE + 2) * BLOCK_SIZE / 2),
        speed: r(0.4, 1.4), lane, isHorizontal, color, mesh,
      });
    }
    return data;
  }, [opacity]);

  const groupRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const maxOffset = ((CITY_SIZE + 2) * BLOCK_SIZE) / 2;
    groupRef.current.children.forEach((child, i) => {
      const v = vehicleData[i];
      if (!v) return;
      v.offset += v.speed * delta * 2.5;
      if (v.offset > maxOffset) v.offset = -maxOffset;
      child.position.set(
        v.isHorizontal ? v.offset : v.lane * BLOCK_SIZE,
        0.06,
        v.isHorizontal ? v.lane * BLOCK_SIZE : v.offset
      );
      child.rotation.y = v.isHorizontal ? 0 : Math.PI / 2;
    });
  });

  return (
    <group ref={groupRef}>
      {vehicleData.map((v, i) => (
        <primitive key={i} object={v.mesh} />
      ))}
    </group>
  );
}

// ===================== URBAN DETAILS =====================

export function UrbanDetails({ opacity = 1 }: { opacity?: number }) {
  const trees = useMemo(() => {
    const data: { x: number; z: number; scale: number; type: number }[] = [];
    for (let ix = -HALF; ix <= HALF; ix++) {
      for (let iz = -HALF; iz <= HALF; iz++) {
        if (Math.random() > 0.15) {
          const sideX = Math.random() > 0.5;
          const sideZ = Math.random() > 0.5;
          const xOff = (sideX ? 1 : -1) * (0.7 + Math.random() * 0.3);
          const zOff = (sideZ ? 1 : -1) * (0.7 + Math.random() * 0.3);
          data.push({
            x: ix * BLOCK_SIZE + xOff,
            z: iz * BLOCK_SIZE + zOff,
            scale: 0.3 + Math.random() * 0.4,
            type: Math.floor(r(0, 4)),
          });
        }
      }
    }
    return data;
  }, []);

  const bushes = useMemo(() => {
    return Array.from({ length: 60 }).map(() => ({
      x: r(-HALF * BLOCK_SIZE, HALF * BLOCK_SIZE),
      z: r(-HALF * BLOCK_SIZE, HALF * BLOCK_SIZE),
      scale: r(0.12, 0.25),
    }));
  }, []);

  const flowerPatches = useMemo(() => {
    return [
      { x: -BLOCK_SIZE * 2, z: -BLOCK_SIZE * 2 },
      { x: BLOCK_SIZE * 2, z: BLOCK_SIZE * 2 },
      { x: -BLOCK_SIZE, z: BLOCK_SIZE * 3 },
      { x: BLOCK_SIZE, z: -BLOCK_SIZE * 2.5 },
      { x: -BLOCK_SIZE * 2.5, z: BLOCK_SIZE },
    ];
  }, []);

  const flowers = useMemo(() => {
    const data: { x: number; z: number; color: string; scale: number }[] = [];
    flowerPatches.forEach((patch) => {
      for (let i = 0; i < 12; i++) {
        data.push({
          x: patch.x + r(-0.5, 0.5),
          z: patch.z + r(-0.5, 0.5),
          color: ["#ff4477", "#ffaa44", "#ffdd44", "#ff66aa", "#cc44ff", "#44ddff", "#ff6644", "#44ff88"][Math.floor(r(0, 8))],
          scale: r(0.02, 0.04),
        });
      }
    });
    return data;
  }, [flowerPatches]);

  const lights = useMemo(() => {
    const data: { x: number; z: number }[] = [];
    for (let i = -HALF - 1; i <= HALF + 1; i++) {
      for (let j = -1; j <= 1; j += 2) {
        const pos = i * BLOCK_SIZE;
        if (Math.abs(pos) < BLOCK_SIZE * HALF + 1) {
          data.push({ x: pos + j * 0.5, z: pos });
          data.push({ x: pos, z: pos + j * 0.5 });
        }
      }
    }
    return data;
  }, []);

  return (
    <group>
      {/* Trees */}
      {trees.map((t, i) => (
        <group key={`t${i}`} position={[t.x, 0, t.z]} scale={[t.scale, t.scale, t.scale]}>
          <mesh position={[0, 0.15, 0]}>
            <cylinderGeometry args={[0.03, 0.05, 0.3, 5]} />
            <meshPhysicalMaterial color="#3a2a1a" roughness={1} metalness={0} transparent opacity={opacity} />
          </mesh>
          {t.type === 0 && (
            <>
              <mesh position={[0, 0.4, 0]}>
                <coneGeometry args={[0.2, 0.25, 6]} />
                <meshPhysicalMaterial color="#1a4a2a" roughness={0.9} metalness={0} transparent opacity={0.8 * opacity} />
              </mesh>
              <mesh position={[0, 0.55, 0]}>
                <coneGeometry args={[0.15, 0.2, 6]} />
                <meshPhysicalMaterial color="#2a6a3a" roughness={0.9} metalness={0} transparent opacity={0.7 * opacity} />
              </mesh>
            </>
          )}
          {t.type === 1 && (
            <mesh position={[0, 0.4, 0]}>
              <sphereGeometry args={[0.22, 6, 6]} />
              <meshPhysicalMaterial color="#2a6a3a" roughness={0.9} metalness={0} transparent opacity={0.8 * opacity} />
            </mesh>
          )}
          {t.type === 2 && (
            <>
              <mesh position={[0, 0.35, 0]}>
                <coneGeometry args={[0.18, 0.3, 5]} />
                <meshPhysicalMaterial color="#1a5a2a" roughness={0.9} metalness={0} transparent opacity={0.8 * opacity} />
              </mesh>
              <mesh position={[0, 0.15, 0.12]} rotation={[0.3, 0, 0]}>
                <coneGeometry args={[0.1, 0.2, 5]} />
                <meshPhysicalMaterial color="#2a7a3a" roughness={0.9} metalness={0} transparent opacity={0.7 * opacity} />
              </mesh>
            </>
          )}
          {t.type === 3 && (
            <mesh position={[0, 0.5, 0]}>
              <coneGeometry args={[0.25, 0.4, 6]} />
              <meshPhysicalMaterial color="#3a7a2a" roughness={0.9} metalness={0} transparent opacity={0.8 * opacity} />
            </mesh>
          )}
          {/* Tiny flower dots near some trees */}
          {Math.random() > 0.5 && (
            <mesh position={[r(0.05, 0.15), 0.01, r(0.05, 0.15)]}>
              <sphereGeometry args={[0.008, 4, 4]} />
              <meshBasicMaterial color="#ff6688" transparent opacity={0.7 * opacity} />
            </mesh>
          )}
        </group>
      ))}

      {/* Bushes */}
      {bushes.map((b, i) => (
        <group key={`b${i}`} position={[b.x, 0, b.z]}>
          <mesh position={[0, 0.08, 0]}>
            <sphereGeometry args={[b.scale, 5, 5]} />
            <meshPhysicalMaterial color="#2a5a2a" roughness={0.9} metalness={0} transparent opacity={0.6 * opacity} />
          </mesh>
          {Math.random() > 0.6 && (
            <mesh position={[r(-0.03, 0.03), r(0.05, 0.1), r(-0.03, 0.03)]}>
              <sphereGeometry args={[b.scale * 0.3, 4, 4]} />
              <meshBasicMaterial color="#ff6688" transparent opacity={0.5 * opacity} />
            </mesh>
          )}
        </group>
      ))}

      {/* Flower patches */}
      {flowerPatches.map((p, i) => (
        <group key={`fp${i}`}>
          <mesh position={[p.x, -0.08, p.z]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.2, 1.2]} />
            <meshBasicMaterial color="#1a3a22" transparent opacity={0.3 * opacity} />
          </mesh>
        </group>
      ))}

      {/* Individual flowers */}
      {flowers.map((f, i) => (
        <group key={`f${i}`} position={[f.x, 0, f.z]} scale={[f.scale, f.scale, f.scale]}>
          <mesh position={[0, 0.5, 0]}>
            <sphereGeometry args={[1, 5, 5]} />
            <meshBasicMaterial color={f.color} transparent opacity={0.9 * opacity} />
          </mesh>
          <mesh position={[0, 0.2, 0]}>
            <sphereGeometry args={[0.8, 5, 5]} />
            <meshBasicMaterial color={f.color} transparent opacity={0.7 * opacity} />
          </mesh>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.5, 4]} />
            <meshBasicMaterial color="#3a2a1a" transparent opacity={opacity} />
          </mesh>
        </group>
      ))}

      {/* Streetlights */}
      {lights.map((l, i) => (
        <group key={`l${i}`} position={[l.x, 0, l.z]}>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.015, 0.02, 0.8, 5]} />
            <meshPhysicalMaterial color="#444" metalness={0.7} roughness={0.3} transparent opacity={opacity} />
          </mesh>
          <mesh position={[0.12, 0.78, 0]} rotation={[0, 0, 0.3]}>
            <cylinderGeometry args={[0.008, 0.008, 0.12, 4]} />
            <meshPhysicalMaterial color="#444" metalness={0.7} roughness={0.3} transparent opacity={opacity} />
          </mesh>
          <mesh position={[0.16, 0.76, 0]}>
            <sphereGeometry args={[0.025, 6, 6]} />
            <meshBasicMaterial color="#ffdd88" transparent opacity={0.15 * opacity} />
          </mesh>
          <pointLight color="#ffdd88" intensity={0.02 * opacity} distance={2} />
        </group>
      ))}
    </group>
  );
}

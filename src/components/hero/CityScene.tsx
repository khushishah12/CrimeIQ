"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import Newspaper3D from "./Newspaper3D";
import DissolutionParticles from "./DissolutionParticles";
import DataFlowParticles from "./DataFlowParticles";
import ReportDataDots from "./ReportDataDots";
import NetworkLines from "./NetworkLines";
import AIScanWave from "./AIScanWave";
import IndiaStateBoundaries from "./IndiaStateBoundaries";
import DataStreams from "./DataStreams";
import DigitalGrid from "./DigitalGrid";
import KarnatakaDistricts from "./KarnatakaDistricts";
import KarnatakaDistrictLabels from "./KarnatakaDistrictLabels";
import KarnatakaGlow from "./KarnatakaGlow";
import ReportIndicators from "./ReportIndicators";
import StarField from "./StarField";
import IndiaFill from "./IndiaFill";
import { pointInPolygon, STATE_BOUNDARIES } from "./IndiaMapData";

const CITY_SIZE = 7;
const BLOCK_SIZE = 4;
const ROAD_WIDTH = 0.8;
const HALF = Math.floor(CITY_SIZE / 2);

function random(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function createBuildingData(x: number, z: number) {
  const height = random(1.2, 6);
  const width = random(1.0, 2.2);
  const depth = random(1.0, 2.2);
  const hue = random(0.55, 0.62);
  const saturation = random(0.15, 0.3);
  const lightness = random(0.3, 0.48);
  return { x, z, height, width, depth,
    color: new THREE.Color().setHSL(hue, saturation, lightness),
    accentColor: new THREE.Color().setHSL(hue + 0.02, saturation + 0.1, lightness + 0.15),
    hasRooftopGarden: Math.random() > 0.75,
    hasSpire: Math.random() > 0.7,
    windowGlow: random(0.6, 1),
  };
}

function Buildings({ cityOpacity = 1 }: { cityOpacity?: number }) {
  const buildings = useMemo(() => {
    const data = [];
    for (let ix = -HALF; ix <= HALF; ix++) {
      for (let iz = -HALF; iz <= HALF; iz++) {
        const x = ix * BLOCK_SIZE;
        const z = iz * BLOCK_SIZE;
        if (Math.random() > 0.12) data.push(createBuildingData(x, z));
      }
    }
    return data;
  }, []);

  return (
    <group>
      {buildings.map((b, i) => (
        <group key={i} position={[b.x, 0, b.z]}>
          <mesh position={[0, b.height / 2, 0]} castShadow receiveShadow>
            <boxGeometry args={[b.width, b.height, b.depth]} />
            <meshPhysicalMaterial
              color={b.color}
              metalness={0.8}
              roughness={0.2}
              clearcoat={0.25}
              clearcoatRoughness={0.3}
              envMapIntensity={1.0}
              transparent={cityOpacity < 0.99}
              opacity={cityOpacity}
            />
          </mesh>
          {b.hasRooftopGarden && (
            <mesh position={[0, b.height + 0.05, 0]}>
              <boxGeometry args={[b.width * 0.6, 0.08, b.depth * 0.6]} />
              <meshPhysicalMaterial color="#2d5a27" metalness={0} roughness={0.9}
                transparent={cityOpacity < 0.99}
                opacity={cityOpacity} />
            </mesh>
          )}
          {b.hasSpire && !b.hasRooftopGarden && (
            <mesh position={[0, b.height + 0.15, 0]}>
              <coneGeometry args={[0.25, 0.35, 4]} />
              <meshPhysicalMaterial color={b.accentColor} metalness={0.9} roughness={0.15}
                transparent={cityOpacity < 0.99}
                opacity={cityOpacity} />
            </mesh>
          )}
          <WindowGlow height={b.height} width={b.width} depth={b.depth} intensity={b.windowGlow * cityOpacity} />
        </group>
      ))}
    </group>
  );
}

function WindowGlow({ height, width, depth, intensity }: {
  height: number; width: number; depth: number; intensity: number;
}) {
  const rows = Math.floor(height / 0.5);
  const colsX = Math.floor(width / 0.4);
  const colsZ = Math.floor(depth / 0.4);
  const lights = useMemo(() => {
    const result: { x: number; z: number; row: number; opacity: number }[] = [];
    const usedRows = Math.min(rows, 10);
    const usedColsX = Math.min(colsX, 5);
    const usedColsZ = Math.min(colsZ, 5);
    for (let r = 0; r < usedRows; r++) {
      for (let c = 0; c < usedColsX; c++) {
        if (Math.random() > 0.3) {
          result.push({
            x: -width / 2 + (c + 0.5) * (width / usedColsX),
            z: -depth / 2 - 0.01, row: r,
            opacity: intensity * (0.3 + Math.random() * 0.5),
          });
        }
      }
      for (let c = 0; c < usedColsZ; c++) {
        if (Math.random() > 0.3) {
          result.push({
            x: width / 2 + 0.01,
            z: -depth / 2 + (c + 0.5) * (depth / usedColsZ), row: r,
            opacity: intensity * (0.3 + Math.random() * 0.5),
          });
        }
      }
    }
    return result;
  }, [rows, colsX, colsZ, width, depth, intensity]);
  const rowsUsed = Math.min(rows, 10);
  return (
    <group>
      {lights.map((l, i) => {
        const y = -height / 2 + (l.row + 0.5) * (height / rowsUsed);
        return (
          <mesh key={i} position={[l.x, y, l.z]}>
            <planeGeometry args={[0.08, 0.12]} />
            <meshBasicMaterial color="#ff9944" transparent opacity={l.opacity} />
          </mesh>
        );
      })}
    </group>
  );
}

function Roads({ cityOpacity = 1 }: { cityOpacity?: number }) {
  const roadPieces = useMemo(() => {
    const pieces: { x: number; z: number; isHorizontal: boolean }[] = [];
    for (let i = -HALF - 1; i <= HALF + 1; i++) {
      const pos = i * BLOCK_SIZE;
      pieces.push({ x: pos, z: 0, isHorizontal: false });
      pieces.push({ x: 0, z: pos, isHorizontal: true });
    }
    return pieces;
  }, []);
  return (
    <group>
      {roadPieces.map((r, i) => (
        <mesh key={i} position={[r.isHorizontal ? r.x : 0, -0.05, r.isHorizontal ? 0 : r.z]}
          rotation={r.isHorizontal ? [0, 0, 0] : [Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[r.isHorizontal ? (CITY_SIZE + 2) * BLOCK_SIZE : ROAD_WIDTH,
            r.isHorizontal ? ROAD_WIDTH : (CITY_SIZE + 2) * BLOCK_SIZE]} />
          <meshStandardMaterial color="#1a1a24" roughness={0.7} metalness={0.3}
            transparent={cityOpacity < 0.99} opacity={cityOpacity} />
        </mesh>
      ))}
    </group>
  );
}

function Vehicles({ cityOpacity = 1 }: { cityOpacity?: number }) {
  const count = 28;
  const vehicles = useMemo(() => {
    const data: { offset: number; speed: number; lane: number; isHorizontal: boolean; color: THREE.Color }[] = [];
    for (let i = 0; i < count; i++) {
      const isHorizontal = Math.random() > 0.5;
      const lane = Math.floor(random(-HALF - 1, HALF + 1));
      data.push({
        offset: random(-(CITY_SIZE + 2) * BLOCK_SIZE / 2, (CITY_SIZE + 2) * BLOCK_SIZE / 2),
        speed: random(0.4, 1.4), lane, isHorizontal,
        color: new THREE.Color().setHSL(random(0, 0.12), 0.7, 0.45),
      });
    }
    return data;
  }, []);
  const vehiclesRef = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    const group = vehiclesRef.current;
    if (!group) return;
    const maxOffset = ((CITY_SIZE + 2) * BLOCK_SIZE) / 2;
    group.children.forEach((child, i) => {
      const v = vehicles[i];
      if (!v) return;
      v.offset += v.speed * delta * 2.5;
      if (v.offset > maxOffset) v.offset = -maxOffset;
      child.position.set(v.isHorizontal ? v.offset : v.lane * BLOCK_SIZE, 0.08, v.isHorizontal ? v.lane * BLOCK_SIZE : v.offset);
      child.rotation.y = v.isHorizontal ? 0 : Math.PI / 2;
    });
  });
  return (
    <group ref={vehiclesRef}>
      {vehicles.map((v, i) => (
        <group key={i}>
          <mesh castShadow>
            <boxGeometry args={[0.35, 0.12, 0.18]} />
            <meshPhysicalMaterial color={v.color} metalness={0.5} roughness={0.3}
              transparent={cityOpacity < 0.99} opacity={cityOpacity} />
          </mesh>
          <mesh position={[0, -0.04, -0.1]}>
            <planeGeometry args={[0.04, 0.015]} />
            <meshBasicMaterial color="#ff3333" transparent opacity={0.6 * cityOpacity} />
          </mesh>
          <mesh position={[0, -0.04, 0.1]}>
            <planeGeometry args={[0.04, 0.015]} />
            <meshBasicMaterial color="#ffeecc" transparent opacity={0.4 * cityOpacity} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Drones({ cityOpacity = 1 }: { cityOpacity?: number }) {
  const count = 6;
  const droneData = useMemo(() => {
    const data: { startPos: [number, number, number]; speed: number; radius: number; phase: number }[] = [];
    for (let i = 0; i < count; i++) {
      data.push({
        startPos: [random(-HALF * BLOCK_SIZE, HALF * BLOCK_SIZE), random(4, 10), random(-HALF * BLOCK_SIZE, HALF * BLOCK_SIZE)],
        speed: random(0.1, 0.3), radius: random(1, 3), phase: random(0, Math.PI * 2),
      });
    }
    return data;
  }, []);
  const droneRefs = useRef<(THREE.Group | null)[]>([]);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    droneData.forEach((d, i) => {
      const group = droneRefs.current[i];
      if (!group) return;
      group.position.x = d.startPos[0] + Math.sin(t * d.speed + d.phase) * d.radius;
      group.position.z = d.startPos[2] + Math.cos(t * d.speed * 0.7 + d.phase) * d.radius * 0.8;
      group.position.y = d.startPos[1] + Math.sin(t * d.speed * 1.3 + d.phase) * 0.4;
      group.rotation.z = Math.sin(t * d.speed * 0.5 + d.phase) * 0.08;
      group.rotation.x = Math.cos(t * d.speed * 0.4 + d.phase) * 0.05;
    });
  });
  return (
    <group>
      {droneData.map((_, i) => (
        <group key={i} ref={(el) => { droneRefs.current[i] = el; }} position={droneData[i].startPos}>
          <mesh>
            <boxGeometry args={[0.25, 0.04, 0.25]} />
            <meshPhysicalMaterial color="#555577" metalness={0.8} roughness={0.2}
              transparent={cityOpacity < 0.99} opacity={cityOpacity} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color="#4a9eff" transparent opacity={cityOpacity} />
          </mesh>
          <mesh position={[0.12, 0, 0]} rotation={[0, 0, Math.PI / 4]}>
            <planeGeometry args={[0.06, 0.015]} />
            <meshBasicMaterial color="#88bbff" transparent opacity={0.25 * cityOpacity} />
          </mesh>
          <pointLight color="#4a9eff" intensity={0.1 * cityOpacity} distance={3} />
        </group>
      ))}
    </group>
  );
}

function DataParticles({ cityOpacity = 1 }: { cityOpacity?: number }) {
  const count = 1000;
  const { positions, velocities, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] = random(-HALF * BLOCK_SIZE - 2, HALF * BLOCK_SIZE + 2);
      pos[i3 + 1] = random(0.1, 0.6);
      pos[i3 + 2] = random(-HALF * BLOCK_SIZE - 2, HALF * BLOCK_SIZE + 2);
      vel[i3] = random(-0.4, 0.4);
      vel[i3 + 1] = random(0.01, 0.08);
      vel[i3 + 2] = random(-0.4, 0.4);
      col[i3] = 0.2 + Math.random() * 0.3;
      col[i3 + 1] = 0.5 + Math.random() * 0.3;
      col[i3 + 2] = 0.7 + Math.random() * 0.3;
    }
    return { positions: pos, velocities: vel, colors: col };
  }, []);
  const pointsRef = useRef<THREE.Points>(null);
  useFrame(() => {
    const geo = pointsRef.current?.geometry;
    if (!geo) return;
    const pos = geo.attributes.position.array as Float32Array;
    const limit = HALF * BLOCK_SIZE + 2;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3] += velocities[i3] * 0.005;
      pos[i3 + 1] += velocities[i3 + 1] * 0.005;
      pos[i3 + 2] += velocities[i3 + 2] * 0.005;
      if (pos[i3] > limit) pos[i3] = -limit;
      if (pos[i3] < -limit) pos[i3] = limit;
      if (pos[i3 + 1] > 0.6) pos[i3 + 1] = 0.1;
      if (pos[i3 + 2] > limit) pos[i3 + 2] = -limit;
      if (pos[i3 + 2] < -limit) pos[i3 + 2] = limit;
    }
    geo.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} transparent opacity={0.5 * cityOpacity} blending={THREE.AdditiveBlending} depthWrite={false} vertexColors />
    </points>
  );
}

function EnvironmentParticles({ cityOpacity = 1 }: { cityOpacity?: number }) {
  const count = 300;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) pos[i] = random(-30, 30);
    return pos;
  }, []);
  const particleRef = useRef<THREE.Points>(null);
  useFrame(({ clock }) => {
    const geo = particleRef.current?.geometry;
    if (!geo) return;
    const pos = geo.attributes.position.array as Float32Array;
    const t = clock.getElapsedTime() * 0.015;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3 + 1] += Math.sin(t + i * 0.01) * 0.0008;
      pos[i3] += Math.cos(t * 0.5 + i * 0.02) * 0.0008;
    }
    geo.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={particleRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} transparent opacity={0.12 * cityOpacity} color="#ff9944" blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function Ground({ cityOpacity = 1 }: { cityOpacity?: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial color="#0d0d14" roughness={0.9} metalness={0.1}
        transparent={cityOpacity < 0.99} opacity={cityOpacity} />
    </mesh>
  );
}

function SunriseSky({ fade = 0 }: { fade?: number }) {
  const skyRef = useRef<THREE.Mesh>(null);
  const shaderArgs = useMemo(() => ({
    uniforms: {
      topColor: { value: new THREE.Color("#0a0a24") },
      bottomColor: { value: new THREE.Color("#ff6633") },
      horizonColor: { value: new THREE.Color("#ffaa55") },
      offset: { value: 20 }, exponent: { value: 0.4 },
      uFade: { value: 0 },
    },
    vertexShader: `
      varying vec3 vWorldPosition;
      void main() {
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vWorldPosition = worldPosition.xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 topColor; uniform vec3 bottomColor; uniform vec3 horizonColor;
      uniform float offset; uniform float exponent; uniform float uFade;
      varying vec3 vWorldPosition;
      void main() {
        float h = normalize(vWorldPosition + offset).y;
        float t = max(pow(max(h, 0.0), exponent), 0.0);
        vec3 sky = mix(bottomColor, horizonColor, t);
        sky = mix(sky, topColor, smoothstep(0.15, 0.6, t));
        float sunriseGlow = exp(-abs(h - 0.05) * 8.0) * 0.3;
        sky += vec3(1.0, 0.6, 0.2) * sunriseGlow;
        sky = mix(sky, vec3(0.02, 0.02, 0.06), uFade);
        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  }), []);

  useFrame(() => {
    const mesh = skyRef.current;
    if (!mesh) return;
    const mat = mesh.material as THREE.ShaderMaterial;
    mat.uniforms.uFade.value = Math.max(0, Math.min(1, fade));
  });

  return (
    <mesh ref={skyRef}>
      <sphereGeometry args={[80, 32, 32]} />
      <shaderMaterial args={[shaderArgs]} side={THREE.BackSide} depthWrite={false} />
    </mesh>
  );
}

function SunDisk({ fade = 0 }: { fade?: number }) {
  const f = Math.max(0, 1 - fade * 1.5);
  return (
    <group position={[22, 12, -18]}>
      <mesh>
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshBasicMaterial color="#ffdd77" transparent opacity={f} />
      </mesh>
      <mesh>
        <sphereGeometry args={[2.5, 16, 16]} />
        <meshBasicMaterial color="#ff9944" transparent opacity={0.15 * f} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[5, 16, 16]} />
        <meshBasicMaterial color="#ff6633" transparent opacity={0.05 * f} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function CityScene({ scrollProgress = 0 }: { scrollProgress: number }) {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const sceneRef = useRef<THREE.Group>(null);
  const idlePhase = useRef(0);

  const cameraPhase = Math.min(scrollProgress / 0.12, 1);
  const newspaperPhase = Math.max(0, Math.min(1, (scrollProgress - 0.08) / 0.24));
  const dissolvePhase = Math.max(0, Math.min(1, (scrollProgress - 0.42) / 0.20));
  const dataFlowActive = scrollProgress > 0.5;
  const densityPhase = Math.max(0, Math.min(1, (scrollProgress - 0.70) / 0.22));

  const nationalTransitionPhase = Math.max(0, Math.min(1, (scrollProgress - 0.78) / 0.14));
  const cityDissolvePhase = Math.max(0, Math.min(1, (nationalTransitionPhase - 0.05) / 0.45));
  const morphPhase = Math.max(0, Math.min(1, (scrollProgress - 0.80) / 0.15));
  const scanWavePhase = Math.max(0, Math.min(1, (scrollProgress - 0.82) / 0.10));
  const stateBoundaryPhase = Math.max(0, Math.min(1, (scrollProgress - 0.84) / 0.08));
  const descentPhase = Math.max(0, Math.min(1, (scrollProgress - 0.98) / 0.02));

  const cityOpacity = Math.max(0, 1 - cityDissolvePhase * 1.2);
  const skyFade = Math.max(0, Math.min(1, (nationalTransitionPhase - 0.1) / 0.6));

  const karnatakaDivePhase = Math.max(0, Math.min(1, (scrollProgress - 0.88) / 0.07));
  const districtDrawPhase = Math.max(0, Math.min(1, (scrollProgress - 0.92) / 0.05));
  const karnatakaGlowPhase = Math.max(0, Math.min(1, (scrollProgress - 0.91) / 0.06));
  const districtLabelPhase = Math.max(0, Math.min(1, (scrollProgress - 0.93) / 0.04));
  const reportIndicatorPhase = Math.max(0, Math.min(1, (scrollProgress - 0.94) / 0.04));
  const dataStreamPhase = Math.max(0, Math.min(1, (scrollProgress - 0.88) / 0.08));
  const nonKarnatakaFade = Math.max(0, Math.min(1, 1 - (karnatakaDivePhase - 0.2) * 1.5));
  const hoveredState = useRef(-1);

  useFrame(({ clock }) => {
    if (!cameraRef.current) return;
    const cam = cameraRef.current;

    const startPos: [number, number, number] = [32, 24, 32];
    const endPos: [number, number, number] = [8, 6, 8];
    const aerialPos: [number, number, number] = [0, 22, 0];
    const nationalPos: [number, number, number] = [0, 32, 18];
    const karnatakaPos: [number, number, number] = [-2, 20, 6];

    const ct = Math.min(cameraPhase, 1);
    const easeT = 1 - Math.pow(1 - ct, 2);
    const slowDrift = scrollProgress > 0.3 ? Math.min((scrollProgress - 0.3) / 0.6, 1) : 0;

    const baseX = startPos[0] + (endPos[0] - startPos[0]) * easeT;
    const baseY = startPos[1] + (endPos[1] - startPos[1]) * easeT;
    const baseZ = startPos[2] + (endPos[2] - startPos[2]) * easeT;

    const extraGlideX = Math.sin(slowDrift * Math.PI * 0.5) * 2;
    const extraGlideZ = Math.cos(slowDrift * Math.PI * 0.5) * 2;

    const pullUp = Math.max(0, Math.min(1, (densityPhase - 0.1) / 0.7));
    const pullEased = 1 - Math.pow(1 - pullUp, 2.5);

    const aerialOffsetX = (aerialPos[0] - endPos[0]) * pullEased;
    const aerialOffsetY = (aerialPos[1] - endPos[1]) * pullEased;
    const aerialOffsetZ = (aerialPos[2] - endPos[2]) * pullEased;

    const nt = Math.max(0, Math.min(1, nationalTransitionPhase));
    const ntEased = 1 - Math.pow(1 - nt, 2);

    const nationalOffsetX = (nationalPos[0] - aerialPos[0]) * ntEased;
    const nationalOffsetY = (nationalPos[1] - aerialPos[1]) * ntEased;
    const nationalOffsetZ = (nationalPos[2] - aerialPos[2]) * ntEased;

    const dt = Math.max(0, Math.min(1, descentPhase));
    const dtEased = 1 - Math.pow(1 - dt, 2);

    const descentOffsetX = (karnatakaPos[0] - nationalPos[0]) * dtEased;
    const descentOffsetY = (karnatakaPos[1] - nationalPos[1]) * dtEased;
    const descentOffsetZ = (karnatakaPos[2] - nationalPos[2]) * dtEased;

    const kd = Math.max(0, Math.min(1, karnatakaDivePhase));
    const kdEased = 1 - Math.pow(1 - kd, 3);
    const karnatakaClosePos: [number, number, number] = [-1.5, 12, 4];
    const diveX = (karnatakaClosePos[0] - karnatakaPos[0]) * kdEased;
    const diveY = (karnatakaClosePos[1] - karnatakaPos[1]) * kdEased;
    const diveZ = (karnatakaClosePos[2] - karnatakaPos[2]) * kdEased;

    const totalOffsetX = aerialOffsetX + nationalOffsetX + descentOffsetX + diveX;
    const totalOffsetY = aerialOffsetY + nationalOffsetY + descentOffsetY + diveY;
    const totalOffsetZ = aerialOffsetZ + nationalOffsetZ + descentOffsetZ + diveZ;

    const idleAmp = 0.2 * (1 - ct * 0.9) * (1 - pullUp * 0.8) * (1 - ntEased * 0.9) * (1 - kdEased * 0.9);
    idlePhase.current += 0.002;
    const driftX = Math.sin(idlePhase.current * 0.7) * idleAmp;
    const driftY = Math.sin(idlePhase.current * 0.5 + 1) * idleAmp * 0.4;
    const driftZ = Math.cos(idlePhase.current * 0.6) * idleAmp;

    cam.position.x = baseX + extraGlideX + totalOffsetX + driftX;
    cam.position.y = baseY + totalOffsetY + driftY;
    cam.position.z = baseZ + extraGlideZ + totalOffsetZ + driftZ;

    const camFov = 30 + ntEased * 8 + dtEased * 5 + kdEased * 3;
    cam.fov = camFov;
    cam.updateProjectionMatrix();

    const lookAtHeight = 1.5 * easeT * (1 - pullEased * 0.8) * (1 - ntEased * 0.5) * (1 - kdEased * 0.3) + kdEased * 1.5;
    const lookAtX = kdEased * -0.2;
    cam.lookAt(lookAtX, lookAtHeight - ntEased * 2, 0);

    hoveredState.current = -1;
    const mapX = cam.position.x * 0.4;
    const mapZ = cam.position.z * 0.4;
    for (let s = 0; s < STATE_BOUNDARIES.length; s++) {
      if (pointInPolygon(mapX, mapZ, STATE_BOUNDARIES[s].points)) {
        hoveredState.current = s;
        break;
      }
    }
  });

  return (
    <group ref={sceneRef}>
      <PerspectiveCamera ref={cameraRef} makeDefault fov={30} position={[32, 24, 32]} near={0.1} far={100} />
      <fog attach="fog" args={["#0a0a18", 20 + skyFade * 20, 50 + skyFade * 20]} />
      <ambientLight intensity={0.12 * cityOpacity} color="#ffeedd" />
      <hemisphereLight args={["#ffd700", "#0a0a18", 0.35]} position={[0, 20, 0]} />
      <directionalLight position={[25, 20, -20]} intensity={2.8 * cityOpacity} color="#ff9944" castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-near={0.5} shadow-camera-far={60}
        shadow-camera-left={-20} shadow-camera-right={20}
        shadow-camera-top={20} shadow-camera-bottom={-20} />
      <directionalLight position={[-10, 15, 10]} intensity={0.25 * cityOpacity} color="#4a9eff" />

      <Ground cityOpacity={cityOpacity} />
      <Roads cityOpacity={cityOpacity} />
      <Buildings cityOpacity={cityOpacity} />
      <Vehicles cityOpacity={cityOpacity} />
      <Drones cityOpacity={cityOpacity} />
      <DataParticles cityOpacity={cityOpacity} />
      <EnvironmentParticles cityOpacity={cityOpacity} />
      <Newspaper3D phase={newspaperPhase} dissolve={dissolvePhase} />
      <DissolutionParticles phase={dissolvePhase} />
      <DataFlowParticles active={dataFlowActive} />
      <ReportDataDots density={densityPhase} morphPhase={morphPhase} karnatakaBoost={karnatakaDivePhase} />
      <NetworkLines density={densityPhase} />
      <AIScanWave phase={scanWavePhase} />
      <IndiaStateBoundaries phase={stateBoundaryPhase} nonKarnatakaFade={nonKarnatakaFade} hoveredState={hoveredState.current} />
      <DigitalGrid phase={nationalTransitionPhase} />
      <DataStreams phase={dataStreamPhase} />
      <KarnatakaDistricts drawPhase={districtDrawPhase} highlight={karnatakaDivePhase} />
      <KarnatakaDistrictLabels revealPhase={districtLabelPhase} />
      <KarnatakaGlow intensity={karnatakaGlowPhase} />
      <ReportIndicators density={reportIndicatorPhase} />
      <StarField />
      <IndiaFill fade={nationalTransitionPhase} />
      <SunDisk fade={skyFade} />
      <SunriseSky fade={skyFade} />
      <ContactShadows position={[0, -0.05, 0]} opacity={0.4 * cityOpacity} scale={40} blur={2.5} far={10} />
    </group>
  );
}

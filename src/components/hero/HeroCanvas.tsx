"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";

const Canvas = dynamic(
  () => import("@react-three/fiber").then((mod) => mod.Canvas),
  { ssr: false }
);

const CityScene = dynamic(
  () => import("./CityScene"),
  { ssr: false }
);

const SceneEffects = dynamic(
  () => import("./SceneEffects"),
  { ssr: false }
);

export default function HeroCanvas({ scrollProgress = 0 }: { scrollProgress: number }) {
  const dissolvePhase = Math.max(0, Math.min(1, (scrollProgress - 0.42) / 0.20));
  const densityPhase = Math.max(0, Math.min(1, (scrollProgress - 0.70) / 0.22));
  const nationalPhase = Math.max(0, Math.min(1, (scrollProgress - 0.88) / 0.12));
  const bloomIntensity = Math.max(0, densityPhase * 1.5) * (1 - nationalPhase * 0.5);

  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
        dpr={[1, 1.5]}
        style={{ background: "#0a0a14" }}
        camera={{ fov: 35, position: [30, 22, 30], near: 0.1, far: 100 }}
      >
        <Suspense fallback={null}>
          <CityScene scrollProgress={scrollProgress} />
          <SceneEffects bloomIntensity={bloomIntensity} />
        </Suspense>
      </Canvas>
    </div>
  );
}

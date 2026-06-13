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

const Effects = dynamic(
  () => import("./SceneEffects"),
  { ssr: false }
);

export default function HeroCanvas({ scrollProgress = 0 }: { scrollProgress: number }) {
  const newspaperPhase = Math.max(0, Math.min(1, (scrollProgress - 0.15) / 0.55));
  const dofAmount = Math.max(0, Math.min(1, (newspaperPhase - 0.4) / 0.4));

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
          <Effects dofAmount={dofAmount} />
        </Suspense>
      </Canvas>
    </div>
  );
}

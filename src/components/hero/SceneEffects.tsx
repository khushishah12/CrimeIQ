"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

export default function SceneEffects({ bloomIntensity = 0 }: { bloomIntensity?: number }) {
  const { gl } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    const blur = Math.max(0, Math.min(1, (bloomIntensity - 0.6) / 0.4)) * 0.8;
    const glow = bloomIntensity * 0.3;

    const filters: string[] = [];
    if (blur > 0.01) filters.push(`blur(${blur}px)`);
    if (glow > 0.01) filters.push(`brightness(${1 + glow}) contrast(${1 + glow * 0.2})`);

    canvas.style.filter = filters.length > 0 ? filters.join(" ") : "none";
    canvas.style.transition = "filter 0.3s ease-out";
  }, [bloomIntensity, gl]);

  return null;
}

"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

export default function SceneEffects({ dofAmount = 0 }: { dofAmount?: number }) {
  const { gl } = useThree();

  useEffect(() => {
    const canvas = gl.domElement;
    const applyBlur = () => {
      const blur = dofAmount * 2;
      canvas.style.filter = blur > 0.01 ? `blur(${blur}px)` : "none";
      canvas.style.transition = "filter 0.3s ease-out";
    };
    applyBlur();
  }, [dofAmount, gl]);

  return null;
}

"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function AIScanWave({ phase = 0 }: { phase: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(50, 30);
    return g;
  }, []);

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh || !mesh.material) return;

    const p = Math.max(0, Math.min(1, phase));
    const scanY = -15 + p * 30;

    mesh.position.y = scanY;
    mesh.position.x = 0;
    mesh.position.z = 0;
    mesh.rotation.x = -Math.PI / 2;

    const mat = mesh.material as THREE.ShaderMaterial;
    mat.uniforms.uProgress.value = p;
    mat.uniforms.uTime.value = clock.getElapsedTime();
    mat.uniforms.uOpacity.value = Math.sin(p * Math.PI) * 0.6;
  });

  const shaderArgs = useMemo(() => ({
    uniforms: {
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uOpacity: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uProgress;
      uniform float uTime;
      uniform float uOpacity;
      varying vec2 vUv;

      void main() {
        float dist = abs(vUv.y - 0.5);
        float line = 1.0 - smoothstep(0.0, 0.15, dist);
        float glow = exp(-dist * 12.0) * 0.8;
        float scanline = sin(vUv.x * 200.0 + uTime * 4.0) * 0.15 + 0.85;
        float trail = exp(-dist * 4.0) * 0.3;

        vec3 color1 = vec3(0.1, 0.6, 1.0);
        vec3 color2 = vec3(0.0, 0.8, 1.0);
        vec3 color = mix(color1, color2, line);

        float alpha = (line + glow + trail) * uOpacity * scanline;
        gl_FragColor = vec4(color, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  }), []);

  return (
    <mesh ref={meshRef} geometry={geo}>
      <shaderMaterial args={[shaderArgs]} />
    </mesh>
  );
}

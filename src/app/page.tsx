"use client";

import { useState, useCallback } from "react";
import HeroSection from "@/components/hero/HeroSection";
import ScrollManager from "@/components/ScrollManager";
import NextSection from "@/components/NextSection";

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleProgress = useCallback((progress: number) => {
    setScrollProgress(progress);
  }, []);

  return (
    <main className="relative">
      <ScrollManager onProgress={handleProgress}>
        <HeroSection scrollProgress={scrollProgress} />
      </ScrollManager>
      <NextSection visible={scrollProgress > 0.96} />
    </main>
  );
}

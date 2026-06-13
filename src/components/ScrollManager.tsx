"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface ScrollManagerProps {
  onProgress: (progress: number) => void;
  children?: React.ReactNode;
}

export default function ScrollManager({ onProgress, children }: ScrollManagerProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sentinel,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        onUpdate: (self) => {
          onProgress(self.progress);
        },
      });
    });

    return () => ctx.revert();
  }, [onProgress]);

  return (
    <>
      {children}
      <div ref={sentinelRef} className="h-[1200vh] pointer-events-none" />
    </>
  );
}

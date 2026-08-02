"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useExperienceStore } from "@/store/use-experience-store";

export function SceneTransitionOverlay() {
  const active = useExperienceStore((state) => state.isTransitioning);
  const done = useExperienceStore((state) => state.setTransitioning);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active || !ref.current) return;
    const element = ref.current;
    const timeline = gsap.timeline({ onComplete: () => done(false) });
    timeline
      .set(element, { display: "block" })
      .fromTo(element, { opacity: 0, clipPath: "circle(8% at 50% 50%)" }, { opacity: 0.86, clipPath: "circle(92% at 50% 50%)", duration: 0.34, ease: "power3.inOut" })
      .to(element, { opacity: 0, duration: 0.48, ease: "power3.out" })
      .set(element, { display: "none" });
    return () => {
      timeline.kill();
    };
  }, [active, done]);

  return <div ref={ref} className="transition-overlay"><span /></div>;
}

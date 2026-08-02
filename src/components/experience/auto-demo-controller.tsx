"use client";

import { useEffect, useRef } from "react";
import { Sparkles } from "lucide-react";
import { demoScript } from "@/data/demo-script";
import { useExperienceStore } from "@/store/use-experience-store";

const INITIAL_IDLE = Number(process.env.NEXT_PUBLIC_KIOSK_IDLE_MS ?? 12_000);
const RETURN_IDLE = Number(process.env.NEXT_PUBLIC_KIOSK_RESTART_MS ?? 30_000);

const showcaseLabels: Record<string, string> = {
  campus: "المشهد الرئيسي",
  hospital: "بوابة المستشفى",
  clinics: "العيادات والتخصصات",
  "clinic-detail": "تجربة تخصص القلب",
  restaurants: "وجهات الضيافة",
  "restaurant-detail": "مطعم الحديقة",
  sports: "المجمع الرياضي",
  "sport-detail": "المرافق الرياضية",
};

export function AutoDemoController() {
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const demoTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const index = useRef(0);
  const playing = useExperienceStore((state) => state.isDemoPlaying);
  const scene = useExperienceStore((state) => state.scene);
  const selectedId = useExperienceStore((state) => state.selectedId);

  useEffect(() => {
    const clearIdleTimer = () => {
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = null;
    };

    const schedule = (delay: number) => {
      clearIdleTimer();
      idleTimer.current = setTimeout(() => {
        index.current = 0;
        useExperienceStore.getState().startDemo();
      }, delay);
    };

    const interaction = () => {
      if (demoTimer.current) clearTimeout(demoTimer.current);
      demoTimer.current = null;
      const store = useExperienceStore.getState();
      store.touch();
      store.stopDemo();
      index.current = 0;
      schedule(RETURN_IDLE);
    };

    const events: Array<keyof WindowEventMap> = ["pointerdown", "touchstart", "keydown"];
    events.forEach((event) => window.addEventListener(event, interaction, { passive: true }));
    schedule(INITIAL_IDLE);

    return () => {
      clearIdleTimer();
      if (demoTimer.current) clearTimeout(demoTimer.current);
      events.forEach((event) => window.removeEventListener(event, interaction));
    };
  }, []);

  useEffect(() => {
    if (!playing) return;

    const run = () => {
      const step = demoScript[index.current % demoScript.length];
      const store = useExperienceStore.getState();
      const isInMapShowcase = step.scene === "campus" && store.scene === "campus";
      store.goTo(step.scene, step.selectedId, { replace: true, silent: isInMapShowcase });
      index.current += 1;
      demoTimer.current = setTimeout(run, step.duration);
    };

    run();
    return () => {
      if (demoTimer.current) clearTimeout(demoTimer.current);
      demoTimer.current = null;
    };
  }, [playing]);

  return playing ? (
    <div className="demo-badge" key={`${scene}-${selectedId ?? "overview"}`}>
      <span className="demo-badge-icon"><Sparkles aria-hidden /></span>
      <span className="demo-badge-copy"><strong>{showcaseLabels[scene] ?? "جولة مداواة"}</strong><small>عرض العلامة التجارية · المس الشاشة للتحكم</small></span>
      <span className="demo-progress" aria-hidden><i /></span>
    </div>
  ) : null;
}

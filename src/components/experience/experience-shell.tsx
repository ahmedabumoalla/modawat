"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo } from "react";
import { SceneStage } from "./scene-stage";
import { SceneTransitionOverlay } from "./scene-transition-overlay";
import { AutoDemoController } from "./auto-demo-controller";
import { KioskControls } from "./kiosk-controls";
import { OrientationGuard } from "./orientation-guard";
import { Breadcrumbs } from "./breadcrumbs";
import { useExperienceStore } from "@/store/use-experience-store";
import { readQueryState, writeQueryState } from "@/lib/query-state";
import { usePreloadAssets } from "@/hooks/use-preload-assets";

const AmbientCanvas = dynamic(() => import("@/components/ambient/ambient-canvas"), { ssr: false });

export function ExperienceShell() {
  const scene = useExperienceStore((state) => state.scene);
  const selectedId = useExperienceStore((state) => state.selectedId);
  const hydrate = useExperienceStore((state) => state.hydrate);

  const preload = useMemo(() => [
    "/assets/campus/campus-aerial.png",
    "/assets/hospital/exterior/hospital-wide-front.webp",
    "/assets/hospital/reception/main-reception.webp",
    "/assets/restaurants/complex/restaurant-complex-front.webp",
    "/assets/restaurants/helm/dining-hall.webp",
    "/assets/sports/sports-walkway.webp",
  ], []);
  usePreloadAssets(preload);

  useEffect(() => {
    const query = readQueryState();
    if (query.scene) hydrate(query.scene, query.id);
  }, [hydrate]);

  useEffect(() => {
    writeQueryState(scene, selectedId);
  }, [scene, selectedId]);

  return (
    <main className={`experience-shell scene-${scene}`}>
      <AmbientCanvas />
      <SceneStage />
      <div className="experience-topbar">
        <KioskControls />
        <Breadcrumbs />
      </div>
      <AutoDemoController />
      <SceneTransitionOverlay />
      <OrientationGuard />
    </main>
  );
}

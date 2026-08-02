"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { campusDestinations } from "@/data/campus";
import { Hotspot } from "@/components/map/hotspot";
import { CalibrationPanel } from "@/components/map/calibration-panel";
import { projectCoverPoint, unprojectCoverPoint, type MapSize } from "@/lib/map-cover-projection";
import { useExperienceStore } from "@/store/use-experience-store";
import type { ExperienceItem } from "@/types/experience";

export function MapViewport() {
  const goTo = useExperienceStore((state) => state.goTo);
  const stopDemo = useExperienceStore((state) => state.stopDemo);
  const demoFocus = useExperienceStore((state) => state.scene === "campus" && state.isDemoPlaying ? state.selectedId : undefined);
  const frame = useRef<HTMLDivElement>(null);
  const activeTimeline = useRef<gsap.core.Timeline | null>(null);
  const [items, setItems] = useState(campusDestinations);
  const [calibrating, setCalibrating] = useState(false);
  const [frameSize, setFrameSize] = useState<MapSize>({ width: 0, height: 0 });
  const [focusedId, setFocusedId] = useState<string>();
  const activeId = focusedId ?? demoFocus;

  useEffect(() => {
    const root = frame.current;
    if (!root) return;
    const params = new URLSearchParams(window.location.search);
    const enabled = params.get("calibrate") === "1" &&
      (process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_ENABLE_CALIBRATION === "1");
    const calibrationFrame = window.requestAnimationFrame(() => setCalibrating(enabled));
    const measure = () => {
      const bounds = root.getBoundingClientRect();
      setFrameSize({ width: bounds.width, height: bounds.height });
    };
    measure();
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(root);
    return () => {
      window.cancelAnimationFrame(calibrationFrame);
      resizeObserver.disconnect();
      activeTimeline.current?.kill();
    };
  }, []);

  useEffect(() => {
    if (!demoFocus || focusedId || !frame.current) return;
    const item = items.find((candidate) => candidate.id === demoFocus);
    if (!item) return;
    const marker = frame.current.querySelector<HTMLElement>(`.hotspot-${item.id} .hotspot-icon`);
    const otherHotspots = Array.from(frame.current.querySelectorAll<HTMLElement>(`.map-hotspot:not(.hotspot-${item.id})`));
    activeTimeline.current?.kill();
    activeTimeline.current = gsap.timeline({ defaults: { ease: "power2.inOut" } })
      .to(otherHotspots, { opacity: 0.46, duration: 0.35 }, 0)
      .to(marker, { filter: "brightness(1.12)", duration: 0.35, repeat: 1, yoyo: true }, 0.04)
      .fromTo(`.hotspot-${item.id} .hotspot-label`, { filter: "brightness(1)" }, { filter: "brightness(1.1)", duration: 0.35, repeat: 1, yoyo: true }, 0.06);
    return () => { activeTimeline.current?.kill(); };
  }, [demoFocus, focusedId, items]);

  const select = (item: ExperienceItem) => {
    stopDemo();
    setFocusedId(item.id);
    const root = frame.current;
    if (!root) return;
    const otherHotspots = Array.from(root.querySelectorAll<HTMLElement>(`.map-hotspot:not(.hotspot-${item.id})`));
    const selected = root.querySelector<HTMLElement>(`.hotspot-${item.id}`);
    activeTimeline.current?.kill();
    activeTimeline.current = gsap.timeline({ defaults: { ease: "power2.inOut" }, onComplete: () => goTo(item.targetScene, item.id) });
    if (selected) activeTimeline.current.to(selected, { filter: "brightness(1.08)", duration: 0.18 }, 0);
    activeTimeline.current.to(otherHotspots, { opacity: 0.2, duration: 0.34, stagger: 0.025 }, 0.04);
  };

  const update = (id: string, fn: (item: ExperienceItem) => ExperienceItem) => setItems((all) => all.map((item) => item.id === id ? fn(item) : item));

  return (
    <div ref={frame} className={`map-frame map-stage${activeId ? " has-focus" : ""}`}>
      <div className="campus-camera map-content-plane">
        <div className="campus-image"><Image src="/assets/campus/campus-aerial.png" alt="صورة جوية حقيقية لمجمع مداواة" fill priority sizes="100vw" /></div>
        <div className="map-relief-light" aria-hidden />
      </div>
      <div className="map-ambient-field" aria-hidden>
        <i className="ambient-orb ambient-orb-one" /><i className="ambient-orb ambient-orb-two" /><i className="ambient-orb ambient-orb-three" />
      </div>
      <div className="map-shade" />
      <div className="map-grain" aria-hidden />
      <div className="map-vignette" aria-hidden />

      <div className={`hotspot-layer map-content-plane${frameSize.width ? " is-ready" : ""}`}>
        {items.map((item) => (
          <Hotspot
            key={item.id}
            item={item}
            displayPoint={projectCoverPoint(item.point!, frameSize)}
            active={activeId === item.id}
            onSelect={() => select(item)}
            calibrating={calibrating}
            onMove={(x, y) => {
              const point = unprojectCoverPoint({ x, y }, frameSize);
              update(item.id, (value) => ({ ...value, point }));
            }}
          />
        ))}
      </div>

      {calibrating && <><div className="calibration-grid" /><CalibrationPanel items={items} updateScale={(id, delta) => update(id, (value) => ({ ...value, cameraTarget: { ...value.cameraTarget!, scale: Math.max(1, value.cameraTarget!.scale + delta) } }))} /></>}
    </div>
  );
}

"use client";

import { Expand, Home, Volume2, VolumeX } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { useExperienceStore } from "@/store/use-experience-store";

export function KioskControls() {
  const reset = useExperienceStore((state) => state.reset);
  const scene = useExperienceStore((state) => state.scene);
  const [fullscreen, setFullscreen] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const sync = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", sync);
    return () => document.removeEventListener("fullscreenchange", sync);
  }, []);

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen?.();
      setFullscreen(true);
    } else {
      await document.exitFullscreen?.();
      setFullscreen(false);
    }
  };

  return (
    <div className="kiosk-controls" aria-label="أدوات العرض">
      {scene !== "attract" && scene !== "campus" && <button type="button" onClick={reset} aria-label="العودة إلى الخريطة الرئيسية"><Home /></button>}
      <button type="button" onClick={toggleFullscreen} aria-label={fullscreen ? "إغلاق ملء الشاشة" : "ملء الشاشة"}><Expand /></button>
      <button type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? "تشغيل المؤثرات الصوتية" : "كتم المؤثرات الصوتية"} aria-pressed={!muted}>
        {muted ? <VolumeX /> : <Volume2 />}
      </button>
    </div>
  );
}

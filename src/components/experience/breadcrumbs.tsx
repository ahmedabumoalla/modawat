"use client";

import { ChevronLeft, MapPinned } from "lucide-react";
import { useExperienceStore } from "@/store/use-experience-store";
import { hospitalFacilities } from "@/data/hospital";
import { clinics } from "@/data/clinics";
import { restaurants } from "@/data/restaurants";
import { sports } from "@/data/sports";

const labels: Record<string, string> = {
  hospital: "المستشفى",
  clinics: "العيادات",
  restaurants: "المطاعم",
  sports: "المجمع الرياضي",
};

export function Breadcrumbs() {
  const scene = useExperienceStore((state) => state.scene);
  const selectedId = useExperienceStore((state) => state.selectedId);
  if (scene === "attract" || scene === "campus") return null;

  const all = [...hospitalFacilities, ...clinics, ...restaurants, ...sports];
  const selected = all.find((item) => item.id === selectedId)?.title;
  const root = scene.startsWith("clinic") || scene === "hospital-facility"
    ? "المستشفى"
    : scene.startsWith("restaurant")
      ? "المطاعم"
      : scene.startsWith("sport")
        ? "المجمع الرياضي"
        : labels[scene];

  return (
    <div className="breadcrumbs" aria-label="مسار التنقل">
      <MapPinned />
      <span>المجمع</span>
      <ChevronLeft />
      <strong>{root}</strong>
      {selected && selected !== root && <><ChevronLeft /><b>{selected}</b></>}
    </div>
  );
}

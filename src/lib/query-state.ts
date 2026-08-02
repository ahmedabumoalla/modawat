import type { SceneId } from "@/types/experience";

const scenes = new Set<SceneId>([
  "attract",
  "campus",
  "hospital",
  "hospital-facility",
  "clinics",
  "clinic-detail",
  "restaurants",
  "restaurant-detail",
  "sports",
  "sport-detail",
  "gallery",
]);

export function readQueryState() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("scene") as SceneId | null;
  return {
    scene: raw && scenes.has(raw) ? raw : null,
    id: params.get("id") ?? undefined,
  };
}

export function writeQueryState(scene: SceneId, id?: string) {
  const url = new URL(window.location.href);
  url.searchParams.set("scene", scene);
  if (id) url.searchParams.set("id", id);
  else url.searchParams.delete("id");
  window.history.replaceState({}, "", url);
}

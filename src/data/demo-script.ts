import type { DemoStep } from "@/types/experience";

export const demoScript: DemoStep[] = [
  { scene: "campus", duration: 2800 },
  { scene: "campus", selectedId: "hospital", duration: 3200 },
  { scene: "hospital", duration: 5200 },
  { scene: "clinics", duration: 4600 },
  { scene: "clinic-detail", selectedId: "cardiology", duration: 6200 },
  { scene: "campus", duration: 1800 },
  { scene: "campus", selectedId: "restaurants", duration: 3000 },
  { scene: "restaurants", duration: 5200 },
  { scene: "restaurant-detail", selectedId: "garden", duration: 6500 },
  { scene: "campus", duration: 1800 },
  { scene: "campus", selectedId: "sports", duration: 3000 },
  { scene: "sports", duration: 4800 },
  { scene: "sport-detail", selectedId: "padel", duration: 5900 },
  { scene: "sport-detail", selectedId: "basketball", duration: 5100 },
  { scene: "campus", duration: 4200 },
];

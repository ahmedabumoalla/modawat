export type SceneId =
  | "attract"
  | "campus"
  | "hospital"
  | "hospital-facility"
  | "clinics"
  | "clinic-detail"
  | "restaurants"
  | "restaurant-detail"
  | "sports"
  | "sport-detail"
  | "gallery";

export type ContentStatus = "draft" | "approved";
export type NormalizedPoint = { x: number; y: number };
export type CameraTarget = { x: number; y: number; scale: number };
export type ThemeId = "campus" | "hospital" | "restaurant" | "sports";
export type ExperienceIconName =
  | "activity" | "ambulance" | "baby" | "bed" | "bone" | "building"
  | "car-front" | "dermatology" | "dentistry" | "ear" | "eye" | "football"
  | "heart-pulse" | "hospital" | "internal-medicine" | "lab" | "parking"
  | "restaurants" | "sparkles" | "sports" | "trophy" | "venus";

export type ExperienceStat = {
  label: string;
  value: string;
};

export type ExperienceItem = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  shortDescription: string;
  coverImage: string;
  gallery: string[];
  features: string[];
  services: string[];
  status: ContentStatus;
  theme: ThemeId;
  targetScene: SceneId;
  point?: NormalizedPoint;
  cameraTarget?: CameraTarget;
  accent?: string;
  stats?: ExperienceStat[];
  icon?: ExperienceIconName;
  coverPosition?: string;
  galleryPositions?: string[];
  hotspotAlign?: "start" | "end";
};

export type DemoStep = {
  scene: SceneId;
  selectedId?: string;
  duration: number;
};

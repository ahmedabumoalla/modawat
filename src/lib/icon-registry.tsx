import {
  Activity, Ambulance, Baby, Bed, Bone, Building2, CarFront, CircleDot,
  CircleParking, Dumbbell, Ear, Eye, Goal, HeartPulse, Hospital, ScanFace,
  SmilePlus, Sparkles, Stethoscope, TestTube2, Trophy, Utensils, Venus,
} from "lucide-react";
import type { ReactNode } from "react";
import type { ExperienceIconName } from "@/types/experience";

const iconRegistry: Record<ExperienceIconName, ReactNode> = {
  activity: <Activity />,
  ambulance: <Ambulance />,
  baby: <Baby />,
  bed: <Bed />,
  bone: <Bone />,
  building: <Building2 />,
  "car-front": <CarFront />,
  dermatology: <ScanFace />,
  dentistry: <SmilePlus />,
  ear: <Ear />,
  eye: <Eye />,
  football: <Goal />,
  "heart-pulse": <HeartPulse />,
  hospital: <Hospital />,
  "internal-medicine": <Stethoscope />,
  lab: <TestTube2 />,
  parking: <CircleParking />,
  restaurants: <Utensils />,
  sparkles: <Sparkles />,
  sports: <Dumbbell />,
  trophy: <Trophy />,
  venus: <Venus />,
};

export function ExperienceIcon({ name }: { name?: ExperienceIconName }) {
  return name ? iconRegistry[name] : <CircleDot />;
}

import type { ExperienceItem } from "@/types/experience";

const p = "/assets/hospital";

const clinicData = [
  ["cardiology", "القلب", "heart-pulse", `${p}/clinics/consultation-room.webp`, ["التعريف بالعيادة", "استعراض بيئة الاستشارة"]],
  ["orthopedics", "العظام", "bone", `${p}/diagnostics/radiology-room.webp`, ["التعريف بالتخصص", "استعراض مرافق التشخيص"]],
  ["internal", "الباطنية", "internal-medicine", `${p}/reception/outpatient-reception.webp`, ["رحلة الزائر", "استعراض العيادة"]],
  ["pediatrics", "الأطفال", "baby", `${p}/clinics/clinic-waiting-area.webp`, ["بيئة انتظار مريحة", "تعريف بالخدمة"]],
  ["obgyn", "النساء والولادة", "venus", `${p}/inpatient/inpatient-room-window.webp`, ["الخصوصية والراحة", "استعراض المرافق"]],
  ["dentistry", "الأسنان", "dentistry", `${p}/clinics/consultation-room.webp`, ["تعريف بالعيادة", "عرض بصري للمكان"]],
  ["dermatology", "الجلدية", "dermatology", `${p}/reception/main-reception.webp`, ["رحلة استقبال واضحة", "محتوى قابل للتحديث"]],
  ["ophthalmology", "العيون", "eye", `${p}/clinics/consultation-room.webp`, ["تعريف بالتخصص", "استعراض البيئة الداخلية"]],
  ["ent", "الأنف والأذن والحنجرة", "ear", `${p}/reception/reception-corridor.webp`, ["مسار زيارة منظم", "تعريف بالخدمة"]],
] as const;

export const clinics: ExperienceItem[] = clinicData.map(([id, title, icon, cover, features], index) => ({
  id,
  slug: id,
  title,
  subtitle: "تخصص طبي",
  description: `جولة تعريفية داخل عيادة ${title}، تعرض رحلة الزائر وبيئة المكان بصياغة محايدة قابلة لاعتماد المحتوى الطبي النهائي.`,
  shortDescription: "استكشف العيادة ومرافقها",
  coverImage: cover,
  gallery: [
    cover,
    index % 2 === 0 ? `${p}/clinics/consultation-room.webp` : `${p}/reception/outpatient-reception.webp`,
    index % 3 === 0 ? `${p}/diagnostics/radiology-room.webp` : `${p}/clinics/clinic-waiting-area.webp`,
    `${p}/reception/main-reception.webp`,
  ],
  features: [...features],
  services: ["معلومات تعريفية عن التخصص", "معرض صور للمرفق"],
  status: "draft",
  theme: "hospital",
  targetScene: "clinic-detail",
  icon,
}));

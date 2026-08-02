"use client";

import { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";
import { useExperienceStore } from "@/store/use-experience-store";
import { AttractScene } from "@/components/scenes/attract-scene";
import { CampusScene } from "@/components/scenes/campus-scene";
import { CollectionScene } from "@/components/scenes/collection-scene";
import { DetailScene } from "@/components/scenes/detail-scene";
import { hospitalFacilities } from "@/data/hospital";
import { clinics } from "@/data/clinics";
import { restaurants } from "@/data/restaurants";
import { sports } from "@/data/sports";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

export function SceneStage() {
  const scene = useExperienceStore((state) => state.scene);
  const selectedId = useExperienceStore((state) => state.selectedId);
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useGSAP(() => {
    if (!root.current) return;
    const targets = root.current.querySelectorAll("[data-reveal], .item-card, .detail-copy");
    gsap.fromTo(
      root.current,
      { opacity: 0 },
      { opacity: 1, duration: reduced ? 0.12 : 0.36, ease: "power2.out" },
    );
    if (targets.length && !reduced) {
      gsap.fromTo(targets, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.42, stagger: 0.035, ease: "power2.out", delay: 0.04 });
    }
  }, { scope: root, dependencies: [scene, selectedId, reduced], revertOnUpdate: true });

  let content: React.ReactNode;

  if (scene === "attract") {
    content = <AttractScene />;
  } else if (scene === "campus") {
    content = <CampusScene />;
  } else if (scene === "hospital") {
    content = (
      <CollectionScene
        eyebrow="بوابة الرعاية"
        title="المستشفى"
        description="استكشف مرافق المستشفى وخدماته المساندة ضمن رحلة بصرية واضحة ومترابطة."
        hero="/assets/hospital/exterior/hospital-wide-front.webp"
        items={hospitalFacilities}
        theme="hospital"
      />
    );
  } else if (scene === "clinics") {
    content = (
      <CollectionScene
        eyebrow="داخل المستشفى"
        title="العيادات والتخصصات"
        description="اختر التخصص الذي تود استكشافه وتعرّف على بيئة العيادة من خلال الصور."
        hero="/assets/hospital/reception/outpatient-reception.webp"
        items={clinics}
        theme="hospital"
      />
    );
  } else if (scene === "restaurants") {
    content = (
      <CollectionScene
        eyebrow="وجهات الضيافة"
        title="المطاعم"
        description="ثلاث تجارب حقيقية، لكل منها طابعها وصورها وتفاصيلها داخل مجمع مداواة."
        hero="/assets/restaurants/complex/restaurant-complex-front.webp"
        items={restaurants}
        theme="restaurant"
      />
    );
  } else if (scene === "sports") {
    content = (
      <CollectionScene
        eyebrow="الحركة والنشاط"
        title="المجمع الرياضي"
        description="تجوّل بين ملاعب كرة القدم والسلة والبادل والممرات المرتبطة بها."
        hero="/assets/sports/sports-walkway.webp"
        items={sports}
        theme="sports"
      />
    );
  } else {
    const source = scene === "hospital-facility"
      ? hospitalFacilities
      : scene === "clinic-detail"
        ? clinics
        : scene === "restaurant-detail"
          ? restaurants
          : sports;
    const item = source.find((entry) => entry.id === selectedId) ?? source[0];
    content = <DetailScene item={item} />;
  }

  return <div ref={root} className="scene-stage" key={`${scene}-${selectedId ?? ""}`}>{content}</div>;
}

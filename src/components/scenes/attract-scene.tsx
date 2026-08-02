"use client";

import Image from "next/image";
import { ArrowLeft, MapPinned } from "lucide-react";
import { useExperienceStore } from "@/store/use-experience-store";

export function AttractScene() {
  const goTo = useExperienceStore((state) => state.goTo);
  const start = () => goTo("campus");

  return (
    <section className="attract-scene" onPointerDown={start} aria-label="ابدأ استكشاف مجمع مداواة">
      <Image
        src="/assets/campus/campus-aerial.png"
        alt="صورة جوية لمجمع مداواة"
        fill
        priority
        sizes="100vw"
      />
      <div className="attract-wash" />
      <div className="attract-grain" aria-hidden />

      <div className="attract-brand">
        <span className="brand-symbol"><MapPinned /></span>
        <span><strong>مداواة</strong><small>تجربة المجمع التفاعلية</small></span>
      </div>

      <div className="attract-content">
        <p className="eyebrow">مرحبًا بكم في مجمع مداواة</p>
        <h1>اكتشف المكان<br />كما لو أنك بداخله</h1>
        <p className="attract-lead">
          جولة سينمائية تفاعلية تربط المستشفى والمطاعم والمجمع الرياضي في تجربة واحدة.
        </p>
        <button type="button" onClick={(event) => { event.stopPropagation(); start(); }}>
          <span>المس الشاشة وابدأ</span>
          <ArrowLeft />
        </button>
      </div>

      <div className="attract-hint"><span /> تجربة مصممة للمس والاستكشاف</div>
    </section>
  );
}

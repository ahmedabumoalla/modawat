"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type MediaGalleryProps = {
  images: string[];
  positions?: string[];
  title: string;
};

const AUTOPLAY_DELAY = 4_500;
const AUTOPLAY_RESUME_DELAY = 7_000;

export function MediaGallery({ images, positions, title }: MediaGalleryProps) {
  const options = { direction: "rtl" as const, loop: images.length > 1, duration: 30 };
  const [emblaRef, api] = useEmblaCarousel(options);
  const [index, setIndex] = useState(0);
  const reducedMotion = usePrefersReducedMotion();
  const dragging = useRef(false);
  const scheduleAutoplay = useRef<(delay: number) => void>(() => undefined);
  const stopAutoplay = useRef<() => void>(() => undefined);

  const select = useCallback((nextIndex: number) => {
    setIndex(nextIndex);
    api?.scrollTo(nextIndex);
    scheduleAutoplay.current(AUTOPLAY_RESUME_DELAY);
  }, [api]);

  const previous = useCallback(() => {
    api?.scrollPrev();
    scheduleAutoplay.current(AUTOPLAY_RESUME_DELAY);
  }, [api]);

  const next = useCallback(() => {
    api?.scrollNext();
    scheduleAutoplay.current(AUTOPLAY_RESUME_DELAY);
  }, [api]);

  const pauseForPointer = useCallback(() => {
    dragging.current = true;
    stopAutoplay.current();
  }, []);

  const resumeAfterPointer = useCallback(() => {
    dragging.current = false;
    scheduleAutoplay.current(AUTOPLAY_RESUME_DELAY);
  }, []);

  useEffect(() => {
    if (!api) return;
    const sync = () => setIndex(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    return () => { api.off("select", sync); };
  }, [api]);

  useEffect(() => {
    if (!api || reducedMotion || images.length < 2) {
      scheduleAutoplay.current = () => undefined;
      stopAutoplay.current = () => undefined;
      return;
    }

    let timer: number | undefined;
    const stop = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
    };
    const schedule = (delay: number) => {
      stop();
      if (dragging.current || document.hidden) return;
      timer = window.setTimeout(() => {
        timer = undefined;
        if (dragging.current || document.hidden) return;
        api.scrollNext();
        schedule(AUTOPLAY_DELAY);
      }, delay);
    };

    scheduleAutoplay.current = schedule;
    stopAutoplay.current = stop;
    schedule(AUTOPLAY_DELAY);

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else schedule(AUTOPLAY_RESUME_DELAY);
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      scheduleAutoplay.current = () => undefined;
      stopAutoplay.current = () => undefined;
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [api, images.length, reducedMotion]);

  useEffect(() => {
    if (!api) return;
    const onPointerDown = () => {
      dragging.current = true;
      stopAutoplay.current();
    };
    const onPointerUp = () => {
      dragging.current = false;
      scheduleAutoplay.current(AUTOPLAY_RESUME_DELAY);
    };
    api.on("pointerDown", onPointerDown);
    api.on("pointerUp", onPointerUp);
    return () => {
      dragging.current = false;
      api.off("pointerDown", onPointerDown);
      api.off("pointerUp", onPointerUp);
    };
  }, [api]);

  useEffect(() => {
    const nextImage = images[(index + 1) % images.length];
    if (nextImage) { const preload = new window.Image(); preload.src = nextImage; }
  }, [images, index]);

  return (
    <div
      className="media-gallery"
      onPointerDownCapture={pauseForPointer}
      onPointerUpCapture={resumeAfterPointer}
      onPointerCancelCapture={resumeAfterPointer}
    >
      <div className="gallery-viewport" ref={emblaRef}>
        <div className="gallery-track">
          {images.map((src, imageIndex) => (
            <figure className="gallery-slide" key={`${src}-${imageIndex}`}>
              <Image src={src} alt={`${title} — صورة ${imageIndex + 1}`} fill sizes="58vw" priority={imageIndex === 0} style={{ objectPosition: positions?.[imageIndex] ?? "center" }} />
            </figure>
          ))}
        </div>
      </div>

      <div className="gallery-overlay-controls">
        <div className="gallery-stepper">
          <button type="button" onClick={previous} aria-label="الصورة السابقة"><ChevronRight /></button>
          <button type="button" onClick={next} aria-label="الصورة التالية"><ChevronLeft /></button>
        </div>
      </div>

      <div className="gallery-thumbnails" aria-label="الصور المصغرة">
        {images.map((src, imageIndex) => (
          <button type="button" key={`${src}-thumb`} className={imageIndex === index ? "is-active" : ""} onClick={() => select(imageIndex)} aria-label={`الانتقال إلى الصورة ${imageIndex + 1}`} aria-current={imageIndex === index ? "true" : undefined}>
            <Image src={src} alt="" fill sizes="88px" style={{ objectPosition: positions?.[imageIndex] ?? "center" }} />
          </button>
        ))}
      </div>
    </div>
  );
}

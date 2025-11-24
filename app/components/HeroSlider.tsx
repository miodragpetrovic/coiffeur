"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Slide = {
  id: number;
  image: string;
  title: string;
  subtitle: string;
};

type HeroSliderProps = {
  slides: Slide[];
  autoPlay?: boolean;
  intervalMs?: number;
};

export default function HeroSlider({
  slides,
  autoPlay = true,
  intervalMs = 5000,
}: HeroSliderProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!autoPlay || slides.length <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [autoPlay, intervalMs, slides.length]);

  const goTo = (index: number) => {
    setCurrent(index < 0 ? slides.length - 1 : index % slides.length);
  };

  const activeSlide = slides[current];

  return (
    <div className="relative w-full max-w-xl overflow-hidden rounded-[2.4rem] border border-slate-200/80 bg-white/90 shadow-[0_22px_70px_rgba(15,23,42,0.22)]">
      {/* top bar */}
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate-500">
          Looks
        </p>
        <p className="text-[11px] text-slate-500">
          {String(current + 1).padStart(2, "0")} /{" "}
          {String(slides.length).padStart(2, "0")}
        </p>
      </div>

      {/* image + overlay text */}
      <div className="relative h-[260px] w-full sm:h-[320px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === current ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/10 to-transparent" />
          </div>
        ))}

        <div className="absolute bottom-4 left-5 right-5 space-y-1 text-left text-[11px] text-slate-50">
          <p className="text-xs font-semibold tracking-[0.18em] text-amber-200/90">
            {activeSlide.subtitle}
          </p>
          <p className="text-base font-semibold">{activeSlide.title}</p>
        </div>
      </div>

      {/* controls */}
      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
            aria-label="Vorheriger Look"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-xs font-medium text-slate-700 transition hover:border-slate-900 hover:text-slate-900"
            aria-label="Nächster Look"
          >
            ›
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Look ${index + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                index === current
                  ? "w-5 bg-slate-900"
                  : "w-2 bg-slate-300 hover:bg-slate-500"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

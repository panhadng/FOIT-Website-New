"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useCallback } from "react";

const HERO_SLIDES = [
  {
    title: "Cybersecurity & Governance",
    subtitle: "Protect your assets and meet compliance with confidence.",
    href: "/services/cybersecurity",
    image: "https://picsum.photos/seed/cybersecurity/1920/1080",
  },
  {
    title: "AI Adoption",
    subtitle: "Deploy AI responsibly with strategy and governance.",
    href: "/services/ai-adoption",
    image: "https://picsum.photos/seed/ai-adoption/1920/1080",
  },
  {
    title: "Managed IT Services",
    subtitle: "Reliable helpdesk, devices, and infrastructure support.",
    href: "/services/managed-it",
    image: "https://picsum.photos/seed/managed-it/1920/1080",
  },
  {
    title: "Digital Transformation",
    subtitle: "Cloud, modern workplace, and application modernization.",
    href: "/services/digital-transformation",
    image: "https://picsum.photos/seed/digital-transform/1920/1080",
  },
] as const;

export default function HeroCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      const i = Math.max(0, Math.min(index, HERO_SLIDES.length - 1));
      setCurrentIndex(i);
      const el = scrollRef.current;
      if (el) {
        const width = el.clientWidth;
        el.scrollTo({ left: width * i, behavior: "smooth" });
      }
    },
    []
  );

  const goPrev = useCallback(() => goTo(currentIndex - 1), [currentIndex, goTo]);
  const goNext = useCallback(() => goTo(currentIndex + 1), [currentIndex, goTo]);

  return (
    <section
      className="relative border-b border-neutral-200"
      aria-label="Services carousel"
    >
      <div
        ref={scrollRef}
        className="flex h-[55vh] min-h-[340px] overflow-x-auto snap-x snap-mandatory scroll-smooth md:h-[65vh] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={() => {
          const el = scrollRef.current;
          if (!el) return;
          const width = el.clientWidth;
          const i = Math.round(el.scrollLeft / width);
          setCurrentIndex(Math.max(0, Math.min(i, HERO_SLIDES.length - 1)));
        }}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.title}
            className="relative flex min-w-full shrink-0 snap-center items-center justify-center px-4"
          >
            <div className="absolute inset-0 h-full w-full">
              <Image
                src={slide.image}
                alt=""
                fill
                className="object-cover"
                priority={index === 0}
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-neutral-900/55" />
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
              <h2 className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl">
                {slide.title}
              </h2>
              <p className="mt-3 max-w-lg text-base text-neutral-200 sm:text-lg">
                {slide.subtitle}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="#contact"
                  className="rounded bg-white px-5 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-100"
                >
                  Talk to an Expert
                </Link>
                <Link
                  href={slide.href}
                  className="rounded border border-white/80 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                >
                  Explore
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        type="button"
        onClick={goPrev}
        disabled={currentIndex === 0}
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/60 bg-black/30 p-2 text-white transition-colors hover:bg-black/50 disabled:opacity-40 disabled:pointer-events-none md:left-4"
        aria-label="Previous slide"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={goNext}
        disabled={currentIndex === HERO_SLIDES.length - 1}
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/60 bg-black/30 p-2 text-white transition-colors hover:bg-black/50 disabled:opacity-40 disabled:pointer-events-none md:right-4"
        aria-label="Next slide"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2" role="tablist" aria-label="Carousel slides">
        {HERO_SLIDES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            className={`h-2 w-2 rounded-full transition-colors ${
              i === currentIndex ? "bg-white" : "bg-white/60 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

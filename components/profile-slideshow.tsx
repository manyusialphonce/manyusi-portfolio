"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const portraits = [
  {
    src: "/images/PXL_20261204_090106957.PORTRAIT.jpg",
    alt: "Asimwe Manyusi Alphonce",
  },
  {
    src: "/images/PXL_20261204_091947632.jpg",
    alt: "Asimwe Manyusi Alphonce, portrait",
  },
  {
    src: "/images/PXL_20261204_095049840.jpg",
    alt: "Asimwe Manyusi Alphonce, portrait",
  },
  {
    src: "/images/PXL_20261015_111949119.jpg",
    alt: "Asimwe Manyusi Alphonce",
  },
];

export function ProfileSlideshow() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(media.matches);
    updatePreference();
    media.addEventListener("change", updatePreference);
    return () => media.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % portraits.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  const showPrevious = () => setActiveIndex((current) => (current - 1 + portraits.length) % portraits.length);
  const showNext = () => setActiveIndex((current) => (current + 1) % portraits.length);

  return (
    <div
      className="profile-slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      aria-label="Portrait slideshow"
    >
      {portraits.map((portrait, index) => (
        <div className={`profile-slide${index === activeIndex ? " is-active" : ""}`} key={portrait.src} aria-hidden={index !== activeIndex}>
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            priority={index === 0}
            sizes="(max-width: 720px) 90vw, 420px"
            className="profile-image"
          />
        </div>
      ))}
      <div className="profile-slide-controls" aria-label="Slideshow controls">
        <button type="button" className="profile-slide-arrow" onClick={showPrevious} aria-label="Previous portrait">
          <ChevronLeft size={17} />
        </button>
        <div className="profile-slide-dots" aria-label={`Portrait ${activeIndex + 1} of ${portraits.length}`}>
          {portraits.map((portrait, index) => (
            <button
              type="button"
              key={portrait.src}
              className={`profile-slide-dot${index === activeIndex ? " is-active" : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show portrait ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
            />
          ))}
        </div>
        <button type="button" className="profile-slide-arrow" onClick={showNext} aria-label="Next portrait">
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
}

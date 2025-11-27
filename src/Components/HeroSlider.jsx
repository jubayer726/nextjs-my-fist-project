"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";


export default function HeroSlider({ slides }) {

  const defaultSlides = [
    {
      id: 1,
      title: "Build modern apps with Next.js",
      subtitle: "Fast, SEO-friendly and production ready.",
      image: "/slide1.jpg",
      cta: { text: "Get Started", href: "/#get-started" },
    },
    {
      id: 2,
      title: "Deploy instantly with Vercel",
      subtitle: "Auto deploys, preview URLs and edge performance.",
      image: "/slide2.jpg",
      cta: { text: "Learn More", href: "/about" },
    },
    {
      id: 3,
      title: "Design with Tailwind + DaisyUI",
      subtitle: "Beautiful UI components, zero hassle.",
      image: "/slide3.jpg",
      cta: { text: "Explore Templates", href: "/templates" },
    },
  ];

  const slidesToUse = slides && slides.length ? slides : defaultSlides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef(null);
  const sliderRef = useRef(null);

  // Autoplay
  useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused]);

  function startAutoplay() {
    stopAutoplay();
    if (paused) return;
    intervalRef.current = setInterval(() => {
      setIndex((prev) => (prev + 1) % slidesToUse.length);
    }, 4500);
  }

  function stopAutoplay() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  function goTo(i) {
    setIndex(((i % slidesToUse.length) + slidesToUse.length) % slidesToUse.length);
  }

  function prev() {
    goTo(index - 1);
  }

  function next() {
    goTo(index + 1);
  }

  // Touch support for mobile
  useEffect(() => {
    const node = sliderRef.current;
    if (!node) return;
    let startX = 0;
    let deltaX = 0;

    function onTouchStart(e) {
      startX = e.touches[0].clientX;
      stopAutoplay();
    }

    function onTouchMove(e) {
      deltaX = e.touches[0].clientX - startX;
    }

    function onTouchEnd() {
      if (deltaX > 60) prev();
      else if (deltaX < -60) next();
      startAutoplay();
      startX = 0;
      deltaX = 0;
    }

    node.addEventListener("touchstart", onTouchStart, { passive: true });
    node.addEventListener("touchmove", onTouchMove, { passive: true });
    node.addEventListener("touchend", onTouchEnd);

    return () => {
      node.removeEventListener("touchstart", onTouchStart);
      node.removeEventListener("touchmove", onTouchMove);
      node.removeEventListener("touchend", onTouchEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <section
      ref={sliderRef}
      className="relative w-full overflow-hidden bg-base-100"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides container */}
      <div className="flex transition-transform duration-700 ease-out"
           style={{ transform: `translateX(-${index * 100}%)`, width: `${slidesToUse.length * 100}%` }}>
        {slidesToUse.map((slide) => (
          <div key={slide.id} className="w-full flex-shrink-0">
            <div className="relative h-[70vh] md:h-[80vh] lg:h-[85vh] w-full">
              <Image
                className="w-full h-[200px]"
                src={slide.image}
                alt={slide.title}
                fill
                style={{ objectFit: "cover" }}
                priority={slide.id === 1}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/40" />

              <div className="absolute inset-0 flex items-center">
                <div className="container mx-auto px-6 md:px-12 lg:px-24">
                  <div className="max-w-2xl text-white">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold drop-shadow-lg">
                      {slide.title}
                    </h2>
                    <p className="mt-4 text-sm md:text-base text-white/90">
                      {slide.subtitle}
                    </p>

                    <div className="mt-6 flex gap-3">
                      <a href={slide.cta?.href || "#"} className="btn btn-primary btn-lg">
                        {slide.cta?.text || "Learn More"}
                      </a>

                      <button
                        onClick={() => goTo(slide.id - 1)}
                        className="btn btn-ghost btn-lg hidden md:inline"
                      >
                        Preview
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Left / Right controls */}
      <button
        onClick={prev}
        aria-label="Previous"
        className="absolute left-4 top-1/2 -translate-y-1/2 btn btn-circle btn-sm bg-white/30 hover:bg-white/40 backdrop-blur"
      >
        ❮
      </button>

      <button
        onClick={next}
        aria-label="Next"
        className="absolute right-4 top-1/2 -translate-y-1/2 btn btn-circle btn-sm bg-white/30 hover:bg-white/40 backdrop-blur"
      >
        ❯
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {slidesToUse.map((s, i) => (
          <button
            key={s.id}
            onClick={() => goTo(i)}
            className={`w-3 h-3 rounded-full ${i === index ? "bg-white" : "bg-white/50"} border border-white/30`}
            aria-label={`Go to slide ${i + 1}`}>
          </button>
        ))}
      </div>
    </section>
  );
}

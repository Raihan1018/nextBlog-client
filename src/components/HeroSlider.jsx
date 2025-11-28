"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    title: "Next.js Full Stack Application",
    description:
      "Build modern, production-ready apps using Next.js, Express, and MongoDB with a clean architecture.",
    button: "Get Started",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    title: "Powerful API + Backend",
    description:
      "Design secure REST APIs with Express and Mongoose to power your full stack applications.",
    button: "Explore API",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=1600&q=80",
    title: "Modern UI & Components",
    description:
      "Create beautiful, responsive interfaces using React components and Tailwind CSS.",
    button: "See Components",
  },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  // Auto-slide every 4s
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const current = slides[index];

  const goTo = (i) => setIndex(i);
  const prev = () =>
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const next = () => setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section className="w-full relative">
      {/* Slider container */}
      <div className="relative h-72 md:h-[420px] w-full overflow-hidden rounded-2xl shadow-lg">
        {/* Background Image */}
        <Image
          src={current.img}
          alt={current.title}
          fill
          priority
          className="object-cover"
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/60 to-black/20" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center px-6 md:px-12">
          <div className="max-w-xl text-white space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-gray-300">
              Full Stack Blog Platform
            </p>

            <h1 className="text-2xl md:text-4xl font-bold leading-tight">
              {current.title}
            </h1>

            <p className="text-sm md:text-base text-gray-100/90">
              {current.description}
            </p>

            <div className="pt-2">
              <button className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold shadow hover:shadow-lg hover:-translate-y-[1px] transition">
                {current.button}
                <span className="text-lg leading-none">↗</span>
              </button>
            </div>
          </div>
        </div>

        {/* Prev Button */}
        <button
          onClick={prev}
          className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center text-lg backdrop-blur-sm transition"
          aria-label="Previous slide"
        >
          ‹
        </button>

        {/* Next Button */}
        <button
          onClick={next}
          className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white rounded-full w-9 h-9 flex items-center justify-center text-lg backdrop-blur-sm transition"
          aria-label="Next slide"
        >
          ›
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
          {slides.map((slide, i) => {
            const isActive = i === index;
            return (
              <button
                key={slide.id}
                onClick={() => goTo(i)}
                className={`h-2.5 rounded-full transition-all ${
                  isActive ? "w-6 bg-white" : "w-2.5 bg-white/60"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

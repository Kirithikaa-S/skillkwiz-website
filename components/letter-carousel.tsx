"use client";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselSlide {
  title: string;
  backgroundImage: string;
}

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const [paused, setPaused] = useState(false);

  const slides: CarouselSlide[] = [
    {
      title: "Skill Assessment",
      backgroundImage: "/images/homepage/Carousel/Drivers License.jpg",
    },
    {
      title: "Quiz Excellence",
      backgroundImage: "/images/homepage/Carousel/Pick - Laptop.jpg",
    },
    {
      title: "Learning Journey",
      backgroundImage: "/images/homepage/Carousel/Secure Center.jpg",
    },
    {
      title: "Hiring Simplified",
      backgroundImage: "/images/homepage/Carousel/Skill Library.jpg",
    },
  ];

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
      setTimeout(() => setIsAnimating(false), 500);
    }
  };

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentSlide, isAnimating, paused]);

  return (
    <section
      aria-label="SkillKwiz featured banners"
      className="w-full bg-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative mx-auto w-full overflow-hidden bg-white">
        <div className="relative aspect-[2.2/1] w-full">
          {slides.map((slide, index) => (
            <div
              key={index}
              aria-hidden={index !== currentSlide}
              className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 translate-x-0"
                  : index < currentSlide
                  ? "opacity-0 -translate-x-full"
                  : "opacity-0 translate-x-full"
              }`}
            >
              <Image
                src={slide.backgroundImage}
                alt={`${slide.title} banner`}
                fill
                sizes="100vw"
                quality={90}
                className={`${["object-cover object-bottom", "object-cover", "pl-[22%] object-cover object-[50%_90%]", "object-contain"][index]}`}
                priority={index === 0}
              />
              <h2
                className={`absolute top-2 sm:top-8 z-10 w-max bg-gradient-to-r from-[#1f5fb8] to-[#e8c21a] bg-clip-text text-[clamp(1rem,3vw,2.5rem)] font-bold text-transparent ${
                  index === 3 ? "left-1/2 -translate-x-1/2" : "left-6 sm:left-16"
                }`}
              >
                {slide.title}
              </h2>
            </div>
          ))}
        </div>

        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-6 w-6 text-[#00418d]" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md z-10"
          aria-label="Next slide"
        >
          <ChevronRight className="h-6 w-6 text-[#00418d]" />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-10">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="flex h-6 min-w-6 items-center justify-center"
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === currentSlide}
            >
              <span
                className={`h-2.5 rounded-full transition-all ${
                  index === currentSlide ? "bg-[#f73e5d] w-8" : "bg-[#335f92]/50 w-2.5"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

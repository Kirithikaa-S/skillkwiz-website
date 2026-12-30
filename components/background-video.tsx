"use client";

import { useEffect, useRef, useState } from "react";

// Decorative hero video. Shows only the poster if the visitor prefers reduced motion.
export default function BackgroundVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (query.matches) {
        video.pause();
        video.load(); // bring the poster back
      } else {
        video.muted = true;
        video.play().catch(() => {}); // autoplay blocked: poster stays
      }
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <>
    <video
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      ref={ref}
      className="absolute top-0 left-0 w-full h-full object-cover z-0"
      muted
      loop
      playsInline
      preload="metadata"
      poster="/images/homepage/banner_poster.jpg"
      aria-hidden="true"
    >
      <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
    </video>
    <button
      type="button"
      onClick={() => {
        const video = ref.current;
        if (!video) return;
        if (video.paused) video.play().catch(() => {});
        else video.pause();
      }}
      className="absolute right-3 bottom-2 lg:bottom-auto lg:top-24 z-20 rounded-full bg-black/60 px-3 py-1 text-xs text-white"
    >
      {playing ? "Pause video" : "Play video"}
    </button>
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";

export default function GalleryVideo({ clip }: { clip: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const player = ref.current;
    if (!player) return;
    const source = `/tour/${clip}.webm`;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function sync() {
      if (!player) return;
      if (visible && !motion.matches && !document.hidden) {
        if (player.getAttribute("src") !== source) player.src = source;
        void player.play().catch(() => {});
      } else {
        player.pause();
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .3;
      sync();
    }, { threshold: [0, .3] });
    observer.observe(player);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      player.pause();
    };
  }, [clip]);
  return <video ref={ref} className="gallery-film" muted loop playsInline preload="none"
    poster={`/tour/${clip}.webp`} />;
}

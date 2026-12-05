"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Icon } from "./product";

const motionQuery = "(min-height: 540px) and (prefers-reduced-motion: no-preference)";

function clamp(value: number) {
  return Math.max(0, Math.min(1, value));
}

function ease(value: number) {
  const progress = clamp(value);
  return progress * progress * (3 - 2 * progress);
}

// Cue times are local to each shot in the reference. Scroll distance is the clock.
function phase(time: number, start: number, end: number) {
  return ease((time - start) / (end - start));
}

function scrubScene(pin: HTMLElement, scene: HTMLElement, progress: number) {
  const set = (name: string, value: number) => pin.style.setProperty(name, value.toFixed(4));
  if (scene.dataset.scrollScene === "opening") {
    const time = progress * 5.45;
    set("--panel-lift", phase(time, 0.09, 1.32) ** 2.5);
    set("--merge", phase(time, 0.22, 1.46));
    set("--wave", phase(time, 1.52, 4.02));
    set("--zoom", phase(time, 3.38, 4.17));
    set("--caption", phase(time, 3.65, 4.2));
    set("--exit", phase(time, 4.85, 5.45));
  } else if (scene.id === "capture") {
    const time = 5.45 + progress * 5.55;
    set("--land", phase(time, 5.45, 6.29));
    set("--unfold", phase(time, 6.37, 7.06));
    set("--detail", phase(time, 9.28, 9.91));
    set("--leave", phase(time, 10.58, 11));
    return phase(time, 9.28, 9.91) + phase(time, 10.00, 10.37);
  } else if (scene.id === "planning") {
    const time = progress * 8.7;
    set("--gallery-enter", phase(time, .4, 1.65));
    return phase(time, 2.85, 3.8) + phase(time, 4.8, 5.8) + phase(time, 6.85, 7.75);
  } else if (scene.classList.contains("report-scene")) {
    set("--arc", phase(progress, .05, .34));
    set("--cards", phase(progress, .45, .61));
    set("--first-tile", phase(progress, .52, .65));
    set("--second-tile", phase(progress, .54, .67));
    set("--chart-fill", phase(progress, .57, .71));
  } else if (scene.classList.contains("sync-scene")) {
    set("--device-travel", ease(progress));
    set("--sync-reveal", phase(progress, .24, .55));
  }
  return 0;
}

// Each row follows its neighbor. Feed units span the full 3.25-row travel.
function captureTrain(rows: NodeListOf<HTMLElement>) {
  const tiles = Array.from(rows, node => ({ node, position: 0, velocity: 0 }));
  let previousTarget = -1;
  let direction = 1;
  let moving = false;

  return (progress: number, dt: number, reset: boolean) => {
    const target = phase(5.45 + progress * 5.55, 7.74, 8.77);
    if (target === previousTarget && !moving && !reset) return false;
    if (target !== previousTarget) direction = target > previousTarget ? 1 : -1;
    previousTarget = target;
    moving = false;
    let neighbor = target;
    for (let step = 0; step < tiles.length; step++) {
      const tile = tiles[direction === 1 ? step : tiles.length - 1 - step];
      if (reset || progress < .30 || progress > .75) {
        tile.position = target;
        tile.velocity = 0;
      } else {
        // Analytic damped spring, independent of display refresh rate.
        const rate = step === 0 ? 85 : 45;
        const decay = Math.exp(-rate * dt);
        const displacement = tile.position - neighbor;
        const slope = tile.velocity + rate * displacement;
        const next = neighbor + (displacement + slope * dt) * decay;
        // Keep adjacent tiles legible through fast flicks and reversals.
        const gap = Math.max(-.032, Math.min(.12, (neighbor - next) * direction));
        tile.position = step === 0 ? next : neighbor - direction * gap;
        tile.velocity = (tile.velocity - rate * slope * dt) * decay;
        if (Math.abs(tile.position - target) < .0002 && Math.abs(tile.velocity) < .006) {
          tile.position = target;
          tile.velocity = 0;
        } else {
          moving = true;
        }
      }
      tile.node.style.setProperty("--tile-feed", tile.position.toFixed(5));
      neighbor = tile.position;
    }
    return moving;
  };
}

export default function ScrollStory({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    const media = window.matchMedia(motionQuery);
    const scenes = [...element.querySelectorAll<HTMLElement>("[data-scroll-scene]")].map((scene) => {
      const pin = scene.querySelector<HTMLElement>("[data-scroll-pin]") ?? scene;
      const layers = [...pin.querySelectorAll<HTMLElement>("[data-scroll-layer]")];

      return {
        scene,
        pin,
        layers,
        follow: scene.id === "capture"
          ? captureTrain(pin.querySelectorAll<HTMLElement>(".capture-row"))
          : undefined,
        top: 0,
        height: 0,
        pinHeight: 0,
        position: -1,
        progress: -1,
        approach: -1,
      };
    });
    const seam = element.querySelector<HTMLElement>(".loop-opening");
    const header = document.querySelector<HTMLElement>(".tour-header");
    let frame = 0;
    let restoredHash = false;

    let geometryDirty = true;
    let viewport = 0;
    let seamTop = Infinity;
    let visualY = 0;
    let lastY = 0;
    let lastFrame = 0;
    let wheelUntil = 0;
    const coarsePointer = window.matchMedia("(pointer: coarse)");

    function measure(y: number) {
      viewport = document.documentElement.clientHeight;
      for (const shot of scenes) {
        const bounds = shot.scene.getBoundingClientRect();
        shot.top = bounds.top + y;
        shot.height = bounds.height;
        shot.pinHeight = shot.pin === shot.scene ? 0 : shot.pin.offsetHeight;
      }
      seamTop = seam ? seam.getBoundingClientRect().top + y : Infinity;
      geometryDirty = false;
    }

    const update = (now = performance.now()) => {
      frame = 0;
      const y = window.scrollY;
      const resized = geometryDirty;
      if (resized) measure(y);

      if (y >= seamTop) {
        if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
        window.scrollTo({ top: 0, behavior: "instant" });
        lastFrame = 0;
        schedule();
        return;
      }

      // Take the edge off wheel steps. Touch, anchor jumps and reversals track immediately.
      const delta = y - lastY;
      const reversed = delta * (lastY - visualY) < 0;
      if (resized || !lastFrame || now >= wheelUntil || coarsePointer.matches || reversed || Math.abs(delta) > viewport * .4) {
        visualY = y;
      } else {
        const elapsed = Math.min(40, now - lastFrame);
        visualY += (y - visualY) * -Math.expm1(-elapsed / 28);
        if (Math.abs(y - visualY) < .35) visualY = y;
      }
      const dt = Math.min(1 / 30, Math.max(0, now - lastFrame) / 1000);
      lastFrame = now;
      lastY = y;
      if (visualY !== y) schedule();

      const opening = scenes[0];
      const openingProgress = clamp((visualY - opening.top) / Math.max(1, opening.height - opening.pinHeight));
      const dock = phase(openingProgress * 5.45, 1.18, 1.52) * (1 - phase(openingProgress * 5.45, 4.95, 5.4));
      header?.style.setProperty("--dock-reveal", dock.toFixed(4));
      element.toggleAttribute("data-dock", dock > 0);
      element.toggleAttribute("data-tour-active", openingProgress > .94 &&
        scenes[scenes.length - 1].top - y >= viewport * .7);

      scenes.forEach((scene) => {
        const top = scene.top - visualY;
        const progress = clamp(-top / Math.max(1, scene.height - scene.pinHeight));
        const approach = clamp(1 - top / Math.max(1, viewport));
        if (scene.scene.dataset.scrollScene === "steps" && top < viewport && top + scene.height > 0) {
          const focusLine = viewport * .52;
          const steps = Array.from(scene.scene.children);
          let closest = steps[0];
          let distance = Infinity;
          for (const step of steps) {
            const bounds = step.getBoundingClientRect();
            const gap = Math.abs(bounds.top + bounds.height / 2 - focusLine);
            if (gap < distance) {
              closest = step;
              distance = gap;
            }
          }
          for (const step of steps) step.toggleAttribute("data-current", step === closest);
        }
        if (scene.follow?.(progress, dt, resized)) schedule();
        if (scene.progress === progress && scene.approach === approach && !resized) return;

        scene.progress = progress;
        scene.approach = approach;
        scene.pin.toggleAttribute("data-arrived", top < viewport * .46 && top + scene.height > viewport * .15);
        const position = scrubScene(scene.pin, scene.scene, progress);

        scene.pin.style.setProperty("--progress", progress.toFixed(4));
        scene.pin.style.setProperty("--approach", ease(approach).toFixed(4));

        if (position === scene.position) return;
        scene.position = position;
        scene.layers.forEach((layer) => {
          const distance = Number(layer.dataset.scrollLayer) - position;
          layer.style.setProperty("--depth", distance.toFixed(4));
          layer.style.setProperty("--visibility", (1 - Math.min(1, Math.abs(distance))).toFixed(4));
        });
      });
    };

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function onWheel() {
      wheelUntil = performance.now() + 160;
    }

    function invalidateGeometry() {
      geometryDirty = true;
      schedule();
    }

    const observer = new ResizeObserver(invalidateGeometry);

    function stop() {
      window.cancelAnimationFrame(frame);
      frame = 0;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidateGeometry);
      window.removeEventListener("wheel", onWheel);
      observer.disconnect();
      wheelUntil = 0;
      lastFrame = 0;
    }

    const syncMotion = () => {
      stop();
      if (!media.matches) {
        delete element.dataset.motion;
        element.removeAttribute("data-tour-active");
        element.removeAttribute("data-dock");
        return;
      }

      element.dataset.motion = "on";
      if (!restoredHash && window.location.hash) {
        const target = document.getElementById(window.location.hash.slice(1));
        if (target && element.contains(target)) target.scrollIntoView();
      }
      restoredHash = true;
      geometryDirty = true;
      update();
      observer.observe(element);
      if (header) observer.observe(header);
      for (const { scene, pin } of scenes) {
        observer.observe(scene);
        if (pin !== scene) observer.observe(pin);
      }
      window.addEventListener("wheel", onWheel, { passive: true });
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", invalidateGeometry);
    };

    syncMotion();
    media.addEventListener("change", syncMotion);
    return () => {
      stop();
      media.removeEventListener("change", syncMotion);
    };
  }, []);

  return (
    <div ref={root} className="scroll-story">
      {children}
      <a href="#top" className="tour-return" aria-label="Back to top"><Icon name="down" /></a>
    </div>
  );
}

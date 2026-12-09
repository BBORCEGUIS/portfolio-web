import type { PointerEvent } from "react";

// Local adaptations of the React Bits Tilted Card and Spotlight Card effects.
export function followPointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === "touch" || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

  const surface = event.currentTarget;
  const bounds = surface.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  surface.style.setProperty("--light-x", `${x * 100}%`);
  surface.style.setProperty("--light-y", `${y * 100}%`);
  if (surface.classList.contains("art-stage")) {
    surface.style.setProperty("--tilt-x", `${(0.5 - y) * 12}deg`);
    surface.style.setProperty("--tilt-y", `${(x - 0.5) * 14}deg`);
  }
}

export function centerArtwork(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--tilt-x");
  event.currentTarget.style.removeProperty("--tilt-y");
}

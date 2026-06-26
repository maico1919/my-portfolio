"use client";

import { useEffect, useRef } from "react";

export default function FluxBackground() {
  const background = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = background.current;

    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const render = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      element.style.setProperty("--flux-x", `${currentX.toFixed(2)}px`);
      element.style.setProperty("--flux-y", `${currentY.toFixed(2)}px`);
      element.style.setProperty("--flux-grid-x", `${(-currentX * 0.35).toFixed(2)}px`);
      element.style.setProperty("--flux-grid-y", `${(-currentY * 0.35).toFixed(2)}px`);
      element.style.setProperty("--flux-sweep-x", `${(-currentX * 0.75).toFixed(2)}px`);
      element.style.setProperty("--flux-sweep-y", `${(-currentY * 0.5).toFixed(2)}px`);

      rafId = requestAnimationFrame(render);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      targetX = x * 90;
      targetY = y * 70;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={background} className="flux-background" aria-hidden="true">
      <div className="flux-background__ribbons" />
      <div className="flux-background__grid" />
      <div className="flux-background__grain" />
    </div>
  );
}

"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Force the cursor elements to the absolute top-left of the viewport
    gsap.set([dotRef.current, ringRef.current], { 
      xPercent: -50, 
      yPercent: -50,
      top: 0,
      left: 0,
      position: "fixed",
      force3D: true
    });

    const moveCursor = (e: MouseEvent) => {
      // Use quickTo for smoother, more precise performance
      gsap.to(dotRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "none" // No ease on the dot makes it feel stuck to the mouse
      });

      gsap.to(ringRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: "power2.out"
      });
    };

    window.addEventListener("mousemove", moveCursor);

    // Hover effects
    const onMouseEnter = () => gsap.to(ringRef.current, { scale: 1.5 });
    const onMouseLeave = () => gsap.to(ringRef.current, { scale: 1 });

    const targets = document.querySelectorAll("a, button, .bento-item");
    targets.forEach((t) => {
      t.addEventListener("mouseenter", onMouseEnter);
      t.addEventListener("mouseleave", onMouseLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        style={{ position: 'fixed', top: 0, left: 0 }}
        className="w-2 h-2 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference"
      />
      <div
        ref={ringRef}
        style={{ position: 'fixed', top: 0, left: 0 }}
        className="w-10 h-10 border-2 border-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
      />
    </>
  );
}
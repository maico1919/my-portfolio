"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const container = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    // This animation scales the text up and fades it out as you scroll down
    gsap.to(textRef.current, {
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom center",
        scrub: true,
      },
      scale: 1.5,
      opacity: 0,
      filter: "blur(10px)",
    });
  }, { scope: container });

  return (
    <section 
      ref={container} 
      className="relative z-10 h-[100vh] flex items-start justify-center bg-transparent pt-[30vh]"
    >

<div className="sticky top-[30vh] text-center px-4 w-full">
  <h1 
  ref={textRef} 
  className="text-6xl md:text-9xl font-black tracking-tighter leading-[0.8] bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 bg-clip-text text-transparent animate-gradient"
>
  MICHAEL
</h1>
<p className="mt-6 text-zinc-500 text-xs font-mono tracking-[0.5em] uppercase">
  Creative Developer & Problem Solver
</p>
  
  <div className="mt-12 flex flex-wrap justify-center gap-4 text-xs md:text-sm font-mono tracking-widest uppercase">
    <span className="px-4 py-2 border border-zinc-800 rounded-full text-red-500">Full-Stack Developer</span>
    <span className="px-4 py-2 border border-zinc-800 rounded-full text-blue-500">Web Developer</span>
    <span className="px-4 py-2 border border-zinc-800 rounded-full text-purple-500">Android Developer</span>
    <span className="px-4 py-2 border border-zinc-800 rounded-full text-emerald-500">AI Developer</span>
  </div>
</div>
    </section>
  );
}

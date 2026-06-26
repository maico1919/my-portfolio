"use client"; // Required for the useEffect and scroll logic
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import SmoothScroll from "./components/SmoothScroll";
import FluxBackground from "./components/FluxBackground";

export default function Home() {
  
  // FIX: Force smooth scroll to recalculate page height
  useEffect(() => {
    // Small delay to ensure all components are rendered
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SmoothScroll>
      <main className="bg-transparent min-h-screen w-full flex flex-col selection:bg-blue-500 selection:text-white relative overflow-x-hidden">
        <FluxBackground />
        <Navbar />
        
        <Hero />

        {/* --- ABOUT & SKILLS SECTION --- */}
        <section id="about" className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* About Card */}
            <div className="md:col-span-2 bg-zinc-900/30 border border-zinc-800/50 rounded-[2rem] p-8 md:p-14 flex flex-col justify-center">
              <h2 className="text-blue-500 font-mono text-[10px] uppercase tracking-[0.4em] mb-8">{"// Philosophy"}</h2>
              <p className="text-2xl md:text-4xl text-white font-bold leading-[1.1] tracking-tighter">
                I’m Michael, a developer specializing in <span className="text-zinc-500 block mt-1">Web & Mobile Ecosystems, AI Integration, and Workflow Automation.</span>
              </p>
              <p className="text-zinc-400 mt-8 text-sm md:text-base max-w-xl leading-relaxed">
                I build scalable applications that solve real-world efficiency problems through intelligent code and automated logic.
              </p>
            </div>

            {/* Skills Card */}
            <div className="bg-zinc-900/30 border border-zinc-800/50 rounded-[2rem] p-8 md:p-12 flex flex-col">
              <h2 className="text-emerald-500 font-mono text-[10px] uppercase tracking-[0.4em] mb-10">{"// Technical Arsenal"}</h2>
              <div className="flex flex-wrap gap-2">
                {/* Fundamentals */}
                {['HTML5', 'CSS3', 'JavaScript'].map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-zinc-800/50 border border-zinc-700/50 rounded-lg text-[9px] text-zinc-300 font-mono uppercase tracking-widest">
                    {skill}
                  </span>
                ))}
                
                {/* Core Frameworks */}
                {['Next.js', 'TypeScript', 'React Native', 'Tailwind', 'Node.js'].map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg text-[9px] text-blue-400 font-mono uppercase tracking-widest">
                    {skill}
                  </span>
                ))}

                {/* Specialized */}
                {['AI Integration', 'Automation', 'Firebase', 'MongoDB', 'Git'].map((skill) => (
                  <span key={skill} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[9px] text-zinc-500 font-mono uppercase tracking-widest">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </section>

        <Projects />

        <Contact />

        <footer className="relative z-10 py-20 text-center text-zinc-800 text-xs border-t border-zinc-900 bg-transparent font-mono uppercase tracking-[0.2em]">
          <p>© 2026 Michael • Built for Performance</p>
        </footer>

        {/* BOTTOM BUFFER: Prevents smooth scroll from cutting off footer */}
        <div className="h-10 w-full" />
      </main>
    </SmoothScroll>
  );
}

"use client";
import { useParams } from "next/navigation";
import { projects } from "@/app/lib/projects";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect } from "react";

export default function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.dispatchEvent(new Event('resize'));
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) return (
    <div className="bg-black min-h-screen flex items-center justify-center font-mono text-zinc-500 uppercase tracking-widest">
      Project Not Found
    </div>
  );

  return (
    <main className="bg-black min-h-screen text-white p-6 md:p-20 selection:bg-blue-500 overflow-x-hidden">
      <Link href="/" className="group text-zinc-500 hover:text-white transition-colors inline-flex items-center gap-2 mb-16 font-mono text-[10px] tracking-[0.3em]">
        <span className="group-hover:-translate-x-1 transition-transform">←</span> BACK TO HUB
      </Link>
  
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
          className="mb-20 border-b border-zinc-900 pb-20"
        >
          <span className="text-blue-500 font-mono text-xs uppercase tracking-[0.3em]">{project.role}</span>
          <h1 className="text-5xl md:text-8xl font-black uppercase mt-4 tracking-tighter leading-[0.85]">
            {project.title}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
          <div className="md:col-span-2 space-y-16">
            <section>
              <h2 className="text-zinc-600 uppercase text-[10px] font-mono mb-8 tracking-widest border-b border-zinc-900 pb-2 inline-block">Overview</h2>
              <p className="text-xl md:text-3xl text-zinc-200 leading-tight tracking-tight font-medium">
                {project.description}
              </p>
            </section>

            {/* Dynamic Flow Section with Optional Chaining */}
            {project.flow && project.flow.length > 0 && (
              <div className="p-8 md:p-12 bg-zinc-900/20 border border-zinc-800/50 rounded-[2.5rem] space-y-10">
                <div className="flex items-center justify-between">
                  <h3 className="text-emerald-500 font-mono text-[10px] uppercase tracking-widest flex items-center gap-3">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    System Architecture
                  </h3>
                  <span className="text-zinc-700 font-mono text-[10px]">LOG_FLOW_v2.0</span>
                </div>
                
                <div className="grid grid-cols-1 gap-10">
                  {project.flow.map((item: { step: string; label: string; desc: string }, index: number) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className={`flex gap-8 ${index !== 0 ? 'border-t border-zinc-800/30 pt-10' : ''}`}
                    >
                      <span className="text-zinc-800 font-mono text-sm pt-1">{item.step}</span>
                      <div>
                        <p className="text-white font-bold uppercase text-sm tracking-tight mb-2">{item.label}</p>
                        <p className="text-zinc-400 text-base leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Side: Stack with Optional Chaining Fix */}
          <div className="space-y-12">
            <div className="sticky top-12">
              <h2 className="text-zinc-600 uppercase text-[10px] font-mono mb-8 tracking-widest border-b border-zinc-900 pb-2 inline-block">Engineered With</h2>
              <div className="flex flex-wrap gap-2">
                {/* FIX: Added project.tech?.map to prevent crash if tech is missing */}
                {project.tech?.map((t: string) => (
                  <span key={t} className="px-4 py-2 border border-zinc-800 rounded-xl text-[11px] font-mono text-zinc-400 uppercase tracking-tighter hover:text-blue-400 hover:border-blue-500/30 transition-all">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-40 w-full" />
    </main>
  );
}

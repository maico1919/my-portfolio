"use client";
import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link"; // Required for navigation
import Image from "next/image";
import { useLenis } from "lenis/react";
import { createPortal } from "react-dom";

export default function Projects() {
  const container = useRef(null);
  const lenis = useLenis();
  const [galleryImages, setGalleryImages] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!galleryImages) {
      lenis?.start();
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    lenis?.stop();
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      lenis?.start();
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [galleryImages, lenis]);

  // Project Data for Gallery
  const apartmentProject = {
    title: "Luxe Management Suite",
    images: ["/images/apartment-1.png", "/images/apartment-2.png", "/images/apartment-3.png"],
    desc: "Automated rent tracking and tenant management system with real-time logs."
  };

  const maharlikaProject = {
    title: "Maharlika E-Commerce",
    images: ["/images/maharlika-1.png", "/images/maharlika-2.png", "/images/maharlika-3.png", "/images/maharlika-4.png", "/images/maharlika-5.png", "/images/maharlika-6.png"],
    desc: "A full-scale marketplace inspired by Shopee, featuring seamless checkout flows."
  };

  const petAdoption = {
    title: "Paws & Home Ecosystem",
    images: ["/images/pet-1.png", "/images/pet-2.png", "/images/pet-3.png", "/images/pet-4.png", "/images/pet-5.png", "/images/pet-6.png", "/images/pet-7.png"],
    desc: "Cross-platform pet adoption ecosystem with user profiles and listing management."
  };

  const handleOpenGallery = (imgs: string[]) => {
    setGalleryImages(imgs);
    setCurrentIndex(0);
  };

  const galleryModal = (
    <AnimatePresence>
      {galleryImages && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          data-lenis-prevent
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-xl grid place-items-center p-4 md:p-8 overflow-hidden overscroll-contain"
          onClick={() => setGalleryImages(null)}
          onWheel={(e) => e.preventDefault()}
          onTouchMove={(e) => e.preventDefault()}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="relative w-full max-w-6xl max-h-[calc(100vh-2rem)] rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl p-4 pt-16 md:p-6 md:pt-16"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute left-4 top-4 z-20 text-white font-mono text-xs border border-white/20 px-4 py-2 rounded-full uppercase hover:bg-white hover:text-black transition-colors"
              onClick={() => setGalleryImages(null)}
            >
              Close
            </button>

            <button
              aria-label="Previous image"
              className="absolute left-4 top-1/2 z-20 -translate-y-1/2 text-white text-3xl md:text-4xl bg-black/50 border border-white/10 rounded-full w-12 h-12 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              onClick={(e) => { e.stopPropagation(); setCurrentIndex((prev) => (prev > 0 ? prev - 1 : galleryImages.length - 1)); }}
            >←</button>

            <button
              aria-label="Next image"
              className="absolute right-4 top-1/2 z-20 -translate-y-1/2 text-white text-3xl md:text-4xl bg-black/50 border border-white/10 rounded-full w-12 h-12 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
              onClick={(e) => { e.stopPropagation(); setCurrentIndex((prev) => (prev < galleryImages.length - 1 ? prev + 1 : 0)); }}
            >→</button>

            <div className="relative flex flex-col items-center w-full">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                className="relative w-full h-[min(70vh,720px)] rounded-xl border border-white/10 overflow-hidden bg-black"
              >
                <Image
                  src={galleryImages[currentIndex]}
                  alt={`Gallery image ${currentIndex + 1}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </motion.div>
              <div className="mt-4 text-zinc-500 font-mono text-[10px] uppercase">{currentIndex + 1} / {galleryImages.length}</div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <section 
        id="work" 
        ref={container} 
        className="relative z-10 w-full mt-0 pt-0 pb-20 px-6 max-w-7xl mx-auto bg-transparent overflow-x-hidden will-change-transform"
      >
      <div className="mb-12">
        <h2 className="text-sm font-mono text-blue-500 mb-2 uppercase tracking-[0.3em]">
          Selected Production Work
        </h2>
        <h3 className="text-4xl font-bold text-white uppercase tracking-tighter">Crafted Systems</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[350px]">
        
        {/* ROW 1: BulSU PIPS */}
        <a 
          href="https://pdo-bulsupips.web.app/" 
          target="_blank"
          rel="noopener noreferrer" 
          className="bento-item md:col-span-3 bg-zinc-900 rounded-[2rem] p-10 border border-zinc-800 hover:border-blue-500/50 transition-all duration-700 group relative overflow-hidden flex flex-col justify-end"
        >
           <div className="absolute inset-0 z-0">
              <Image src="/images/pips-preview.png" alt="BulSU PIPS preview" fill sizes="100vw" className="object-cover opacity-15 group-hover:opacity-30 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
           </div>
           <div className="relative z-10">
             <span className="text-blue-400 font-mono text-[10px] uppercase tracking-widest">Institutional System</span>
             <h3 className="text-4xl md:text-6xl font-black text-white uppercase mt-2">BulSU PIPS</h3>
             <p className="text-zinc-400 mt-4 max-w-lg text-sm">Centralized monitoring platform for Bulacan State University&apos;s infrastructure projects.</p>
           </div>
           <span className="relative z-10 text-white font-mono text-[10px] mt-6 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 uppercase">Launch App ↗</span>
        </a>

        {/* ROW 2: Southern Craftsmanship + Luxe */}
        <a 
          href="https://www.southerncraftsmanship.com/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="bento-item md:col-span-2 bg-zinc-900 rounded-[2rem] border border-zinc-800 hover:border-amber-600/50 transition-all duration-700 group relative overflow-hidden flex flex-col justify-end p-10"
        >
           <div className="absolute inset-0 z-0">
              <Image src="/images/southern-preview.png" alt="Southern Craftsmanship preview" fill sizes="(max-width: 768px) 100vw, 66vw" className="object-cover opacity-20 group-hover:opacity-40 transition-all" />
              <div className="absolute inset-0 bg-gradient-to-br from-zinc-900/50 to-transparent" />
           </div>
           <div className="relative z-10">
             <span className="text-amber-500 font-mono text-[10px] uppercase">E-commerce Experience</span>
             <h2 className="text-3xl font-bold text-white uppercase mt-1">Southern Craftsmanship</h2>
           </div>
        </a>

        <div 
          onClick={() => handleOpenGallery(apartmentProject.images)}
          className="bento-item md:col-span-1 bg-zinc-900 rounded-[2rem] border border-zinc-800 relative overflow-hidden group cursor-zoom-in flex flex-col justify-between p-8"
        >
           <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-30 transition-all">
              <Image src={apartmentProject.images[0]} alt="Luxe Management Suite preview" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
           </div>
           <div className="relative z-10">
             <span className="text-emerald-500 font-mono text-[10px] uppercase">SaaS Product</span>
             <h3 className="text-xl font-bold text-white uppercase mt-1">Luxe Management</h3>
           </div>
        </div>

        {/* ROW 3: Pet Adoption + Maharlika */}
        <div 
          onClick={() => handleOpenGallery(petAdoption.images)}
          className="bento-item md:col-span-2 bg-zinc-900 rounded-[2rem] border border-zinc-800 relative overflow-hidden group cursor-zoom-in flex flex-col justify-end p-10"
        >
          <div className="absolute inset-0 z-0">
            <Image src={petAdoption.images[0]} alt="Paws & Home preview" fill sizes="(max-width: 768px) 100vw, 66vw" className="object-cover opacity-10 group-hover:opacity-30 transition-all duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
          </div>
          <div className="relative z-10">
            <span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest">Mobile + Web Ecosystem</span>
            <h3 className="text-3xl md:text-4xl font-black text-white uppercase mt-2">Paws & Home</h3>
            <p className="text-zinc-400 mt-2 text-sm max-w-md leading-relaxed">{petAdoption.desc}</p>
            <div className="mt-6">
              <span className="text-white font-mono text-[9px] border border-white/20 px-4 py-1.5 rounded-full uppercase tracking-tighter group-hover:bg-white group-hover:text-black transition-colors">
                View Gallery ({petAdoption.images.length})
              </span>
            </div>
          </div>
        </div>

        <div 
          onClick={() => handleOpenGallery(maharlikaProject.images)}
          className="bento-item md:col-span-1 bg-zinc-900 rounded-[2rem] border border-zinc-800 relative overflow-hidden group cursor-zoom-in flex flex-col justify-between p-8"
        >
           <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-30 transition-all">
              <Image src={maharlikaProject.images[0]} alt="Maharlika E-Commerce preview" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
           </div>
           <div className="relative z-10">
             <span className="text-orange-500 font-mono text-[10px] uppercase">Marketplace</span>
             <h3 className="text-xl font-bold text-white uppercase mt-1">Maharlika</h3>
           </div>
        </div>

        {/* REVISED Make.com Automation Card with Link */}
        <Link 
          href="/projects/auto-lead-gen" 
          className="bento-item md:col-span-1 bg-zinc-900 rounded-[2rem] border border-zinc-800 p-8 flex flex-col justify-between group overflow-hidden relative hover:border-emerald-500/50 transition-all duration-500"
        >
          <div className="relative z-10">
            <span className="text-emerald-500 font-mono text-[10px] uppercase tracking-widest">Efficiency Engine</span>
            <h3 className="text-2xl font-bold text-white uppercase mt-2">Auto-Lead Gen</h3>
            <p className="text-zinc-500 mt-2 text-xs leading-relaxed">Architected a zero-touch pipeline connecting Typeform, OpenAI, and CRM.</p>
          </div>
          
          {/* Subtle "Click" indicator */}
          <span className="relative z-10 text-[9px] font-mono text-zinc-600 group-hover:text-white transition-colors mt-4">
            VIEW FLOW ARCHITECTURE ↗
          </span>

          <div className="absolute -bottom-4 -right-4 opacity-10 group-hover:opacity-30 transition-all duration-700">
             <div className="w-32 h-32 border-[6px] border-emerald-500 rounded-full animate-pulse flex items-center justify-center">
                <span className="text-emerald-500 text-5xl font-black">M</span>
             </div>
          </div>
        </Link>
        {/* Web Scraper Automation Card */}
<Link 
  href="/projects/car-scraper" 
  className="bento-item md:col-span-1 bg-zinc-900 rounded-[2rem] border border-zinc-800 p-8 flex flex-col justify-between group overflow-hidden relative hover:border-blue-500/50 transition-all duration-500"
>
  <div className="relative z-10">
    <span className="text-blue-500 font-mono text-[10px] uppercase tracking-widest">Data Extraction</span>
    <h3 className="text-2xl font-bold text-white uppercase mt-2">Web Scraper</h3>
    <p className="text-zinc-500 mt-2 text-xs leading-relaxed">Automated market intelligence gathering with AI-driven data cleaning.</p>
  </div>
  
  <span className="relative z-10 text-[9px] font-mono text-zinc-600 group-hover:text-white transition-colors mt-4">
    VIEW SCRAPE LOGIC ↗
  </span>

  {/* Visual: A "Scan" animation effect */}
  <div className="absolute inset-0 opacity-5 group-hover:opacity-10 pointer-events-none">
     <div className="w-full h-[2px] bg-blue-500 animate-[scan_3s_linear_infinite]" />
  </div>
  
  <div className="absolute -bottom-4 -right-4 opacity-10 group-hover:opacity-30 transition-all duration-700">
     <div className="w-32 h-32 border-[6px] border-blue-500 rounded-full flex items-center justify-center">
        <span className="text-blue-500 text-5xl font-black">S</span>
     </div>
  </div>
</Link>
{/* AI Chatbot Card */}
<Link 
  href="/projects/ai-chatbot" 
  className="bento-item md:col-span-1 bg-zinc-900 rounded-[2rem] border border-zinc-800 p-8 flex flex-col justify-between group overflow-hidden relative hover:border-purple-500/50 transition-all duration-500"
>
  <div className="relative z-10">
    <span className="text-purple-500 font-mono text-[10px] uppercase tracking-widest">Conversational AI</span>
    <h3 className="text-2xl font-bold text-white uppercase mt-2">AI Agent</h3>
    <p className="text-zinc-500 mt-2 text-xs leading-relaxed">Context-aware support agent with RAG integration for 24/7 autonomous operations.</p>
  </div>
  
  <span className="relative z-10 text-[9px] font-mono text-zinc-600 group-hover:text-white transition-colors mt-4">
    VIEW BOT ARCHITECTURE ↗
  </span>

  {/* Visual: Orbiting circles or pulse */}
  <div className="absolute -bottom-6 -right-6 opacity-10 group-hover:opacity-40 transition-all duration-700">
     <div className="w-32 h-32 border-4 border-purple-500 rounded-full animate-[ping_3s_linear_infinite]" />
     <div className="absolute inset-0 w-32 h-32 border-[6px] border-purple-500 rounded-full flex items-center justify-center">
        <span className="text-purple-500 text-5xl font-black">AI</span>
     </div>
  </div>
</Link>
      </div>

      <div className="h-20" />
      </section>
      {typeof document !== "undefined" ? createPortal(galleryModal, document.body) : null}
    </>
  );
}

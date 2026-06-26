"use client";
import Magnetic from "./Magnetic";

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-40 px-6 flex flex-col items-center justify-center bg-transparent">
      <h2 className="text-zinc-500 uppercase tracking-widest text-xs mb-4">Ready to start?</h2>
      <a href="mailto:mabantamichaeljohn@gmail.com" className="text-5xl md:text-8xl font-bold hover:text-blue-500 transition-colors duration-500">
        Get in touch.
      </a>

      <div className="flex gap-10 mt-20">
        <Magnetic>
          <a href="https://www.linkedin.com/in/michael-john-mabanta-17b306280/" target="_blank" rel="noopener noreferrer" className="p-4 text-zinc-400 hover:text-white transition-colors">LinkedIn</a>
        </Magnetic>
        <Magnetic>
          <a href="https://www.facebook.com/michael.mic.58726823" target="_blank" rel="noopener noreferrer" className="p-4 text-zinc-400 hover:text-white transition-colors">Facebook</a>
        </Magnetic>
        <Magnetic>
          <a 
    href="https://wa.me/09334068664" 
    target="_blank" 
    rel="noopener noreferrer"
    className="p-4 text-zinc-400 hover:text-white transition-colors"
  >
    WhatsApp
  </a>
        </Magnetic>
      </div>
    </section>
  );
}

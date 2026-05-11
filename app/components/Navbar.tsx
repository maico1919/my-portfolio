"use client";
import Magnetic from "./Magnetic";

export default function Navbar() {
  const navItems = [
    { name: "Home", href: "#top" },
    { name: "Work", href: "#work" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 p-2 bg-zinc-900/50 backdrop-blur-lg border border-white/10 rounded-full shadow-2xl">
        {navItems.map((item) => (
          <Magnetic key={item.name}>
            <a
              href={item.href}
              className="px-6 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
            >
              {item.name}
            </a>
          </Magnetic>
        ))}
      </div>
    </nav>
  );
}
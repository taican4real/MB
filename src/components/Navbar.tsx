import { useState, useEffect } from "react";
import { siteConfig } from "../siteConfig";
import { motion, useScroll, useMotionValueEvent } from "motion/react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  const links = [
    { label: "Studio", href: "#studio" },
    { label: "Research", href: "#research" },
    { label: "Project", href: "#project" },
    { label: "Schedule", href: "#schedule" },
    { label: "Store", href: "#store" },
    { label: "Timeline", href: "#timeline" },
    { label: "Museum", href: "#museum" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled
          ? "bg-[#0A0A0A]/90 backdrop-blur-md border-b border-[#262626] py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        <div className="font-serif text-lg font-light tracking-wide text-[#E5E5E5]">
          M<span className="text-[#C4A484] italic">B</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[10px] uppercase tracking-[0.2em] font-sans text-[#888] hover:text-[#C4A484] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}

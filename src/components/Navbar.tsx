import { useState, useEffect } from "react";
import { siteConfig } from "../siteConfig";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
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

  // Prevent scrolling when mobile menu is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
          scrolled || isOpen
            ? "bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#262626] py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <div className="font-serif text-lg font-light tracking-wide text-[#E5E5E5]">
            M<span className="text-[#C4A484] italic">B</span>
          </div>

          {/* Desktop Navigation */}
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

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex md:hidden p-1.5 text-[#888] hover:text-[#C4A484] transition-colors focus:outline-none cursor-pointer z-50"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 top-[60px] bg-[#0A0A0A]/98 backdrop-blur-lg z-40 md:hidden flex flex-col justify-center px-8 pb-20 border-t border-[#1a1a1a]"
          >
            <nav className="flex flex-col gap-6 items-center text-center">
              {links.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-sm uppercase tracking-[0.25em] font-sans text-[#aaa] hover:text-[#C4A484] active:text-[#C4A484] py-2 w-full border-b border-[#111] transition-all"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-12 text-center">
              <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-[#444]">
                Dr. Micheal Bakare • Portfolio & Archive
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

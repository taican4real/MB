import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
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
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Studio", href: "/studio" },
    { label: "Research", href: "/research" },
    { label: "Project", href: "/project" },
    { label: "Schedule", href: "/schedule" },
    { label: "Store", href: "/store" },
    { label: "Timeline", href: "/timeline" },
    { label: "Museum", href: "/museum" },
    { label: "Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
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
          <Link to="/" className="font-serif text-lg font-light tracking-wide text-[#E5E5E5] hover:text-white transition-colors cursor-pointer select-none">
            M<span className="text-[#C4A484] italic">B</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            {links.map((link) => (
              <NavLink
                key={link.href}
                to={link.href}
                className={({ isActive }) =>
                  `text-[9px] uppercase tracking-[0.18em] font-sans transition-colors ${
                    isActive ? "text-[#C4A484] font-bold" : "text-[#888] hover:text-[#C4A484]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex xl:hidden p-1.5 text-[#888] hover:text-[#C4A484] transition-colors focus:outline-none cursor-pointer z-50"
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
            className="fixed inset-0 top-[60px] bg-[#0A0A0A]/98 backdrop-blur-lg z-40 xl:hidden flex flex-col justify-center px-8 pb-20 border-t border-[#1a1a1a] overflow-y-auto"
          >
            <nav className="flex flex-col gap-4 items-center text-center py-8">
              {links.map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.03 }}
                  className="w-full"
                >
                  <NavLink
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `text-xs uppercase tracking-[0.22em] font-sans py-2 block w-full border-b border-[#111] transition-all ${
                        isActive ? "text-[#C4A484] font-semibold" : "text-[#aaa] hover:text-[#C4A484]"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="mt-6 text-center">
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

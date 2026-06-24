import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Maximize2, Eye, Calendar, MapPin, Film, Grid } from "lucide-react";
const headshotImage = "https://res.cloudinary.com/diiwcoarc/image/upload/v1782327076/ChatGPT_Image_Jun_24_2026_07_50_16_PM_aqbn1u.png";

interface GalleryItem {
  id: string;
  title: string;
  category: "Conducting" | "Piano Solo" | "African Art Music" | "Seminars";
  venue: string;
  date: string;
  imageUrl: string;
  description: string;
}

export function MediaGallery() {
  const [activeCategory, setActiveCategory] = useState<"All" | "Conducting" | "Piano Solo" | "African Art Music" | "Seminars">("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: "gal-1",
      title: "Yoruba DunDun Symphony: Premier Performance",
      category: "African Art Music",
      venue: "Abuja National Symphony Hall",
      date: "November 2025",
      imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
      description: "Under Dr. Bakare's baton, the ensemble integrated traditional West African talking drum ensembles into standard orchestral formats, conducting the first-ever formal Yoruba DunDun Symphony movement.",
    },
    {
      id: "gal-2",
      title: "Intercultural Piano Masterclass & Recital",
      category: "Piano Solo",
      venue: "Berlin University of the Arts (UdK)",
      date: "May 2025",
      imageUrl: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=1200&auto=format&fit=crop",
      description: "An immersive exploration of cross-rhythms and high-dexterity hand positions derived from West African folk patterns, played entirely on a grand concert piano.",
    },
    {
      id: "gal-3",
      title: "Royal Philharmonic Guest Appearance",
      category: "Conducting",
      venue: "Royal Albert Hall, London",
      date: "October 2024",
      imageUrl: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=1200&auto=format&fit=crop",
      description: "Conducting a commissioned intercultural symphony. The performance merged standard European conservatory notation with complex polyrhythmic sections.",
    },
    {
      id: "gal-4",
      title: "Academic Colloquium: Decolonizing Sound",
      category: "Seminars",
      venue: "Oxford Faculty of Music, UK",
      date: "March 2024",
      imageUrl: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=1200&auto=format&fit=crop",
      description: "A keynote lecture outlining the mathematical precision of indigenous pitch-shifting models and speaking drum linguistic systems.",
    },
    {
      id: "gal-5",
      title: "Chamber Music Fusion Concert",
      category: "African Art Music",
      venue: "UNESCO Headquarters, Paris",
      date: "January 2025",
      imageUrl: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=1200&auto=format&fit=crop",
      description: "Recital for the Global Intercultural Composition Prize ceremony, featuring local African traditional acoustic flutes combined with European violin duets.",
    },
    {
      id: "gal-6",
      title: "Symphonic Standing Ovation",
      category: "Conducting",
      venue: "Berlin Philharmonie",
      date: "June 2024",
      imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop",
      description: "Celebrating the conclusion of Dr. Bakare's European tour with the Yoruba DunDun Symphony & Ensemble, performing for a sold-out classical music audience.",
    },
    {
      id: "gal-7",
      title: "Dr. Micheal Bakare (Official Archival Monograph)",
      category: "African Art Music",
      venue: "Abuja Academy of Music, Nigeria",
      date: "2026 Portrait",
      imageUrl: headshotImage,
      description: "Official promotional and academic monograph portrait of Dr. Micheal Bakare. Ph.D., Associate Professor of Ethnomusicology, classical piano scholar, and lead investigator at the Yoruba DunDun Digital Archive.",
    }
  ];

  const filteredItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  // Handle keypresses for lightbox navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        handlePrev();
      }
      if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex]);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex(prev => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  };

  const customEasing = [0.22, 1, 0.36, 1] as any;

  return (
    <section id="gallery" className="py-24 px-8 border-b border-[#262626] bg-[#0D0D0D] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C4A484] block mb-3">
              Performance Chronology
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#E5E5E5] tracking-tight leading-tight">
              Interactive Media Gallery
            </h2>
            <p className="text-xs font-mono text-[#666] tracking-widest uppercase mt-2">
              Visual records of Dr. Bakare's orchestral guest conductorships and academic residencies
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex flex-wrap gap-2 border border-[#222] p-1 bg-[#111] rounded-xs shrink-0 self-start md:self-end">
            {(["All", "Conducting", "Piano Solo", "African Art Music", "Seminars"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-[9px] font-mono uppercase tracking-widest transition-all cursor-pointer rounded-xs ${
                  activeCategory === cat
                    ? "bg-[#C4A484] text-[#0A0A0A] font-bold"
                    : "text-[#666] hover:text-[#aaa]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: customEasing }}
                className="group relative bg-[#111] border border-[#222] overflow-hidden rounded-xs flex flex-col justify-between"
              >
                {/* Image Container with overlay on hover */}
                <div className="aspect-video w-full overflow-hidden relative bg-[#1a1a1a]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-out"
                  />
                  
                  {/* Subtle border accent */}
                  <div className="absolute inset-0 border border-white/5 pointer-events-none" />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#0A0A0A]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setLightboxIndex(index)}
                      className="p-3 bg-[#C4A484] hover:bg-[#D5B595] text-[#0A0A0A] rounded-full shadow-lg transition-transform hover:scale-110 cursor-pointer"
                      title="Enlarge Image"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setLightboxIndex(index)}
                      className="p-3 bg-black/60 border border-white/10 hover:border-[#C4A484]/40 hover:bg-black/80 text-white rounded-full shadow-lg transition-transform hover:scale-110 cursor-pointer"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Absolute category tag overlay */}
                  <span className="absolute top-3 left-3 text-[8px] font-mono uppercase tracking-widest text-[#0A0A0A] bg-[#C4A484] px-2 py-0.5 font-bold rounded-xs">
                    {item.category}
                  </span>
                </div>

                {/* Info block */}
                <div className="p-5 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="font-serif text-[#E5E5E5] text-base mb-2 group-hover:text-[#C4A484] transition-colors leading-tight font-medium">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#777] font-sans leading-relaxed line-clamp-2 mb-4">
                      {item.description}
                    </p>
                  </div>

                  {/* Meta coordinates */}
                  <div className="border-t border-[#1a1a1a] pt-3 flex items-center justify-between text-[9px] font-mono text-[#555] uppercase tracking-wider">
                    <span className="flex items-center gap-1.5 max-w-[65%] truncate">
                      <MapPin className="w-3.5 h-3.5 text-[#333] shrink-0" />
                      <span className="truncate">{item.venue}</span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-[#333] shrink-0" />
                      <span>{item.date}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Component with AnimatePresence */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-[#0A0A0A]/98 backdrop-blur-md z-50 flex flex-col justify-between items-center px-6 py-6 md:py-12"
            >
              
              {/* Lightbox Top Header */}
              <div className="w-full max-w-5xl flex justify-between items-center border-b border-[#222] pb-4 z-50">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-[#C4A484] bg-[#C4A484]/10 px-2.5 py-0.5 rounded-xs uppercase tracking-widest font-bold">
                    {filteredItems[lightboxIndex].category}
                  </span>
                  <span className="text-[10px] font-mono text-[#555]">
                    PHOTO {lightboxIndex + 1} OF {filteredItems.length}
                  </span>
                </div>
                
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 text-[#888] hover:text-[#C4A484] transition-colors focus:outline-none cursor-pointer border border-[#222] hover:border-[#C4A484]/30 rounded-xs bg-[#111]"
                  aria-label="Close Lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Center Content with Slide Navigation */}
              <div className="w-full max-w-5xl flex-1 flex items-center justify-between gap-4 py-4 relative">
                
                {/* Left navigation arrow button */}
                <button
                  onClick={handlePrev}
                  className="p-3 bg-black/60 border border-[#222] hover:border-[#C4A484]/40 text-white rounded-xs transition-colors hover:bg-black/90 focus:outline-none cursor-pointer hidden sm:flex shrink-0 z-50"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Main image container */}
                <div className="flex-1 max-h-[60vh] md:max-h-[68vh] flex items-center justify-center relative select-none">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={lightboxIndex}
                      src={filteredItems[lightboxIndex].imageUrl}
                      alt={filteredItems[lightboxIndex].title}
                      referrerPolicy="no-referrer"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.25, ease: customEasing }}
                      className="max-w-full max-h-[60vh] md:max-h-[68vh] object-contain border border-[#222]/80 shadow-2xl"
                    />
                  </AnimatePresence>
                </div>

                {/* Right navigation arrow button */}
                <button
                  onClick={handleNext}
                  className="p-3 bg-black/60 border border-[#222] hover:border-[#C4A484]/40 text-white rounded-xs transition-colors hover:bg-black/90 focus:outline-none cursor-pointer hidden sm:flex shrink-0 z-50"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Lightbox Info Tray */}
              <div className="w-full max-w-5xl border-t border-[#222] pt-5 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 z-50">
                <div className="space-y-2 max-w-3xl">
                  <h3 className="font-serif text-[#E5E5E5] text-lg md:text-xl tracking-tight leading-tight">
                    {filteredItems[lightboxIndex].title}
                  </h3>
                  <p className="text-xs text-[#888] font-sans leading-relaxed">
                    {filteredItems[lightboxIndex].description}
                  </p>
                </div>

                <div className="flex flex-col md:items-end gap-2 text-[10px] font-mono text-[#555] uppercase tracking-widest shrink-0">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C4A484]" />
                    <span className="text-[#aaa]">{filteredItems[lightboxIndex].venue}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C4A484]" />
                    <span className="text-[#aaa]">{filteredItems[lightboxIndex].date}</span>
                  </span>
                </div>
              </div>

              {/* Mobile bottom navigation bar */}
              <div className="flex sm:hidden justify-center items-center gap-6 mt-4 z-50">
                <button
                  onClick={handlePrev}
                  className="p-2.5 bg-black/60 border border-[#222] hover:border-[#C4A484]/40 text-white rounded-xs cursor-pointer flex"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-[10px] font-mono text-[#666]">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  onClick={handleNext}
                  className="p-2.5 bg-black/60 border border-[#222] hover:border-[#C4A484]/40 text-white rounded-xs cursor-pointer flex"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

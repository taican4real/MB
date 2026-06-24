import { motion } from "motion/react";
import { siteConfig } from "../siteConfig";
import { Maximize2 } from "lucide-react";
const headshotImage = "https://res.cloudinary.com/diiwcoarc/image/upload/v1782327076/ChatGPT_Image_Jun_24_2026_07_50_16_PM_aqbn1u.png";

// Sophisticated easing
const customEasing = [0.22, 1, 0.36, 1] as any;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.2, ease: customEasing },
  },
};

export function DigitalMuseum() {
  return (
    <section id="museum" className="py-24 px-8 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: customEasing }}
          className="mb-12 flex flex-col md:flex-row md:items-end justify-between border-b border-[#262626] pb-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-[10px] uppercase tracking-[0.3em] text-[#C4A484] mb-4">
              05 — Digital Museum
            </h2>
            <p className="font-sans text-[#AAA] text-sm leading-relaxed max-w-md">
              A curated, conceptual gallery archiving the tangible aspects of an
              enduring artistic legacy.
            </p>
          </div>
          <div className="mt-8 md:mt-0 font-mono text-xs text-[#555] tracking-widest uppercase">
            Total DigitizeD: 1,248
          </div>
        </motion.div>
        
        {/* Curator Statement block with Headshot */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1 }}
          className="mb-12 bg-[#111] border border-[#222] p-6 rounded-xs flex flex-col md:flex-row gap-6 items-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-radial-gradient from-[#C4A484]/3 via-transparent to-transparent pointer-events-none" />
          
          <div className="w-20 h-24 shrink-0 border border-[#2c2c2c] overflow-hidden rounded-xs bg-black relative group">
            <img 
              src={headshotImage} 
              alt="Dr. Micheal Bakare Headshot" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale opacity-85 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          </div>
          <div className="flex-1">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#C4A484] font-semibold block mb-1.5">
              Archival Curation Note
            </span>
            <h4 className="font-serif text-sm text-[#E5E5E5] mb-1.5 tracking-wide">A Message from Dr. Micheal Bakare</h4>
            <p className="text-xs text-[#888] font-sans leading-relaxed italic max-w-3xl">
              "This museum archives over a decade of intercultural musical research, DunDun drum waveforms, transcription logs, and oral histories. Each digital artifact presented here represents a core element of our collaborative efforts to preserve, decolonize, and propagate West African art music."
            </p>
          </div>
        </motion.div>

        {/* Masonry-style Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {siteConfig.museum.map((item, index) => {
            // Create some variation in heights to simulate masonry
            const spans = [
              "md:col-span-2 lg:col-span-2 aspect-video",
              "aspect-square",
              "aspect-[3/4]",
              "aspect-square",
              "md:col-span-2 lg:col-span-1 aspect-square",
            ];
            const spanClass = spans[index % spans.length];

            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className={`group relative overflow-hidden bg-[#111] border border-[#262626] flex flex-col justify-end p-6 ${spanClass}`}
              >
                {/* Background placeholder block */}
                <div className="absolute inset-0 bg-[#0A0A0A] group-hover:bg-[#161616] transition-colors duration-700 ease-out z-0 flex items-center justify-center">
                  <div className="w-full h-1/2 absolute top-1/4 bg-[#111] z-0 flex items-center justify-center text-[#333] font-mono text-[10px] uppercase tracking-widest">
                    Placeholder Element
                  </div>
                </div>

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent z-10" />

                <div className="relative z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[9px] text-[#666] uppercase tracking-widest">
                      {item.type}
                    </span>
                    <button className="text-[#666] hover:text-[#C4A484] transition-colors opacity-0 group-hover:opacity-100 duration-300">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="text-lg font-serif text-[#E5E5E5] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[#888] font-sans text-[11px] leading-relaxed line-clamp-2 group-hover:line-clamp-none transition-all duration-300">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

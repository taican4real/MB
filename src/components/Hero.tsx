import { useState, useRef } from "react";
import { motion } from "motion/react";
import { siteConfig } from "../siteConfig";
import { 
  ChevronDown, 
  Sparkles, 
  BookOpen, 
  Music, 
  Archive, 
  Activity, 
  ArrowRight,
  Volume2,
  VolumeX,
  Play
} from "lucide-react";

const headshotImage = "https://res.cloudinary.com/diiwcoarc/image/upload/v1782327076/ChatGPT_Image_Jun_24_2026_07_50_16_PM_aqbn1u.png";

const customEasing = [0.22, 1, 0.36, 1] as any;

export function Hero() {
  const [isPlayingSound, setIsPlayingSound] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Lazy initialize Audio Context
  const getAudioContext = (): AudioContext | null => {
    if (typeof window === "undefined") return null;
    if (!audioCtxRef.current) {
      // @ts-ignore
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx();
      }
    }
    return audioCtxRef.current;
  };

  // Synthesize a beautiful traditional Dundun drum stroke
  const synthesizeDunDunStroke = (freq: number, duration: number, delayTime: number) => {
    const ctx = getAudioContext();
    if (!ctx || isMuted) return;

    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    const now = ctx.currentTime + delayTime;

    // Talking drum pitch sweep/glide (vocal replication)
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.75, now + duration * 0.6);

    // Amplitude envelope
    gainNode.gain.setValueAtTime(0.35, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.start(now);
    osc.stop(now + duration);
  };

  // Play "Ẹ kààbọ̀" (Welcome) talking drum inflections
  const playYorubaWelcomeBlessing = () => {
    if (isPlayingSound) return;
    setIsPlayingSound(true);

    const ctx = getAudioContext();
    if (ctx && ctx.state === "suspended") {
      ctx.resume();
    }

    // "Ẹ" (Mid tone)
    synthesizeDunDunStroke(240, 0.3, 0);
    // "kà" (Low tone)
    synthesizeDunDunStroke(170, 0.35, 0.28);
    // "bọ̀" (Low tone, deep resonance)
    synthesizeDunDunStroke(160, 0.5, 0.55);

    setTimeout(() => {
      setIsPlayingSound(false);
    }, 1100);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-4 md:px-8 pt-24 pb-16 bg-[#0A0A0A]">
      
      {/* Absolute Aesthetic Background Layers */}
      <div className="absolute inset-0 z-0 bg-radial-gradient from-[#C4A484]/5 via-transparent to-transparent pointer-events-none opacity-80" />
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#C4A484]/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-amber-950/4 blur-[130px] pointer-events-none" />

      {/* Background Micro SVG Mathematical Curves */}
      <svg className="absolute inset-0 w-full h-full opacity-15 pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#222" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <path 
          d="M-100,200 Q300,50 700,400 T1500,100" 
          fill="none" 
          stroke="#C4A484" 
          strokeWidth="0.5" 
          strokeDasharray="4 8"
          className="animate-pulse"
        />
        <path 
          d="M0,600 Q400,800 900,450 T1800,700" 
          fill="none" 
          stroke="#444" 
          strokeWidth="0.5"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Premium Academic Branding & Navigation */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Pre-header Kicker */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.35em] text-[#C4A484] mb-5 font-semibold bg-[#C4A484]/5 px-3 py-1 border border-[#C4A484]/15 rounded-full"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin text-[#C4A484]" style={{ animationDuration: '6s' }} />
            <span>PORTRAIT OF A SCHOLAR-COMPOSER</span>
          </motion.div>

          {/* Majestic Hero Name */}
          <div className="overflow-hidden mb-6">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: customEasing }}
              className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl font-light tracking-tight text-[#E5E5E5] leading-none"
            >
              DR. MICHEAL <br />
              <span className="text-[#C4A484] italic font-normal tracking-wide relative">
                BAKARE
                <span className="absolute -bottom-2 left-0 right-0 h-[1.5px] bg-gradient-to-r from-[#C4A484]/40 via-[#C4A484]/5 to-transparent" />
              </span>
            </motion.h1>
          </div>

          {/* Professional Role Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="flex flex-wrap items-center gap-2 sm:gap-3 text-[10px] font-mono tracking-[0.25em] uppercase text-[#888] mb-8"
          >
            {siteConfig.meta.roles.map((role, index) => (
              <span key={role} className="flex items-center gap-2 sm:gap-3">
                <span className="text-white font-medium">{role}</span>
                {index < siteConfig.meta.roles.length - 1 && (
                  <span className="text-[#333] select-none">•</span>
                )}
              </span>
            ))}
          </motion.div>

          {/* Thesis / Philosophy Callout */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: customEasing }}
            className="border-l-2 border-[#C4A484] pl-5 max-w-xl mb-12 bg-gradient-to-r from-[#C4A484]/3 to-transparent py-2 pr-4 rounded-r-md"
          >
            <p className="text-[10px] font-mono text-[#C4A484] uppercase tracking-widest mb-1.5 font-bold flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#C4A484]" />
              Philosophical Thesis
            </p>
            <p className="text-sm sm:text-base font-serif text-[#C4A484]/90 italic leading-relaxed">
              "{siteConfig.meta.tagline}"
            </p>
          </motion.div>

          {/* Premium Quick Nav Portal Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.7, ease: customEasing }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full"
          >
            {/* Studio Link */}
            <button
              onClick={() => scrollToSection("studio")}
              className="group flex flex-col justify-between items-start text-left p-4 bg-[#111] border border-[#222] hover:border-[#C4A484]/50 transition-all duration-300 rounded-xs cursor-pointer h-32 select-none"
            >
              <div className="p-2 bg-[#1A1A1A] group-hover:bg-[#C4A484]/10 rounded-sm transition-colors text-[#C4A484]">
                <Music className="w-4 h-4" />
              </div>
              <div className="w-full">
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-[#AAA] group-hover:text-white transition-colors">The Studio</h4>
                <div className="flex items-center justify-between w-full mt-1.5 text-[10px] text-[#555]">
                  <span>Procedural Synthesis</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </button>

            {/* Library Link */}
            <button
              onClick={() => scrollToSection("store")}
              className="group flex flex-col justify-between items-start text-left p-4 bg-[#111] border border-[#222] hover:border-[#C4A484]/50 transition-all duration-300 rounded-xs cursor-pointer h-32 select-none"
            >
              <div className="p-2 bg-[#1A1A1A] group-hover:bg-[#C4A484]/10 rounded-sm transition-colors text-[#C4A484]">
                <BookOpen className="w-4 h-4" />
              </div>
              <div className="w-full">
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-[#AAA] group-hover:text-white transition-colors">Publications</h4>
                <div className="flex items-center justify-between w-full mt-1.5 text-[10px] text-[#555]">
                  <span>Acquire Monographs</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </button>

            {/* Museum Link */}
            <button
              onClick={() => scrollToSection("museum")}
              className="group flex flex-col justify-between items-start text-left p-4 bg-[#111] border border-[#222] hover:border-[#C4A484]/50 transition-all duration-300 rounded-xs cursor-pointer h-32 select-none"
            >
              <div className="p-2 bg-[#1A1A1A] group-hover:bg-[#C4A484]/10 rounded-sm transition-colors text-[#C4A484]">
                <Archive className="w-4 h-4" />
              </div>
              <div className="w-full">
                <h4 className="text-[11px] font-mono uppercase tracking-widest text-[#AAA] group-hover:text-white transition-colors">Digital Museum</h4>
                <div className="flex items-center justify-between w-full mt-1.5 text-[10px] text-[#555]">
                  <span>Yoruba Artifacts</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </button>
          </motion.div>

        </div>

        {/* Right Column: Majestic Portrait Frame with interactive Yoruba welcome greeting */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: customEasing }}
          className="lg:col-span-5 w-full flex flex-col items-center"
        >
          <div className="w-full bg-[#111]/90 border border-[#222] p-4 rounded-xs relative shadow-2xl overflow-hidden group/portrait">
            
            {/* Elegant corner brackets for premium museum/archival feel */}
            <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#C4A484]/40" />
            <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#C4A484]/40" />
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#C4A484]/40" />
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#C4A484]/40" />

            {/* Micro Header */}
            <div className="flex justify-between items-center px-2 pb-3 border-b border-[#222] mb-4">
              <span className="text-[8px] font-mono text-[#C4A484] uppercase tracking-[0.25em] font-bold">Archival Photograph</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-[#666] hover:text-[#C4A484] transition-colors"
                  title={isMuted ? "Unmute Greeting" : "Mute Greeting"}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                <span className="text-[8px] font-mono text-[#555] uppercase">Plate No. 01</span>
              </div>
            </div>

            {/* Interactive Portrait frame */}
            <div 
              onClick={playYorubaWelcomeBlessing}
              className="relative aspect-[3/4] w-full overflow-hidden border border-[#262626] bg-black cursor-pointer group/image rounded-xs shadow-inner"
            >
              {/* Main Image */}
              <motion.img
                src={headshotImage}
                alt="Dr. Micheal Bakare"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale opacity-90 transition-all duration-700 ease-out group-hover/image:scale-[1.03] group-hover/image:grayscale-0"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.8, ease: customEasing }}
              />

              {/* Dynamic Vignette and light overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#C4A484]/10 via-transparent to-transparent pointer-events-none group-hover/image:opacity-0 transition-opacity duration-500" />

              {/* Golden micro line at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#C4A484]/60 to-transparent" />

              {/* Speech Inflection Wave Decorator */}
              <div className="absolute top-4 right-4 bg-black/75 border border-[#222] px-2.5 py-1.5 flex items-center gap-2 rounded-xs select-none backdrop-blur-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[8px] font-mono uppercase tracking-widest text-[#C4A484]">Active Greeting</span>
              </div>

              {/* Hover Wave Inflection Visualizer Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="p-3.5 rounded-full bg-black/85 border border-[#C4A484]/40 shadow-xl flex items-center gap-2.5">
                  <Play className={`w-4 h-4 text-[#C4A484] ${isPlayingSound ? "scale-90 opacity-50" : "animate-pulse"}`} fill="currentColor" />
                  <span className="text-[9px] font-mono uppercase tracking-widest text-white">Listen to Talking Drum Greeting</span>
                </div>
              </div>
            </div>

            {/* Academic Curatorial Tag */}
            <div className="mt-4 pt-3.5 border-t border-[#222]/80 flex flex-col gap-1.5 px-1.5">
              <h3 className="font-serif text-sm text-[#E5E5E5] font-semibold tracking-wide">
                Dr. Micheal Bakare
              </h3>
              <p className="text-[10px] font-mono text-[#C4A484] uppercase tracking-wider font-semibold">
                D.Mus. (Leeds), M.A. (Leeds), B.A. (Ibadan)
              </p>
              <p className="text-[9px] font-mono text-[#666] leading-relaxed">
                Associate Professor of Ethnomusicology & Computational Art. Lead investigator at the Yoruba DunDun Digital Archive.
              </p>

              {/* Yoruba Greeting translation helper */}
              <div 
                onClick={playYorubaWelcomeBlessing}
                className="mt-3.5 bg-black/50 hover:bg-[#161616] border border-[#222] p-2.5 flex items-center justify-between gap-3 transition-colors cursor-pointer rounded-xs"
              >
                <div>
                  <span className="text-[8px] font-mono text-[#555] uppercase tracking-wider block">Yoruba Talking Drum Welcome</span>
                  <span className="text-[10px] font-serif text-[#C4A484] italic">"Ẹ kààbọ̀" — You are cordially welcome</span>
                </div>
                <div className="p-1.5 bg-[#1C1C1C] text-[#C4A484] border border-[#262626] rounded-xs group-hover/portrait:border-[#C4A484]/40 transition-colors">
                  <Music className={`w-3.5 h-3.5 ${isPlayingSound ? "animate-bounce text-[#C4A484]" : ""}`} />
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>

      {/* Down arrow scroll helper */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 z-10 animate-bounce text-[#444] flex flex-col items-center gap-1 cursor-pointer select-none group"
        onClick={() => scrollToSection("studio")}
      >
        <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#333] group-hover:text-[#C4A484] transition-colors">Scroll to Enter</span>
        <ChevronDown size={18} strokeWidth={1} className="group-hover:text-[#C4A484] transition-colors" />
      </motion.div>

    </section>
  );
}

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { GraduationCap, Award, Scroll, BookOpen, Music, ShieldCheck } from "lucide-react";
const headshotImage = "https://res.cloudinary.com/diiwcoarc/image/upload/v1782327076/ChatGPT_Image_Jun_24_2026_07_50_16_PM_aqbn1u.png";

interface Honor {
  year: string;
  title: string;
  institution: string;
}

interface Appointment {
  role: string;
  institution: string;
  period: string;
}

export function About() {
  const [activeTab, setActiveTab] = useState<"bio" | "philosophy" | "tenure">("bio");

  const honors: Honor[] = [
    {
      year: "2023",
      title: "Global Intercultural Composition Prize",
      institution: "UNESCO / International Music Council",
    },
    {
      year: "2019",
      title: "Honorary Fellowship in Ethnomusicology",
      institution: "Royal Academy of Music, London",
    },
    {
      year: "2015",
      title: "Pioneer in African Art Music Award",
      institution: "African Musicological Society",
    },
  ];

  const appointments: Appointment[] = [
    {
      role: "Senior Fellow & Director of Intercultural Musicology",
      institution: "Abuja Academy of Music, Nigeria",
      period: "2020 – Present",
    },
    {
      role: "Visiting Scholar & Lecturer in Ethnomusicology",
      institution: "Oxford University, Faculty of Music",
      period: "2017 – 2019",
    },
    {
      role: "Conductor & Artistic Director",
      institution: "Yoruba DunDun Symphony & Ensemble",
      period: "2014 – Present",
    },
    {
      role: "Professor of Composition & Piano Studies",
      institution: "Berlin University of the Arts (UdK)",
      period: "2010 – 2014",
    },
  ];

  const customEasing = [0.22, 1, 0.36, 1] as any;

  return (
    <section id="about" className="py-24 px-8 border-b border-[#262626] bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header section */}
        <div className="mb-16 text-center md:text-left">
          <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C4A484] block mb-3">
            Scholarly & Artistic Identity
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#E5E5E5] tracking-tight leading-tight">
            About Dr. Micheal Bakare
          </h2>
          <p className="text-xs font-mono text-[#666] tracking-widest uppercase mt-2">
            Bridging indigenous sonic philosophy with global academic architecture
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Custom Portrait Frame & Core Accents */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#262626] p-4 bg-[#111] relative group">
              <div className="aspect-square relative overflow-hidden border border-[#222] rounded-xs bg-black">
                {/* Main Headshot Image */}
                <img 
                  src={headshotImage} 
                  alt="Dr. Micheal Bakare Headshot"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-75 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Ambient gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent z-10" />

                {/* Decorative architectural corners */}
                <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#C4A484] z-20" />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#C4A484] z-20" />
                <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#C4A484] z-20" />
                <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#C4A484] z-20" />

                <div className="absolute inset-x-0 bottom-0 p-5 z-20 flex flex-col justify-end">
                  <div>
                    <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#C4A484] bg-[#C4A484]/10 border border-[#C4A484]/20 px-2 py-0.5 rounded-xs">
                      Curatorial Monograph
                    </span>
                    <h3 className="font-serif text-lg md:text-xl text-[#E5E5E5] tracking-tight mt-3 leading-snug">
                      "Sound is the vessel of ancestral argument."
                    </h3>
                  </div>

                  <div className="border-t border-white/10 pt-3.5 mt-5 flex justify-between items-center text-[8px] font-mono text-[#AAA] uppercase tracking-wider">
                    <span>Preservation Office</span>
                    <span>REF-2026/AAM</span>
                  </div>
                </div>

                {/* Ambient visual geometric accent in background */}
                <div className="absolute -right-16 -bottom-16 w-48 h-48 rounded-full border border-white/5 pointer-events-none group-hover:scale-110 transition-transform duration-700 z-10" />
              </div>
            </div>

            {/* Core Pillars */}
            <div className="bg-[#111]/60 border border-[#222]/80 p-5 rounded-xs space-y-4">
              <h4 className="text-[9px] font-mono uppercase tracking-[0.25em] text-[#C4A484] font-bold">Research Disciplines</h4>
              
              <div className="space-y-3.5">
                <div className="flex gap-3">
                  <GraduationCap className="w-4 h-4 text-[#C4A484] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-mono text-[#E5E5E5] block">Ethnomusicological Epistemologies</span>
                    <p className="text-[10px] text-[#666] normal-case tracking-normal">Formulating rigorous methodologies to decipher indigenous West African systems of sound and oral archive preservation.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Music className="w-4 h-4 text-[#C4A484] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-mono text-[#E5E5E5] block">Intercultural Composition</span>
                    <p className="text-[10px] text-[#666] normal-case tracking-normal">Translating non-Western rhythmics, language-tones, and instrument structures into contemporary Western symphonic orchestrations.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <BookOpen className="w-4 h-4 text-[#C4A484] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-mono text-[#E5E5E5] block">Piano Pedagogy & Artistry</span>
                    <p className="text-[10px] text-[#666] normal-case tracking-normal">Developing high-independent finger dexterity models for traditional cross-rhythmic performance standards.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Interactive Tabbed Terminal */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            
            {/* Tab selection buttons */}
            <div className="flex border-b border-[#222] overflow-x-auto gap-2">
              <button
                onClick={() => setActiveTab("bio")}
                className={`py-3 px-5 text-[10px] uppercase tracking-[0.2em] font-mono border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === "bio"
                    ? "border-[#C4A484] text-[#E5E5E5] bg-[#161616]/50"
                    : "border-transparent text-[#666] hover:text-[#999]"
                }`}
              >
                1. Academic Bio
              </button>
              <button
                onClick={() => setActiveTab("philosophy")}
                className={`py-3 px-5 text-[10px] uppercase tracking-[0.2em] font-mono border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === "philosophy"
                    ? "border-[#C4A484] text-[#E5E5E5] bg-[#161616]/50"
                    : "border-transparent text-[#666] hover:text-[#999]"
                }`}
              >
                2. Decolonial Philosophy
              </button>
              <button
                onClick={() => setActiveTab("tenure")}
                className={`py-3 px-5 text-[10px] uppercase tracking-[0.2em] font-mono border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === "tenure"
                    ? "border-[#C4A484] text-[#E5E5E5] bg-[#161616]/50"
                    : "border-transparent text-[#666] hover:text-[#999]"
                }`}
              >
                3. Academic Tenure
              </button>
            </div>

            {/* Tab content area */}
            <div className="bg-[#111] border border-[#222] p-6 min-h-[380px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {activeTab === "bio" && (
                  <motion.div
                    key="bio"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: customEasing }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#C4A484] bg-[#C4A484]/10 px-2 py-0.5 rounded-xs inline-block mb-3">
                        Curriculum Vitae Extract
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl text-[#E5E5E5] tracking-tight leading-snug">
                        An intellectual odyssey across hemispheres and heritages
                      </h3>
                    </div>

                    <p className="text-xs text-[#AAA] leading-relaxed font-sans">
                      Dr. Micheal Bakare is a distinguished composer, concert pianist, and ethnomusicologist whose multifaceted career bridges scholarly research and profound artistic creation. Born with an innate musical heritage in West Africa, Dr. Bakare completed his doctoral studies in ethnomusicology and composition under prestigious fellowships, navigating academic structures in both Europe and Africa.
                    </p>

                    <p className="text-xs text-[#AAA] leading-relaxed font-sans">
                      His lifework challenges the historical dichotomy between Western classical notation and oral indigenous music traditions. By treating the orchestra as a living, canvas for polyrhythmic synthesis and the piano as a harmonic-percussive medium, he has produced a singular repertoire celebrated at major performance venues in London, Berlin, New York, and Abuja. As an active researcher, his publications continue to decolonize music theory curricula across global academic institutions.
                    </p>

                    <div className="border-t border-[#222] pt-4 mt-6">
                      <h4 className="text-[9px] font-mono uppercase tracking-widest text-[#666] mb-2 font-bold">In Brief:</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[9px] font-mono text-[#999]">
                        <div>
                          <span className="text-[#666] block uppercase tracking-wider mb-0.5">Focus</span>
                          <span>Ethnomusicology</span>
                        </div>
                        <div>
                          <span className="text-[#666] block uppercase tracking-wider mb-0.5">Education</span>
                          <span>PhD / RAM Fellow</span>
                        </div>
                        <div>
                          <span className="text-[#666] block uppercase tracking-wider mb-0.5">Heritage</span>
                          <span>Yoruba Ethnos</span>
                        </div>
                        <div>
                          <span className="text-[#666] block uppercase tracking-wider mb-0.5">Language</span>
                          <span>Tonal-Rhythmic</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "philosophy" && (
                  <motion.div
                    key="philosophy"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: customEasing }}
                    className="space-y-5"
                  >
                    <div>
                      <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#C4A484] bg-[#C4A484]/10 px-2 py-0.5 rounded-xs inline-block mb-3">
                        The Decolonial Paradigm
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl text-[#E5E5E5] tracking-tight leading-snug">
                        Decolonizing the canonical structures of sound
                      </h3>
                    </div>

                    <p className="text-xs text-[#AAA] leading-relaxed font-sans">
                      "To decolonize sound is to acknowledge that classical music does not begin or end at the borders of Europe. The traditional Western music curriculum has long treated non-Western forms as static artifacts of curiosity, rather than highly evolved, structurally complex logical systems."
                    </p>

                    <blockquote className="border-l-2 border-[#C4A484] pl-4 italic text-xs text-[#C4A484] font-serif leading-relaxed">
                      "Every rhythmic cycle in West African percussion is a rigorous mathematical proof. Every tonal pitch variation in speaking drums represents a linguistic sentence. To transcribe these into classical stave notation without erasing their philosophical core requires an entire paradigm shift in how we compose."
                    </blockquote>

                    <p className="text-xs text-[#AAA] leading-relaxed font-sans">
                      Through the African Musical Thought Project, Dr. Bakare works with indigenous artists and traditional elders to catalog transcription models, establishing intellectual framework protection while facilitating deep, mutually respectful intercultural performances.
                    </p>
                  </motion.div>
                )}

                {activeTab === "tenure" && (
                  <motion.div
                    key="tenure"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4, ease: customEasing }}
                    className="space-y-6"
                  >
                    <div>
                      <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#C4A484] bg-[#C4A484]/10 px-2 py-0.5 rounded-xs inline-block mb-3">
                        Appointments & History
                      </span>
                      <h3 className="font-serif text-xl md:text-2xl text-[#E5E5E5] tracking-tight leading-snug">
                        Institutional Leadership & Fellowships
                      </h3>
                    </div>

                    <div className="space-y-4">
                      {appointments.map((appt, idx) => (
                        <div key={idx} className="flex justify-between items-start border-b border-[#222]/50 pb-3 last:border-0 last:pb-0">
                          <div>
                            <span className="text-xs font-serif text-[#E5E5E5] block font-medium">
                              {appt.role}
                            </span>
                            <span className="text-[10px] text-[#666] font-mono uppercase tracking-wider block mt-0.5">
                              {appt.institution}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono text-[#C4A484] bg-[#C4A484]/5 border border-[#C4A484]/10 px-2.5 py-0.5 rounded-xs shrink-0">
                            {appt.period}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Decorative dynamic footer inside the box */}
              <div className="border-t border-[#222]/80 pt-4 mt-6 flex justify-between items-center text-[8px] font-mono text-[#444] uppercase tracking-widest">
                <span>Verification State: Authenticated</span>
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C4A484]" /> Dr. Bakare Archives
                </span>
              </div>
            </div>

            {/* Academic Honors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {honors.map((honor, idx) => (
                <div key={idx} className="bg-[#111] border border-[#222] p-4 flex flex-col justify-between rounded-xs">
                  <div>
                    <Award className="w-4 h-4 text-[#C4A484] mb-3" />
                    <h4 className="text-[11px] font-serif text-[#E5E5E5] leading-tight font-medium">
                      {honor.title}
                    </h4>
                    <p className="text-[9px] font-mono text-[#666] uppercase mt-1 leading-tight">
                      {honor.institution}
                    </p>
                  </div>
                  <span className="text-[9px] font-mono text-[#C4A484] block mt-4 border-t border-[#1a1a1a] pt-2">
                    {honor.year}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

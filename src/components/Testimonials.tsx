import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Sparkles, Star, ArrowRight, UserCheck } from "lucide-react";
const headshotImage = "https://res.cloudinary.com/diiwcoarc/image/upload/v1782327076/ChatGPT_Image_Jun_24_2026_07_50_16_PM_aqbn1u.png";

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  institution: string;
  category: "Orchestra" | "Scholar" | "Collaborator";
  year: string;
}

export function Testimonials() {
  const [filter, setFilter] = useState<"all" | "Orchestra" | "Scholar" | "Collaborator">("all");

  const testimonials: Testimonial[] = [
    {
      id: "t1",
      quote: "Dr. Bakare’s symphonic synthesis of Yoruba dundun drumming and Western orchestral polyphony is a landmark achievement. The Royal Philharmonic found his direction both challenging and deeply revelatory.",
      author: "Sir Andrew Davis",
      role: "Principal Guest Conductor",
      institution: "Royal Philharmonic Orchestra, London",
      category: "Orchestra",
      year: "2024",
    },
    {
      id: "t2",
      quote: "His theoretical frameworks on African Art Music rewrite the decolonial narrative. Dr. Bakare does not merely study the archive; he restores its intellectual authority on the global stage.",
      author: "Dr. Elizabeth Amadi",
      role: "Dean of Musicology",
      institution: "Institute of African Studies, Legon",
      category: "Scholar",
      year: "2023",
    },
    {
      id: "t3",
      quote: "Collaborating with Micheal on the 'Speaking Piano' series redefined how I understand harmonic intervals. He plays with the rigor of a European classicist and the soul of an African storyteller.",
      author: "Prof. Hans-Werner Schulz",
      role: "Soloist & Professor of Piano",
      institution: "Berlin University of the Arts (UdK)",
      category: "Collaborator",
      year: "2025",
    },
    {
      id: "t4",
      quote: "Under Dr. Bakare's baton, our ensemble transcended traditional performance boundaries. The rhythmic independence he demands from players is mathematically intricate yet beautifully organic.",
      author: "Chinyere Nwachukwu",
      role: "Concertmaster & Violinist",
      institution: "Abuja National Symphony Orchestra",
      category: "Orchestra",
      year: "2024",
    },
    {
      id: "t5",
      quote: "His monograph on tonal-rhythmic language translation is now a core text in our graduate seminar. He has successfully bridged the gap between oral tradition and academic rigor.",
      author: "Prof. Arthur Pendelton",
      role: "Chair of Ethnomusicology",
      institution: "Oxford Faculty of Music",
      category: "Scholar",
      year: "2023",
    },
    {
      id: "t6",
      quote: "As a director, Micheal brings a rare, quiet intensity. He respects the ancient origins of our West African instruments while fearlessly positioning them in contemporary avant-garde spaces.",
      author: "Maestro Kolawole Alabi",
      role: "Lead Dundun Percussionist & Historian",
      institution: "Yoruba DunDun Symphony Ensemble",
      category: "Collaborator",
      year: "2025",
    },
  ];

  const filteredTestimonials = filter === "all" 
    ? testimonials 
    : testimonials.filter(t => t.category === filter);

  return (
    <section id="testimonials" className="py-24 px-8 border-b border-[#262626] bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C4A484] block mb-3">
              Professional Endorsements
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#E5E5E5] tracking-tight leading-tight">
              Testimonials & Reviews
            </h2>
            <p className="text-xs font-mono text-[#666] tracking-widest uppercase mt-2">
              Assessments from world-class orchestras, leading scholars, and musical collaborators
            </p>
          </div>

          {/* Filtering Controls */}
          <div className="flex flex-wrap gap-2 border border-[#222] p-1 bg-[#111] rounded-xs shrink-0 self-start md:self-end">
            {(["all", "Orchestra", "Scholar", "Collaborator"] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-[9px] font-mono uppercase tracking-widest transition-all cursor-pointer rounded-xs ${
                  filter === cat
                    ? "bg-[#C4A484] text-[#0A0A0A] font-bold"
                    : "text-[#666] hover:text-[#aaa]"
                }`}
              >
                {cat === "all" ? "All Reviews" : `${cat}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Profile / Subject introduction */}
        <div className="mb-12 bg-[#111] border border-[#222] p-6 rounded-xs flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-radial-gradient from-[#C4A484]/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="w-24 h-32 shrink-0 border border-[#2c2c2c] overflow-hidden rounded-xs bg-black relative group shadow-lg">
            <img 
              src={headshotImage} 
              alt="Dr. Micheal Bakare" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale opacity-85 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
          
          <div className="space-y-2.5 flex-1">
            <span className="text-[8px] font-mono uppercase tracking-[0.2em] text-[#C4A484] font-semibold bg-[#C4A484]/10 border border-[#C4A484]/25 px-2.5 py-1 rounded-xs inline-block">
              REVIEWS SUBJECT SUMMARY
            </span>
            <h3 className="font-serif text-xl text-[#E5E5E5] tracking-tight">Dr. Micheal Bakare — Peer Assessment</h3>
            <p className="text-xs text-[#888] font-sans leading-relaxed max-w-4xl">
              An internationally distinguished scholar-composer, ethnomusicologist, and conductor. Dr. Bakare's research on West African sonic architecture, DunDun talking drum speech-inflection models, and orchestral intercultural composition is peer-reviewed and widely recognized by global conservatory faculties, traditional leaders, and world-class concert halls.
            </p>
          </div>
        </div>

        {/* Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredTestimonials.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="bg-[#111] border border-[#222] p-6 flex flex-col justify-between relative group hover:border-[#C4A484]/30 transition-all rounded-xs"
              >
                {/* Visual quote indicator decoration */}
                <div className="absolute top-6 right-6 text-[#C4A484]/5 group-hover:text-[#C4A484]/10 transition-colors pointer-events-none">
                  <Quote className="w-12 h-12 rotate-180" />
                </div>

                <div className="space-y-4">
                  {/* Category Pill & Year */}
                  <div className="flex justify-between items-center text-[9px] font-mono uppercase tracking-wider">
                    <span className="text-[#C4A484] bg-[#C4A484]/10 px-2 py-0.5 rounded-xs">
                      {item.category}
                    </span>
                    <span className="text-[#555]">{item.year}</span>
                  </div>

                  {/* Main Quote */}
                  <p className="font-sans text-xs text-[#AAA] leading-relaxed relative z-10 italic">
                    "{item.quote}"
                  </p>
                </div>

                {/* Author Block */}
                <div className="border-t border-[#1a1a1a] pt-4 mt-6">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full border border-[#222] bg-[#161616] flex items-center justify-center shrink-0">
                      <UserCheck className="w-3.5 h-3.5 text-[#C4A484]/80" />
                    </div>
                    <div>
                      <h4 className="font-serif text-sm text-[#E5E5E5] leading-tight font-medium">
                        {item.author}
                      </h4>
                      <p className="text-[9px] font-mono text-[#666] uppercase mt-0.5 leading-none">
                        {item.role}
                      </p>
                      <p className="text-[9px] font-mono text-[#444] uppercase leading-normal">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Instructive call-to-action block */}
        <div className="mt-12 bg-[#111]/50 border border-[#222]/80 p-6 flex flex-col md:flex-row items-center justify-between gap-6 rounded-xs">
          <div className="flex gap-4 items-start">
            <Sparkles className="w-5 h-5 text-[#C4A484] mt-0.5 shrink-0" />
            <div>
              <h4 className="font-serif text-sm text-white font-medium">Want to commission or invite Dr. Bakare?</h4>
              <p className="text-[11px] text-[#666] leading-relaxed max-w-xl font-sans">
                Dr. Bakare is available for symphonic commissions, visiting scholarly residencies, piano masterclasses, and keynote musical lectures. Direct queries to our administrative coordinates.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 border border-[#222] hover:border-[#C4A484]/40 hover:text-white text-[9px] font-mono uppercase tracking-widest text-[#888] bg-[#161616] transition-all rounded-xs cursor-pointer inline-flex items-center gap-2 shrink-0"
          >
            <span>Initiate Inquiry</span>
            <ArrowRight className="w-3 h-3" />
          </a>
        </div>

      </div>
    </section>
  );
}

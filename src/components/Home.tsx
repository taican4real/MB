import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Hero } from "./Hero";
import { 
  GraduationCap, 
  Disc, 
  MapPin, 
  Calendar, 
  BookOpen, 
  Music, 
  Tv, 
  Award, 
  MessageSquare, 
  Mail, 
  ArrowUpRight 
} from "lucide-react";

export function Home() {
  const gateways = [
    {
      title: "Scholarly Identity",
      desc: "Academic biography, decolonial philosophies, and institutional tenure histories.",
      path: "/about",
      icon: GraduationCap,
      size: "col-span-1 md:col-span-2",
      badge: "Curriculum Vitae",
    },
    {
      title: "Digital DunDun Museum",
      desc: "Immersive oral history tapes, traditional acoustic recordings, and language artifacts.",
      path: "/museum",
      icon: Disc,
      size: "col-span-1",
      badge: "Interactive Archive",
    },
    {
      title: "Ethnomusicology",
      desc: "Scholarly research publications, field journals, and traditional transcription analyses.",
      path: "/research",
      icon: BookOpen,
      size: "col-span-1",
      badge: "Research Desk",
    },
    {
      title: "Symphonic Studio",
      desc: "Original orchestral compositions, midi references, and creative development notes.",
      path: "/studio",
      icon: Music,
      size: "col-span-1",
      badge: "Composition Library",
    },
    {
      title: "Performance Gallery",
      desc: "Photographs from orchestral guest conductorships, keynotes, and masterclasses.",
      path: "/gallery",
      icon: Tv,
      size: "col-span-1 md:col-span-2",
      badge: "Visual Records",
    },
    {
      title: "Timeline of Works",
      desc: "A systematic chronological overview of Dr. Bakare's creative and scholarly legacy.",
      path: "/timeline",
      icon: Calendar,
      size: "col-span-1",
      badge: "Chronology",
    },
    {
      title: "Monograph & Score Store",
      desc: "Acquire published research papers, custom piano arrangements, and physical vinyl works.",
      path: "/store",
      icon: Award,
      size: "col-span-1",
      badge: "Official Shop",
    },
    {
      title: "Scheduling & Booking",
      desc: "Check calendar availability and submit secure guest appearance requests.",
      path: "/schedule",
      icon: Calendar,
      size: "col-span-1",
      badge: "Artist Desk",
    },
    {
      title: "Preservation Projects",
      desc: "The African Musical Thought Project, transcription efforts, and oral histories.",
      path: "/project",
      icon: MapPin,
      size: "col-span-1",
      badge: "Active Initiatives",
    },
    {
      title: "Testimonials",
      desc: "Quotes and professional endorsements from orchestras, scholars, and collaborators.",
      path: "/testimonials",
      icon: MessageSquare,
      size: "col-span-1",
      badge: "Reviews",
    },
    {
      title: "Secure Liaison Desk",
      desc: "Direct communication channels for press, commissions, and academic inquiries.",
      path: "/contact",
      icon: Mail,
      size: "col-span-1 md:col-span-2",
      badge: "Representation",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1] as any,
      },
    },
  };

  return (
    <div>
      {/* Immersive Hero Banner */}
      <Hero />

      {/* Bento Grid Portal Section */}
      <section id="gateways" className="py-24 px-8 bg-[#0D0D0D] border-b border-[#262626]">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16 text-center md:text-left">
            <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-[#C4A484] block mb-3">
              Comprehensive Directory
            </span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#E5E5E5] tracking-tight leading-tight">
              Academic & Artistic Gateways
            </h2>
            <p className="text-xs font-mono text-[#666] tracking-widest uppercase mt-2">
              Select an entryway below to explore Dr. Bakare's comprehensive archives
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {gateways.map((gate, idx) => {
              const Icon = gate.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`${gate.size} bg-[#111] border border-[#222] p-6 flex flex-col justify-between relative group hover:border-[#C4A484]/40 hover:bg-[#151515] transition-all duration-300 rounded-xs`}
                >
                  <div>
                    {/* Header: Icon, Badge */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="p-2.5 bg-[#161616] border border-[#222] text-[#C4A484] group-hover:text-white group-hover:bg-[#C4A484] transition-all duration-300 rounded-xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[8px] font-mono uppercase tracking-widest text-[#666] border border-[#222] px-2 py-0.5 rounded-xs bg-black">
                        {gate.badge}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="font-serif text-lg text-white mb-2 tracking-tight group-hover:text-[#C4A484] transition-colors leading-snug">
                      {gate.title}
                    </h3>
                    <p className="text-xs text-[#888] font-sans leading-relaxed mb-6">
                      {gate.desc}
                    </p>
                  </div>

                  {/* Portal Link Trigger */}
                  <Link
                    to={gate.path}
                    className="mt-4 pt-4 border-t border-[#1a1a1a] flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#666] group-hover:text-white transition-colors"
                  >
                    <span>Enter Gateway</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* Embedded Quote Focus Block */}
      <section className="py-20 px-8 bg-[#0A0A0A] border-b border-[#262626] relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <span className="text-[10px] font-mono text-[#C4A484] uppercase tracking-[0.3em] block">
            Core Philosophy
          </span>
          <p className="font-serif text-xl md:text-3xl text-[#E5E5E5] leading-relaxed italic font-light">
            "To build an intercultural archive is not simply to copy old recordings. It is to construct new models of mathematical and linguistic transcription that allow non-Western sound structures to argue their own case."
          </p>
          <div className="h-px w-16 bg-[#C4A484]/30 mx-auto" />
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#666] block">
            Dr. Micheal Bakare, Abuja Academy of Music
          </span>
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#C4A484]/3 pointer-events-none" />
      </section>
    </div>
  );
}

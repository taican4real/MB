import { motion } from "motion/react";
import { siteConfig } from "../siteConfig";
import { AudioPlayer } from "./AudioPlayer";
import {
  PlayCircle,
  Image as ImageIcon,
  FileMusic,
  Download,
  Newspaper,
  Book,
  Video,
  Quote,
} from "lucide-react";

// Sophisticated easing curve
const customEasing = [0.22, 1, 0.36, 1] as any;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: customEasing },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 1.2, ease: customEasing },
  },
};

const getIcon = (label: string) => {
// ... keep existing getIcon switch case ...
  switch (label) {
    case "PlayCircle":
      return <PlayCircle className="w-5 h-5" />;
    case "Image":
      return <ImageIcon className="w-5 h-5" />;
    case "FileMusic":
      return <FileMusic className="w-5 h-5" />;
    case "Download":
      return <Download className="w-5 h-5" />;
    case "Newspaper":
      return <Newspaper className="w-5 h-5" />;
    case "Book":
      return <Book className="w-5 h-5" />;
    case "Video":
      return <Video className="w-5 h-5" />;
    case "Quote":
      return <Quote className="w-5 h-5" />;
    default:
      return <ImageIcon className="w-5 h-5" />;
  }
};

export function Section({
  data,
  index,
}: {
  data: (typeof siteConfig.sections)[0];
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <section id={data.id} className="py-24 px-8 border-b border-[#262626] bg-[#0A0A0A] overflow-hidden">
      <div
        className={`max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch ${isEven ? "" : "lg:grid-flow-col-dense"}`}
      >
        {/* Content Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={`flex flex-col bg-[#161616] p-8 border-l-2 border-[#C4A484] ${isEven ? "lg:col-start-1" : "lg:col-start-2"}`}
        >
          <motion.h2 
            variants={textVariants}
            className="text-[10px] uppercase tracking-[0.3em] text-[#C4A484] mb-4"
          >
            0{index + 1} — {data.title}
          </motion.h2>

          <motion.h3 
            variants={textVariants}
            className="text-2xl md:text-3xl font-serif mb-4 text-[#E5E5E5] leading-tight"
          >
            {data.subtitle}
          </motion.h3>

          <motion.p 
            variants={textVariants}
            className="text-sm leading-relaxed text-[#AAA] mb-8"
          >
            {data.content}
          </motion.p>
        </motion.div>

        {/* Media Placeholders Column */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={`grid gap-4 ${isEven ? "lg:col-start-2" : "lg:col-start-1"}`}
        >
          {data.mediaPlaceholders.map((media, i) => {
            if (media.type === "audio") {
              return (
                <motion.div
                  variants={cardVariants}
                  key={i}
                  className="w-full lg:col-span-1"
                >
                  <AudioPlayer />
                </motion.div>
              );
            }
            
            return media.type === "quote" ? (
              <motion.div
                variants={cardVariants}
                key={i}
                className="p-6 border border-[#262626] bg-[#161616]"
              >
                <Quote className="w-6 h-6 text-[#666] mb-4 opacity-50" />
                <p className="text-lg font-serif text-[#C4A484] italic leading-snug">
                  {media.label}
                </p>
              </motion.div>
            ) : (
              <motion.div
                variants={cardVariants}
                key={i}
                className="group flex flex-col items-center justify-center p-6 bg-[#111] border border-[#262626] relative overflow-hidden transition-colors hover:border-[#444] cursor-pointer min-h-[160px]"
              >
                <div className="absolute top-4 left-4 text-[#666] group-hover:text-[#C4A484] transition-colors duration-300 z-10">
                  {getIcon(media.icon)}
                </div>
                <span className="text-[#888] font-sans text-xs uppercase tracking-widest text-center mt-6 z-10 group-hover:text-[#C4A484] transition-colors">
                  {media.label}
                </span>
                <div className="absolute bottom-4 right-4 text-[#444] text-[10px] font-mono uppercase opacity-50">
                  {media.type}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

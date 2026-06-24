import { motion } from "motion/react";
import { siteConfig } from "../siteConfig";

const customEasing = [0.22, 1, 0.36, 1] as any;

const timelineVariants: any = {
  hidden: { opacity: 0, y: 50 },
  visible: (custom: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: customEasing,
      delay: custom * 0.15,
    },
  }),
};

const dotVariants: any = {
  hidden: { scale: 0, opacity: 0 },
  visible: (custom: number) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      delay: custom * 0.15 + 0.4,
    },
  }),
};

export function Timeline() {
  return (
    <section
      id="timeline"
      className="py-24 px-8 border-b border-[#262626] bg-[#0A0A0A] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: customEasing }}
          className="text-center mb-16"
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#666] mb-4">
            Interactive Timeline
          </p>
          <h2 className="text-3xl md:text-5xl font-serif mb-4 text-[#E5E5E5]">
            Chronology of a Legacy
          </h2>
        </motion.div>

        <div className="relative border-l border-[#262626] md:mx-auto md:border-l-0 md:flex md:flex-col md:items-center">
          {/* Central Line for desktop */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="hidden md:block absolute top-0 w-px bg-[#262626] left-1/2 -translate-x-1/2" 
          />

          {siteConfig.timeline.map((item, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={index}
                custom={index}
                variants={timelineVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                className={`relative pl-8 md:pl-0 mb-16 md:w-full md:flex ${isEven ? "md:justify-start" : "md:justify-end"}`}
              >
                {/* Timeline node dot */}
                <motion.div 
                  custom={index}
                  variants={dotVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  className="absolute left-[calc(-5px)] md:left-1/2 md:-translate-x-1/2 top-1 w-2 h-2 bg-[#C4A484] shadow-[0_0_0_4px_#0A0A0A] z-10" 
                />

                <div
                  className={`md:w-5/12 ${isEven ? "md:pr-12 md:text-right" : "md:pl-12 md:text-left"}`}
                >
                  <span className="block font-mono text-xs text-[#C4A484] mb-2 tracking-widest">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-serif text-[#E5E5E5] mb-3">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[#AAA] text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>

                  {/* Media Anchor Placeholder */}
                  <div
                    className={`flex items-center gap-4 py-3 border-y border-[#262626] text-xs text-[#888] ${isEven ? "md:justify-end" : "md:justify-start"}`}
                  >
                    <span className="text-[10px] uppercase tracking-widest text-[#666]">Anchor</span>
                    <span>{item.mediaPlaceholder}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

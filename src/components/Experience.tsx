import { motion } from "motion/react";
import { useState } from "react";
import { Briefcase, Calendar, MapPin, ChevronRight, Sparkles } from "lucide-react";
import { RESUME_DATA } from "../constants";
import { cn } from "../lib/utils";

export function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-32 px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-4">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="font-mono text-[10px] uppercase tracking-[0.4em] text-orange-400 mb-4 block font-bold"
            >
              01 / Career Journey
            </motion.span>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white leading-none">Experience</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Timeline */}
          <div className="lg:col-span-8 space-y-6">
            {RESUME_DATA.experience.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                className={cn(
                  "group relative cursor-pointer border border-white/10 bg-white/5 p-10 transition-all hover:bg-white/[0.08] rounded-2xl",
                  expandedIndex === index ? "ring-1 ring-orange-500/30" : ""
                )}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-orange-400 transition-colors">
                      {item.role}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mt-1 text-white/40 font-mono text-xs">
                      <span className="flex items-center gap-1">
                        {item.company}
                      </span>
                      <span className="opacity-20">•</span>
                      <span className="flex items-center gap-1">
                        {item.location}
                      </span>
                    </div>
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-orange-400 border border-orange-400/20 px-3 py-1 self-start rounded-full">
                    {item.dates}
                  </div>
                </div>

                <motion.div
                  initial={false}
                  animate={{ height: expandedIndex === index ? "auto" : "0px", opacity: expandedIndex === index ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 border-t border-white/10 pt-6 space-y-4">
                    <p className="text-white/60 text-sm leading-relaxed italic">
                      {item.impact}. Dedicated to professional growth and technical excellence at {item.company}.
                    </p>
                    
                    {item.bullets.length > 0 && (
                      <ul className="space-y-3">
                        {item.bullets.map((bullet, i) => (
                          <li key={i} className="text-sm text-white/40 flex gap-3">
                            <span className="text-orange-400 mt-1">•</span>
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </motion.div>

                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20 group-hover:text-orange-500/50">
                  <ChevronRight 
                    className={cn(
                      "h-8 w-8 transition-transform",
                      expandedIndex === index ? "rotate-90" : ""
                    )} 
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Impact Highlights Panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit space-y-8">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-2xl overflow-hidden relative">
              <h4 className="font-mono text-[10px] uppercase tracking-widest text-orange-400 mb-8 border-b border-white/10 pb-4 font-bold">
                Impact Highlights
              </h4>
              
              <div className="space-y-8">
                {RESUME_DATA.experience.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <span className="text-2xl font-bold text-orange-400/40">0{index +1}</span>
                    <div>
                      <p className="text-sm font-bold text-white mb-1 group-hover:text-orange-400">{item.impact}</p>
                      <p className="text-[10px] text-white/30 font-mono uppercase tracking-widest">{item.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

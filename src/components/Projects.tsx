import { motion } from "motion/react";
import { ExternalLink, Code2, Sparkles } from "lucide-react";
import { RESUME_DATA } from "../constants";

export function Projects() {
  return (
    <section id="projects" className="py-32 px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-4">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="font-mono text-[10px] uppercase tracking-[0.4em] text-orange-400 mb-4 block font-bold"
            >
              04 / Innovation
            </motion.span>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white leading-none">Projects</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {RESUME_DATA.projects?.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white/5 border border-white/10 p-10 rounded-2xl hover:bg-white/[0.08] transition-all flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-orange-500/10 rounded-xl">
                  <Code2 className="h-6 w-6 text-orange-400" />
                </div>
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/40 hover:text-white hover:border-white transition-all"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <h3 className="text-3xl font-bold text-white mb-4 tracking-tighter">{project.title}</h3>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {project.stack.map((tech, i) => (
                  <span 
                    key={i} 
                    className="text-[10px] font-mono font-bold uppercase tracking-widest text-orange-400/60 bg-orange-400/5 px-2 py-0.5 rounded border border-orange-400/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-4 mb-8 flex-grow">
                {project.bullets.map((bullet, i) => (
                  <li key={i} className="text-sm text-white/50 leading-relaxed italic flex gap-3">
                    <span className="text-orange-400 mt-1">•</span>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-white/10 flex items-center gap-2">
                <Sparkles className="h-3 w-3 text-orange-400" />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30 truncate">
                  INTELLIGENT SYSTEMS // CV • DEEP LEARNING
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

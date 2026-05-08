import { motion } from "motion/react";
import { Download, ChevronDown, Linkedin } from "lucide-react";
import { RESUME_DATA } from "../constants";

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative flex min-h-screen flex-col items-center justify-center px-12 pt-20">
      <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center md:items-end gap-8 mb-12"
          >
            <div className="relative group self-start">
              <div className="absolute -inset-2 bg-gradient-to-r from-orange-500 to-orange-800 rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative h-32 w-32 md:h-40 md:w-40 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 group-hover:border-orange-500/50 transition-colors">
                <img 
                  src="/profile.jpg" 
                  alt={RESUME_DATA.basics.name}
                  className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-110 hover:scale-100"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${RESUME_DATA.basics.name}&background=050505&color=f27d26&size=200&bold=true`;
                  }}
                />
              </div>
            </div>
            
            <div className="flex flex-col items-center md:items-start">
              <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-sm text-[10px] tracking-[0.3em] uppercase mb-4 text-orange-400 font-bold">
                Available for Research & Dev
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-mono">
                {RESUME_DATA.basics.location}
              </div>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-8 leading-[0.85]"
          >
            HARSHITA<br/>UKANDE
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-white/60 leading-relaxed max-w-lg mb-12 font-light"
          >
            {RESUME_DATA.basics.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap items-center gap-6"
          >
            <button
              onClick={() => scrollTo("experience")}
              className="bg-white text-black px-8 py-4 font-bold text-sm uppercase tracking-widest transition-all hover:bg-orange-400 hover:text-white"
            >
              View Experience
            </button>

            <div className="w-12 h-[1px] bg-white/20 hidden sm:block"></div>
            <span className="text-xs uppercase tracking-widest opacity-40 hidden sm:block">Based in {RESUME_DATA.basics.location}</span>
          </motion.div>
        </div>

        {/* Right Section: Impact Card (Editorial Pattern) */}
        <div className="md:col-span-5 hidden md:flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl"></div>
            <h3 className="text-[10px] tracking-[0.2em] uppercase opacity-40 mb-6">Top 3 Technical Focus</h3>
            <div className="space-y-6">
              {RESUME_DATA.skills[0].items.map((skill, idx) => (
                <div key={idx} className="flex items-end gap-4 group/item">
                  <span className="text-4xl lg:text-5xl font-bold text-orange-400 opacity-80 group-hover/item:opacity-100 transition-opacity">0{idx + 1}</span>
                  <p className="text-xs text-white/50 pb-1 leading-tight uppercase tracking-widest">{skill}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl"
          >
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="font-bold text-lg">Academic Excellence</h4>
                <p className="text-xs opacity-50">{RESUME_DATA.education[0].institution} • 2023 — 2027</p>
              </div>
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-[10px]">↗</div>
            </div>
            <p className="text-xs text-white/60 italic leading-relaxed">
              Pursuing Biotechnology with a deep focus on AI/ML applications in computational biology and computer vision.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Floating Meta Labels (Recipe 2 inspiration) */}
      <div className="absolute bottom-10 left-10 hidden xl:block">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Location</span>
          <span className="font-mono text-xs text-zinc-300">{RESUME_DATA.basics.location}</span>
        </div>
      </div>
      
      <div className="absolute bottom-10 right-10 hidden xl:block">
        <div className="flex flex-col gap-1 text-right">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Contact</span>
          <span className="font-mono text-xs text-zinc-300">{RESUME_DATA.basics.email}</span>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
      >
        <div className="h-10 w-[1px] bg-indigo-500/30" />
      </motion.div>
    </section>
  );
}

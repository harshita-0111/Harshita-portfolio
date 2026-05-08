import { motion } from "motion/react";
import { GraduationCap, Code2, Award, ExternalLink } from "lucide-react";
import { RESUME_DATA } from "../constants";

export function SkillsEducation() {
  return (
    <section className="py-32 px-6 bg-zinc-950/50">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24">
        {/* Skills Side */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-mono text-[10px] uppercase tracking-[0.4em] text-orange-400 mb-4 block font-bold"
          >
            02 / Expertise
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-12">Core Skills</h2>
          
          <div className="space-y-8">
            {RESUME_DATA.skills.map((skillGroup, idx) => (
              <div key={idx}>
                <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30 mb-6 font-bold">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-4">
                  {skillGroup.items.map((skill, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="px-5 py-2 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all cursor-default"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education Side */}
        <div>
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-mono text-[10px] uppercase tracking-[0.4em] text-orange-400 mb-4 block font-bold"
          >
            03 / Academic Foundation
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-12">Education</h2>
          
          <div className="space-y-8">
            {RESUME_DATA.education.map((edu, idx) => (
              <motion.div
                key={idx}
                className="relative group p-8 border border-white/10 bg-white/5 rounded-2xl transition-all hover:bg-white/[0.08]"
              >
                <h3 className="text-xl font-bold text-white mb-1">{edu.institution}</h3>
                <p className="text-sm text-orange-400 mb-4 font-medium uppercase tracking-widest">{edu.degree}</p>
                <div className="flex items-center gap-4 text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] font-bold">
                  <span>{edu.dates}</span>
                  <span className="h-1 w-1 rounded-full bg-white/20" />
                  <span>{edu.location}</span>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Achievements / Certifications as visual trophies */}
          <div className="mt-16">
            <h3 className="font-mono text-xs uppercase tracking-widest text-white/30 mb-6 font-bold">Achievements & Certs</h3>
            <div className="grid grid-cols-1 gap-4">
              {RESUME_DATA.certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ x: 5 }}
                  className="flex items-start gap-4 p-4 border border-orange-500/10 bg-orange-500/5 group"
                >
                  <div className="mt-1 p-2 bg-orange-500/20 text-orange-400">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-white/40 mt-1">{cert.issuer} • {cert.date}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

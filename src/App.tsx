/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { AnimatedBackground } from "./components/AnimatedBackground";
import { Splash } from "./components/Splash";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { SkillsEducation } from "./components/SkillsEducation";
import { Mail, Linkedin, Github } from "lucide-react";
import { RESUME_DATA } from "./constants";

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="relative min-h-screen selection:bg-orange-500/30">
      <AnimatePresence>
        {showSplash && <Splash onFinish={() => setShowSplash(false)} />}
      </AnimatePresence>

      {!showSplash && (
        <>
          <AnimatedBackground />
          <Navbar />
          
          <main className="relative z-10">
            <Hero />
            
            <Experience />

            <Projects />
            
            <div id="expertise">
              <SkillsEducation />
            </div>
            
            <footer className="py-20 px-6 border-t border-white/5 bg-black/20">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
                <div className="space-y-4">
                  <h3 className="text-3xl font-bold tracking-tighter text-white">Let's Connect</h3>
                  <p className="text-zinc-500 max-w-xs">
                    Open for research opportunities and collaborative development in AI/ML.
                  </p>
                  <div className="flex gap-4">
                    <a href={`mailto:${RESUME_DATA.basics.email}`} className="p-3 border border-white/10 hover:bg-white/5 transition-all text-white">
                      <Mail className="h-5 w-5" />
                    </a>
                    <a href={RESUME_DATA.basics.links[0].url} target="_blank" className="p-3 border border-white/10 hover:bg-white/5 transition-all text-white">
                      <Linkedin className="h-5 w-5" />
                    </a>
                  </div>
                </div>
                
                <div className="text-right">
                  <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-zinc-600 block mb-2">Designed for Intelligence</span>
                  <span className="font-mono text-xs text-white">© 2026 {RESUME_DATA.basics.name}</span>
                  <div className="mt-4 flex justify-end gap-2">
                    <div className="h-1 w-8 bg-indigo-500" />
                    <div className="h-1 w-2 bg-indigo-500/40" />
                    <div className="h-1 w-2 bg-indigo-500/20" />
                  </div>
                </div>
              </div>
            </footer>
          </main>

          {/* Sticky Scroll Top helper could go here but Progress bar is enough */}
        </>
      )}
    </div>
  );
}

import { motion, useScroll, useSpring } from "motion/react";
import { Menu, X, Github, Linkedin, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { RESUME_DATA } from "../constants";
import { cn } from "../lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Expertise", href: "#expertise" },
    { name: "Academic", href: "#academic" },
  ];

  const scrollTo = (href: string) => {
    setIsOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
          scrolled ? "bg-zinc-950/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-3"
          >
            <div className="text-xl font-bold tracking-tighter border-2 border-white px-2 py-0.5">HU.</div>
            <div className="hidden sm:block h-3 w-[1px] bg-white/20" />
            <span className="hidden sm:block font-mono text-[9px] text-white opacity-40 uppercase tracking-[0.3em] leading-none pt-1">
              EDITORIAL_v1.0
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollTo(link.href)}
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-white opacity-60 hover:opacity-100 transition-opacity border-b border-transparent hover:border-white pb-1"
              >
                {link.name}
              </button>
            ))}
            <a
              href={`mailto:${RESUME_DATA.basics.email}`}
              className="px-6 py-2 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all"
            >
              DOWNLOAD CV
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-indigo-500 origin-left"
          style={{ scaleX }}
        />
      </nav>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ x: isOpen ? 0 : "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-0 z-40 bg-zinc-950 flex flex-col items-center justify-center gap-8 md:hidden"
      >
        {navLinks.map((link) => (
          <button
            key={link.name}
            onClick={() => scrollTo(link.href)}
            className="text-4xl font-bold tracking-tighter text-white hover:text-indigo-400"
          >
            {link.name}
          </button>
        ))}
        
        <div className="flex gap-6 mt-12">
          {RESUME_DATA.basics.links.map((link, idx) => (
            <a key={idx} href={link.url} target="_blank" className="text-zinc-500 hover:text-white">
              <Linkedin />
            </a>
          ))}
          <a href={`mailto:${RESUME_DATA.basics.email}`} className="text-zinc-500 hover:text-white">
            <Mail />
          </a>
        </div>
      </motion.div>
    </>
  );
}

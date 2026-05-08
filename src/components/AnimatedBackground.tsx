import { useEffect, useRef, useState } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width: number;
    let height: number;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.1;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > width) this.x = 0;
        else if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        else if (this.y < 0) this.y = height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = `rgba(242, 125, 38, ${this.opacity})`; // Orange particles
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      const particleCount = Math.min(width < 768 ? 40 : 80, 100);
      particles = Array.from({ length: particleCount }, () => new Particle());
    };

    const drawConnections = () => {
      const maxDist = 180;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const opacity = (1 - dist / maxDist) * 0.1;
            ctx.strokeStyle = `rgba(242, 125, 38, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Background mesh gradient is handled by CSS, but we can add subtle overlays
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      drawConnections();

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resize);
    resize();
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div 
        className="fixed inset-0 -z-10 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" 
        style={{ backgroundImage: 'radial-gradient(circle at 50% -20%, #312e81 0%, transparent 50%), radial-gradient(circle at 10% 80%, #4c1d95 0%, transparent 50%)' }}
      />
    );
  }

  return (
    <div className="fixed inset-0 -z-10 bg-[#050505]">
      {/* Mesh Gradient Underlay */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{ 
          background: `
            radial-gradient(circle at 20% 30%, rgba(58, 21, 150, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(242, 125, 38, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(5, 5, 5, 1) 0%, transparent 100%)
          `
        }} 
      />
      {/* Grid Overlay */}
      <div className="absolute inset-0 grid-background opacity-[0.03]" />
      <canvas
        ref={canvasRef}
        className="block h-full w-full pointer-events-none opacity-40"
      />
    </div>
  );
}

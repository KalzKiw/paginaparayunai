import React, { useEffect, useState, useRef } from 'react';
import { ChevronDown, Cpu, Zap } from 'lucide-react';

export const Hero: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const startY = 0;
      // Reduced height means we need to adjust the divisor to ensure animation completes smoothly
      const endY = containerRef.current.offsetHeight; 
      const currentScroll = window.scrollY;

      // Faster animation trigger (0.8 factor instead of 0.7 relative to a shorter height)
      let progress = (currentScroll - startY) / (endY * 0.8);
      progress = Math.min(Math.max(progress, 0), 1);
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const armImage = "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?q=80&w=2000&auto=format&fit=crop";

  return (
    // Reduced height from 200vh to 140vh for less scrolling
    <section id="home" ref={containerRef} className="relative h-[140vh] bg-slate-50 overflow-hidden">
      
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        
        {/* Background Technical Grid */}
        <div className="absolute inset-0 pointer-events-none opacity-10" 
             style={{ 
               backgroundImage: 'linear-gradient(#94a3b8 1px, transparent 1px), linear-gradient(90deg, #94a3b8 1px, transparent 1px)',
               backgroundSize: '40px 40px',
               transform: `scale(${1 + scrollProgress * 0.1}) perspective(500px) rotateX(10deg)`
             }}>
        </div>

        {/* Title Block with improved readability */}
        <div 
          className="absolute top-24 z-50 text-center px-4 transition-all duration-500 max-w-3xl mx-auto"
          style={{ 
            opacity: 1 - scrollProgress * 2.5,
            transform: `translateY(-${scrollProgress * 50}px) scale(${1 - scrollProgress * 0.1})`
          }} 
        >
          {/* Glassmorphism container for text readability */}
          <div className="bg-white/60 backdrop-blur-md p-8 rounded-3xl border border-white/40 shadow-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 text-xs font-mono font-semibold tracking-wider text-orange-600 uppercase bg-orange-100/80 rounded-full border border-orange-200">
              <Zap size={12} />
              Ingeniería Biónica V3.0
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-4 tracking-tighter leading-none">
              BIONIC<span className="text-orange-500">PRINT</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-800 font-medium">
              Evolución humana a través de la manufactura aditiva.
            </p>
          </div>
        </div>

        {/* EXPLODED VIEW CONTAINER */}
        <div className="relative w-full max-w-5xl h-[50vh] flex items-center justify-center mt-32 md:mt-20">
          
          {/* 1. INTERNAL CORE (The Brain) */}
          <div 
             className="absolute z-0 flex flex-col items-center justify-center transition-all duration-700"
             style={{ 
               opacity: scrollProgress,
               transform: `scale(${0.8 + scrollProgress * 0.2})` 
             }}
          >
            <div className="relative w-32 h-32 md:w-48 md:h-48 bg-slate-900 rounded-full flex items-center justify-center shadow-[0_0_80px_rgba(249,115,22,0.5)] border border-slate-700">
               <div className="absolute inset-0 rounded-full border-2 border-orange-500/30 border-dashed animate-[spin_10s_linear_infinite]"></div>
               <Cpu className="text-orange-500 w-16 h-16 drop-shadow-[0_0_15px_rgba(249,115,22,0.8)]" />
            </div>
          </div>

          {/* 2. THE ARM DISASSEMBLY */}
          
          {/* Part A: Wrist/Forearm */}
          <div 
            className="absolute w-[40%] md:w-[35%] h-full bg-cover bg-center rounded-l-2xl shadow-2xl z-20"
            style={{ 
              backgroundImage: `url(${armImage})`,
              clipPath: 'polygon(0 0, 100% 0, 80% 100%, 0% 100%)',
              left: '10%',
              transform: `translate3d(${-scrollProgress * 200}px, 0, 0) rotateY(${scrollProgress * 15}deg)`,
              filter: `grayscale(${1 - scrollProgress})`
            }}
          >
             <div className="absolute bottom-10 left-4 bg-black/80 px-2 py-1 rounded border-l-2 border-orange-500" style={{ opacity: scrollProgress > 0.3 ? 1 : 0 }}>
                <p className="text-[10px] text-white font-mono">SERVO HOUSING</p>
             </div>
          </div>

          {/* Part B: Hand/Fingers */}
          <div 
            className="absolute w-[40%] md:w-[35%] h-full bg-cover bg-center rounded-r-2xl shadow-2xl z-20"
            style={{ 
              backgroundImage: `url(${armImage})`,
              clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)',
              right: '10%',
              transform: `translate3d(${scrollProgress * 200}px, 0, 0) rotateY(${-scrollProgress * 15}deg)`,
              filter: `grayscale(${1 - scrollProgress})`
            }}
          >
             <div className="absolute top-10 right-4 bg-black/80 px-2 py-1 rounded border-r-2 border-orange-500" style={{ opacity: scrollProgress > 0.3 ? 1 : 0 }}>
                <p className="text-[10px] text-white font-mono">GRIP MODULE</p>
             </div>
          </div>

          {/* Part C: Top Plate */}
          <div 
            className="absolute w-[25%] h-[40%] bg-cover bg-center rounded-xl z-30 shadow-xl border border-white/30"
            style={{ 
              backgroundImage: `url(${armImage})`,
              clipPath: 'inset(20% 20% 20% 20% round 20px)',
              top: '30%',
              left: '37.5%',
              opacity: 1 - scrollProgress * 1.5,
              transform: `translate3d(0, ${-scrollProgress * 300}px, 100px) rotate(${scrollProgress * 90}deg) scale(${1 + scrollProgress})`
            }}
          >
             <div className="absolute inset-0 bg-orange-500/20 mix-blend-overlay"></div>
          </div>

        </div>

        {/* Scroll Prompt */}
        <div className="absolute bottom-6 flex flex-col items-center animate-bounce transition-opacity duration-300" style={{ opacity: Math.max(0, 1 - scrollProgress * 4) }}>
          <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 mb-2">Despiece Técnico</span>
          <div className="p-2 border border-slate-300 rounded-full text-orange-500">
             <ChevronDown size={20} />
          </div>
        </div>
      </div>
    </section>
  );
};
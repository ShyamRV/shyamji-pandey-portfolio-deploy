import React, { useState, useEffect } from 'react';
import { Download, Mail, Github, Linkedin, ChevronDown } from 'lucide-react';
import HudCorner from './ui/HudCorner';

const ROLES = ["AI Engineer", "Deep Learning Researcher", "Robotics Innovator"];

const Hero: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        setText(currentRole.substring(0, text.length + (isDeleting ? -1 : 1)));
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, roleIndex]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 transform scale-110" 
           style={{ transform: `perspective(1000px) rotateX(${mousePos.y * 0.5}deg) rotateY(${mousePos.x * 0.5}deg)` }} />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyber-primary/20 rounded-full blur-[120px] animate-pulse" 
           style={{ transform: `translate(${mousePos.x * -2}px, ${mousePos.y * -2}px)` }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyber-accent/20 rounded-full blur-[120px] animate-pulse delay-1000" 
           style={{ transform: `translate(${mousePos.x * 2}px, ${mousePos.y * 2}px)` }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="space-y-6">
          <div className="inline-block px-3 py-1 border border-cyber-primary/30 rounded-full bg-cyber-primary/5 backdrop-blur-sm">
            <span className="font-mono text-cyber-primary text-xs tracking-[0.2em] animate-pulse flex items-center gap-2">
              <span className="w-2 h-2 bg-cyber-primary rounded-full animate-ping" />
              SYSTEM ONLINE // READY
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight relative">
            SHYAMJI <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-accent animate-gradient">
              PANDEY
            </span>
          </h1>

          <div className="h-8 font-mono text-xl md:text-2xl text-slate-400">
            <span className="text-cyber-glow">I am a </span>
            <span className="border-r-2 border-cyber-primary pr-1 animate-pulse">
              {text}
            </span>
          </div>

          <p className="max-w-md text-slate-400 leading-relaxed border-l-2 border-slate-700 pl-4">
            Constructing the bridge between biological intelligence and artificial systems through advanced robotics and deep learning.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#contact"
              className="group relative px-8 py-3 bg-cyber-primary/10 hover:bg-cyber-primary/20 border border-cyber-primary/50 text-cyber-primary font-mono transition-all overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2 font-bold">
                <Mail size={18} /> INITIALIZE_CHAT
              </span>
              <div className="absolute inset-0 bg-cyber-primary/10 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 skew-x-12" />
            </a>
            
            <button className="group relative px-8 py-3 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-mono transition-all">
              <span className="flex items-center gap-2">
                <Download size={18} /> ACCESS_DATA
              </span>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyber-accent group-hover:w-full transition-all duration-300" />
            </button>
          </div>

          <div className="flex gap-6 pt-4 text-slate-400">
            <a href="#" className="hover:text-cyber-primary transition-colors hover:-translate-y-1 transform duration-200">
              <Github size={24} />
            </a>
            <a href="#" className="hover:text-cyber-primary transition-colors hover:-translate-y-1 transform duration-200">
              <Linkedin size={24} />
            </a>
          </div>
        </div>

        {/* Visual / Profile Representation */}
        <div className="relative flex justify-center items-center perspective-1000">
          <div 
            className="relative w-64 h-64 md:w-80 md:h-80 group transition-transform duration-200 ease-out"
            style={{ 
              transform: `rotateY(${mousePos.x}deg) rotateX(${-mousePos.y}deg)`,
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Spinning Rings */}
            <div className="absolute inset-[-20px] border border-cyber-primary/20 rounded-full animate-spin-slow border-t-transparent border-l-transparent z-0" style={{ transform: 'translateZ(-50px)' }} />
            <div className="absolute inset-[-40px] border border-cyber-accent/20 rounded-full animate-spin-slow animation-reverse border-b-transparent border-r-transparent z-0" style={{ transform: 'translateZ(-80px)' }} />
            
            {/* Image Placeholder */}
            <div className="absolute inset-0 rounded-full overflow-hidden border-2 border-cyber-primary/50 shadow-[0_0_30px_rgba(6,182,212,0.3)] bg-slate-900 z-10 backdrop-blur-sm">
              <img 
                src="https://picsum.photos/seed/ai-robot/400/400" 
                alt="Profile" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-cyber-black via-transparent to-transparent opacity-60" />
              
              {/* Scanline overlay */}
              <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50" />
            </div>

            {/* Orbiting Elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 w-4 h-4 bg-cyber-primary rounded-full shadow-[0_0_10px_#06b6d4] animate-pulse z-20" style={{ transform: 'translateZ(30px)' }} />
            
            {/* Holographic Badge */}
            <div className="absolute -bottom-10 -right-10 bg-cyber-black/80 border border-cyber-primary/50 p-4 backdrop-blur-md rounded-lg transform translate-z-20 animate-pulse-fast shadow-lg">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-ping" />
                    <span className="font-mono text-xs text-cyber-primary">STATUS: ACTIVE</span>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
        <span className="font-mono text-[10px] tracking-widest text-cyber-primary uppercase">Scroll to Init</span>
        <ChevronDown size={24} className="text-cyber-primary" />
      </div>
    </section>
  );
};

export default Hero;
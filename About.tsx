import React from 'react';
import SectionTitle from './ui/SectionTitle';
import HudCorner from './ui/HudCorner';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-cyber-dark/30 relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionTitle title="About Me" subtitle="Core Systems & Objectives" />
        
        <div className="relative group p-8 bg-cyber-slate/50 backdrop-blur-sm border border-cyber-primary/10">
          <HudCorner position="top-left" />
          <HudCorner position="bottom-right" />
          
          <div className="font-body text-xl md:text-2xl leading-relaxed text-slate-300">
            <p>
              <span className="text-cyber-primary font-bold">AI & ML undergraduate</span> passionate about 
              robotics and intelligent systems. With hands-on experience in 
              <span className="text-cyber-accent"> deep learning</span>, computer vision, and generative AI, 
              I am driven to turn innovative ideas into impactful real-world solutions.
            </p>
            <p className="mt-4 text-slate-400 text-lg">
              My mission is to bridge the gap between biological intelligence and artificial systems 
              through research in robotics and cognitive architectures.
            </p>
          </div>

          {/* Decorative Logic Gates */}
          <div className="absolute top-4 right-8 flex gap-2">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse delay-75" />
             <div className="w-2 h-2 bg-red-500 rounded-full" />
          </div>
        </div>

        {/* Timeline Graphic Simulated */}
        <div className="mt-12 flex justify-between items-center text-center font-mono text-sm text-slate-500">
           <div className="flex flex-col items-center gap-2">
             <div className="w-3 h-3 bg-cyber-primary rounded-full shadow-[0_0_10px_#06b6d4]" />
             <span>Started</span>
           </div>
           <div className="flex-1 h-[1px] bg-gradient-to-r from-cyber-primary/50 to-cyber-accent/50 mx-4" />
           <div className="flex flex-col items-center gap-2">
             <div className="w-3 h-3 bg-cyber-accent rounded-full shadow-[0_0_10px_#8b5cf6]" />
             <span>Researching</span>
           </div>
           <div className="flex-1 h-[1px] bg-gradient-to-r from-cyber-accent/50 to-cyber-primary/50 mx-4" />
           <div className="flex flex-col items-center gap-2">
             <div className="w-3 h-3 bg-slate-100 rounded-full shadow-[0_0_10px_white]" />
             <span>Innovating</span>
           </div>
        </div>
      </div>
    </section>
  );
};

export default About;
import React, { useRef, useEffect, useState } from 'react';
import SectionTitle from './ui/SectionTitle';
import { EXPERIENCE_DATA } from '../constants';
import { Briefcase, Calendar } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';

const Experience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        // Calculate how much of the section is visible
        const progress = Math.min(Math.max((windowHeight - rect.top) / rect.height, 0), 1);
        setLineHeight(progress * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="experience" className="py-20 relative" ref={containerRef}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle title="Experience" subtitle="Operational History" />

        <div className="relative space-y-12">
          {/* Animated Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-800 -translate-x-1/2 hidden md:block">
             <div 
               className="w-full bg-gradient-to-b from-cyber-primary via-cyber-accent to-cyber-primary transition-all duration-100 ease-out shadow-[0_0_10px_#06b6d4]"
               style={{ height: `${lineHeight}%` }} 
             />
          </div>

          {EXPERIENCE_DATA.map((exp, index) => (
            <div 
              key={exp.id} 
              className={`relative flex flex-col md:flex-row gap-8 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-4 md:left-1/2 top-0 w-4 h-4 -translate-x-1/2 z-10 hidden md:flex items-center justify-center">
                 <div className={`w-3 h-3 rounded-full transition-all duration-500 ${index / EXPERIENCE_DATA.length * 100 <= lineHeight ? 'bg-cyber-primary shadow-[0_0_15px_#06b6d4] scale-125' : 'bg-slate-700'}`} />
              </div>

              {/* Content Card */}
              <div className="flex-1">
                <ScrollReveal direction={index % 2 === 0 ? 'left' : 'right'} delay={index * 100}>
                  <div className="group bg-cyber-slate/30 border border-slate-800 p-6 hover:border-cyber-primary/50 transition-all duration-300 relative overflow-hidden backdrop-blur-md rounded-sm hover:translate-x-1">
                    {/* Hover Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    
                    <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
                      <div>
                        <h3 className="text-xl font-display font-bold text-slate-100 group-hover:text-cyber-primary transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-cyber-accent font-mono text-sm flex items-center gap-2 mt-1">
                          <Briefcase size={14} /> {exp.company}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-slate-500 bg-slate-900 px-3 py-1 rounded border border-slate-800 flex items-center gap-2">
                        <Calendar size={12} /> {exp.duration}
                      </span>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                          <span className="text-cyber-primary mt-1.5 text-xs">►</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span key={t} className="text-xs font-mono px-2 py-1 bg-cyber-primary/10 text-cyber-primary border border-cyber-primary/20 rounded-sm">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>
              
              {/* Empty space for timeline balance */}
              <div className="flex-1 hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
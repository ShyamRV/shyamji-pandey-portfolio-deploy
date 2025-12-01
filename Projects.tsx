import React from 'react';
import SectionTitle from './ui/SectionTitle';
import HudCorner from './ui/HudCorner';
import { PROJECTS_DATA } from '../constants';
import { Github, ExternalLink, Code2 } from 'lucide-react';
import SpotlightCard from './ui/SpotlightCard';
import ScrollReveal from './ui/ScrollReveal';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-cyber-dark/50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Projects" subtitle="Deployment Archives" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 100} direction="up">
              <SpotlightCard className="h-full group bg-opacity-50">
                <div className="p-8 h-full flex flex-col">
                  <HudCorner position="top-right" className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  <HudCorner position="bottom-left" className="opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* Decorative Background Number */}
                  <div className="absolute -right-4 -bottom-8 text-9xl font-display font-bold text-slate-800/50 group-hover:text-cyber-primary/10 transition-colors pointer-events-none select-none">
                    0{project.id}
                  </div>

                  <div className="relative z-10 flex-grow">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <span className="text-xs font-mono text-cyber-accent mb-2 block tracking-widest uppercase">
                          {project.category}
                        </span>
                        <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-cyber-primary transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <div className="p-2 bg-slate-800 rounded-lg group-hover:bg-cyber-primary/20 transition-colors">
                        <Code2 className="text-slate-400 group-hover:text-cyber-primary" size={24} />
                      </div>
                    </div>

                    <p className="text-slate-400 mb-6 line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-8">
                      {project.techStack.map((tech) => (
                        <span 
                          key={tech} 
                          className="text-xs font-mono px-2 py-1 text-slate-300 bg-slate-800 border border-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-4 relative z-20 mt-auto">
                    {project.github && (
                      <a href={project.github} className="flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-white transition-colors z-30">
                        <Github size={16} /> Source
                      </a>
                    )}
                    {project.link && (
                      <a href={project.link} className="flex items-center gap-2 text-sm font-mono text-cyber-primary hover:text-cyber-glow transition-colors z-30">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
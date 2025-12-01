import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Tooltip } from 'recharts';
import SectionTitle from './ui/SectionTitle';
import { SKILL_DATA } from '../constants';
import { Terminal } from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Skills" subtitle="Technical Capabilities" />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Chart Container */}
          <ScrollReveal direction="left">
            <div className="h-[400px] w-full relative bg-cyber-black/50 border border-slate-800 rounded-xl p-4 group">
              {/* Decorative Grid Lines */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.03)_1px,transparent_1px)] bg-[size:20px_20px]" />
              
              {/* Spinning Radar Background Effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-cyber-primary/5 to-transparent animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={SKILL_DATA}>
                  <PolarGrid stroke="#1e293b" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'monospace' }} 
                  />
                  <Radar
                    name="Proficiency"
                    dataKey="A"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    fill="#06b6d4"
                    fillOpacity={0.3}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', color: '#fff' }}
                    itemStyle={{ color: '#22d3ee' }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </ScrollReveal>

          {/* Skill List / Details */}
          <div className="space-y-8">
            <ScrollReveal direction="right" delay={200}>
              <div>
                <h3 className="flex items-center gap-2 text-xl font-display font-bold text-white mb-6">
                  <Terminal className="text-cyber-primary" /> Core Competencies
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: "Languages", desc: "Python (Advanced), C++, Java, C, SQL" },
                    { title: "AI & Machine Learning", desc: "TensorFlow, PyTorch, OpenCV, Scikit-learn, Hugging Face" },
                    { title: "Robotics & Hardware", desc: "ROS, Raspberry Pi, Arduino, Servo Control, Sensors" },
                    { title: "Dev Tools", desc: "Git, Docker, Linux, VS Code, Google Colab" }
                  ].map((skill, i) => (
                    <div key={i} className="p-4 border border-slate-800 bg-slate-900/50 hover:bg-slate-800 hover:border-cyber-primary/40 transition-all duration-300 group hover:-translate-y-1">
                      <h4 className="text-cyber-accent font-mono text-sm mb-2 group-hover:text-cyber-primary transition-colors">{skill.title}</h4>
                      <p className="text-slate-300 text-sm">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={400}>
              <div className="p-4 border-l-4 border-cyber-primary bg-cyber-primary/5 hover:bg-cyber-primary/10 transition-colors">
                <p className="font-mono text-sm text-slate-400">
                  <span className="text-cyber-primary font-bold">CURRENT FOCUS:</span> Exploring Large Multimodal Models (LMMs) and their application in humanoid robotics interaction.
                </p>
              </div>
            </ScrollReveal>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
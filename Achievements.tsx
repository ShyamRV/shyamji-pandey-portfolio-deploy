import React from 'react';
import SectionTitle from './ui/SectionTitle';
import { ACHIEVEMENTS_DATA, ICON_MAP } from '../constants';

const Achievements: React.FC = () => {
  return (
    <section className="py-20 bg-cyber-dark/40 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle title="Achievements" subtitle="Honors & Awards" />

        <div className="grid md:grid-cols-3 gap-6">
          {ACHIEVEMENTS_DATA.map((achievement) => (
            <div 
              key={achievement.id}
              className="relative group p-1 rounded-xl bg-gradient-to-b from-slate-800 to-transparent hover:from-cyber-primary/50 hover:to-cyber-accent/50 transition-all duration-500"
            >
              <div className="bg-cyber-black h-full w-full rounded-xl p-6 flex flex-col items-center text-center relative overflow-hidden">
                {/* Holographic Shine */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
                
                <div className="mb-4 p-4 rounded-full bg-slate-900 border border-slate-800 shadow-[0_0_20px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform duration-300">
                  {ICON_MAP[achievement.icon]}
                </div>

                <h3 className="text-lg font-bold font-display text-white mb-2">{achievement.title}</h3>
                <p className="text-cyber-primary font-mono text-sm mb-1">{achievement.event}</p>
                <span className="text-xs text-slate-500 uppercase tracking-widest mt-auto border-t border-slate-800 pt-4 w-full">
                  {achievement.rank}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
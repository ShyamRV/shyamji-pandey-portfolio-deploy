import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-12 relative inline-block group">
      <h2 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-primary to-cyber-accent uppercase tracking-widest">
        {title}
      </h2>
      {subtitle && (
        <p className="font-mono text-cyber-primary/60 mt-2 tracking-wider text-sm">
          // {subtitle}
        </p>
      )}
      <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-cyber-primary/30 group-hover:w-full transition-all duration-700 ease-out" />
      <div className="absolute -bottom-2 right-0 w-2 h-1 bg-cyber-accent animate-pulse" />
    </div>
  );
};

export default SectionTitle;
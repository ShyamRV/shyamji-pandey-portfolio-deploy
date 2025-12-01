import React, { useState, useEffect } from 'react';
import { Menu, X, Cpu } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import GlitchText from './ui/GlitchText';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-cyber-black/90 backdrop-blur-md border-cyber-primary/20 py-2'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="relative">
            <Cpu className="w-8 h-8 text-cyber-primary animate-pulse-fast" />
            <div className="absolute inset-0 bg-cyber-primary blur-lg opacity-20 group-hover:opacity-40 transition-opacity" />
          </div>
          <span className="font-display font-bold text-xl tracking-wider text-slate-100 group-hover:text-cyber-glow transition-colors">
            SHYAMJI<span className="text-cyber-primary">.AI</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-sm tracking-widest text-slate-400 hover:text-cyber-primary transition-colors relative group"
            >
              <span className="text-cyber-accent mr-1 opacity-0 group-hover:opacity-100 transition-opacity absolute -left-4">
                &gt;
              </span>
              <GlitchText text={link.name} />
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyber-primary group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-cyber-primary p-2 border border-cyber-primary/30 rounded-md bg-cyber-primary/5 hover:bg-cyber-primary/10 transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-cyber-black/95 border-b border-cyber-primary/20 backdrop-blur-xl transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col p-6 gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="font-mono text-lg text-slate-300 hover:text-cyber-primary border-l-2 border-transparent hover:border-cyber-primary pl-4 transition-all bg-gradient-to-r from-transparent to-transparent hover:from-cyber-primary/10 hover:to-transparent py-2"
              onClick={() => setIsOpen(false)}
            >
              <span className="text-cyber-primary mr-2">0{NAV_LINKS.indexOf(link) + 1}.</span>
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
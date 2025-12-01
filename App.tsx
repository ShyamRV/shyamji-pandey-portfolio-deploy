import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import CustomCursor from './components/ui/CustomCursor';

function App() {
  return (
    <div className="relative bg-cyber-black min-h-screen text-slate-200 selection:bg-cyber-primary selection:text-cyber-black overflow-x-hidden font-sans">
      
      <CustomCursor />

      {/* Global Fixed Background Effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         {/* CRT Scanline Effect */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20 pointer-events-none z-50 mix-blend-overlay"></div>
         
         {/* Vignette */}
         <div className="absolute inset-0 bg-radial-gradient from-transparent to-cyber-black/80 pointer-events-none"></div>
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Achievements />
          <Contact />
        </main>
      </div>
    </div>
  );
}

export default App;
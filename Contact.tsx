import React, { useState } from 'react';
import SectionTitle from './ui/SectionTitle';
import { Send, MapPin, Mail, Phone } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('sent');
      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
        
        {/* Contact Info */}
        <div>
          <SectionTitle title="Initialize Comms" subtitle="Transmission Channel" />
          
          <div className="space-y-8 mt-8">
            <div className="flex items-start gap-4 p-6 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-cyber-primary/30 transition-colors">
              <MapPin className="text-cyber-primary shrink-0" />
              <div>
                <h4 className="font-display font-bold text-white">Base of Operations</h4>
                <p className="text-slate-400 font-mono text-sm">Bengaluru, India</p>
                <div className="h-1 w-full bg-slate-800 mt-3 rounded-full overflow-hidden">
                   <div className="h-full w-1/3 bg-cyber-primary animate-pulse" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-300">
              <div className="p-3 bg-slate-900 rounded-full border border-slate-800">
                <Mail size={20} className="text-cyber-accent" />
              </div>
              <span className="font-mono hover:text-white transition-colors cursor-pointer">contact@shyamjipandey.dev</span>
            </div>

            <div className="flex items-center gap-4 text-slate-300">
              <div className="p-3 bg-slate-900 rounded-full border border-slate-800">
                 <Phone size={20} className="text-cyber-accent" />
              </div>
              <span className="font-mono hover:text-white transition-colors cursor-pointer">+91 98765 43210</span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-cyber-black/80 p-8 border border-slate-800 relative">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-cyber-primary" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-cyber-primary" />

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-mono text-cyber-primary mb-2 uppercase">Identity</label>
              <input 
                type="text" 
                required
                value={formState.name}
                onChange={e => setFormState({...formState, name: e.target.value})}
                className="w-full bg-slate-900/50 border border-slate-700 p-3 text-white focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all"
                placeholder="ENTER NAME"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-cyber-primary mb-2 uppercase">Frequency (Email)</label>
              <input 
                type="email" 
                required
                value={formState.email}
                onChange={e => setFormState({...formState, email: e.target.value})}
                className="w-full bg-slate-900/50 border border-slate-700 p-3 text-white focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all"
                placeholder="ENTER EMAIL"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-cyber-primary mb-2 uppercase">Transmission Data</label>
              <textarea 
                rows={4}
                required
                value={formState.message}
                onChange={e => setFormState({...formState, message: e.target.value})}
                className="w-full bg-slate-900/50 border border-slate-700 p-3 text-white focus:outline-none focus:border-cyber-primary focus:ring-1 focus:ring-cyber-primary transition-all"
                placeholder="ENTER MESSAGE..."
              />
            </div>

            <button 
              type="submit" 
              disabled={status !== 'idle'}
              className="w-full py-4 bg-cyber-primary/10 border border-cyber-primary text-cyber-primary font-mono uppercase tracking-widest hover:bg-cyber-primary hover:text-cyber-black transition-all flex justify-center items-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'idle' && (
                <>
                   Transmit <Send size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
              {status === 'sending' && 'Transmitting...'}
              {status === 'sent' && 'Transmission Received'}
            </button>
          </form>
        </div>

      </div>

      <footer className="mt-20 border-t border-slate-900 py-8 bg-cyber-black text-center">
        <p className="font-mono text-xs text-slate-500">
          SYSTEM STATUS: OPTIMAL | © {new Date().getFullYear()} SHYAMJI PANDEY | BUILT WITH REACT & TAILWIND
        </p>
      </footer>
    </section>
  );
};

export default Contact;
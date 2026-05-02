import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, MessageSquare, Phone, MapPin, Instagram, Twitter, Linkedin, Github } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Web Design',
    budget: '$5,000 - $10,000',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form data:', formData);
    alert('Thank you for your message! This is a demo form.');
  };

  return (
    <section id="contact" className="py-32 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <span className="text-primary font-bold text-sm uppercase tracking-widest mb-4 block text-gradient">Connect with us</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 tracking-tight">
              Let's build something <br />
              <span className="opacity-50 italic">Extraordinary</span>
            </h2>
            <p className="text-white/60 font-light mb-12 max-w-md leading-relaxed">
              We're currently accepting new projects and would love to hear your vision. 
              Our team usually responds within 24 hours.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl glass-dark border border-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all">
                  <MessageSquare className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Email Support</h4>
                  <p className="text-white/40">msmrizan5002@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group text-left">
                <div className="w-12 h-12 rounded-2xl glass-dark border border-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all">
                  <Phone className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">WhatsApp Quick Contact</h4>
                  <p className="text-white/40">0722863643</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl glass-dark border border-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-all">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Our Studio</h4>
                  <p className="text-white/40">10/4 sm lane Dharga Town, Srilanka</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin, Github].map((Icon, i) => (
                <motion.a
                  key={i}
                  whileHover={{ y: -5, scale: 1.1 }}
                  href="#"
                  className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-primary transition-all shadow-lg"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card p-10 !rounded-[2rem]"
          >
            <form onSubmit={handleSubmit} className="space-y-6 text-left">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary ml-1">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-primary transition-all text-sm"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary ml-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-primary transition-all text-sm"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary ml-1">Project Type</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-primary transition-all appearance-none text-sm"
                    value={formData.projectType}
                    onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                  >
                    <option className="bg-[#020617]">Web Design</option>
                    <option className="bg-[#020617]">UI/UX Design</option>
                    <option className="bg-[#020617]">Branding</option>
                    <option className="bg-[#020617]">Digital Solutions</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary ml-1">Budget Range</label>
                  <select 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-primary transition-all appearance-none text-sm"
                    value={formData.budget}
                    onChange={(e) => setFormData({...formData, budget: e.target.value})}
                  >
                    <option className="bg-[#020617]">$1,000 - $5,000</option>
                    <option className="bg-[#020617]">$5,000 - $10,000</option>
                    <option className="bg-[#020617]">$10,000+</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary ml-1">Project Details</label>
                <textarea 
                  rows={4}
                  placeholder="What are you looking to build?"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 outline-none focus:border-primary transition-all resize-none text-sm"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="cta-btn w-full py-4 text-xs uppercase tracking-[0.2em] group"
              >
                Send Request
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/5 text-center bg-galaxy/50">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-2">
            <span className="text-xl font-display font-bold tracking-tighter">
                Aidzan<span className="text-primary">-Creative</span>
            </span>
        </div>
        
        <p className="text-white/40 text-sm font-light">
          © 2025 - 2026 Aidzan-Creative. All rights reserved. 
          <span className="mx-2 opacity-20">|</span> 
          Made with Creativity for the Future.
        </p>

        <div className="flex gap-8 text-white/40 text-xs font-bold uppercase tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

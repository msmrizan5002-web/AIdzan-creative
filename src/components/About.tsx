import React from 'react';
import { motion } from 'motion/react';
import { Target, Eye, Award } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden bg-galaxy/50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Visual Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden glass p-2">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000" 
                alt="Creative Workspace" 
                className="rounded-2xl w-full h-[500px] object-cover opacity-80"
              />
            </div>
            {/* Founder Badge */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="absolute -bottom-10 -right-10 z-20 glass-card p-8 border border-primary/20 max-w-[280px]"
            >
              <h4 className="text-xl font-display font-bold mb-2 uppercase tracking-tight">Aidzan Creative</h4>
              <p className="text-xs text-white/50 mb-4 font-medium uppercase tracking-widest leading-relaxed">Established in 2025, we represent the new wave of creative digital innovators.</p>
              <div className="flex items-center gap-2">
                <span className="badge">Since 2025</span>
              </div>
            </motion.div>
            
            {/* Background blobs */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-8"
          >
            <div>
              <span className="text-primary font-bold text-sm uppercase tracking-widest mb-4 block">About the Founder</span>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
                Visionary Crafting for the <span className="text-primary">Next Generation</span>
              </h2>
              <p className="text-white/60 leading-relaxed font-light mb-8 italic">
                "As a young web designer and creative visionary, my mission starting Aidzan-Creative was simple: build a bridge between complex technology and human emotion through stunning design."
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="glass-card p-6 border-white/5 hover:border-primary/20 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors">
                  <Target className="text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-display font-bold mb-2 uppercase tracking-widest">Our Mission</h3>
                <p className="text-xs text-white/50 font-medium tracking-wide leading-relaxed">
                  To empower ambitious brands with futuristic digital solutions that stand out in an evolving market.
                </p>
              </div>

              <div className="glass-card p-6 border-white/5 hover:border-accent/20 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent transition-colors">
                  <Eye className="text-accent group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-display font-bold mb-2 uppercase tracking-widest">Our Vision</h3>
                <p className="text-xs text-white/50 font-medium tracking-wide leading-relaxed">
                  To become the standard for creativity in the 2020s and beyond, shaping the digital landscape globally.
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 pt-4 border-t border-white/5">
                <div className="flex -space-x-3">
                    {[1,2,3,4].map(i => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-galaxy bg-white/10 overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                        </div>
                    ))}
                </div>
                <span className="text-xs text-white/40">Trusted by modern startups worldwide</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

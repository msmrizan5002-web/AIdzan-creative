import React from 'react';
import { motion } from 'motion/react';
import { Layout, Palette, Share2, Lightbulb, Zap, Shield, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Web Design',
    description: 'High-performance websites built with the latest technologies and stunning visuals.',
    icon: Layout,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'UI/UX Design',
    description: 'Intuitive user experiences designed to maximize engagement and conversion.',
    icon: Palette,
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Branding',
    description: 'Crafting unique visual identities that tell your story and build trust.',
    icon: Share2,
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Digital Solutions',
    description: 'Custom software and automation tools to streamline your business workflow.',
    icon: Lightbulb,
    color: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'Speed Optimization',
    description: 'Optimizing every line of code to ensure lightning-fast loading speeds.',
    icon: Zap,
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'Digital Security',
    description: 'Ensuring your digital assets are protected with modern security standards.',
    icon: Shield,
    color: 'from-indigo-500 to-blue-500',
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4 block"
            >
              Core Capabilities
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-display font-black mb-6 tracking-tighter uppercase"
            >
              Futuristic <span className="text-primary tracking-normal italic">Engineering</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-sm font-medium text-sm leading-relaxed mb-2"
          >
            We provide a comprehensive range of digital services tailored for the next generation of high-growth businesses.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-card group hover:border-primary/50 transition-all cursor-pointer flex flex-col gap-4 !p-8"
            >
              <div className="flex items-center justify-between">
                <div className="text-primary font-black text-2xl group-hover:scale-110 transition-transform">
                  <service.icon className="w-8 h-8" />
                </div>
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white" />
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-display font-black mb-2 uppercase tracking-tight">
                  {service.title}
                </h3>
                <p className="text-[11px] font-medium text-white/50 leading-relaxed uppercase tracking-widest">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

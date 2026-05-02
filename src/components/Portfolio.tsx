import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Ruca Rental Shop',
    category: 'E-Commerce',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
    tags: ['React', 'E-Commerce', 'Shopify'],
    link: 'https://rucarentalshopgalaxy.netlify.app'
  },
  {
    title: 'Lal Business',
    category: 'Business Website',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
    tags: ['Business', 'Corporate', 'Netlify'],
    link: 'https://llal.netlify.app/'
  },
  {
    title: 'Business Web',
    category: 'Enterprise Solutions',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1000',
    tags: ['Agency', 'Professional', 'Web'],
    link: 'https://bussinesweb.netlify.app'
  },
  {
    title: 'BB Story',
    category: 'Book Store',
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1000',
    tags: ['Books', 'Education', 'Story'],
    link: 'https://bbstoryyy.netlify.app'
  },
];

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-b border-white/10 pb-12">
          <div className="max-w-xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-primary font-bold text-xs uppercase tracking-[0.4em] mb-4 block"
            >
              Recent Releases
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-7xl font-display font-black tracking-tighter uppercase"
            >
              The <span className="text-primary italic">Portfolio</span>
            </motion.h2>
          </div>
          <div className="flex gap-4">
              <button className="cta-btn text-[10px] uppercase tracking-widest px-6 py-3">View All Projects</button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group glass-card overflow-hidden !p-0 border-white/5 hover:border-primary/30 transition-all cursor-pointer block"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-white/10">
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
                />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  {project.tags.slice(0, 2).map(tag => (
                    <span key={tag} className="px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-[8px] font-bold uppercase tracking-widest text-white/40">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-col gap-1">
                    <span className="text-primary text-[10px] font-black uppercase tracking-widest opacity-80">
                      {project.category}
                    </span>
                    <h3 className="text-lg font-display font-bold text-white uppercase tracking-tight group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

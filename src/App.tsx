/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Rocket } from 'lucide-react';
import { StarBackground } from './components/StarBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { Customization } from './components/Customization';
import { Contact, Footer } from './components/Contact';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative selection:bg-primary selection:text-white">
      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-galaxy flex flex-col items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-2xl shadow-primary/20"
            >
              <Rocket className="text-white w-10 h-10 animate-pulse" />
            </motion.div>
            <motion.div
              className="h-1 bg-white/5 w-48 rounded-full overflow-hidden"
            >
              <motion.div 
                className="h-full bg-primary" 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5 }}
              />
            </motion.div>
            <span className="mt-6 text-[10px] font-bold uppercase tracking-[0.5em] text-primary animate-pulse">
              Aidzan Creative Labs
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <StarBackground />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Services />
        <Portfolio />
        <About />
        <Customization />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}


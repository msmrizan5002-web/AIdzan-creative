import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Wallet, Cpu, Sparkles, Rocket } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export const Customization: React.FC = () => {
    const [step, setStep] = useState(0);
    const [selections, setSelections] = useState({
        type: '',
        budget: '',
        priority: '',
    });

    const steps = [
        {
            title: "What are we building?",
            key: 'type',
            options: [
                { id: 'web', label: 'E-Commerce / Website', icon: Rocket },
                { id: 'branding', label: 'Brand Identity', icon: Sparkles },
                { id: 'app', label: 'Mobile Application', icon: Cpu },
            ]
        },
        {
            title: "Investment Range",
            key: 'budget',
            options: [
                { id: 'basic', label: '$2k - $5k', icon: Wallet },
                { id: 'pro', label: '$5k - $15k', icon: Wallet },
                { id: 'enterprise', label: '$15k+', icon: Wallet },
            ]
        }
    ];

    const currentStep = steps[step];

    const handleSelect = (id: string) => {
        setSelections({ ...selections, [currentStep.key]: id });
        if (step < steps.length - 1) {
            setStep(step + 1);
        } else {
            setStep(step + 1); // Finished
        }
    };

    return (
        <section className="py-32 px-6">
            <div className="max-w-4xl mx-auto glass-card !p-12 !rounded-[2.5rem] relative overflow-hidden border border-white/5">
                <div className="absolute top-0 right-0 p-8">
                    <span className="badge">Configurator v1.0</span>
                </div>

                <div className="text-center mb-16 px-4">
                    <h2 className="text-3xl md:text-5xl font-display font-black mb-6 tracking-tight uppercase">
                        The Selection <span className="text-primary italic">Process</span>
                    </h2>
                    <p className="text-white/40 max-w-sm mx-auto font-medium text-xs uppercase tracking-widest leading-relaxed">
                        Configure your project needs and get a specialized proposal from our lead designers.
                    </p>
                </div>

                <div className="min-h-[300px]">
                    <AnimatePresence mode="wait">
                        {step < steps.length ? (
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="flex flex-col items-center"
                            >
                                <h3 className="text-lg font-display font-bold mb-10 opacity-80 uppercase tracking-widest">{currentStep.title}</h3>
                                <div className="grid sm:grid-cols-3 gap-4 w-full">
                                    {currentStep.options.map((opt) => (
                                        <button
                                            key={opt.id}
                                            onClick={() => handleSelect(opt.id)}
                                            className="group flex flex-col items-center gap-4 p-8 rounded-xl glass-card border border-white/5 hover:border-primary/40 hover:bg-primary/5 transition-all shadow-none"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                                                <opt.icon className="w-6 h-6 text-white/40 group-hover:text-white transition-colors" />
                                            </div>
                                            <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 group-hover:text-white">{opt.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-10"
                            >
                                <div className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-8">
                                    <Check className="text-primary w-10 h-10" />
                                </div>
                                <h3 className="text-3xl font-display font-black mb-4 tracking-tighter uppercase">Selection Optimized</h3>
                                <p className="text-xs font-medium text-white/40 mb-10 max-w-xs mx-auto uppercase tracking-widest leading-relaxed">We've parsed your requirements. Our architects are ready to review.</p>
                                <button
                                    onClick={() => setStep(0)}
                                    className="badge hover:bg-primary hover:text-white transition-colors"
                                >
                                    Reset Configurator
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Progress bar */}
                <div className="mt-16 w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(step / steps.length) * 100}%` }}
                        className="h-full bg-primary"
                    />
                </div>
            </div>
        </section>
    );
};

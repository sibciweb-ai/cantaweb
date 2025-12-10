import React from 'react';
import { motion } from 'framer-motion';
import { Radio, Heart, Users } from 'lucide-react';

export default function About() {
    return (
        <section id="about" className="section bg-black relative overflow-hidden py-32">
            {/* Background decoration */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-orange-600/5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-yellow-600/5 rounded-full blur-[120px]"></div>

            <div className="section-container relative z-10 max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-orange-400 text-xs font-bold uppercase tracking-widest mb-6">
                        <Radio size={14} />
                        Nosotros
                    </div>
                    <h2 className="font-display text-5xl md:text-6xl font-bold mb-6">
                        Sobre <span className="text-gradient">Radio Cantaguarico</span>
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
                        Llevando la voz de Guárico a cada rincón de Venezuela y el mundo con pasión y orgullo llanero.
                    </p>
                </motion.div>

                {/* Main Content */}
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Logo Display */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="flex justify-center relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent blur-3xl rounded-full"></div>
                        <div className="relative w-full max-w-md aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl glass">
                            <img
                                src="/logocantaguarico.jpg"
                                alt="Radio Cantaguarico"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </motion.div>

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        <h3 className="font-display text-4xl font-bold">
                            La Voz del <span className="text-gradient">Llano</span>
                        </h3>
                        <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                            <p>
                                Radio Cantaguarico es mucho más que una emisora; es el corazón palpitante de nuestra cultura. Conectamos a los guariquenses con su tierra, sus raíces y sus tradiciones, sin importar dónde se encuentren.
                            </p>
                            <p>
                                Transmitimos las 24 horas del día una programación variada que incluye lo mejor de nuestra música llanera, noticias locales y entretenimiento de calidad.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-6 pt-8">
                            {[
                                { icon: Radio, label: 'En Vivo', value: '24/7' },
                                { icon: Users, label: 'Oyentes', value: '10K+' },
                                { icon: Heart, label: 'Pasión', value: '100%' }
                            ].map((stat, index) => (
                                <div key={index} className="text-center p-6 glass rounded-2xl border border-white/5 hover:border-orange-500/30 transition-colors group">
                                    <stat.icon className="w-8 h-8 text-gray-400 group-hover:text-orange-500 mx-auto mb-3 transition-colors" />
                                    <div className="text-3xl font-display font-bold text-white mb-1">{stat.value}</div>
                                    <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

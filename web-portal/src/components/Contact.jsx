import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Facebook, Instagram, Twitter, Youtube, Radio } from 'lucide-react';

export default function Contact() {
    const contactInfo = [
        {
            icon: <Radio size={24} />,
            title: 'Frecuencia',
            value: 'Transmitiendo Online',
            link: '#hero'
        },
        {
            icon: <MapPin size={24} />,
            title: 'Ubicación',
            value: 'Guárico, Venezuela',
            link: '#'
        }
    ];

    const socialMedia = [
        { icon: <Facebook size={24} />, name: 'Facebook', link: '#', color: 'hover:text-blue-500' },
        { icon: <Instagram size={24} />, name: 'Instagram', link: '#', color: 'hover:text-pink-500' },
        { icon: <Twitter size={24} />, name: 'Twitter', link: '#', color: 'hover:text-sky-500' },
        { icon: <Youtube size={24} />, name: 'YouTube', link: '#', color: 'hover:text-red-500' }
    ];

    return (
        <section id="contact" className="section bg-black relative overflow-hidden py-32">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-[120px]"></div>

            <div className="section-container relative z-10 max-w-7xl mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-white/10 text-orange-400 text-xs font-bold uppercase tracking-widest mb-6">
                        <Mail size={14} />
                        Contacto
                    </div>
                    <h2 className="font-display text-5xl md:text-6xl font-bold mb-6">
                        Conéctate con <span className="text-gradient">Nosotros</span>
                    </h2>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
                        Estamos aquí para escucharte. Síguenos en nuestras redes sociales y sé parte de la comunidad de Radio Cantaguarico.
                    </p>
                </motion.div>

                {/* Contact Information */}
                <div className="grid md:grid-cols-2 gap-8 mb-16 max-w-4xl mx-auto">
                    {contactInfo.map((item, index) => (
                        <motion.a
                            key={index}
                            href={item.link}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-8 rounded-2xl border border-white/5 hover:border-orange-500/30 flex items-center gap-6 group transition-all duration-300 hover:-translate-y-1"
                        >
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>
                            <div>
                                <div className="text-sm text-gray-500 uppercase tracking-wider mb-1">{item.title}</div>
                                <div className="font-display text-xl font-bold text-white group-hover:text-gradient transition-all">
                                    {item.value}
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>

                {/* Social Media */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <h3 className="font-display text-2xl font-bold mb-10 text-white">Síguenos en Redes Sociales</h3>
                    <div className="flex justify-center gap-8 flex-wrap">
                        {socialMedia.map((social, index) => (
                            <motion.a
                                key={index}
                                href={social.link}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ scale: 1.1, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className={`w-20 h-20 rounded-2xl glass border border-white/10 flex items-center justify-center text-gray-400 transition-all duration-300 ${social.color} hover:border-white/20 hover:shadow-lg hover:shadow-orange-500/10`}
                                title={social.name}
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

import React from 'react';
import { Heart, Radio } from 'lucide-react';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const scrollToTop = (e) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="relative bg-black border-t border-white/10 pt-20 pb-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Main Footer Content */}
                <div className="text-center mb-16">
                    {/* Brand */}
                    <a href="#hero" onClick={scrollToTop} className="inline-flex items-center gap-4 mb-8 group">
                        <div className="relative">
                            <div className="absolute inset-0 bg-orange-500 blur-lg opacity-20 group-hover:opacity-40 transition-opacity"></div>
                            <img
                                src="/logocantaguarico.jpg"
                                alt="Radio Cantaguarico"
                                className="relative h-20 w-20 rounded-full object-cover ring-2 ring-white/10 group-hover:ring-orange-500 transition-all"
                            />
                        </div>
                        <div className="text-left">
                            <div className="font-display font-bold text-3xl text-white leading-none">Radio</div>
                            <div className="font-display font-bold text-3xl text-gradient leading-none">Cantaguarico</div>
                        </div>
                    </a>

                    <p className="text-gray-400 mb-8 max-w-2xl mx-auto text-lg leading-relaxed">
                        La voz de Guárico. Transmitiendo lo mejor de nuestra cultura, noticias y
                        entretenimiento las 24 horas del día para todo el mundo.
                    </p>

                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass border border-white/10 text-orange-400">
                        <Radio size={20} className="animate-pulse" />
                        <span className="font-semibold tracking-wide">Transmitiendo 24/7</span>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                        <p className="text-gray-500 text-sm text-center md:text-left">
                            © {currentYear} Radio Cantaguarico. Todos los derechos reservados.
                        </p>
                        <p className="text-gray-500 text-sm flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full">
                            Hecho con <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" /> en Guárico, Venezuela
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

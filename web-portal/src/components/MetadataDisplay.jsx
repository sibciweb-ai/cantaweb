import React, { useState, useEffect } from 'react';
import { Music, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const STATUS_URL = 'https://admin-cantaguarico.sibciguarico.online/status-json.xsl';

export default function MetadataDisplay() {
    const [metadata, setMetadata] = useState({ title: 'Radio Cantaguarico', artist: 'La voz de Guárico' });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchMetadata = async () => {
            try {
                const response = await fetch(STATUS_URL);
                const data = await response.json();
                const source = data.icestats.source;
                const mount = Array.isArray(source)
                    ? source.find(s => s.listenurl.includes('cantaguarico'))
                    : source;

                if (mount && mount.title) {
                    const parts = mount.title.split(' - ');
                    if (parts.length > 1) {
                        setMetadata({ artist: parts[0], title: parts.slice(1).join(' - ') });
                    } else {
                        setMetadata({ artist: 'En Vivo', title: mount.title });
                    }
                }
                setIsLoading(false);
            } catch (e) {
                console.error("Error obteniendo metadatos:", e);
                setIsLoading(false);
            }
        };

        fetchMetadata();
        const interval = setInterval(fetchMetadata, 10000);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            className="relative overflow-hidden flex flex-col items-center justify-center text-center p-8 glass rounded-3xl border border-white/10 max-w-lg w-full shadow-2xl"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
        >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent"></div>

            <div className="relative z-10">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/20 animate-float">
                    <Music size={32} className="text-white" />
                </div>

                <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">
                        <Radio size={12} className="text-red-500 animate-pulse" />
                        Sonando Ahora
                    </div>

                    <h2 className="font-display text-2xl md:text-3xl font-bold text-white leading-tight">
                        {metadata.title}
                    </h2>
                    <p className="text-orange-400 font-medium text-lg tracking-wide">
                        {metadata.artist}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}

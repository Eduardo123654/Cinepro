"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Info, X, Aperture } from "lucide-react";

interface Hotspot {
    id: string;
    x: number;
    y: number;
    title: string;
    desc: string;
    icon?: string;
}

interface InteractiveMapProps {
    image: string;
    hotspots: Hotspot[];
    onHotspotClick?: (hs: Hotspot) => void;
}

export default function InteractiveMap({ image, hotspots, onHotspotClick }: InteractiveMapProps) {
    const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);

    return (
        <div className="relative w-full rounded-3xl overflow-hidden bg-[#0a0a0a] border border-white/10 shadow-2xl">
            {/* Imagem Base */}
            <img
                src={image}
                alt="Mapa Interativo"
                className="w-full h-auto object-cover opacity-80"
            />

            {/* Overlay de Gradiente */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />

            {/* Renderização dos Hotspots */}
            {hotspots.map((hs) => (
                <div
                    key={hs.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
                    style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                    onClick={() => {
                        if (onHotspotClick) {
                            onHotspotClick(hs);
                        } else {
                            setActiveHotspot(hs);
                        }
                    }}
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        whileHover={{ scale: 1.2 }}
                        className="relative flex items-center justify-center"
                    >
                        <div className="absolute w-8 h-8 bg-white rounded-full animate-ping opacity-20" />
                        <div className="w-8 h-8 md:w-10 md:h-10 bg-black/60 backdrop-blur-md border border-white/40 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center transition-colors hover:border-white">
                            <span className="text-white font-black text-sm md:text-lg italic tracking-tighter">{hs.icon || 'M'}</span>
                        </div>
                    </motion.div>
                </div>
            ))}

            {/* Modal/Tooltip Imersivo para o Hotspot Ativo (Fallback) */}
            <AnimatePresence>
                {!onHotspotClick && activeHotspot && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="absolute bottom-6 left-6 right-6 md:left-auto md:w-80 bg-black/80 backdrop-blur-xl border border-white/20 p-6 rounded-2xl shadow-2xl z-20"
                    >
                        <button
                            onClick={() => setActiveHotspot(null)}
                            className="absolute top-4 right-4 p-1 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
                        >
                            <X className="w-4 h-4 text-white" />
                        </button>

                        <div className="space-y-3">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-amber-500/20 rounded-lg">
                                    <Aperture className="w-4 h-4 text-amber-500" />
                                </div>
                                <h3 className="text-lg font-bold text-white uppercase tracking-wider">{activeHotspot.title}</h3>
                            </div>
                            <p className="text-sm text-gray-300 leading-relaxed font-light">
                                {activeHotspot.desc}
                            </p>
                        </div>

                        {/* Decorativo minimalista estilo Matrix/Game */}
                        <div className="mt-6 flex justify-between items-center opacity-40">
                            <div className="h-px flex-1 bg-gradient-to-r from-amber-500/50 to-transparent" />
                            <span className="text-[8px] font-mono text-white px-3 tracking-widest uppercase">Target Locked</span>
                            <div className="h-px flex-1 bg-gradient-to-l from-amber-500/50 to-transparent" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}


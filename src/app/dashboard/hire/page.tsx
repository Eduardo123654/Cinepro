"use client";

import { useState } from "react";
import { MapPin, Scissors, Search, Star, MessageCircle, PlayCircle, Map, User, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type Tab = "videomakers" | "editors";

// Mock Data
const videomakers = [
    { id: 1, name: "Lucas 'Take'", location: "Goiânia, GO", distance: "2km de você", rate: "R$ 800/diária", gear: "FX3 + Lentes G-Master", avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=200", cover: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800", rating: 4.9 },
    { id: 2, name: "Mariana Silva", location: "Aparecida de Goiânia, GO", distance: "12km de você", rate: "R$ 600/diária", gear: "A7IV + Drone Mavic", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200", cover: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800", rating: 4.8 },
];

const editors = [
    { id: 1, name: "Pedro 'Corte'", rating: 5.0, rate: "R$ 45/hora", stack: ["Premiere", "After Effects"], desc: "Especialista em videoclipes e DVDs.", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200", reel: "https://images.unsplash.com/photo-1505682614136-0a13e9b11029?auto=format&fit=crop&q=80&w=600" },
    { id: 2, name: "Ana Colorista", rating: 4.9, rate: "R$ 60/hora", stack: ["DaVinci Resolve"], desc: "Color grading cinematográfico para filmes crentes e sertanejos.", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200", reel: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=600" },
    { id: 3, name: "Beto Motion", rating: 4.8, rate: "R$ 50/hora", stack: ["After Effects", "Cinema 4D"], desc: "Lettering e animações 3D pesadas pro seu clipe explodir.", avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200", reel: "https://images.unsplash.com/photo-1535016120720-40c746a51d8b?auto=format&fit=crop&q=80&w=600" },
];

export default function HireProsPage() {
    const [activeTab, setActiveTab] = useState<Tab>("videomakers");
    const [activeVmIndex, setActiveVmIndex] = useState(0);

    const nextVm = () => setActiveVmIndex((prev) => (prev + 1) % videomakers.length);
    const prevVm = () => setActiveVmIndex((prev) => (prev - 1 + videomakers.length) % videomakers.length);

    return (
        <div className="h-[calc(100vh-6rem)] md:h-[calc(100vh-4rem)] flex flex-col pt-4">
            {/* Header & Tabs */}
            <div className="shrink-0 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight">Contrate Profissionais</h1>
                    <p className="text-muted-foreground mt-1 text-sm">Encontre videomakers locais ou freelances remotos.</p>
                </div>

                <div className="bg-muted/50 p-1.5 rounded-xl inline-flex border border-border/50">
                    <button
                        onClick={() => setActiveTab("videomakers")}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === "videomakers" ? 'bg-background shadow-md text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'}`}
                    >
                        <MapPin className="w-4 h-4 text-purple-500" />
                        Videomakers <span className="hidden md:inline">(Local)</span>
                    </button>
                    <button
                        onClick={() => setActiveTab("editors")}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === "editors" ? 'bg-background shadow-md text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'}`}
                    >
                        <Scissors className="w-4 h-4 text-emerald-500" />
                        Editores <span className="hidden md:inline">(Remoto)</span>
                    </button>
                </div>
            </div>

            {/* Conteúdo Aba */}
            <div className="flex-1 relative border border-border/50 bg-card/20 rounded-3xl overflow-hidden shadow-xl">
                <AnimatePresence mode="wait">
                    {/* ABA VIDEOMAKERS (MAPA + TINDER) */}
                    {activeTab === "videomakers" && (
                        <motion.div key="videomakers" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 w-full h-full bg-[#0a0a0a]">
                            {/* Mock Map Background */}
                            <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')] bg-cover bg-center" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

                            {/* Top Search Overlay */}
                            <div className="absolute top-6 left-6 right-6 md:left-auto md:right-6 z-20 md:w-80">
                                <div className="bg-background/80 backdrop-blur-xl border border-border/50 rounded-2xl p-2 flex items-center shadow-2xl">
                                    <Search className="w-5 h-5 ml-2 text-muted-foreground" />
                                    <input type="text" placeholder="Buscar localidade..." className="bg-transparent border-none outline-none px-3 py-1.5 w-full text-sm font-medium" />
                                </div>
                            </div>

                            {/* Center Map Pins (Decoração) */}
                            <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-purple-500/20 rounded-full animate-ping" />
                            <div className="absolute top-1/2 left-1/3 flex items-center justify-center translate-x-3 translate-y-3">
                                <div className="bg-purple-500 text-white w-6 h-6 rounded-full flex items-center justify-center shadow-lg ring-4 ring-black/50">
                                    <MapPin className="w-3 h-3" />
                                </div>
                            </div>

                            <div className="absolute top-1/3 left-2/3 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                                <div className="bg-white/20 w-3 h-3 rounded-full" />
                            </div>

                            {/* Tinder-style Cards Container */}
                            <div className="absolute bottom-6 left-0 right-0 flex justify-center px-4 z-20 pointer-events-none">
                                <div className="w-full max-w-sm pointer-events-auto">
                                    <AnimatePresence mode="wait">
                                        <motion.div
                                            key={activeVmIndex}
                                            initial={{ y: 50, opacity: 0, scale: 0.95 }}
                                            animate={{ y: 0, opacity: 1, scale: 1 }}
                                            exit={{ y: -50, opacity: 0, scale: 0.9 }}
                                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                                            className="bg-card/80 backdrop-blur-2xl border border-border/50 rounded-3xl overflow-hidden shadow-2xl group"
                                        >
                                            <div className="relative h-48 w-full bg-muted">
                                                <Image src={videomakers[activeVmIndex].cover} alt="Cover" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1">
                                                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" /> {videomakers[activeVmIndex].rating}
                                                </div>
                                            </div>

                                            <div className="p-6 relative">
                                                <div className="absolute -top-10 left-6">
                                                    <div className="w-16 h-16 rounded-full border-4 border-card overflow-hidden shadow-xl bg-muted relative">
                                                        <Image src={videomakers[activeVmIndex].avatar} alt="Avatar" fill className="object-cover" />
                                                    </div>
                                                </div>

                                                <div className="flex justify-between items-start mt-6 mb-4">
                                                    <div>
                                                        <h3 className="text-xl font-bold flex items-center gap-2">{videomakers[activeVmIndex].name} <CheckCircle2 className="w-4 h-4 text-emerald-500" /></h3>
                                                        <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                                            <MapPin className="w-3 h-3" /> {videomakers[activeVmIndex].location} • {videomakers[activeVmIndex].distance}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex flex-col gap-2 mb-6">
                                                    <div className="bg-muted/30 px-3 py-2 rounded-lg text-sm border border-border/30">
                                                        <span className="text-muted-foreground text-xs uppercase font-bold block mb-0.5">Equipamento Base</span>
                                                        <span className="text-white font-medium">{videomakers[activeVmIndex].gear}</span>
                                                    </div>
                                                    <div className="bg-muted/30 px-3 py-2 rounded-lg text-sm border border-border/30 text-emerald-400 font-bold">
                                                        <span className="text-muted-foreground text-xs uppercase font-bold block mb-0.5 text-muted-foreground">Diária</span>
                                                        {videomakers[activeVmIndex].rate}
                                                    </div>
                                                </div>

                                                <div className="flex gap-2">
                                                    <button onClick={prevVm} className="flex-1 py-3 bg-muted/50 hover:bg-muted text-muted-foreground rounded-xl transition-colors font-bold text-sm">Passar</button>
                                                    <button className="flex-1 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl transition-colors font-bold text-sm flex items-center justify-center gap-2">
                                                        <MessageCircle className="w-4 h-4" /> Message
                                                    </button>
                                                </div>

                                                <div className="absolute top-1/2 -right-8 w-16 h-16 cursor-pointer" onClick={nextVm} />
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* ABA EDITORES (REDE/LISTA) */}
                    {activeTab === "editors" && (
                        <motion.div key="editors" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 w-full h-full bg-background overflow-y-auto p-4 md:p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {editors.map((editor) => (
                                    <div key={editor.id} className="bg-card/40 border border-border/50 rounded-3xl overflow-hidden hover:border-border/80 transition-colors group flex flex-col h-full">
                                        <div className="relative h-48 w-full bg-muted cursor-pointer overflow-hidden">
                                            <Image src={editor.reel} alt="Reel Poster" fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <PlayCircle className="w-12 h-12 text-white/80 group-hover:text-white transition-colors group-hover:scale-110 duration-300" />
                                            </div>
                                            <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-bold text-white uppercase tracking-wider">
                                                Ver Reel
                                            </div>
                                        </div>

                                        <div className="p-6 flex flex-col flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full overflow-hidden bg-muted relative shrink-0">
                                                        <Image src={editor.avatar} alt="Avatar" fill className="object-cover" />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-bold text-lg leading-tight">{editor.name}</h3>
                                                        <p className="text-xs text-muted-foreground font-medium">{editor.rate}</p>
                                                    </div>
                                                </div>
                                                <div className="bg-amber-500/10 text-amber-500 px-2 py-1 rounded-md text-xs font-bold flex items-center gap-1 shrink-0">
                                                    <Star className="w-3 h-3 fill-amber-500" /> {editor.rating}
                                                </div>
                                            </div>

                                            <p className="text-sm text-muted-foreground my-4 flex-1">{editor.desc}</p>

                                            <div className="flex flex-wrap gap-1.5 mb-6">
                                                {editor.stack.map(tech => (
                                                    <span key={tech} className="bg-muted/50 border border-border/50 text-foreground/80 px-2 py-1 rounded-md text-[10px] font-mono uppercase">
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>

                                            <button className="w-full py-2.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-500 hover:text-black rounded-xl transition-all font-bold text-sm text-center">
                                                Chamar no Chat
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

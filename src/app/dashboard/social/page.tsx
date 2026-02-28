"use client";

import { CalendarDays, Sparkles, Hash, Video, Instagram, Youtube, Linkedin, Plus, Image as ImageIcon, Layout, CheckCircle2, X, Download, Share, Loader2 } from "lucide-react";
import { InteractiveAIGenerator } from "@/components/dashboard/InteractiveAIGenerator";
import { DynamicPostRenderer } from "@/components/dashboard/DynamicPostRenderer";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SocialAIPage() {
    const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
    const [customText, setCustomText] = useState("");
    const [theme, setTheme] = useState<'neon' | 'rose' | 'blue'>('neon');
    const [isGenerating, setIsGenerating] = useState(false);

    // Artes Geradas
    const [generatedArtworks, setGeneratedArtworks] = useState<any[]>([
        { id: 1, format: 'Carrossel (Insta)', title: 'Simplifique seu Fluxo de Edição', theme: 'neon' }
    ]);

    // Calendário
    const [scheduledPosts, setScheduledPosts] = useState<any[]>([
        { id: 1, date: "Hoje, 18:00", format: "Carrossel", title: "Simplifique seu Fluxo de Edição", platform: "Instagram" }
    ]);

    // Modal de Visualização da Arte
    const [viewingArtwork, setViewingArtwork] = useState<any | null>(null);

    const handleGenerate = () => {
        if (!selectedFormat) return;
        setIsGenerating(true);

        setTimeout(() => {
            const finalTitle = customText.trim() ? customText : (selectedFormat === 'Carrossel (Insta)' ? 'Carrossel: Direção de Arte' : selectedFormat === 'Capa de Reels' ? 'Capa: Bastidores de Clipe' : 'Post Único: Color Grading Dark');

            const newArtwork = {
                id: Date.now(),
                format: selectedFormat,
                title: finalTitle,
                theme: theme,
                seed: Math.floor(Math.random() * 1000)
            };
            setGeneratedArtworks([newArtwork, ...generatedArtworks]);

            // Agendamento automático para demonstração
            setScheduledPosts([
                ...scheduledPosts,
                { id: Date.now() + 1, date: "Amanhã, 12:00", format: selectedFormat, title: newArtwork.title, platform: "Instagram" }
            ]);

            setIsGenerating(false);
            setCustomText("");
            setSelectedFormat(null);
        }, 3000);
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8 mt-4 animate-in fade-in duration-700 relative pb-20">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">Motor de Mídias Sociais com IA</h1>
                    <p className="text-muted-foreground mt-1">Gerencie seu conteúdo multicanal com calendários, roteiros e geração automática de artes Premium.</p>
                </div>

                <button className="flex items-center gap-2 px-5 py-2.5 bg-foreground text-background font-medium rounded-full hover:bg-foreground/90 transition-all shadow-[0_0_20px_-5px_rgba(255,255,255,0.4)]">
                    <Sparkles className="w-4 h-4" />
                    Ativar Automatar 100%
                </button>
            </header>

            {/* Grid de Contas */}
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                <SocialAccountCard name="Instagram" icon={<Instagram className="w-5 h-5" />} username="@cinesaas" connected={true} />
                <SocialAccountCard name="TikTok" icon={<Video className="w-5 h-5" />} username="@cinesaas.pro" connected={true} />
                <SocialAccountCard name="YouTube" icon={<Youtube className="w-5 h-5" />} username="Reset.System" connected={true} />
                <SocialAccountCard name="LinkedIn" icon={<Linkedin className="w-5 h-5" />} username="Conectar" connected={false} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                <div className="lg:col-span-2 space-y-6">
                    {/* Gerador de Posts Visual */}
                    <h2 className="text-xl font-heading font-semibold flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-rose-500" />
                        Gerador Nativo Engine CSS
                    </h2>

                    <div className="bg-card/40 border border-border/50 rounded-3xl p-6 backdrop-blur-sm">

                        {/* Input customizado do usuário */}
                        <div className="mb-8 space-y-5 bg-background border border-border/40 p-5 rounded-2xl shadow-inner">
                            <div>
                                <label className="text-sm font-semibold mb-2 block text-foreground">Tema / Texto Principal da Arte</label>
                                <input
                                    type="text"
                                    placeholder="Ex: Track Your Expenses ou Simplifique sua Edição"
                                    value={customText}
                                    onChange={(e) => setCustomText(e.target.value)}
                                    className="w-full bg-muted/50 border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-semibold mb-2 block text-foreground">Estilo Visual</label>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setTheme('neon')}
                                        className={`w-10 h-10 rounded-full bg-[#ccff00] transition-all ring-offset-2 ring-offset-background ${theme === 'neon' ? 'ring-2 ring-[#ccff00] scale-110' : 'opacity-50 hover:opacity-100'}`}
                                    />
                                    <button
                                        onClick={() => setTheme('rose')}
                                        className={`w-10 h-10 rounded-full bg-rose-500 transition-all ring-offset-2 ring-offset-background ${theme === 'rose' ? 'ring-2 ring-rose-500 scale-110' : 'opacity-50 hover:opacity-100'}`}
                                    />
                                    <button
                                        onClick={() => setTheme('blue')}
                                        className={`w-10 h-10 rounded-full bg-blue-500 transition-all ring-offset-2 ring-offset-background ${theme === 'blue' ? 'ring-2 ring-blue-500 scale-110' : 'opacity-50 hover:opacity-100'}`}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                            <FormatSelector
                                title="Carrossel (Insta)"
                                desc="Gráfico CSS"
                                icon={<Layout className="w-6 h-6 mb-2" />}
                                color="rose"
                                selected={selectedFormat === 'Carrossel (Insta)'}
                                onClick={() => setSelectedFormat('Carrossel (Insta)')}
                            />
                            <FormatSelector
                                title="Capa de Reels"
                                desc="Neon Overlay"
                                icon={<Video className="w-6 h-6 mb-2" />}
                                color="blue"
                                selected={selectedFormat === 'Capa de Reels'}
                                onClick={() => setSelectedFormat('Capa de Reels')}
                            />
                            <FormatSelector
                                title="Post Único"
                                desc="Flex Header"
                                icon={<ImageIcon className="w-6 h-6 mb-2" />}
                                color="amber"
                                selected={selectedFormat === 'Post Único'}
                                onClick={() => setSelectedFormat('Post Único')}
                            />
                        </div>

                        <button
                            disabled={!selectedFormat || isGenerating}
                            onClick={handleGenerate}
                            className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border transition-all ${!selectedFormat ? 'bg-muted/50 border-transparent text-muted-foreground cursor-not-allowed' : 'bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-purple-500/20 border-border/50 hover:opacity-80 text-foreground'}`}
                        >
                            {isGenerating ? (
                                <Loader2 className="w-4 h-4 text-emerald-400 animate-spin" />
                            ) : (
                                <Sparkles className="w-4 h-4 text-emerald-400" />
                            )}
                            <span className="font-medium">
                                {isGenerating ? 'Compilando Layout e CSS...' : 'Gerar Arte com Nano Banana'}
                            </span>
                        </button>
                    </div>

                    {/* Artes Geradas Recentes */}
                    {generatedArtworks.length > 0 && (
                        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <h3 className="text-sm font-semibold text-muted-foreground px-2">Artes Renderizadas Prontas</h3>
                            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x items-center">
                                <AnimatePresence>
                                    {generatedArtworks.map((art) => (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            key={art.id}
                                            onClick={() => setViewingArtwork(art)}
                                            className="flex-shrink-0 w-48 aspect-[4/5] rounded-2xl border border-border/50 bg-[#141414] overflow-hidden cursor-pointer group relative snap-start"
                                        >
                                            {/* Scale Hack para caber no thumbnail */}
                                            <div className="w-[1080px] h-[1350px] origin-top-left transform scale-[0.1777] group-hover:scale-[0.185] transition-transform duration-500 pointer-events-none">
                                                <DynamicPostRenderer title={art.title} format={art.format} theme={art.theme} seed={art.seed} className="w-full h-full" />
                                            </div>

                                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/5 to-transparent p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                                                <div className="text-xs font-bold text-white mb-1 bg-black/50 w-fit px-2 py-1 rounded backdrop-blur-md">{art.format}</div>
                                            </div>
                                            <div className="absolute inset-x-0 top-0 p-3 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                                <div className="bg-black/50 backdrop-blur-md rounded-full p-1.5 border border-white/10">
                                                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </div>
                    )}

                    {/* Calendário de Postagens */}
                    <h2 className="text-xl font-heading font-semibold flex items-center gap-2 mt-12">
                        <CalendarDays className="w-5 h-5 text-blue-500" />
                        Calendário de Postagens
                    </h2>
                    <div className="bg-card/40 border border-border/50 rounded-3xl p-6 backdrop-blur-sm">
                        {scheduledPosts.length === 0 ? (
                            <div className="min-h-[200px] flex flex-col items-center justify-center text-center">
                                <Sparkles className="w-12 h-12 text-muted-foreground/30 mb-4" />
                                <p className="text-lg font-medium">Nenhum post agendado</p>
                                <p className="text-muted-foreground text-sm max-w-sm mt-2 mb-6">Sua inteligência artificial ainda não gerou ideias para essa semana.</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <AnimatePresence>
                                    {scheduledPosts.map((post) => (
                                        <motion.div
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            key={post.id}
                                            className="flex items-center gap-4 bg-background border border-border/50 p-4 rounded-2xl hover:border-border transition-colors group"
                                        >
                                            <div className="w-12 h-12 rounded-xl bg-muted flex flex-col items-center justify-center flex-shrink-0">
                                                <span className="text-[10px] font-bold text-muted-foreground uppercase">{post.date.split(',')[0]}</span>
                                                <span className="text-xs font-semibold">{post.date.split(',')[1]}</span>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${post.platform === 'Instagram' ? 'bg-rose-500/10 text-rose-500' : 'bg-blue-500/10 text-blue-500'}`}>
                                                        {post.platform}
                                                    </span>
                                                    <span className="text-[10px] text-muted-foreground border border-border/50 px-2 py-0.5 rounded-full">{post.format}</span>
                                                </div>
                                                <h4 className="font-semibold text-sm line-clamp-1">{post.title}</h4>
                                            </div>
                                            <button className="w-8 h-8 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors opacity-0 group-hover:opacity-100">
                                                <CheckCircle2 className="w-4 h-4" />
                                            </button>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>

                                <button className="w-full py-4 border-2 border-dashed border-border/50 rounded-2xl flex items-center justify-center gap-2 text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all mt-4">
                                    <Plus className="w-4 h-4" />
                                    <span className="text-sm font-medium">Agendar Novo Post Manualmente</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Gerador de Roteiros Interativo */}
                    <h2 className="text-xl font-heading font-semibold flex items-center gap-2">
                        <Hash className="w-5 h-5 text-emerald-500" />
                        Ideias & Roteiros IA
                    </h2>
                    <div className="bg-card/30 border border-border/40 rounded-3xl overflow-hidden flex flex-col h-[600px] shadow-2xl">
                        <InteractiveAIGenerator />
                    </div>
                </div>
            </div>

            {/* Modal de Arte Lightbox para ver a obra em HD */}
            <AnimatePresence>
                {viewingArtwork && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setViewingArtwork(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-[#111] border border-white/10 w-full max-w-5xl rounded-3xl shadow-2xl flex flex-col md:flex-row relative overflow-hidden h-[90vh] md:h-auto"
                        >
                            <button onClick={() => setViewingArtwork(null)} className="absolute top-4 right-4 z-[200] w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center backdrop-blur-md hover:bg-black border border-white/10 transition-colors">
                                <X className="w-5 h-5" />
                            </button>

                            <div className="w-full md:w-[55%] bg-black relative flex items-center justify-center overflow-hidden border-r border-white/5 py-8 md:py-16 shrink-0 aspect-[4/5] md:aspect-auto">
                                <div className="w-[1080px] h-[1350px] transform origin-center scale-[0.35] md:scale-[0.45] pointer-events-none shadow-[0_0_100px_rgba(0,0,0,0.8)]">
                                    <DynamicPostRenderer title={viewingArtwork.title} format={viewingArtwork.format} theme={viewingArtwork.theme} seed={viewingArtwork.seed} className="w-full h-full" />
                                </div>
                            </div>

                            <div className="w-full md:w-[45%] p-8 flex flex-col overflow-y-auto">
                                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20 rounded-full mb-6 w-fit">
                                    <Sparkles className="w-3 h-3" /> Gerado por Nano Banana
                                </div>

                                <h3 className="text-3xl font-bold font-heading mb-2 text-white">{viewingArtwork.title}</h3>
                                <p className="text-white/60 text-sm mb-8">Esta arte foi inteiramente desenhada utilizando nosso motor CSS <span className="text-white font-semibold">{viewingArtwork.format}</span>. Resolução original de rendering 1080x1350.</p>

                                <div className="space-y-4 mb-4">
                                    <div className="bg-white/5 p-5 rounded-2xl border border-white/10">
                                        <div className="text-xs text-white/50 font-bold uppercase mb-3">Copywriter IA: Sugestão de Legenda</div>
                                        <p className="text-sm font-light leading-relaxed text-white/80">"A melhor arte é aquela que preenche os olhos. 🎬 Qual a sua opinião sobre o nosso novo layout dinâmico que gera artes infinitas para redes sociais?"</p>
                                    </div>
                                    <div className="flex gap-2 flex-wrap pb-4">
                                        <span className="text-xs font-medium bg-[#ccff00]/10 text-[#ccff00] px-3 py-1.5 rounded-lg border border-[#ccff00]/20">#audiovisual</span>
                                        <span className="text-xs font-medium bg-[#ccff00]/10 text-[#ccff00] px-3 py-1.5 rounded-lg border border-[#ccff00]/20">#filmmaker</span>
                                        <span className="text-xs font-medium bg-[#ccff00]/10 text-[#ccff00] px-3 py-1.5 rounded-lg border border-[#ccff00]/20">#uiux</span>
                                    </div>
                                </div>

                                <div className="mt-auto flex gap-3">
                                    <button className="flex-1 bg-white text-black py-4 rounded-xl font-black text-sm uppercase tracking-wide flex items-center justify-center gap-2 hover:bg-white/90 transition-colors shadow-lg shadow-white/10">
                                        <Download className="w-5 h-5" /> Exportar JPEG
                                    </button>
                                    <button className="w-14 h-14 shrink-0 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/60 hover:text-white transition-colors group">
                                        <Share className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function FormatSelector({ title, desc, icon, color, selected, onClick }: { title: string, desc: string, icon: React.ReactNode, color: 'rose' | 'blue' | 'amber', selected: boolean, onClick: () => void }) {

    const colorClasses = {
        rose: selected ? 'bg-rose-500/20 border-rose-500 text-rose-500' : 'bg-rose-500/5 border-rose-500/20 hover:bg-rose-500/10 text-rose-500/70',
        blue: selected ? 'bg-blue-500/20 border-blue-500 text-blue-500' : 'bg-blue-500/5 border-blue-500/20 hover:bg-blue-500/10 text-blue-500/70',
        amber: selected ? 'bg-amber-500/20 border-amber-500 text-amber-500' : 'bg-amber-500/5 border-amber-500/20 hover:bg-amber-500/10 text-amber-500/70',
    };

    return (
        <div
            onClick={onClick}
            className={`border rounded-2xl p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 ${colorClasses[color]} ${selected ? 'shadow-lg scale-105 shadow-[0_0_20px_-5px_currentColor]' : ''}`}
        >
            {icon}
            <span className={`font-semibold text-sm ${selected ? 'text-foreground' : 'text-foreground/80'}`}>{title}</span>
            <span className="text-xs mt-1 opacity-80">{desc}</span>
        </div>
    );
}

function SocialAccountCard({ name, icon, username, connected }: { name: string, icon: React.ReactNode, username: string, connected: boolean }) {
    if (!connected) {
        return (
            <button className="flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-2xl border border-dashed border-border/60 hover:border-border hover:bg-muted/30 transition-colors text-muted-foreground group">
                <div className="p-2 rounded-full bg-muted group-hover:bg-background transition-colors">
                    {icon}
                </div>
                <span className="text-sm font-medium">Conectar {name}</span>
            </button>
        )
    }

    return (
        <div className="flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-2xl border border-border/40 bg-card/60 backdrop-blur-sm shadow-sm hover:border-border/80 cursor-default transition-colors">
            <div className={`p-2 rounded-full border border-border/40 shadow-sm text-white flex items-center justify-center ${name === 'Instagram' ? 'bg-gradient-to-tr from-yellow-500 via-rose-500 to-purple-500 border-transparent' : name === 'TikTok' ? 'bg-black border-white/20' : name === 'YouTube' ? 'bg-red-500 border-transparent' : 'bg-background'}`}>
                {icon}
            </div>
            <div>
                <p className="text-xs text-muted-foreground font-medium">{name}</p>
                <p className="text-sm font-semibold">{username}</p>
            </div>
        </div>
    )
}

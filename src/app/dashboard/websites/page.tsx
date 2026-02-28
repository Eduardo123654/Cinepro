"use client";

import { Paintbrush, LayoutTemplate, Settings, ExternalLink, Plus, MessageSquarePlus, Upload, Image as ImageIcon, Video, Save, Trash2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function WebsitesDashboardPage() {
    const [isSaving, setIsSaving] = useState(false);

    const [mounted, setMounted] = useState(false);

    // Estados do Site com Valores Padrão
    const defaultConfig = {
        heroTitle: "O Seu Fluxo de Trabalho Cinematográfico.",
        heroSubtitle: "Do pitch à entrega final. Nós construímos o impossível.",
        heroBackground: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2000",
        aboutText: "Com mais de 10 anos de experiência, nos especializamos em arrancar emoções profundas através das lentes."
    };

    const defaultProjects = [
        { id: 1, title: "Comercial Nike", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070", videoUrl: "https://youtube.com/watch?v=123" }
    ];

    const [siteConfig, setSiteConfig] = useState(defaultConfig);
    const [projects, setProjects] = useState(defaultProjects);

    // Referências para os inputs de Arquivo Ocultos
    const heroImageInputRef = useRef<HTMLInputElement>(null);
    const projectImageInputRef = useRef<HTMLInputElement>(null);
    const [activeProjectUploadId, setActiveProjectUploadId] = useState<number | null>(null);

    // Carregar do Local Storage na montagem inicial
    useEffect(() => {
        const savedConfig = localStorage.getItem('cinesaas_portfolio_config');
        const savedProjects = localStorage.getItem('cinesaas_portfolio_projects');

        if (savedConfig) setSiteConfig(JSON.parse(savedConfig));
        if (savedProjects) setProjects(JSON.parse(savedProjects));

        setMounted(true);
    }, []);

    const handleSave = () => {
        setIsSaving(true);
        try {
            // Persistir no LocalStorage simulando salvamento em DB
            localStorage.setItem('cinesaas_portfolio_config', JSON.stringify(siteConfig));
            localStorage.setItem('cinesaas_portfolio_projects', JSON.stringify(projects));
        } catch (error) {
            console.error("Storage Error", error);
            alert("Sua foto ou vídeo enviada excedeu 5MB (Limite da Mémória do Navegador). No ambiente final as mídias irão para a Nuvem de forma ilimitada, mas agora, por favor tente enviar uma foto um pouquinho menor ou usar um Link direto!");
        } finally {
            setTimeout(() => setIsSaving(false), 1000);
        }
    };

    const addProject = () => {
        setProjects([...projects, { id: Date.now(), title: "Novo Projeto", img: "", videoUrl: "" }]);
    };

    const removeProject = (id: number) => {
        setProjects(projects.filter(p => p.id !== id));
    };

    // Função universal para ler o arquivo do PC do usuário e transformar em Texto (DataURL Base64)
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64Url: string) => void) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // O FileReader nativo do navegador lê a imagem (sem precisar de provedor backend agora)
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64String = reader.result as string;
            callback(base64String);
        };
        reader.readAsDataURL(file);
    };

    if (!mounted) return null;

    return (
        <div className="max-w-6xl mx-auto space-y-8 mt-4 animate-in fade-in duration-700 pb-20">
            <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-heading font-bold tracking-tight">Construtor de Sites</h1>
                    <p className="text-muted-foreground mt-1 text-sm md:text-base">Edite o site principal da sua produtora, textos e trabalhos em tempo real.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-6 py-2 bg-rose-600 text-white font-medium rounded-lg hover:bg-rose-700 transition-all shadow-[0_0_20px_-5px_rgba(225,29,72,0.5)]"
                    >
                        {isSaving ? <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> : <Save className="w-4 h-4" />}
                        {isSaving ? "Salvando..." : "Salvar Alterações"}
                    </button>
                    <Link href="/portfolio" className="flex items-center gap-2 px-4 py-2 bg-foreground text-background font-medium rounded-lg hover:bg-foreground/90 transition-colors text-sm">
                        <ExternalLink className="w-4 h-4" />
                        Ver Site
                    </Link>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Painel Principal de Customização */}
                <div className="lg:col-span-2 space-y-6">
                    <section className="bg-card/40 border border-border/50 rounded-3xl p-6 md:p-8 backdrop-blur-sm shadow-xl">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-background border border-border/50 rounded-xl">
                                <Paintbrush className="w-5 h-5 text-accent" />
                            </div>
                            <h2 className="text-xl font-heading font-semibold">Conteúdo da Página</h2>
                        </div>

                        <div className="space-y-6">
                            {/* Hero Settings */}
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium mb-1.5 block">Título Principal (Banner)</label>
                                    <input
                                        type="text"
                                        value={siteConfig.heroTitle}
                                        onChange={e => setSiteConfig({ ...siteConfig, heroTitle: e.target.value })}
                                        className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium mb-1.5 block">Subtítulo</label>
                                    <textarea
                                        rows={2}
                                        value={siteConfig.heroSubtitle}
                                        onChange={e => setSiteConfig({ ...siteConfig, heroSubtitle: e.target.value })}
                                        className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors resize-none"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium mb-1.5 block">Imagem ou Vídeo de Fundo (Upload ou Link)</label>
                                    <div className="flex max-sm:flex-col gap-3">
                                        <div className="flex-1 relative">
                                            <input
                                                type="text"
                                                value={siteConfig.heroBackground}
                                                onChange={e => setSiteConfig({ ...siteConfig, heroBackground: e.target.value })}
                                                className="w-full bg-background border border-border/50 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors"
                                                placeholder="Link da imagem..."
                                            />
                                            <ImageIcon className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                                        </div>
                                        {/* Input Nativo Invisível */}
                                        <input
                                            type="file"
                                            accept="image/*,video/mp4"
                                            className="hidden"
                                            ref={heroImageInputRef}
                                            onChange={(e) => handleFileUpload(e, (url) => setSiteConfig({ ...siteConfig, heroBackground: url }))}
                                        />
                                        <button
                                            onClick={() => heroImageInputRef.current?.click()}
                                            className="flex items-center justify-center gap-2 px-6 py-3 bg-muted hover:bg-muted/80 border border-border/50 rounded-xl text-sm font-medium transition-colors"
                                        >
                                            <Upload className="w-4 h-4" /> Enviar Arquivo
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <hr className="border-border/40" />

                            {/* About Settings */}
                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium mb-1.5 block">Texto "Sobre a Produtora"</label>
                                    <textarea
                                        rows={4}
                                        value={siteConfig.aboutText}
                                        onChange={e => setSiteConfig({ ...siteConfig, aboutText: e.target.value })}
                                        className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-rose-500 transition-colors resize-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-8 border-t border-border/40">
                            <div className="flex items-center justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-heading font-semibold flex items-center gap-2">
                                        <MessageSquarePlus className="w-5 h-5 text-blue-400" />
                                        Motor de Chatbot e Orçamentos IA
                                    </h3>
                                    <p className="text-sm text-muted-foreground mt-1">Converse com leads no portfólio usando geração de roteiros nativa.</p>
                                </div>
                                <div className="px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-sm font-semibold shadow-[0_0_15px_-4px_rgba(59,130,246,0.3)] flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                                    Ativo
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Sidebar: Páginas de Portfólio */}
                <div className="space-y-6">
                    <section className="bg-card/40 border border-border/50 rounded-3xl p-6 backdrop-blur-sm shadow-xl flex flex-col">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-background border border-border/50 rounded-xl">
                                    <LayoutTemplate className="w-4 h-4 text-foreground" />
                                </div>
                                <h2 className="text-lg font-heading font-semibold">Projetos no Site</h2>
                            </div>
                            <button onClick={addProject} className="p-1.5 bg-accent/10 text-accent rounded-md hover:bg-accent/20 transition-colors" title="Adicionar Novo">
                                <Plus className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="flex-1 flex flex-col gap-4 overflow-y-auto max-h-[600px] pr-2 scrollbar-hide">
                            <AnimatePresence>
                                {projects.map((p, index) => (
                                    <motion.div
                                        key={p.id}
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                                        className="bg-background border border-border/60 rounded-xl p-4 space-y-3 relative group"
                                    >
                                        <button
                                            onClick={() => removeProject(p.id)}
                                            className="absolute top-3 right-3 p-1.5 text-muted-foreground hover:bg-rose-500/20 hover:text-rose-500 rounded-md transition-colors opacity-0 group-hover:opacity-100"
                                            title="Remover Projeto"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <div>
                                            <input
                                                type="text"
                                                value={p.title}
                                                onChange={(e) => {
                                                    const newP = [...projects];
                                                    newP[index].title = e.target.value;
                                                    setProjects(newP);
                                                }}
                                                placeholder="Nome do Projeto..."
                                                className="w-full bg-transparent border-b border-border/50 px-1 py-1 text-sm font-semibold focus:outline-none focus:border-rose-500"
                                            />
                                        </div>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                value={p.videoUrl}
                                                onChange={(e) => {
                                                    const newP = [...projects];
                                                    newP[index].videoUrl = e.target.value;
                                                    setProjects(newP);
                                                }}
                                                placeholder="Link do Youtube/Vimeo"
                                                className="w-full bg-muted/30 border border-border/50 rounded-lg pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-rose-500"
                                            />
                                            <Video className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-2.5" />
                                        </div>
                                        <div className="flex max-sm:flex-col gap-2">
                                            <div className="flex-1 relative">
                                                <input
                                                    type="text"
                                                    value={p.img}
                                                    onChange={(e) => {
                                                        const newP = [...projects];
                                                        newP[index].img = e.target.value;
                                                        setProjects(newP);
                                                    }}
                                                    placeholder="URL da Capa"
                                                    className="w-full bg-muted/30 border border-border/50 rounded-lg pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-rose-500 cursor-text"
                                                />
                                                <ImageIcon className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-2.5" />
                                            </div>
                                            {/* Input Nativo Invisível para Capas */}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                ref={projectImageInputRef}
                                                onChange={(e) => handleFileUpload(e, (url) => {
                                                    if (activeProjectUploadId !== null) {
                                                        const pIndex = projects.findIndex(p => p.id === activeProjectUploadId);
                                                        if (pIndex >= 0) {
                                                            const newP = [...projects];
                                                            newP[pIndex].img = url;
                                                            setProjects(newP);
                                                        }
                                                    }
                                                })}
                                            />
                                            <button
                                                onClick={() => {
                                                    setActiveProjectUploadId(p.id);
                                                    projectImageInputRef.current?.click();
                                                }}
                                                title="Recomendado imagens quadradas ou 16:9"
                                                className="px-3 py-2 bg-muted hover:bg-muted/80 border border-border/50 rounded-lg text-xs font-medium transition-colors flex items-center gap-1 shrink-0"
                                            >
                                                <Upload className="w-3 h-3" /> Fazer Upload
                                            </button>
                                        </div>
                                        {p.img && (
                                            <div className="w-full h-20 rounded-md bg-muted overflow-hidden">
                                                <img src={p.img} alt="Capa Preview" className="w-full h-full object-cover opacity-80" />
                                            </div>
                                        )}
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                            {projects.length === 0 && (
                                <div className="text-center py-8 text-sm text-muted-foreground border-2 border-dashed border-border/50 rounded-xl">
                                    Nenhum projeto cadastrado.<br />Clique no (+) para adicionar.
                                </div>
                            )}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}

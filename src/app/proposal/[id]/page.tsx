"use client";

import { createClient } from "@/lib/supabase";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Info, X, Camera, Film, Mic, MonitorPlay, Check, CheckCircle2, FileText, Aperture, Video, ArrowRight, LayoutTemplate, ChevronDown, ChevronLeft, ChevronRight, Calendar, Trash2 } from "lucide-react";
import { useParams } from "next/navigation";
import InteractiveMap from "@/components/InteractiveMap";

// Dados Padrão (Fallback Seguro Completo)
const defaultProposalConfig = {
    clientName: "Hugo & Guilherme",
    heroLogo: "https://i.ibb.co/3sZq1ZT/guidal.png",
    loadingLogo: "https://i.ibb.co/3sZq1ZT/guidal.png",
    loadingText: "CARREGANDO PROPOSTA",
    proposalPassword: "", // Senha vazia por padrão
    projectTitle: "Gravação DVD \nAo Vivo - Goiânia 2026",
    heroSubtitle: "Filme Oficial",
    heroPositioning: "center", // Topo, Centro, Baixo (para o CSS object-position)

    conceptTitle: "A Essência",
    conceptHeroImage: "https://images.unsplash.com/photo-1540039155732-d68a91bc79a7?q=80&w=2000&auto=format&fit=crop",
    conceptP1: "A grandiosidade do sertanejo ao vivo exige mais que um simples registro documental, exige visão cinematográfica.",
    conceptP2: "Buscamos eternizar não apenas a performance no palco, mas a atmosfera, o sentimento e o vínculo com o público.",
    conceptP3: "Uma linguagem intensa que mescla a energia do showbusiness com uma estética fotográfica apurada.",
    conceptP4: "Dos detalhes de bastidores à magnitude da plateia, nossa missão é entregar uma obra atemporal.",

    processBackground: "",
    processSteps: [
        { id: 1, title: "Pré-Produção", desc: "Planejamento estratégico do palco 360°, estudo técnico da arena, posicionamento de câmeras, definição de narrativa e logística." },
        { id: 2, title: "Estrutura Técnica", desc: "Montagem de praticáveis, passarela, elevador central, áreas técnicas e revestimentos." },
        { id: 3, title: "Captação", desc: "Integração de múltiplas câmeras, drones, gruas e trilhos, garantindo fluidez." },
        { id: 4, title: "Pós-Produção", desc: "Edição narrativa, color grading, sound design, mixagem e finalização." }
    ],

    technicalSteps: [
        { id: 1, title: "6 Câmeras Fixas", desc: "Posicionadas estrategicamente para garantir estabilidade e planos consistentes da performance." },
        { id: 2, title: "4 Câmeras Dedicadas à Banda", desc: "Captação de closes, expressões e interação entre os músicos." },
        { id: 3, title: "10 Câmeras Distribuídas na Arena", desc: "Registro da energia do público e cobertura periférica do palco." },
        { id: 4, title: "3 Câmeras Aéreas (Drone + FPV)", desc: "Movimentos amplos que revelam escala e grandiosidade." },
        { id: 5, title: "2 Gruas", desc: "Movimentos suaves e imersivos do palco para a arena." },
        { id: 6, title: "2 Trilhos", desc: "Travellings laterais contínuos que acompanham a performance." }
    ],
    technicalImage: "",
    cameraMapImage: "",
    cameraMapImages: [] as string[],

    scheduleMonth: new Date().toISOString(),
    scheduleMonths: [new Date().toISOString().substring(0, 7)],
    scheduleEvents: [
        { id: "1", date: `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-10`, endDate: "", title: "Visita Técnica", desc: "Alinhamento local.", color: "bg-blue-500" },
        { id: "2", date: new Date(new Date().getFullYear(), new Date().getMonth(), 15).toISOString().split('T')[0], endDate: "", title: "Setup e Ensaios", desc: "Montagem da estrutura e passagem de som.", color: "bg-amber-500" },
        { id: "3", date: new Date(new Date().getFullYear(), new Date().getMonth(), 16).toISOString().split('T')[0], endDate: "", title: "Gravação", desc: "Sinal Verde! 5 horas ininterruptas.", color: "bg-rose-500" },
        { id: "4", date: new Date(new Date().getFullYear(), new Date().getMonth(), 25).toISOString().split('T')[0], endDate: "", title: "Entrega Final", desc: "Corte final enviado.", color: "bg-emerald-500" }
    ],

    investmentTitle: "Investimento do Projeto",
    investmentText: "Este projeto foi estruturado para entregar máxima qualidade técnica e impacto artístico, garantindo material audiovisual à altura da dimensão do festival.",
    totalInvestment: "32.000,00",
    validityText: "Proposta válida por 15 dias.",

    closingTitle: "Esperamos fazer parte dessa história.",
    closingText: "Estamos confiantes de que juntos podemos criar algo memorável, capaz de marcar não apenas Goiânia, mas a trajetória da dupla.\n\nEste projeto não é apenas uma gravação.\nÉ um capítulo da história.",

    heroImage: "https://images.unsplash.com/photo-1540039155732-6761b54cb118?q=80&w=2070&auto=format&fit=crop",
    investmentBackground: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2070",
    template: "default" as "default" | "minimal" | "bold" | "matrix",
    mapImage: "https://images.unsplash.com/photo-1540039155733-6761b54cb118",
    mapHotspots: [
        { id: 'm', x: 20, y: 30, title: 'M', desc: 'Matrix Central', icon: 'M' },
        { id: 'a', x: 40, y: 50, title: 'A', desc: 'Alquimia', icon: 'A' },
        { id: 't', x: 60, y: 30, title: 'T', desc: 'Tecnologia', icon: 'T' },
        { id: 'r', x: 80, y: 60, title: 'R', desc: 'Regeneração', icon: 'R' },
        { id: 'i', x: 30, y: 70, title: 'I', desc: 'Integração', icon: 'I' },
        { id: 'x', x: 70, y: 80, title: 'X', desc: 'Xperience', icon: 'X' },
    ] as { id: string, x: number, y: number, title: string, desc: string, icon: string }[],
    matrixDistricts: {
        M: {
            title: "MATRIX CENTRAL",
            slides: [
                "Sua marca no centro das atenções.",
                "Conexão emocional instantânea.",
                "Narrativa cinematográfica 360°.",
                "Onde o público vira protagonista.",
                "Tecnologia que redefine limites.",
                "Impacto visual inesquecível.",
                "A nova era do entretenimento.",
                "Sincronia perfeita e inovação.",
                "Transformando eventos em lendas.",
                "Sua visão, nossa execução.",
                "Engajamento que gera resultados.",
                "Matrix: O futuro é agora."
            ],
            bgImage: ""
        },
        A: { title: "ALQUIMIA", content: "A arte de transformar conceitos abstratos em registros visuais de valor inestimável. Nossa alquimia une técnica e emoção.", bgImage: "" },
        T: { title: "TECNOLOGIA", content: "Equipamentos de última geração e fluxos de trabalho otimizados para garantir a mais alta fidelidade técnica em cada frame.", bgImage: "" },
        R: { title: "REGENERAÇÃO", content: "Ciclos criativos que se renovam. Otimizamos recursos para criar um impacto positivo e duradouro através da imagem.", bgImage: "" },
        I: { title: "INTEGRAÇÃO", content: "Todos os elementos do festival em perfeita harmonia. Som, luz e público captados em uma única sintonia orgânica.", bgImage: "" },
        X: { title: "XPERIENCE", content: "Não entregamos apenas vídeos. Entregamos a sensação de estar lá novamente. Uma experiência multissensorial completa.", bgImage: "" }
    }
};

const defaultDeliverables = [
    { id: 1, title: "Filme Oficial do Festival", value: "R$ 18.000", desc: "Registro cinematográfico completo do espetáculo.", detailedDesc: "• Narrativa construída a partir da energia do palco 360°\n• Alternância entre performance e emoção do público\n• Color grading cinematográfico\n• Mixagem e master final para plataformas digitais", img: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2070&auto=format&fit=crop" },
    { id: 2, title: "Aftermovie Premium", value: "R$ 6.000", desc: "Versão emocional e impactante para lançamento digital.", detailedDesc: "• Ritmo dinâmico\n• Recortes estratégicos\n• Impacto para redes sociais\n• Alto potencial viral", img: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=1974&auto=format&fit=crop" },
    { id: 3, title: "Captação Multicam Integral", value: "R$ 5.000", desc: "Registro completo e sincronizado.", detailedDesc: "• Registro completo e sincronizado\n• Segurança de material bruto\n• Arquivo histórico da performance", img: "https://images.unsplash.com/photo-1493225457124-a1a2a5f0f4cd?q=80&w=2070&auto=format&fit=crop" },
];

export default function PremiumProposal() {
    const params = useParams();
    const proposalId = params?.id as string;

    const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
    const [mounted, setMounted] = useState(false);
    const [isApproving, setIsApproving] = useState(false);
    const [isApproved, setIsApproved] = useState(false);
    // Modal state para a galeria
    const [selectedGalleryImage, setSelectedGalleryImage] = useState<string | null>(null);

    // Auth States
    const [isUnlocked, setIsUnlocked] = useState(false);
    const [authInput, setAuthInput] = useState("");
    const [isWrongPass, setIsWrongPass] = useState(false);
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [isLoadingData, setIsLoadingData] = useState(true);

    const [config, setConfig] = useState(defaultProposalConfig);

    const isMinimal = config.template === "minimal";
    const isBold = config.template === "bold";
    const isMatrix = config.template === "matrix";

    // Matrix Template States
    const [currentDistrict, setCurrentDistrict] = useState<string | null>(null);

    const [deliverables, setDeliverables] = useState(defaultDeliverables);
    const scrollRef = useRef<HTMLDivElement>(null);
    const investmentScrollRef = useRef<HTMLDivElement>(null);

    const scrollCarousel = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollAmount = clientWidth * 0.8;
            scrollRef.current.scrollTo({
                left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const scrollInvestmentCarousel = (direction: 'left' | 'right') => {
        if (investmentScrollRef.current) {
            const { scrollLeft, clientWidth } = investmentScrollRef.current;
            const scrollAmount = clientWidth * 0.8;
            investmentScrollRef.current.scrollTo({
                left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        const loadProposalData = async () => {
            if (!proposalId) return;
            try {
                const supabase = createClient();
                const { data, error } = await supabase.from('proposals').select('*').eq('id', proposalId).single();

                if (error) {
                    console.error("Proposta não encontrada na nuvem.", error);
                    return;
                }

                if (data) {
                    setConfig({ ...defaultProposalConfig, ...data.config });
                    if (data.deliverables && data.deliverables.length > 0) {
                        setDeliverables(data.deliverables);
                    }
                }
            } catch (err) {
                console.error("Erro geral na busca", err);
            } finally {
                setIsLoadingData(false);
                setMounted(true);
            }
        };

        loadProposalData();
    }, [proposalId]);

    const handleApprove = () => {
        setIsApproving(true);
        setTimeout(() => {
            setIsApproving(false);
            setIsApproved(true);
        }, 2000);
    };

    if (!mounted || isLoadingData) {
        return (
            <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-rose-500 border-t-transparent animate-spin" />
            </div>
        )
    }

    const fadeUpVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
    };

    const handleUnlock = () => {
        if (config.proposalPassword && authInput === config.proposalPassword) {
            setIsWrongPass(false);
            setIsAuthenticating(true);
            // Simulate a cinematic loading delay like Netflix
            setTimeout(() => {
                setIsAuthenticating(false);
                setIsUnlocked(true);
            }, 2500);
        } else {
            setIsWrongPass(true);
        }
    };

    const getDaysInMonth = (yearMonthStr: string) => {
        if (!yearMonthStr) return [];
        const [year, month] = yearMonthStr.split('-');
        const date = new Date(parseInt(year), parseInt(month) - 1, 1);
        const days = [];
        const firstDay = date.getDay();
        for (let i = 0; i < firstDay; i++) days.push(null);
        while (date.getMonth() === parseInt(month) - 1) {
            days.push(`${year}-${month}-${String(date.getDate()).padStart(2, '0')}`);
            date.setDate(date.getDate() + 1);
        }
        return days;
    };

    const isDateInRange = (queryDate: string, startDate: string, endDate?: string) => {
        if (!endDate) return queryDate === startDate;
        const qTime = new Date(queryDate).getTime();
        const sTime = new Date(startDate).getTime();
        const eTime = new Date(endDate).getTime();
        return qTime >= sTime && qTime <= eTime;
    };

    if (config.proposalPassword && !isUnlocked) {
        if (isAuthenticating) {
            return (
                <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="relative z-10 flex flex-col items-center"
                    >
                        <div className="w-24 h-24 mb-8 relative">
                            <div className="absolute inset-0 border-t-2 border-r-2 border-rose-600 rounded-full animate-spin" style={{ animationDuration: '1s' }} />
                            <div className="absolute inset-2 border-b-2 border-l-2 border-amber-500 rounded-full animate-spin" style={{ animationDuration: '1.5s', animationDirection: 'reverse' }} />
                            <div className="absolute inset-0 flex items-center justify-center p-4">
                                {config.loadingLogo ? (
                                    <img src={config.loadingLogo} alt="Loading" className="w-full h-full object-contain opacity-50" />
                                ) : (
                                    <Video className="w-8 h-8 text-white/50" />
                                )}
                            </div>
                        </div>
                        <motion.h2
                            animate={{ opacity: [0.5, 1, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-white/80 font-mono tracking-[0.2em] md:tracking-[0.3em] uppercase text-xs md:text-sm text-center px-4"
                        >
                            {config.loadingText || "Iniciando Experiência"}
                        </motion.h2>
                    </motion.div>
                </div>
            );
        }

        return (
            <div className="min-h-screen bg-[#0a0a0a] font-sans flex items-center justify-center p-4 relative overflow-hidden">
                {/* Background da Hero em Desfoque */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/90 z-10" />
                    {config.heroImage?.includes('.mp4') ? (
                        <video src={config.heroImage} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-20 blur-md" />
                    ) : (
                        <img src={config.heroImage} className="w-full h-full object-cover opacity-20 blur-md" alt="Background" />
                    )}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-20 bg-[#111]/80 backdrop-blur-3xl border border-[#333]/50 p-10 py-12 rounded-3xl max-w-md w-full text-center shadow-2xl"
                >
                    <div className="w-20 h-20 bg-[#1a1a1a] rounded-2xl flex items-center justify-center mx-auto mb-6 border border-[#333] shadow-[0_0_30px_rgba(245,158,11,0.1)]">
                        <Video className="w-8 h-8 text-amber-500" />
                    </div>
                    <h2 className="text-2xl font-bold font-heading text-white mb-2">{config.clientName || "Projeto Confidencial"}</h2>
                    <p className="text-[#a1a1aa] text-sm mb-8 leading-relaxed">
                        Esta experiência é confidencial e protegida. Insira o código de acesso exclusivo para visualizar a proposta.
                    </p>

                    <div className="relative">
                        <input
                            type="password"
                            value={authInput}
                            onChange={e => { setAuthInput(e.target.value); setIsWrongPass(false); }}
                            className={`w-full bg-black/60 border ${isWrongPass ? 'border-rose-500 focus:border-rose-500' : 'border-[#333] focus:border-amber-500'} rounded-xl px-4 py-4 text-white mb-2 text-center transition-colors outline-none text-lg tracking-[0.2em] font-medium`}
                            placeholder="CÓDIGO"
                            onKeyDown={e => e.key === 'Enter' && handleUnlock()}
                        />
                        {isWrongPass && (
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-rose-500 text-xs font-medium mb-2">
                                Senha incorreta. Tente novamente.
                            </motion.p>
                        )}
                    </div>

                    <button disabled={!authInput} onClick={handleUnlock} className="w-full mt-4 py-4 bg-white hover:bg-gray-200 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed text-black font-bold tracking-wide rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]">
                        Acessar Proposta
                    </button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className={`min-h-screen ${isMatrix ? 'h-screen overflow-hidden' : 'bg-[#0a0a0a] text-[#ededed] selection:bg-rose-500 overflow-x-hidden'} relative font-sans`}>
            {isMatrix && (
                <div className="fixed inset-0 z-0 bg-black">
                    <div className="absolute inset-0 z-10 bg-black/40" />
                    <InteractiveMap
                        image={config.mapImage || "https://images.unsplash.com/photo-1540039155733-6761b54cb118"}
                        hotspots={config.mapHotspots || [
                            { id: 'm', x: 20, y: 30, title: 'M', desc: 'Matrix Central', icon: 'M' },
                            { id: 'a', x: 40, y: 50, title: 'A', desc: 'Alquimia', icon: 'A' },
                            { id: 't', x: 60, y: 30, title: 'T', desc: 'Tecnologia', icon: 'T' },
                            { id: 'r', x: 80, y: 60, title: 'R', desc: 'Regeneração', icon: 'R' },
                            { id: 'i', x: 30, y: 70, title: 'I', desc: 'Integração', icon: 'I' },
                            { id: 'x', x: 70, y: 80, title: 'X', desc: 'Xperience', icon: 'X' },
                        ]}
                        onHotspotClick={(h: any) => setCurrentDistrict(h.title || h.icon)}
                    />

                    <MatrixBottomNav activeDistrict={currentDistrict} onSelect={setCurrentDistrict} />

                    <AnimatePresence>
                        {currentDistrict && (
                            <MatrixDistrictView
                                district={currentDistrict}
                                onClose={() => setCurrentDistrict(null)}
                                config={config}
                                deliverables={deliverables}
                            />
                        )}
                    </AnimatePresence>

                    {/* Navbar Simplificada para Matrix */}
                    <nav className="fixed top-0 w-full z-50 flex items-center justify-between px-8 py-8 pointer-events-none">
                        <img src={config.heroLogo || "/logo-g2.png"} alt="Logo" className="h-10 object-contain drop-shadow-lg pointer-events-auto cursor-pointer" />
                        <div className="px-6 py-2 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full text-white/60 text-[10px] font-mono tracking-widest uppercase pointer-events-auto">
                            Exclusive Proposal Experience
                        </div>
                    </nav>
                </div>
            )}

            {!isMatrix && (
                <>
                    <SmartNavbar isMinimal={isMinimal} />

                    {/* 1. HERO SECTION */}
                    <section className="relative w-full min-h-[85vh] md:min-h-[100vh] flex items-center pt-24 pb-16 px-4 md:px-12 bg-black">
                        <div className="absolute inset-0 z-0">
                            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent z-10" />
                            <div className="absolute bottom-0 w-full h-[60%] bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent z-10" />
                            {config.heroImage?.includes('.mp4') ? (
                                <video src={config.heroImage} autoPlay loop muted playsInline className="w-full h-full object-cover object-top opacity-70" />
                            ) : (
                                <img src={config.heroImage} className="w-full h-full object-cover object-top opacity-70" alt="Background" />
                            )}
                        </div>

                        <div className="relative z-20 max-w-4xl mt-12 md:mt-24">
                            <motion.div initial="hidden" animate="visible" variants={fadeUpVariants}>
                                <div className="flex items-center gap-3 mb-6">
                                    <span className="bg-rose-600 font-bold text-[10px] md:text-xs px-3 py-1.5 rounded uppercase tracking-widest text-white shadow-lg">PROJETO CONFIDENCIAL</span>
                                    <span className="text-white/60 text-sm tracking-[0.2em] uppercase font-semibold">{config.clientName}</span>
                                </div>

                                {/* Renderiza a Logo da Hero caso o usuário faça o upload, senão, o título em texto */}
                                {config.heroLogo ? (
                                    <img src={config.heroLogo} alt={config.clientName || config.projectTitle} className="w-[80%] max-w-[500px] h-auto object-contain mb-6 drop-shadow-2xl filter" style={{ filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.8))' }} />
                                ) : (
                                    <h1 className="text-4xl md:text-[4.5rem] font-black heading-font tracking-tighter mb-6 text-white leading-[1.05] uppercase">
                                        {config.projectTitle.split('\n').map((line: string, i: number) => <span key={i} className="block">{line}</span>)}
                                    </h1>
                                )}

                                <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-6 max-w-2xl text-left font-light border-l-4 border-rose-500 pl-6">
                                    {config.heroSubtitle}
                                </p>

                                {config.heroPositioning && (
                                    <p className="text-lg text-emerald-400 font-mono mb-12 max-w-xl">
                                        {config.heroPositioning}
                                    </p>
                                )}

                                <div className="flex flex-col sm:flex-row items-center gap-4 flex-wrap">
                                    <a href="#entregaveis" className="w-full sm:w-auto group flex items-center justify-center gap-2 bg-white text-black px-8 py-3.5 md:py-4 rounded font-bold text-lg hover:bg-gray-200 transition-all hover:scale-105 active:scale-95">
                                        <Play className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
                                        Descobrir o Projeto
                                    </a>
                                    <a href="#investimento" className="w-full sm:w-auto flex items-center justify-center bg-zinc-800/80 backdrop-blur-md text-white border border-white/10 hover:border-white/20 px-8 py-3.5 md:py-4 rounded font-bold text-lg hover:bg-zinc-700/80 transition-all hover:scale-105 active:scale-95">
                                        Ver Orçamento
                                    </a>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* 2. PRODUTOS AUDIOVISUAIS ENTREGUES */}
                    <section id="entregaveis" className={`pt-16 pb-12 md:pt-24 md:pb-16 relative border-b overflow-hidden group/session ${isMinimal ? 'bg-white border-zinc-200' : 'bg-black border-white/5'}`}>
                        <div className={`absolute inset-0 opacity-10 pointer-events-none ${isMinimal ? 'bg-[radial-gradient(ellipse_at_top,_var(--color-zinc-200)_0%,_transparent_60%)]' : 'bg-[radial-gradient(ellipse_at_top,_var(--color-rose-900)_0%,_transparent_60%)]'}`} />
                        <div className="w-full relative z-10">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariants} className="mb-4 md:mb-6 flex items-end justify-between px-3 md:px-12">
                                <div>
                                    <h3 className={`text-xl md:text-3xl font-black mb-1 font-heading tracking-tight drop-shadow-md ${isMinimal ? 'text-zinc-900' : 'text-white'}`}>Principais escolhas do projeto</h3>
                                    <p className={`${isMinimal ? 'text-zinc-500' : 'text-white/50'} text-xs md:text-sm font-light`}>As entregas definitivas desenhadas por nós.</p>
                                </div>
                                <div className="hidden md:flex items-center gap-2">
                                    <button onClick={() => scrollCarousel('left')} className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all border z-20 ${isMinimal ? 'bg-zinc-100/50 border-zinc-200 text-zinc-900 hover:bg-zinc-200' : 'bg-black/50 border-white/10 text-white hover:bg-white/10 hover:border-white/30'}`}>
                                        <ChevronLeft className="w-6 h-6" />
                                    </button>
                                    <button onClick={() => scrollCarousel('right')} className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all border z-20 ${isMinimal ? 'bg-zinc-100/50 border-zinc-200 text-zinc-900 hover:bg-zinc-200' : 'bg-black/50 border-white/10 text-white hover:bg-white/10 hover:border-white/30'}`}>
                                        <ChevronRight className="w-6 h-6" />
                                    </button>
                                </div>
                            </motion.div>

                            <div className="relative w-full">
                                {/* Shadow Overlays for bleeding edges effect */}
                                <div className={`absolute left-0 top-0 bottom-0 w-6 md:w-12 z-20 pointer-events-none ${isMinimal ? 'bg-gradient-to-r from-white to-transparent' : 'bg-gradient-to-r from-black to-transparent'}`} />
                                <div className={`absolute right-0 top-0 bottom-0 w-12 md:w-20 z-20 pointer-events-none ${isMinimal ? 'bg-gradient-to-l from-white via-white/80 to-transparent' : 'bg-gradient-to-l from-black via-black/80 to-transparent'}`} />

                                <div ref={scrollRef} className="flex overflow-x-auto gap-2.5 md:gap-4 pb-12 pt-4 snap-x snap-mandatory scrollbar-hide px-3 md:px-12" style={{ scrollBehavior: 'smooth' }}>
                                    {deliverables?.map((p, i) => (
                                        <motion.div
                                            key={p.id}
                                            initial={{ opacity: 0, scale: 0.95 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.5, delay: i * 0.05 }}
                                            className={`relative shrink-0 w-[140px] aspect-[2/3] md:w-[320px] xl:w-[380px] md:aspect-[16/9] rounded border md:rounded-md overflow-hidden group cursor-pointer snap-center transition-all duration-500 md:hover:scale-[1.10] hover:z-30 hover:shadow-2xl md:hover:rounded-lg box-border select-none ${isMinimal ? 'border-zinc-200' : 'border-[#222] md:border-transparent'}`}
                                            onClick={() => setSelectedProduct(p.id)}
                                            style={{ transformOrigin: i === 0 ? 'center left' : 'center center' }}
                                        >
                                            {/* Background Image */}
                                            <img src={p.img || "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80"} alt={p.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />

                                            {/* Gradient for readability */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                                            {/* TOP 10 Ribbon */}
                                            {i < 10 && (
                                                <div className="absolute top-0 right-1 bg-[#E50914] text-white flex flex-col items-center justify-start pt-1 pb-1.5 w-[22px] shadow-xl z-20" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 85%, 0 100%)' }}>
                                                    <span className="text-[5px] font-bold leading-none uppercase tracking-tighter">Top</span>
                                                    <span className="text-[10px] font-black leading-none">{i + 1}</span>
                                                </div>
                                            )}

                                            {/* Main Title overlay - stylized typography */}
                                            <div className="absolute inset-0 p-2 md:p-3 flex flex-col justify-end z-10 transition-transform duration-300 md:group-hover:translate-y-[-40px]">
                                                <h4 className="font-bold md:font-black text-[13px] md:text-2xl text-white font-heading leading-[1.15] drop-shadow-[0_2px_5px_rgba(0,0,0,0.8)] text-center md:text-left
                                            bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent line-clamp-2 w-full md:w-[85%] pb-1">
                                                    {p.title}
                                                </h4>
                                            </div>

                                            {/* Hover Expanded Info */}
                                            <div className="absolute bottom-0 left-0 right-0 px-3 pb-3 pt-8 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 z-20 bg-gradient-to-t from-[#141414] via-[#141414]/90 to-transparent flex flex-col justify-end pointer-events-none group-hover:pointer-events-auto">
                                                <div className="flex items-center gap-1.5 mb-1.5">
                                                    <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center hover:bg-white/80 transition-colors pointer-events-auto">
                                                        <Play className="w-3 h-3 text-black fill-current ml-0.5" />
                                                    </div>
                                                    <div className="w-6 h-6 rounded-full bg-transparent border border-white/50 flex items-center justify-center hover:border-white transition-colors text-white pointer-events-auto">
                                                        <Check className="w-3 h-3" />
                                                    </div>
                                                    <div className="w-6 h-6 rounded-full bg-transparent border border-white/50 flex items-center justify-center hover:border-white transition-colors text-white ml-auto pointer-events-auto">
                                                        <ChevronDown className="w-3 h-3" />
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="text-emerald-400 text-[9px] font-bold">Relevância 98%</span>
                                                    <span className="border border-white/40 text-[7px] text-white/90 px-1 rounded-sm">PRO</span>
                                                </div>
                                                <p className="text-white text-[9px] md:text-[10px] line-clamp-2 leading-tight">
                                                    {p.desc}
                                                </p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* 3. O CONCEITO */}
                    <section className={`py-32 px-3 md:px-12 relative border-b ${isMinimal ? 'bg-white border-zinc-200' : 'bg-[#0a0a0a] border-white/5'}`}>
                        <div className="max-w-[75rem] mx-auto">
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariants} className="lg:col-span-5">
                                    <div className="sticky top-32">
                                        <h3 className={`text-3xl md:text-5xl font-black font-heading tracking-tight mb-6 leading-tight ${isMinimal ? 'text-zinc-900' : 'text-white'}`}>
                                            {config.conceptTitle}
                                        </h3>
                                        <div className={`w-20 h-2 rounded-full mb-8 ${isMinimal ? 'bg-zinc-900' : 'bg-rose-500'}`}></div>
                                    </div>
                                </motion.div>

                                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUpVariants} className={`lg:col-span-7 space-y-8 text-lg md:text-xl font-light leading-relaxed ${isMinimal ? 'text-zinc-600' : 'text-white/70'}`}>
                                    {config.conceptP1 && <p>{config.conceptP1}</p>}
                                    {config.conceptP2 && <p>{config.conceptP2}</p>}
                                    {config.conceptP3 && <p className={`font-medium border-l-2 pl-6 my-10 italic ${isMinimal ? 'text-zinc-900 border-zinc-200' : 'text-white/90 border-white/20'}`}>{config.conceptP3}</p>}
                                    {config.conceptP4 && <p>{config.conceptP4}</p>}
                                </motion.div>
                            </div>
                        </div>
                    </section>

                    {/* 4. PROCESSO DE PRODUÇÃO */}
                    <section className={`py-32 px-4 md:px-12 relative overflow-hidden ${isMinimal ? 'bg-white' : 'bg-[#0a0a0a]'}`}>
                        {/* Background da Seção */}
                        <div className="absolute inset-0 z-0">
                            <div className={`absolute inset-0 z-10 ${isMinimal ? 'bg-white/80 backdrop-blur-sm' : 'bg-[#0a0a0a]/80 backdrop-blur-sm'}`} />
                            <div className={`absolute inset-0 z-10 ${isMinimal ? 'bg-gradient-to-b from-white via-transparent to-white' : 'bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]'}`} />
                            {config.processBackground && (
                                <img src={config.processBackground} className="w-full h-full object-cover opacity-60 mix-blend-overlay" alt="Background Processo" />
                            )}
                        </div>

                        <div className="max-w-[85rem] mx-auto relative z-20">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariants} className="text-center mb-20">
                                <h3 className={`text-4xl md:text-5xl font-black mb-6 font-heading tracking-tight drop-shadow-md ${isMinimal ? 'text-zinc-900' : 'text-white'}`}>Processo de Produção</h3>
                                <p className={`text-xl font-light max-w-2xl mx-auto ${isMinimal ? 'text-zinc-500' : 'text-white/50'}`}>Nossa metodologia garante execução precisa do planejamento até ao render final.</p>
                            </motion.div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-8">
                                {config.processSteps?.map((step: any, index: number) => {
                                    const icons = [
                                        <FileText key={0} className="w-8 h-8 text-rose-500" />,
                                        <LayoutTemplate key={1} className="w-8 h-8 text-amber-500" />,
                                        <Camera key={2} className="w-8 h-8 text-blue-500" />,
                                        <MonitorPlay key={3} className="w-8 h-8 text-emerald-500" />
                                    ];
                                    return (
                                        <ProcessStep
                                            key={step.id || index}
                                            number={`0${index + 1}`}
                                            title={step.title}
                                            desc={step.desc}
                                            icon={icons[index % icons.length]}
                                            isMinimal={isMinimal}
                                        />
                                    )
                                })}
                            </div>
                        </div>
                    </section>

                    {/* 5. ESTRUTURA DE GRAVAÇÃO (TÉCNICA) */}
                    {config.technicalSteps && config.technicalSteps.length > 0 && (
                        <section className={`py-24 px-4 md:px-12 relative border-y overflow-hidden ${isMinimal ? 'bg-zinc-50 border-zinc-200' : 'bg-[#111] border-white/5'}`}>
                            {/* Background Dinâmico com a Imagem Técnica ou Fundo Sólido */}
                            <div className="absolute inset-0 z-0">
                                {/* Reduzida a opacidade do fundo preto e o gradiente para mostrar mais da imagem */}
                                <div className={`absolute inset-0 z-10 ${isMinimal ? 'bg-zinc-50/60' : 'bg-black/40'}`} />
                                <div className={`absolute inset-0 z-10 ${isMinimal ? 'bg-gradient-to-t from-zinc-50 via-transparent to-zinc-50/20' : 'bg-gradient-to-t from-black via-transparent to-black/20'}`} />
                                {config.technicalImage ? (
                                    <img src={config.technicalImage} className="w-full h-full object-cover opacity-100" alt="Background Estrutura Técnica" />
                                ) : (
                                    <div className={`w-full h-full opacity-50 ${isMinimal ? 'bg-zinc-100' : 'bg-[#111]'}`} />
                                )}
                            </div>

                            <div className="max-w-[75rem] mx-auto relative z-20">
                                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
                                    <Aperture className={`w-12 h-12 mx-auto mb-6 ${isMinimal ? 'text-zinc-300' : 'text-white/50'}`} />
                                    <h3 className={`text-3xl md:text-5xl font-black font-heading tracking-tight mb-4 drop-shadow-lg ${isMinimal ? 'text-zinc-900' : 'text-white'}`}>Estrutura de Gravação</h3>
                                    <p className={`font-mono text-sm uppercase tracking-widest inline-block px-4 py-1.5 rounded-full border backdrop-blur-md ${isMinimal ? 'text-zinc-600 bg-white/40 border-zinc-200' : 'text-white/80 bg-black/40 border-white/10'}`}>Dimensionamento Técnico Acordado</p>
                                </motion.div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                                    {config.technicalSteps.map((tech: any, i: number) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                                            // Reduzido do blur-xl para blur-md e a opacidade do bg pra ficar mais transparente e ver o fundo
                                            className="bg-black/20 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-black/30 hover:border-white/30 transition-all shadow-[0_4px_24px_0_rgba(0,0,0,0.2)] relative overflow-hidden group"
                                        >
                                            {/* Efeito de Brilho Interno (Glassmorphism highlight) */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                                <Video className="w-5 h-5 text-amber-500" />
                                            </div>
                                            <h4 className="text-xl font-bold mb-3 text-white relative z-10">{tech.title}</h4>
                                            <p className="text-white/70 text-sm leading-relaxed relative z-10">{tech.desc}</p>
                                        </motion.div>
                                    ))}
                                </div>

                                {/* Bloco Mapa de Câmeras */}
                                {((config.cameraMapImages && config.cameraMapImages.length > 0) || config.cameraMapImage) && (
                                    <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="w-full mt-16 rounded-3xl border border-white/10 bg-black/40 overflow-hidden shadow-2xl">
                                        <div className="p-6 border-b border-white/10 bg-white/5 backdrop-blur-md">
                                            <h4 className="text-xl font-bold text-white flex items-center gap-3">
                                                <Aperture className="w-5 h-5 text-amber-500" /> Mapa de Câmeras
                                            </h4>
                                        </div>

                                        {/* Lista combinada (para evitar falhas caso a Array esteja vazia mas a String velha exista) */}
                                        {(() => {
                                            const images = (config.cameraMapImages && config.cameraMapImages.length > 0)
                                                ? config.cameraMapImages
                                                : [config.cameraMapImage];

                                            const mainImage = images[0];
                                            const galleryImages = images.slice(1);

                                            return (
                                                <div className="w-full">
                                                    {/* Imagem Principal (Destaque) */}
                                                    {mainImage && (
                                                        <div className="w-full relative bg-black/60">
                                                            <img src={mainImage} alt="Mapa de Câmeras Principal" className="w-full h-auto object-contain max-h-[85vh] mx-auto" />
                                                        </div>
                                                    )}

                                                    {/* Grid Secundária (Galeria) */}
                                                    {galleryImages.length > 0 && (
                                                        <div className="p-4 md:p-6 bg-black/80 border-t border-white/5">
                                                            <p className="text-white/40 text-[10px] uppercase font-bold tracking-widest mb-4">Galeria de Imagens Adicionais (Clique para Expandir)</p>
                                                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                                {galleryImages.map((img: string, i: number) => (
                                                                    <div key={i} onClick={() => setSelectedGalleryImage(img)} className="aspect-video rounded-xl overflow-hidden border border-white/10 relative group bg-black cursor-pointer">
                                                                        <img src={img} alt={`Vizualização ${i + 2}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                                                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                                                                            <Aperture className="w-6 h-6 text-white/50" />
                                                                        </div>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            );
                                        })()}
                                    </motion.div>
                                )}
                            </div>
                        </section>
                    )}

                    {/* 5.1 MAPA INTERATIVO (MATRIX STYLE) */}
                    {config.mapImage && config.mapHotspots && config.mapHotspots.length > 0 && (
                        <section className="py-24 px-4 md:px-12 bg-[#050505] relative overflow-hidden">
                            <div className="max-w-[75rem] mx-auto relative z-10">
                                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
                                    <h3 className="text-3xl md:text-5xl font-black font-heading tracking-tight text-white mb-4 uppercase italic">Exploração Imersiva</h3>
                                    <p className="text-amber-500 font-mono text-sm uppercase tracking-widest bg-amber-500/10 inline-block px-4 py-1.5 rounded-full border border-amber-500/20 backdrop-blur-md">Interaja com os pontos para detalhes técnicos</p>
                                </motion.div>

                                <InteractiveMap image={config.mapImage} hotspots={config.mapHotspots} />
                            </div>

                            {/* Background decorativo (Glow) */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 blur-[120px] rounded-full pointer-events-none" />
                        </section>
                    )}

                    {/* 5.5 CRONOGRAMA DE PRODUÇÃO (AGENDA / GOOGLE CALENDAR STYLE) */}
                    {config.scheduleEvents && config.scheduleEvents.length > 0 && (
                        <section id="cronograma" className={`py-24 px-4 md:px-12 border-t ${isMinimal ? 'bg-zinc-50 border-zinc-200' : 'bg-black border-white/5'}`}>
                            <div className="max-w-[85rem] mx-auto">
                                <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariants} className="mb-12 md:mb-16">
                                    <h3 className={`text-3xl md:text-5xl font-black heading-font mb-4 tracking-tight flex items-center gap-4 ${isMinimal ? 'text-zinc-900' : 'text-white'}`}>
                                        <Calendar className="w-8 h-8 md:w-10 md:h-10 text-emerald-500" />
                                        Cronograma de Produção
                                    </h3>
                                    <p className={`text-lg max-w-3xl font-light ${isMinimal ? 'text-zinc-500' : 'text-white/60'}`}>
                                        As etapas oficiais do projeto mapeadas. Mês focado: <span className="text-emerald-500 font-bold">{config.scheduleMonth ? config.scheduleMonth.split('-').reverse().join('/') : ''}</span>
                                    </p>
                                </motion.div>

                                {/* Arrays de Meses (Múltiplos Meses Suportados) */}
                                {(config.scheduleMonths || (config.scheduleMonth ? [config.scheduleMonth] : [`${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}`])).map((monthStr: string, monthIndex: number) => (
                                    <motion.div key={monthIndex} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-[#111] border border-white/10 p-4 md:p-8 rounded-3xl shadow-2xl overflow-hidden mb-8">
                                        {/* Navegação do Mês Atual (Apenas Visual) */}
                                        <div className="flex items-center gap-2 mb-4 justify-center md:justify-start">
                                            <Calendar className="w-5 h-5 text-emerald-500" />
                                            <h4 className="text-white text-lg font-bold">Mês de Referência: <span className="text-emerald-500 font-mono tracking-wider">{monthStr.replace('-', '/')}</span></h4>
                                        </div>

                                        {/* Grade de Dias da Semana */}
                                        <div className="grid grid-cols-7 gap-1 md:gap-4 mb-2 md:mb-4">
                                            {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
                                                <div key={d} className="text-center text-xs md:text-sm font-bold text-white/40 uppercase py-2">{d}</div>
                                            ))}
                                        </div>

                                        {/* Grade do Calendário Cinematográfico */}
                                        <div className="grid grid-cols-7 gap-1 md:gap-4">
                                            {getDaysInMonth(monthStr).map((dateStr, i) => {
                                                if (!dateStr) return <div key={`empty-${i}`} className="min-h-[60px] md:min-h-[120px] bg-white/0 rounded-xl" />;

                                                const dayNumber = parseInt(dateStr.split('-')[2]);
                                                // Usa o array de eventos e o novo range lógico
                                                const eventsOfDay = (config.scheduleEvents || []).filter((ev: any) => isDateInRange(dateStr, ev.date, ev.endDate));
                                                const hasEvents = eventsOfDay.length > 0;

                                                return (
                                                    <div
                                                        key={dateStr}
                                                        className={`min-h-[60px] md:min-h-[120px] p-1.5 md:p-3 rounded-xl border transition-all flex flex-col gap-1 md:gap-2 overflow-hidden hover:bg-white/5 ${hasEvents ? 'border-white/20 bg-white/5' : 'border-white/5 bg-transparent'}`}
                                                    >
                                                        <span className={`text-xs md:text-sm font-mono font-bold w-6 h-6 md:w-8 md:h-8 flex items-center justify-center rounded-full ${hasEvents ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'text-white/30'}`}>
                                                            {dayNumber}
                                                        </span>

                                                        <div className="flex flex-col gap-1 w-full flex-1">
                                                            {eventsOfDay.map((ev: any) => {
                                                                const isStart = dateStr === ev.date;
                                                                const isEnd = ev.endDate ? dateStr === ev.endDate : true;
                                                                return (
                                                                    <div
                                                                        key={ev.id}
                                                                        className={`text-[9px] md:text-xs font-bold text-white px-2 py-1 md:py-1.5 leading-tight shadow-md ${ev.color} hover:brightness-110 cursor-default group/event relative ${isStart ? 'rounded-l-md' : ''} ${isEnd ? 'rounded-r-md' : ''} ${!isStart && !isEnd ? 'rounded-none' : ''} ${isStart && isEnd ? 'rounded-md' : ''}`}
                                                                    >
                                                                        <span className="truncate block">{ev.title}</span>
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* 6. INVESTIMENTO (NOVO CARD VISUAL) */}
                    <section id="investimento" className={`py-24 px-3 md:px-12 border-b relative overflow-hidden ${isMinimal ? 'bg-zinc-50 border-zinc-200' : 'bg-black border-white/5'}`}>
                        {/* Background da Seção */}
                        <div className="absolute inset-0 z-0">
                            <div className={`absolute inset-0 z-10 ${isMinimal ? 'bg-zinc-50/80' : 'bg-black/80'}`} />
                            <div className={`absolute inset-0 z-10 ${isMinimal ? 'bg-gradient-to-t from-zinc-50 via-transparent to-zinc-50' : 'bg-gradient-to-t from-black via-transparent to-black'}`} />
                            {config.investmentBackground?.includes('.mp4') ? (
                                <video src={config.investmentBackground} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-50" />
                            ) : (
                                <img src={config.investmentBackground || config.heroImage} className="w-full h-full object-cover opacity-50" alt="Background Investimento" />
                            )}
                        </div>

                        <div className="absolute inset-x-0 mx-auto relative z-10 w-full">
                            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariants} className="text-center mb-12 max-w-[85rem] mx-auto px-4">
                                <h3 className={`text-4xl md:text-6xl font-black heading-font mb-6 tracking-tight ${isMinimal ? 'text-zinc-900' : 'text-white'}`}>{config.investmentTitle}</h3>
                                <p className={`text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed ${isMinimal ? 'text-zinc-600' : 'text-white/70'}`}>{config.investmentText}</p>
                            </motion.div>

                            {/* Produtos / Cards Verticais Detalhados em Carrossel */}
                            <div className="relative group/carousel max-w-[100vw]">
                                {/* Botões de Navegação Auxiliares (Desktop) */}
                                <div className="absolute hidden md:flex left-4 right-4 top-1/2 -translate-y-1/2 justify-between z-30 pointer-events-none opacity-0 group-hover/carousel:opacity-100 transition-opacity">
                                    <button onClick={() => scrollInvestmentCarousel('left')} className="w-14 h-14 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center backdrop-blur-md pointer-events-auto transition-transform hover:scale-110 shadow-[0_0_30px_rgba(0,0,0,0.8)] border border-white/10">
                                        <ChevronLeft className="w-8 h-8" />
                                    </button>
                                    <button onClick={() => scrollInvestmentCarousel('right')} className="w-14 h-14 bg-black/60 hover:bg-black/90 text-white rounded-full flex items-center justify-center backdrop-blur-md pointer-events-auto transition-transform hover:scale-110 shadow-[0_0_30px_rgba(0,0,0,0.8)] border border-white/10">
                                        <ChevronRight className="w-8 h-8" />
                                    </button>
                                </div>

                                {/* Pista de Scroll (Scroll Track) */}
                                <div ref={investmentScrollRef} className="flex overflow-x-auto gap-4 md:gap-8 pb-12 pt-4 snap-x snap-mandatory scrollbar-hide px-4 md:px-12 w-full" style={{ scrollBehavior: 'smooth' }}>
                                    {deliverables.map((item, index) => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="w-[85vw] md:w-[400px] shrink-0 snap-center bg-[#111]/80 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:border-white/30 transition-all duration-300 flex flex-col group/card shadow-2xl"
                                        >
                                            {/* Imagem Curta do Produto */}
                                            <div className="h-56 md:h-64 relative overflow-hidden">
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#111]/80 to-transparent z-10" />
                                                <img src={item.img || "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04"} className="w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105" alt={item.title} />
                                                <div className="absolute bottom-6 left-6 right-6 z-20">
                                                    <h4 className="font-heading font-black text-2xl text-white leading-tight drop-shadow-lg">{item.title}</h4>
                                                </div>
                                            </div>

                                            {/* Corpo do Card */}
                                            <div className="p-6 md:p-8 flex flex-col flex-1">
                                                <p className="text-white/60 text-sm mb-6 leading-relaxed flex-1">{item.desc}</p>

                                                <div className="space-y-3 mb-8">
                                                    {(item.detailedDesc || "").split('\n').filter((l: string) => l.trim().length > 0).map((line: string, i: number) => (
                                                        <div key={i} className="flex items-start gap-3">
                                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                                            <span className="text-sm text-white/80 leading-snug">{line.replace('•', '').trim()}</span>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="mt-auto pt-6 border-t border-white/10">
                                                    <span className="block text-white/40 text-xs font-mono uppercase tracking-widest mb-1">Valor do Item</span>
                                                    <span className="text-3xl font-bold font-mono text-white/90">{item.value}</span>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Sombras Laterais para Fade (Desktop) */}
                            <div className="absolute top-0 bottom-0 left-0 w-8 md:w-32 bg-gradient-to-r from-black to-transparent pointer-events-none z-20" />
                            <div className="absolute top-0 bottom-0 right-0 w-8 md:w-32 bg-gradient-to-l from-black to-transparent pointer-events-none z-20" />

                            {/* Resumo Final de Aprovação */}
                            <div className="bg-[#111]/90 backdrop-blur-2xl rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl max-w-[85rem] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 mt-4 relative z-30 mx-4 md:mx-auto">
                                <div className="text-center md:text-left">
                                    <p className="text-white/60 font-mono text-sm tracking-widest uppercase mb-2">Total do Projeto</p>
                                    <p className="text-5xl md:text-6xl font-black font-heading text-white tracking-tighter">
                                        <span className="text-3xl text-emerald-500 mr-2">R$</span>
                                        {config.totalInvestment}
                                    </p>
                                    <p className="text-sm text-emerald-500/80 mt-4 font-medium flex items-center justify-center md:justify-start gap-2">
                                        <CheckCircle2 className="w-4 h-4" /> {config.validityText}
                                    </p>
                                </div>

                                <button
                                    onClick={handleApprove}
                                    disabled={isApproved || isApproving}
                                    className={`w-full md:w-auto px-12 py-6 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 relative overflow-hidden group
                                ${isApproved
                                            ? 'bg-emerald-500 text-white shadow-[0_0_30px_-5px_rgba(16,185,129,0.5)] cursor-default'
                                            : isApproving
                                                ? 'bg-rose-600/50 text-white/80 cursor-wait'
                                                : 'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-[0_0_40px_-10px_rgba(225,29,72,0.8)] hover:scale-105 active:scale-95'
                                        }`}
                                >
                                    {isApproved ? (
                                        <>
                                            <CheckCircle2 className="w-6 h-6 animate-bounce" /> Proposta Aprovada
                                        </>
                                    ) : isApproving ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        </>
                                    ) : (
                                        <>
                                            Aprovar Projeto
                                            <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[150%] group-hover:translate-x-[150%] transition-transform duration-700 ease-out" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </section>

                    {/* 7. ENCERRAMENTO */}
                    <section className={`py-40 px-4 md:px-12 relative text-center flex flex-col items-center justify-center min-h-[50vh] ${isMinimal ? 'bg-zinc-100' : 'bg-[#0a0a0a]'}`} >
                        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUpVariants} className="max-w-3xl mx-auto space-y-10">
                            <h2 className={`text-4xl md:text-5xl font-black font-heading ${isMinimal ? 'text-zinc-900' : 'text-white'}`}>{config.closingTitle}</h2>
                            <div className={`text-lg md:text-xl leading-relaxed space-y-6 font-light ${isMinimal ? 'text-zinc-500' : 'text-white/50'}`}>
                                {config.closingText.split('\n').map((para: string, idx: number) => (
                                    <p key={idx}>{para}</p>
                                ))}
                            </div>
                        </motion.div>
                    </section >

                    {/* 8. LOGOS (Rodapé Simples) */}
                    < footer className="py-16 bg-black border-t border-white/5 text-center flex items-center justify-center" >
                        <img src="/logo-g2.png" alt="Cine Pro Logo" className="h-10 md:h-12 object-contain opacity-50 hover:opacity-100 transition-opacity cursor-pointer drop-shadow-lg" />
                    </footer >

                    {/* MODAL DETALHES ENTREGÁVEL */}
                    <AnimatePresence>
                        {
                            selectedProduct && (
                                <motion.div
                                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setSelectedProduct(null)}
                                >
                                    <motion.div
                                        className="bg-[#111] w-full max-w-4xl rounded-[2rem] overflow-hidden shadow-2xl border border-white/10"
                                        initial={{ scale: 0.95, y: 20 }}
                                        animate={{ scale: 1, y: 0 }}
                                        exit={{ scale: 0.95, y: 20 }}
                                        onClick={(e) => e.stopPropagation()}
                                    >
                                        {(() => {
                                            const p = deliverables.find(prod => prod.id === selectedProduct);
                                            if (!p) return null;
                                            return (
                                                <div className="flex flex-col md:flex-row h-[80vh] md:h-[600px] relative overflow-hidden bg-[#111]">
                                                    {/* Imagem de Fundo Completa */}
                                                    <div className="absolute inset-0 z-0">
                                                        <img src={p.img || "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04"} alt={p.title} className="w-full h-full object-cover object-[center_30%]" />
                                                        {/* Gradiente que escurece suavemente do meio para a direita no desktop e de baixo para cima no mobile */}
                                                        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/80 to-transparent md:bg-gradient-to-r md:from-transparent md:via-[#111]/80 md:to-[#111]" />
                                                    </div>

                                                    {/* Espaçador invisível vazio na esquerda (desktop) ou topo (mobile) pro espaço da imagem sobressair */}
                                                    <div className="relative w-full md:w-1/2 h-64 md:h-full shrink-0 z-10 pointer-events-none">
                                                        <button
                                                            className="absolute top-6 left-6 w-10 h-10 bg-black/50 hover:bg-white hover:text-black rounded-full flex items-center justify-center backdrop-blur-md transition-colors text-white md:hidden pointer-events-auto"
                                                            onClick={() => setSelectedProduct(null)}
                                                        >
                                                            <X className="w-5 h-5" />
                                                        </button>
                                                    </div>

                                                    {/* Área de Texto à direita */}
                                                    <div className="p-8 md:p-12 md:pl-0 flex-1 flex flex-col relative overflow-y-auto scrollbar-hide z-10">
                                                        <button
                                                            className="absolute top-8 right-8 w-10 h-10 bg-white/5 hover:bg-white hover:text-black rounded-full hidden md:flex items-center justify-center backdrop-blur-md transition-colors text-white"
                                                            onClick={() => setSelectedProduct(null)}
                                                        >
                                                            <X className="w-5 h-5" />
                                                        </button>

                                                        <span className="text-rose-500 font-bold text-xs uppercase tracking-widest mb-4 block">Ficha do Produto</span>
                                                        <h2 className="text-3xl md:text-5xl font-black heading-font mb-4 text-white leading-tight">{p.title}</h2>
                                                        <p className="text-lg text-white/50 mb-8 font-light leading-relaxed">{p.desc}</p>

                                                        <div className="space-y-4 mb-8">
                                                            <h5 className="text-white/80 font-semibold uppercase text-xs tracking-wider border-b border-white/10 pb-2">Itens e Qualificações</h5>
                                                            <ul className="space-y-3">
                                                                {(p.detailedDesc || "").split('\n').filter((l: string) => l.trim().length > 0).map((line: string, i: number) => (
                                                                    <li key={i} className="flex items-start gap-3 text-white/70 text-sm">
                                                                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                                                        <span className="leading-relaxed">{line.replace('•', '').trim()}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>

                                                        <div className="mt-auto pt-8 flex items-center gap-4">
                                                            <button className="flex-1 flex items-center justify-center gap-2 bg-white text-black px-6 py-4 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                                                                <Play className="w-5 h-5 fill-current" /> Play Exemplo Real
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )
                                        })()}
                                    </motion.div>
                                </motion.div>
                            )
                        }
                    </AnimatePresence >

                    {/* MODAL LIGHTBOX GALERIA (ESTRUTURA TÉCNICA) */}
                    <AnimatePresence>
                        {selectedGalleryImage && (
                            <motion.div
                                className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-2xl"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setSelectedGalleryImage(null)}
                            >
                                {/* Botão Fechar Modal Imagem */}
                                <button
                                    className="absolute top-6 right-6 w-12 h-12 bg-white/10 hover:bg-white hover:text-black rounded-full flex items-center justify-center backdrop-blur-md transition-all text-white z-50 pointer-events-auto shadow-2xl"
                                    onClick={() => setSelectedGalleryImage(null)}
                                >
                                    <X className="w-6 h-6" />
                                </button>

                                {/* Controles de Navegação Esquerda/Direita */}
                                {(() => {
                                    const images = (config.cameraMapImages && config.cameraMapImages.length > 0)
                                        ? config.cameraMapImages
                                        : (config.cameraMapImage ? [config.cameraMapImage] : []);

                                    const currentIndex = images.indexOf(selectedGalleryImage);

                                    const handlePrev = (e: React.MouseEvent) => {
                                        e.stopPropagation();
                                        if (currentIndex > 0) setSelectedGalleryImage(images[currentIndex - 1]);
                                    };

                                    const handleNext = (e: React.MouseEvent) => {
                                        e.stopPropagation();
                                        if (currentIndex < images.length - 1) setSelectedGalleryImage(images[currentIndex + 1]);
                                    };

                                    return (
                                        <>
                                            {currentIndex > 0 && (
                                                <button onClick={handlePrev} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-black/50 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all z-50 pointer-events-auto border border-white/10">
                                                    <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
                                                </button>
                                            )}
                                            {currentIndex < images.length - 1 && (
                                                <button onClick={handleNext} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-black/50 hover:bg-white/20 text-white rounded-full flex items-center justify-center backdrop-blur-md transition-all z-50 pointer-events-auto border border-white/10">
                                                    <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
                                                </button>
                                            )}
                                        </>
                                    );
                                })()}

                                <motion.div
                                    className="relative w-full max-w-6xl max-h-[90vh] rounded-xl flex items-center justify-center"
                                    initial={{ scale: 0.9, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.9, opacity: 0 }}
                                    transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {/* Borda Glows */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-amber-500/20 blur-xl opacity-30 pointer-events-none" />

                                    <img
                                        src={selectedGalleryImage}
                                        alt="Visualização Expandida"
                                        className="w-auto h-auto max-w-full max-h-[90vh] object-contain relative z-10 rounded-lg border border-white/10 shadow-2xl"
                                    />
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </>
            )}
        </div >
    );
}

function SmartNavbar({ isMinimal }: { isMinimal?: boolean }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrolled(window.scrollY > 50);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 flex items-center justify-between px-4 md:px-12 ${scrolled ? (isMinimal ? 'bg-white/80 backdrop-blur-xl border-b border-zinc-200 py-4 shadow-xl' : 'bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5 py-4 shadow-2xl') : 'bg-gradient-to-b from-black/20 to-transparent py-8'}`}>
            <img src="/logo-g2.png" alt="Logo" className="h-8 md:h-10 object-contain drop-shadow-lg" />
            <div className={`text-xs md:text-sm font-medium px-4 py-2 rounded-full border backdrop-blur-md shadow-inner flex items-center gap-2 ${isMinimal ? 'text-zinc-600 bg-zinc-100 border-zinc-200' : 'text-white/80 bg-white/5 border-white/10'}`}>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-[pulse_2s_ease-in-out_infinite]"></div>
                Proposta Confidencial
            </div>
        </nav>
    );
}

function ProcessStep({ number, title, desc, icon, isMinimal }: { number: string, title: string, desc: string, icon: React.ReactNode, isMinimal?: boolean }) {
    return (
        <motion.div
            className={`border rounded-3xl p-8 transition-all duration-500 relative overflow-hidden group ${isMinimal ? 'bg-zinc-50 border-zinc-200 hover:bg-white hover:border-zinc-300' : 'bg-[#111] border-white/5 hover:bg-white/5 hover:border-white/20'}`}
            whileHover={{ y: -5 }}
        >
            <div className={`absolute -right-6 -top-6 font-black text-9xl heading-font group-hover:scale-110 transition-transform ${isMinimal ? 'text-zinc-200/50' : 'text-white/5'}`}>{number}</div>
            <div className="relative z-10 flex flex-col items-start h-full justify-between gap-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner ${isMinimal ? 'bg-white border border-zinc-200' : 'bg-black/50 border border-white/10'}`}>
                    {icon}
                </div>
                <div>
                    <h4 className={`text-xl font-bold mb-3 ${isMinimal ? 'text-zinc-900' : 'text-white'}`}>{title}</h4>
                    <p className={`text-sm leading-relaxed ${isMinimal ? 'text-zinc-500' : 'text-white/50'}`}>{desc}</p>
                </div>
            </div>
        </motion.div>
    )
}

function InvestRow({ title, value }: { title: string, value: string }) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-white/5 gap-2 group hover:bg-white/5 -mx-4 px-4 rounded-xl transition-colors">
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/10 transition-colors">
                    <Check className="w-4 h-4 text-emerald-500" />
                </div>
                <span className="text-lg text-white/80 font-medium">{title}</span>
            </div>
            <span className="text-xl font-bold font-mono text-white/90">{value}</span>
        </div>
    );
}

// --- NOVOS COMPONENTES TEMPLATE MATRIX ---

function MatrixDistrictView({ district, onClose, config, deliverables }: { district: string, onClose: () => void, config: any, deliverables: any[] }) {
    // Busca conteúdo baseado no nome do distrito (M, A, T, R, I, X) ou título
    // Para o MVP de clone, vamos usar seções da proposta como "distritos"
    const getDistrictContent = () => {
        switch (district.toUpperCase()) {
            case 'M': return { title: "MATRIX CENTRAL", subtitle: "O CONCEITO", content: config.conceptP1 || config.conceptP2, icon: <Aperture className="w-8 h-8" /> };
            case 'A': return { title: "ALQUIMIA", subtitle: "PROCESSO", content: config.processSteps?.[0]?.desc || "Desenvolvimento Criativo", icon: <Film className="w-8 h-8" /> };
            case 'T': return { title: "TECNOLOGIA", subtitle: "ESTRUTURA", content: config.technicalSteps?.[0]?.desc || "Equipamentos de Ponta", icon: <Camera className="w-8 h-8" /> };
            case 'R': return { title: "REGENERAÇÃO", subtitle: "ENTREGA", content: config.processSteps?.[3]?.desc || "Pós-produção e Finalização", icon: <Video className="w-8 h-8" /> };
            case 'I': return { title: "INTEGRAÇÃO", subtitle: "CRONOGRAMA", content: "Sincronia total entre as etapas de captação e edição.", icon: <Calendar className="w-8 h-8" /> };
            case 'X': return { title: "XPERIENCE", subtitle: "INVESTIMENTO", content: config.investmentText || "Valorizando sua marca", icon: <MonitorPlay className="w-8 h-8" /> };
            default: return { title: district, subtitle: "DETALHES", content: "Informações detalhadas sobre este setor.", icon: <Info className="w-8 h-8" /> };
        }
    };

    const info = getDistrictContent();

    return (
        <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl" onClick={onClose} />

            <motion.div
                initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
                className="relative w-full max-w-5xl aspect-video md:aspect-[21/9] bg-[#0a0a0a] border border-white/10 rounded-[40px] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] flex flex-col md:flex-row"
            >
                {/* Lado Esquerdo: Imagem/Visual Circulares do Matrix */}
                <div className="w-full md:w-1/2 relative bg-zinc-900 overflow-hidden flex items-center justify-center">
                    <div className="absolute inset-0 opacity-30">
                        <img src={config.heroImage} className="w-full h-full object-cover" alt="Pulse" />
                    </div>
                    {/* Elementos Circulares Animados */}
                    <div className="relative w-64 h-64 md:w-80 md:h-80 border border-white/5 rounded-full flex items-center justify-center">
                        <motion.div
                            animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            className="absolute inset-0 border-t border-amber-500/40 rounded-full"
                        />
                        <div className="w-56 h-56 md:w-72 md:h-72 border border-white/10 rounded-full flex items-center justify-center bg-black/40 backdrop-blur-md">
                            <div className="text-white text-6xl md:text-8xl font-black italic opacity-20">{district}</div>
                        </div>
                    </div>
                </div>

                {/* Lado Direito: Conteúdo */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center relative">
                    <button onClick={onClose} className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors">
                        <X className="w-8 h-8" />
                    </button>

                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                        <span className="text-amber-500 font-mono text-xs tracking-[0.3em] uppercase mb-4 block">{info.subtitle}</span>
                        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter leading-tight">{info.title}</h2>
                        <p className="text-white/60 text-lg leading-relaxed mb-12 max-w-md italic">"{info.content}"</p>

                        <div className="flex items-center gap-6">
                            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-amber-500">
                                {info.icon}
                            </div>
                            <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </motion.div>
    );
}

function MatrixBottomNav({ activeDistrict, onSelect }: { activeDistrict: string | null, onSelect: (d: string) => void }) {
    const districts = ['M', 'A', 'T', 'R', 'I', 'X'];
    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[90] w-fit px-4 py-3 bg-black/40 backdrop-blur-2xl border border-white/10 rounded-full flex items-center gap-2 shadow-2xl">
            {districts.map(d => (
                <button
                    key={d}
                    onClick={() => onSelect(d)}
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${activeDistrict === d ? 'bg-white text-black scale-110 shadow-[0_0_20px_rgba(255,255,255,0.3)]' : 'text-white/40 hover:text-white hover:bg-white/5'}`}
                >
                    {d}
                </button>
            ))}
        </div>
    );
}
